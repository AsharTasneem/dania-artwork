import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'
import { CatalogSidebar } from '@/components/product/CatalogSidebar'

export const dynamic = 'force-dynamic'

interface ProductTypePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductTypePageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'product-types',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const typeDoc = res.docs[0]
  if (!typeDoc) return { title: 'Craft Type Not Found | Dania Artwork' }

  return {
    title: typeDoc.seo?.metaTitle || `${typeDoc.name} | Dania's Paint Brush`,
    description: typeDoc.seo?.metaDescription || typeDoc.description,
  }
}

export default async function ProductTypePage({ params }: ProductTypePageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const [typeRes, typesRes, categoriesRes, storeSettings] = await Promise.all([
    payload.find({
      collection: 'product-types',
      where: {
        and: [
          { slug: { equals: slug } },
          { isActive: { equals: true } },
        ],
      },
      limit: 1,
    }),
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
    payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
  ])

  const productType = typeRes.docs[0]
  if (!productType) notFound()

  const productTypes = typesRes.docs as any[]
  const categories = categoriesRes.docs as any[]

  // Query products classified under this product type
  const productsRes = await payload.find({
    collection: 'products',
    where: {
      and: [
        { status: { equals: 'published' } },
        { productType: { equals: productType.id } },
      ],
    },
    sort: '-createdAt',
    limit: 36,
    depth: 1,
  })

  const products = productsRes.docs as unknown as ProductCardData[]

  return (
    <div className="py-10 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Craft Type Header */}
      <div className="text-center mb-10 md:mb-12">
        {productType.name && (
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
            {productType.name}
          </h1>
        )}
        <div className="w-12 h-[2px] bg-[var(--color-primary)]/40 mx-auto mt-4 mb-4 rounded-full" />
        {productType.description && (
          <p className="text-sm font-sans text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
            {productType.description}
          </p>
        )}
      </div>

      {/* Main Catalog Layout with Left Sidebar */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Sidebar: Filter Panel (Active Craft Discipline Highlighted) */}
        <CatalogSidebar
          productTypes={productTypes}
          categories={categories}
          activeTypeSlug={slug}
          labels={storeSettings || undefined}
        />

        {/* Right Main Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8">
              {storeSettings?.labelCatalogNoProducts && (
                <p className="font-serif text-xl text-[var(--color-text-primary)] mb-2">
                  {storeSettings.labelCatalogNoProducts}
                </p>
              )}
              {storeSettings?.labelCatalogNoCreationsDescription && (
                <p className="text-xs text-[var(--color-text-secondary)] mb-6">
                  {storeSettings.labelCatalogNoCreationsDescription}
                </p>
              )}
              {storeSettings?.labelCatalogClearFilters && (
                <Link href="/shop" className="btn-primary">
                  {storeSettings.labelCatalogClearFilters}
                </Link>
              )}
            </div>
          ) : (
            <ProductGrid products={products} columns={3} />
          )}
        </div>
      </div>
    </div>
  )
}
