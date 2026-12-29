import React, { Suspense } from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from './ProductGrid'
import { CatalogSidebar } from './CatalogSidebar'
import { toCardData } from './card-data'
import { publicStoreSettings } from '@/lib/store-settings'
import { asArray, withContent } from '@/lib/cms'

export interface CatalogFilters {
  type?: string
  category?: string
  search?: string
  price_max?: string
  sale?: string
  tag?: string
  page?: string
}

const PAGE_SIZE = 24

// A query string key can arrive twice (?search=a&search=b), which makes it a list; keep the first value
const one = (value: unknown): string => (typeof value === 'string' ? value : Array.isArray(value) ? String(value[0] ?? '') : '')

interface CatalogViewProps {
  filters: CatalogFilters
  /** Where this listing lives, for the page links (the shop, a category page or a type page) */
  basePath?: string
  kicker?: string | null
  title?: string | null
  intro?: React.ReactNode
}

/** Heading, filters and product grid shared by the shop, category and type pages. */
export async function CatalogView({ filters: rawFilters, basePath = '/shop', kicker, title, intro }: CatalogViewProps) {
  const filters: CatalogFilters = {
    type: one(rawFilters.type),
    category: one(rawFilters.category),
    search: one(rawFilters.search).replace(/[%_\\]/g, ' ').trim().slice(0, 100),
    price_max: one(rawFilters.price_max),
    sale: one(rawFilters.sale),
    tag: one(rawFilters.tag),
    page: one(rawFilters.page),
  }
  const payload = await getPayload({ config: configPromise })
  const [settings, typesRes, categoriesRes, tagsRes]: any[] = await Promise.all([
    payload.findGlobal({ slug: 'store-settings', depth: 0 }),
    payload.find({ collection: 'product-types', where: { isActive: { equals: true } }, limit: 30, depth: 0 }),
    payload.find({ collection: 'categories', where: { isVisible: { equals: true } }, limit: 50, depth: 0 }),
    payload.find({ collection: 'tags', limit: 50, depth: 0, sort: 'name' }),
  ])
  // Only entries with a name and an address can be listed or filtered by
  const types = withContent(typesRes.docs, ['name']).filter((t) => t.slug)
  const categories = withContent(categoriesRes.docs, ['name']).filter((c) => c.slug)
  const tags = withContent(tagsRes.docs, ['name']).filter((t) => t.slug)

  const and: any[] = [{ status: { equals: 'published' } }]
  const category = categories.find((c) => c.slug === filters.category)
  const type = types.find((t) => t.slug === filters.type)
  const tag = tags.find((t) => t.slug === filters.tag)
  if (category) and.push({ categories: { contains: category.id } })
  if (type) and.push({ productType: { equals: type.id } })
  if (tag) and.push({ tags: { contains: tag.id } })
  if (filters.search) {
    and.push({ or: [{ title: { like: filters.search } }, { shortDescription: { like: filters.search } }] })
  }
  if (filters.sale === '1') and.push({ salePrice: { greater_than: 0 } })
  const max = Number(filters.price_max)
  if (max > 0) {
    // The price a customer pays is the sale price when there is one, otherwise the regular price
    and.push({
      or: [
        { and: [{ salePrice: { greater_than: 0 } }, { salePrice: { less_than_equal: max } }] },
        { price: { less_than_equal: max } },
      ],
    })
  }
  const pageNumber = Math.max(1, Math.floor(Number(filters.page)) || 1)

  const res = await payload.find({
    collection: 'products',
    where: { and },
    // Newest first
    sort: '-createdAt',
    limit: PAGE_SIZE,
    page: pageNumber,
    depth: 1,
  })
  const totalPages = Math.max(1, res.totalPages || 1)
  // Links to other pages keep whatever filters are active
  const pageHref = (target: number) => {
    const query = new URLSearchParams()
    const carried: Record<string, string | undefined> = {
      search: filters.search,
      price_max: filters.price_max,
      sale: filters.sale,
      tag: tag?.slug,
      // On the shop the type and category live in the query string; on their own pages they are in the path
      ...(basePath === '/shop' ? { type: filters.type, category: filters.category } : {}),
    }
    Object.entries(carried).forEach(([key, value]) => value && query.set(key, value))
    if (target > 1) query.set('page', String(target))
    const qs = query.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }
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
          tags={tags.map(({ id, name, slug }) => ({ id, name, slug }))}
          activeTagSlug={tag?.slug}
          activeCategorySlug={category?.slug}
          activeTypeSlug={type?.slug}
          labels={publicStoreSettings(settings)}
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

      {totalPages > 1 && (
        <nav aria-label={settings?.labelPageOf ? String(settings.labelPageOf).replace('{page}', String(pageNumber)).replace('{total}', String(totalPages)) : undefined} className="mt-12 flex items-center justify-center gap-6 text-sm">
          {pageNumber > 1 && settings?.labelPreviousPage && (
            <Link href={pageHref(pageNumber - 1)} rel="prev" scroll className="underline underline-offset-4">
              {settings.labelPreviousPage}
            </Link>
          )}
          {settings?.labelPageOf && (
            <span className="text-[var(--color-text-muted)]">
              {String(settings.labelPageOf).replace('{page}', String(pageNumber)).replace('{total}', String(totalPages))}
            </span>
          )}
          {pageNumber < totalPages && settings?.labelNextPage && (
            <Link href={pageHref(pageNumber + 1)} rel="next" scroll className="underline underline-offset-4">
              {settings.labelNextPage}
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
