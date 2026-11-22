import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { ProductCardData } from '@/components/product/ProductCard'

export async function resolveCollectionProducts(collection: any, limitOverride?: number): Promise<ProductCardData[]> {
  if (!collection) return []

  // 1. Manual Collection: Return manually ordered products
  if (collection.collectionMode === 'manual') {
    return (collection.manualProducts || []) as unknown as ProductCardData[]
  }

  // 2. Rule-Based Dynamic Query Execution
  try {
    const payload = await getPayload({ config: configPromise })
    const { ruleConfig } = collection
    const whereClauses: any[] = [{ status: { equals: 'published' } }]

    for (const rule of ruleConfig?.rules || []) {
      switch (rule.field) {
        case 'salePrice':
          if (rule.operator === 'greater_than') {
            whereClauses.push({ salePrice: { greater_than: 0 } })
          }
          break
        case 'isFeatured':
          whereClauses.push({ isFeatured: { equals: true } })
          break
        case 'isNewArrival':
          whereClauses.push({ isNewArrival: { equals: true } })
          break
        case 'totalSales':
          if (rule.operator === 'greater_than') {
            whereClauses.push({ totalSales: { greater_than: Number(rule.value || 0) } })
          }
          break
        case 'price':
          if (rule.operator === 'less_than') {
            whereClauses.push({ price: { less_than: Number(rule.value) } })
          }
          break
      }
    }

    const sortOrder = ruleConfig?.sortBy === 'totalSales_desc' ? '-totalSales' : '-createdAt'
    const limit = limitOverride || ruleConfig?.limit || 12

    const result = await payload.find({
      collection: 'products',
      where: {
        [ruleConfig?.matchType === 'any' ? 'or' : 'and']: whereClauses,
      },
      sort: sortOrder,
      limit,
      depth: 1,
    })

    return result.docs as unknown as ProductCardData[]
  } catch (error) {
    console.error('Failed to resolve dynamic collection rules:', error)
    return []
  }
}
