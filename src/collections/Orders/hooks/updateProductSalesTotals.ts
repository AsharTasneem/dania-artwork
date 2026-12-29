import type { CollectionAfterChangeHook } from 'payload'

/**
 * Counts units sold when an order becomes paid. Uses one increment statement per product,
 * so two orders paid at the same moment cannot overwrite each other's count.
 */
export const updateProductSalesTotals: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  // Fire only on the transition to 'paid'
  if (doc.paymentStatus !== 'paid' || previousDoc?.paymentStatus === 'paid') return doc

  try {
    const pool = (req.payload.db as any).pool
    for (const item of doc.items || []) {
      const productId = typeof item.product === 'object' ? item.product?.id : item.product
      if (!productId) continue
      await pool.query(`UPDATE "products" SET "total_sales" = COALESCE("total_sales", 0) + $2 WHERE "id" = $1`, [
        productId,
        Number(item.quantity) || 1,
      ])
    }
  } catch (error) {
    console.error('Failed to update product sales totals:', error instanceof Error ? error.message : 'unknown error')
  }

  return doc
}
