import React, { Suspense } from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from './ProductGrid'
import { CatalogSidebar } from './CatalogSidebar'
import { toCardData } from './card-data'
import { asArray, withContent } from '@/lib/cms'

export interface CatalogFilters {
  type?: string
  category?: string
  sort?: string
  search?: string
  price_max?: string
  sale?: string
}

interface CatalogViewProps {
  filters: CatalogFilters
  kicker?: string | null
  title?: string | null
  intro?: React.ReactNode
}

/** Heading, filters and product grid shared by the shop, category and type pages. */
export async function CatalogView({ filters, kicker, title, intro }: CatalogViewProps) {
  const payload = await getPayload({ config: configPromise })
  const [settings, typesRes, categoriesRes]: any[] = await Promise.all([
    payload.findGlobal({ slug: 'store-settings', depth: 0 }),
    payload.find({ collection: 'product-types', where: { isActive: { equals: true } }, limit: 30, depth: 0 }),
    payload.find({ collection: 'categories', where: { isVisible: { equals: true } }, limit: 50, depth: 0 }),
  ])
  // Only entries with a name and an address can be listed or filtered by
  const types = withContent(typesRes.docs, ['name']).filter((t) => t.slug)
  const categories = withContent(categoriesRes.docs, ['name']).filter((c) => c.slug)

  const and: any[] = [{ status: { equals: 'published' } }]
  const category = categories.find((c) => c.slug === filters.category)
  const type = types.find((t) => t.slug === filters.type)
  if (category) and.push({ categories: { contains: category.id } })
  if (type) and.push({ productType: { equals: type.id } })
  if (filters.search) {
    and.push({ or: [{ title: { like: filters.search } }, { shortDescription: { like: filters.search } }] })
  }
  if (filters.sale === '1') and.push({ salePrice: { greater_than: 0 } })
  const max = Number(filters.price_max)
  if (max > 0) {
    and.push({ or: [{ salePrice: { less_than_equal: max } }, { price: { less_than_equal: max } }] })
  }

  const res = await payload.find({
    collection: 'products',
    where: { and },
    sort: filters.sort === 'price_asc' ? 'price' : filters.sort === 'price_desc' ? '-price' : '-createdAt',
    limit: 48,
    depth: 1,
  })
  const products = asArray(res.docs).map(toCardData)

  return (
    <div className="editorial-container pt-6">
      <div className="enter-up mb-5 max-w-[680px]">
        {(kicker || settings?.labelCatalogKicker) && <span className="eyebrow">{kicker || settings.labelCatalogKicker}</span>}
        {title && <h1 className="page-title">{title}</h1>}
        <div className="mt-2 text-[0.9375rem] text-[var(--color-text-secondary)]">{intro || settings?.textCatalogIntro}</div>
      </div>

      <Suspense>
        <CatalogSidebar
          productTypes={types.map(({ id, name, slug }) => ({ id, name, slug }))}
          categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
          activeCategorySlug={category?.slug}
          activeTypeSlug={type?.slug}
          labels={settings}
        />
      </Suspense>

      <p className="enter-up enter-d2 mb-5 mt-6 text-[0.8125rem] text-[var(--color-text-muted)]" aria-live="polite">
        {res.totalDocs} {res.totalDocs === 1 ? settings?.labelPiece : settings?.labelPieces}
      </p>

      {products.length === 0 ? (
        <div className="card-cream enter-up enter-d2 px-6 py-16 text-center">
          {settings?.labelCatalogNoProducts && <p className="font-serif text-2xl italic">{settings.labelCatalogNoProducts}</p>}
          {settings?.labelCatalogNoCreationsDescription && (
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{settings.labelCatalogNoCreationsDescription}</p>
          )}
          {settings?.labelCatalogClearFilters && (
            <Link href="/shop" className="btn-secondary mt-6">
              {settings.labelCatalogClearFilters}
            </Link>
          )}
        </div>
      ) : (
        <ProductGrid products={products} columns={4} />
      )}
    </div>
  )
}
