import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'All Handmade Products & Crafts | Dania Artwork',
  description: 'Browse our complete catalog of handmade paintings, crochet creations, and custom gifts.',
}

interface ShopPageProps {
  searchParams: Promise<{
    type?: string
    category?: string
    sort?: string
    price_max?: string
  }>
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedParams = await searchParams
  const payload = await getPayload({ config: configPromise })

  const [productsRes, typesRes, categoriesRes] = await Promise.all([
    payload.find({
      collection: 'products',
      where: {
        status: { equals: 'published' },
      },
      sort: resolvedParams.sort === 'price_asc' ? 'price' : resolvedParams.sort === 'price_desc' ? '-price' : '-createdAt',
      limit: 24,
      depth: 1,
    }),
    payload.find({
      collection: 'product-types',
      where: { isActive: { equals: true } },
      limit: 20,
    }),
    payload.find({
      collection: 'categories',
      where: { isVisible: { equals: true } },
      limit: 30,
    }),
  ])

  const products = productsRes.docs as unknown as ProductCardData[]
  const productTypes = typesRes.docs
  const categories = categoriesRes.docs

  return (
    <div className="py-12 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-sans font-medium text-[var(--color-secondary)] block mb-2">
          Studio catalog
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
          All handmade creations
        </h1>
        <div className="w-12 h-[2px] bg-[var(--color-accent)] mx-auto mt-4 rounded-full" />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Sidebar: Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8 border-b lg:border-b-0 lg:border-r border-[var(--color-border-subtle)] pb-8 lg:pb-0 lg:pr-8">
          {/* Craft Types Filter */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] mb-4">
              Craft disciplines
            </h3>
            <ul className="space-y-2 text-xs font-sans text-[var(--color-text-secondary)]">
              <li>
                <Link
                  href="/shop"
                  className={`hover:text-[var(--color-primary)] transition-colors ${!resolvedParams.type ? 'font-semibold text-[var(--color-primary)]' : ''}`}
                >
                  All craft types
                </Link>
              </li>
              {productTypes.map((type) => (
                <li key={type.id}>
                  <Link
                    href={`/types/${type.slug}`}
                    className="hover:text-[var(--color-primary)] transition-colors"
                  >
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Filter */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] mb-4">
              Categories
            </h3>
            <ul className="space-y-2 text-xs font-sans text-[var(--color-text-secondary)]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-[var(--color-primary)] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right Main Grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8">
              <p className="font-serif text-xl text-[var(--color-text-primary)] mb-2">
                No products found
              </p>
              <p className="text-xs text-[var(--color-text-secondary)] mb-6">
                No items currently match the selected criteria.
              </p>
              <Link
                href="/shop"
                className="btn-primary"
              >
                Clear filters
              </Link>
            </div>
          ) : (
            <ProductGrid products={products} columns={3} />
          )}
        </div>
      </div>
    </div>
  )
}
