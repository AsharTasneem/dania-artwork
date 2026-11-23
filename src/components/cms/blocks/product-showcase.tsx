import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import type { ProductCardData } from '@/components/product/ProductCard'

interface ProductShowcaseBlockProps {
  data: {
    title?: string | null
    subtitle?: string | null
    displayLimit?: number | null
    selectionType?: 'curated' | 'by_category' | 'by_type' | 'all' | null
    curatedProducts?: any[] | null
    category?: any | null
    productType?: any | null
    actionButtonLabel?: string | null
    actionButtonUrl?: string | null
  }
}

export async function ProductShowcase({ data }: ProductShowcaseBlockProps) {
  let products: ProductCardData[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const limit = data.displayLimit || 8

    if (data.selectionType === 'curated' && data.curatedProducts && data.curatedProducts.length > 0) {
      products = data.curatedProducts as unknown as ProductCardData[]
    } else {
      const where: any = {
        status: { equals: 'published' },
      }

      if (data.selectionType === 'by_category' && data.category) {
        const catId = typeof data.category === 'object' ? data.category.id : data.category
        where.categories = { contains: catId }
      } else if (data.selectionType === 'by_type' && data.productType) {
        const typeId = typeof data.productType === 'object' ? data.productType.id : data.productType
        where.productType = { equals: typeId }
      }

      const res = await payload.find({
        collection: 'products',
        where,
        limit,
        depth: 1,
      })
      products = res.docs as unknown as ProductCardData[]
    }
  } catch (error) {
    console.error('Failed to query products for showcase block:', error)
  }

  if (!products || products.length === 0) return null

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        {/* Section Header (Sentence Case) */}
        <div className="section-header">
          {data.subtitle && (
            <span className="section-subtitle">
              {data.subtitle}
            </span>
          )}
          <h2 className="section-title">
            {data.title || 'Most popular products'}
          </h2>
          <div className="section-divider" />
        </div>

        {/* 4-Column Product Grid */}
        <ProductGrid products={products} columns={4} />

        {/* Bottom Centered Action Button */}
        {data.actionButtonLabel && data.actionButtonUrl && (
          <div className="text-center mt-12 md:mt-16">
            <Link
              href={data.actionButtonUrl}
              className="btn-primary"
            >
              {data.actionButtonLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
