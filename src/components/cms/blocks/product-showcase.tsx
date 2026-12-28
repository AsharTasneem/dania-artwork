import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import type { ProductCardData } from '@/components/product/ProductCard'
import { getLinkHref } from '@/lib/get-link-href'
import { asArray } from '@/lib/cms'

interface ProductShowcaseBlockProps {
  data: {
    title?: string | null
    subtitle?: string | null
    displayLimit?: number | null
    selectionType?: 'curated' | 'by_category' | 'by_type' | 'all' | null
    curatedProducts?: any[] | null
    category?: any | null
    productType?: any | null
    label?: string | null
    linkType?: 'internal' | 'custom' | null
    internalDoc?: any
    url?: string | null
    newTab?: boolean | null
    cta?: any
    actionButtonLabel?: string | null
    actionButtonUrl?: string | null
    [key: string]: any
  }
}

export async function ProductShowcase({ data }: ProductShowcaseBlockProps) {
  let products: ProductCardData[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const limit = Number(data?.displayLimit || data?.limit) > 0 ? Number(data.displayLimit || data.limit) : 8

    // Hand-picked products: only loaded, published ones (a relation can arrive as a bare id, or as a draft)
    const curated = asArray<any>(data?.curatedProducts).filter((p) => p && typeof p === 'object' && p.status === 'published')

    if (data?.selectionType === 'curated' && asArray(data?.curatedProducts).length > 0) {
      products = curated as unknown as ProductCardData[]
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
      products = asArray(res.docs) as unknown as ProductCardData[]
    }
  } catch (error) {
    console.error('Failed to query products for showcase block:', error)
  }

  if (products.length === 0) return null

  // Unified CTA resolution: Render ONLY IF label is provided
  const linkObj = data.cta || data
  const label = String(data?.label || data?.actionButtonLabel || data?.cta?.label || '').trim()
  const href = getLinkHref(linkObj) || data.actionButtonUrl || '#'
  const isNewTab = Boolean(data.newTab || data.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="section-header">
          {data.subtitle && (
            <span className="section-subtitle">
              {data.subtitle}
            </span>
          )}
          {data.title && (
            <h2 className="section-title">
              {data.title}
            </h2>
          )}
          <div className="section-divider" />
        </div>

        {/* 4-Column Product Grid */}
        <ProductGrid products={products} columns={4} />

        {/* Bottom Centered Action Button: renders ONLY if label exists */}
        {label && (
          <div className="text-center mt-12 md:mt-16">
            <Link
              href={href}
              target={target}
              rel={rel}
              className="btn-primary"
            >
              {label}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
