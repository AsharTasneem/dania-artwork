import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'
import { getLinkHref } from '@/lib/get-link-href'
import { asArray, hasText } from '@/lib/cms'

interface ProductShowcaseBlockProps {
  data: {
    title?: string | null
    subtitle?: string | null
    queryMode?: 'tag' | 'latest' | 'by_category' | 'manual' | null
    selectedTag?: any
    selectedCategory?: any
    manualProducts?: any[] | null
    limit?: number | null
    label?: string | null
    linkType?: 'internal' | 'custom' | null
    internalDoc?: any
    url?: string | null
    newTab?: boolean | null
    [key: string]: any
  }
}

const idOf = (value: any) => (value && typeof value === 'object' ? value.id : value)

export async function ProductShowcase({ data }: ProductShowcaseBlockProps) {
  let docs: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const requested = Number(data?.limit)
    const limit = requested > 0 ? Math.min(Math.floor(requested), 24) : 8
    const mode = data?.queryMode || 'latest'
    const where: any = { status: { equals: 'published' } }
    let sort = '-createdAt'
    let run = true

    if (mode === 'tag') {
      const tagId = idOf(data?.selectedTag)
      if (tagId) where.tags = { contains: tagId }
      else run = false
    } else if (mode === 'latest') {
      sort = '-createdAt'
    } else if (mode === 'by_category') {
      const catId = idOf(data?.selectedCategory)
      if (catId) where.categories = { contains: catId }
      else run = false
    } else if (mode === 'manual') {
      const ids = asArray(data?.manualProducts).map(idOf).filter(Boolean)
      if (ids.length > 0) where.id = { in: ids }
      else run = false
    }

    if (run) {
      const res = await payload.find({ collection: 'products', where, limit, depth: 1, sort })
      docs = asArray(res.docs)
      if (mode === 'manual') {
        // Keep the editor's order
        const order = asArray(data?.manualProducts).map((p) => String(idOf(p)))
        docs.sort((a, b) => order.indexOf(String(a.id)) - order.indexOf(String(b.id)))
      }
    }
  } catch (error) {
    console.error('Failed to query products for showcase block:', error)
  }

  const products = docs.map(toCardData)
  if (products.length === 0) return null

  // CTA renders only when a label is provided
  const label = hasText(data?.label) ? data.label.trim() : ''
  const href = getLinkHref(data)
  const isNewTab = Boolean(data?.newTab) && href !== '#'
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined
  const hasHeader = hasText(data?.subtitle) || hasText(data?.title)

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        {hasHeader && (
          <div className="section-header">
            {hasText(data.subtitle) && <span className="section-subtitle">{data.subtitle}</span>}
            {hasText(data.title) && <h2 className="section-title">{data.title}</h2>}
          </div>
        )}

        <ProductGrid products={products} columns={4} />

        {label && href !== '#' && (
          <div className="text-center mt-12 md:mt-16">
            <Link href={href} target={target} rel={rel} className="btn-primary">
              {label}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
