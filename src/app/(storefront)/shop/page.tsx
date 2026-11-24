import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'
import { CatalogSidebar } from '@/components/product/CatalogSidebar'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { ComponentGenerator } from '@/components/cms/component-generation'

export const dynamic = 'force-dynamic'

interface ShopPageProps {
  searchParams: Promise<{
    type?: string
    category?: string
    sort?: string
    search?: string
    price_max?: string
  }>
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'shop' } },
      limit: 1,
    })
    const page = res.docs[0]

    return {
      title: page?.seo?.metaTitle || "All Creations | Dania's Paint Brush",
      description:
        page?.seo?.metaDescription ||
        'Browse our complete catalog of handmade paintings, crochet bouquets, pipe cleaner crafts, and custom gifts.',
    }
  } catch {
    return {
      title: "All Creations | Dania's Paint Brush",
      description:
        'Browse our complete catalog of handmade paintings, crochet bouquets, pipe cleaner crafts, and custom gifts.',
    }
  }
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedParams = await searchParams
  const payload = await getPayload({ config: configPromise })

  // 1. Fetch CMS Page document for "shop", StoreSettings, Product Types, and Categories in parallel
  const [pageRes, storeSettings, typesRes, categoriesRes] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'shop' } },
      limit: 1,
    }),
    payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
    payload.find({
      collection: 'product-types',
      where: { isActive: { equals: true } },
      limit: 30,
    }),
    payload.find({
      collection: 'categories',
      where: { isVisible: { equals: true } },
      limit: 50,
    }),
  ])

  const cmsPage = pageRes.docs[0]
  const productTypes = typesRes.docs as any[]
  const categories = categoriesRes.docs as any[]

  // Dynamic Headings & Labels from CMS
  const pageTitle = cmsPage?.title
  const noProductsLabel = storeSettings?.labelCatalogNoProducts
  const clearFiltersLabel = storeSettings?.labelCatalogClearFilters
  const noCreationsDescription = storeSettings?.labelCatalogNoCreationsDescription

  // 2. Build Dynamic Where Query for Products
  const where: any = {
    status: { equals: 'published' },
  }

  if (resolvedParams.category) {
    const matchedCat = categories.find((c) => c.slug === resolvedParams.category)
    if (matchedCat) {
      where.categories = { contains: matchedCat.id }
    }
  }

  if (resolvedParams.type) {
    const matchedType = productTypes.find((t) => t.slug === resolvedParams.type)
    if (matchedType) {
      where.productType = { equals: matchedType.id }
    }
  }

  if (resolvedParams.search) {
    where.or = [
      { title: { like: resolvedParams.search } },
      { shortDescription: { like: resolvedParams.search } },
    ]
  }

  // 3. Query Products matching criteria
  const productsRes = await payload.find({
    collection: 'products',
    where,
    sort:
      resolvedParams.sort === 'price_asc'
        ? 'price'
        : resolvedParams.sort === 'price_desc'
        ? '-price'
        : '-createdAt',
    limit: 36,
    depth: 1,
  })

  const products = productsRes.docs as unknown as ProductCardData[]

  return (
    <div>
      {/* Supplementary CMS Blocks at top of Shop page (if configured in CMS) */}
      {cmsPage?.layout && Array.isArray(cmsPage.layout) && cmsPage.layout.length > 0 && (
        <ComponentGenerator blocks={cmsPage.layout as any} />
      )}

      <div className="py-10 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dynamic CMS Page Header */}
        <div className="text-center mb-10 md:mb-12">
          {(cmsPage as any)?.subtitle && (
            <span className="text-xs font-sans font-medium text-[var(--color-secondary)] block mb-2 uppercase tracking-wider">
              {(cmsPage as any).subtitle}
            </span>
          )}
          {pageTitle && (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
              {pageTitle}
            </h1>
          )}
          <div className="w-12 h-[2px] bg-[var(--color-primary)]/40 mx-auto mt-4 rounded-full" />

          {/* Dynamic Rich Text Editorial Introduction from CMS */}
          {cmsPage?.content?.root?.children && (
            <div className="prose prose-stone text-xs sm:text-sm max-w-xl mx-auto mt-4 text-[var(--color-text-secondary)] leading-relaxed">
              <LexicalNodeRenderer nodes={cmsPage.content.root.children} />
            </div>
          )}
        </div>

        {/* Main Catalog Layout with Left Sidebar */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Sidebar: Craft Disciplines & Categories */}
          <CatalogSidebar
            productTypes={productTypes}
            categories={categories}
            activeCategorySlug={resolvedParams.category}
            activeTypeSlug={resolvedParams.type}
            labels={storeSettings || undefined}
          />

          {/* Right Main Grid */}
          <div className="flex-1">
            {products.length === 0 ? (
              <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8">
                {noProductsLabel && (
                  <p className="font-serif text-xl text-[var(--color-text-primary)] mb-2">
                    {noProductsLabel}
                  </p>
                )}
                {noCreationsDescription && (
                  <p className="text-xs text-[var(--color-text-secondary)] mb-6">
                    {noCreationsDescription}
                  </p>
                )}
                {clearFiltersLabel && (
                  <Link href="/shop" className="btn-primary">
                    {clearFiltersLabel}
                  </Link>
                )}
              </div>
            ) : (
              <ProductGrid products={products} columns={3} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
