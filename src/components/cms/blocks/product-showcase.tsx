import React from 'react'
import Link from 'next/link'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

interface ProductShowcaseProps {
  data: {
    title?: string | null
    subtitle?: string | null
    queryMode?: 'featured' | 'new_arrivals' | 'by_category' | 'manual' | null
    selectedCategory?: { id: string } | string | null
    manualProducts?: ProductCardData[] | null
    limit?: number | null
    actionButtonLabel?: string | null
    actionButtonUrl?: string | null
  }
}

export async function ProductShowcase({ data }: ProductShowcaseProps) {
  if (!data) return null

  const limit = data.limit || 8
  let products: ProductCardData[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    if (data.queryMode === 'manual' && data.manualProducts && data.manualProducts.length > 0) {
      products = data.manualProducts.slice(0, limit)
    } else if (data.queryMode === 'new_arrivals') {
      const res = await payload.find({
        collection: 'products',
        where: {
          and: [
            { status: { equals: 'published' } },
            { isNewArrival: { equals: true } },
          ],
        },
        sort: '-createdAt',
        limit,
        depth: 1,
      })
      products = res.docs as unknown as ProductCardData[]
    } else if (data.queryMode === 'by_category' && data.selectedCategory) {
      const categoryId = typeof data.selectedCategory === 'object' ? data.selectedCategory.id : data.selectedCategory
      const res = await payload.find({
        collection: 'products',
        where: {
          and: [
            { status: { equals: 'published' } },
            { categories: { contains: categoryId } },
          ],
        },
        sort: '-createdAt',
        limit,
        depth: 1,
      })
      products = res.docs as unknown as ProductCardData[]
    } else {
      // Default: Featured products or fallback to latest published products
      const res = await payload.find({
        collection: 'products',
        where: {
          status: { equals: 'published' },
        },
        sort: '-createdAt',
        limit,
        depth: 1,
      })
      products = res.docs as unknown as ProductCardData[]
    }
  } catch (error) {
    console.error('Failed to query products for showcase block:', error)
  }

  // Strict No-Fallback: If no products found, do not render an empty section
  if (!products || products.length === 0) return null

  return (
    <section className="py-12 md:py-20 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Reference Design: Centered, Tracked, Uppercase) */}
        <div className="text-center mb-10 md:mb-14">
          {data.subtitle && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {data.subtitle}
            </span>
          )}
          <h2 className="font-sans text-lg sm:text-xl md:text-2xl uppercase tracking-[0.2em] font-semibold text-[var(--color-text-primary)]">
            {data.title || 'MOST POPULAR PRODUCTS'}
          </h2>
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
        </div>

        {/* 4-Column Product Grid (Reference Asset: 4 columns x 2 rows = 8 items) */}
        <ProductGrid products={products} columns={4} />

        {/* Bottom Centered "DISCOVER ALL" Action Button (Reference Design) */}
        {data.actionButtonLabel && data.actionButtonUrl && (
          <div className="text-center mt-12 md:mt-16">
            <Link
              href={data.actionButtonUrl}
              className="px-10 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-[0.2em] transition-all duration-300 hover:scale-102 inline-block shadow-sm"
            >
              {data.actionButtonLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
