import type { CollectionAfterChangeHook } from 'payload'

const GIVES_STOCK_BACK = ['cancelled', 'refunded']

/**
 * When staff cancel or refund an order, ready-to-ship items go back on the shelf.
 * Runs once, on the change into cancelled or refunded, and only for items that were taken from stock.
 */
export const restockOnCancel: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
  if (operation !== 'update') return doc
  if (!GIVES_STOCK_BACK.includes(doc.status) || GIVES_STOCK_BACK.includes(previousDoc?.status)) return doc

  try {
    const pool = (req.payload.db as any).pool
    for (const item of doc.items || []) {
      if (item.inventoryTypeSnapshot !== 'ready_to_ship') continue
      const variantId = typeof item.variant === 'object' ? item.variant?.id : item.variant
      const productId = typeof item.product === 'object' ? item.product?.id : item.product
      const qty = Number(item.quantity) || 1
      if (variantId) {
        await pool.query(`UPDATE "product_variants" SET "stock_quantity" = COALESCE("stock_quantity", 0) + $2 WHERE "id" = $1`, [variantId, qty])
      } else if (productId) {
        await pool.query(`UPDATE "products" SET "stock_quantity" = COALESCE("stock_quantity", 0) + $2 WHERE "id" = $1`, [productId, qty])
      }
    }
  } catch (error) {
    console.error('Failed to return stock for a cancelled order:', error instanceof Error ? error.message : 'unknown error')
  }

  return doc
}
