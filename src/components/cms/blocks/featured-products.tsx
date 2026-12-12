import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'

const idOf = (value: any) => (value && typeof value === 'object' ? value.id : value)

export async function FeaturedProducts({ data }: { data: any }) {
  let docs: any[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const where: any = { status: { equals: 'published' } }
    if (data.source === 'manual') where.id = { in: (data.products || []).map(idOf) }
    if (data.source === 'featured') where.isFeatured = { equals: true }
    if (data.source === 'category' && data.category) where.categories = { contains: idOf(data.category) }
    const res = await payload.find({ collection: 'products', where, limit: data.limit || 8, depth: 1, sort: '-createdAt' })
    docs = res.docs
  } catch (error) {
    console.error('Failed to query products for grid block:', error)
  }
  if (docs.length === 0) return null

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        <div className="section-header">
          {data.title && <h2 className="section-title">{data.title}</h2>}
          {data.description && (
            <p className="mt-3 text-base leading-[1.65] text-[var(--color-text-secondary)]">{data.description}</p>
          )}
        </div>
        <ProductGrid products={docs.map(toCardData)} columns={4} />
      </div>
    </section>
  )
}
