import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'
import { asArray, hasText } from '@/lib/cms'

const idOf = (value: any) => (value && typeof value === 'object' ? value.id : value)

export async function FeaturedProducts({ data }: { data: any }) {
  let docs: any[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const where: any = { status: { equals: 'published' } }
    if (data?.source === 'manual') where.id = { in: asArray(data.products).map(idOf).filter(Boolean) }
    if (data?.source === 'tag') {
      const tagId = idOf(data.tag)
      if (!tagId) return null
      where.tags = { contains: tagId }
    }
    if (data?.source === 'category' && data.category) where.categories = { contains: idOf(data.category) }
    const limit = Number(data?.limit) > 0 ? Number(data.limit) : 8
    const res = await payload.find({ collection: 'products', where, limit, depth: 1, sort: '-createdAt' })
    docs = asArray(res.docs)
    if (data?.source === 'manual') {
      // Keep the editor's order
      const order = asArray(data.products).map((p) => String(idOf(p)))
      docs.sort((a, b) => order.indexOf(String(a.id)) - order.indexOf(String(b.id)))
    }
  } catch (error) {
    console.error('Failed to query products for grid block:', error)
  }
  if (docs.length === 0) return null

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        {(hasText(data?.title) || hasText(data?.description)) && (
          <div className="section-header">
            {hasText(data?.title) && <h2 className="section-title">{data.title}</h2>}
            {hasText(data?.description) && (
              <p className="mt-3 text-base leading-[1.65] text-[var(--color-text-secondary)]">{data.description}</p>
            )}
          </div>
        )}
        <ProductGrid products={docs.map(toCardData)} columns={4} />
      </div>
    </section>
  )
}
