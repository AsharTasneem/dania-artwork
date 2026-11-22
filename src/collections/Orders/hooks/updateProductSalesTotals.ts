import type { CollectionAfterChangeHook } from 'payload'
import { revalidateTag } from 'next/cache'

export const updateProductSalesTotals: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  // Fire only when transition to 'paid' happens
  if (doc.paymentStatus === 'paid' && previousDoc?.paymentStatus !== 'paid') {
    try {
      for (const item of doc.items || []) {
        const productId = typeof item.product === 'object' ? item.product?.id : item.product
        if (productId) {
          // Increment totalSales on the product record
          const product = await req.payload.findByID({
            collection: 'products',
            id: productId,
          })

          if (product) {
            await req.payload.update({
              collection: 'products',
              id: productId,
              data: {
                totalSales: (product.totalSales || 0) + (item.quantity || 1),
              },
            })
          }
        }
      }

      // Invalidate cached collections
      revalidateTag('collection-best-sellers')
      revalidateTag('products')
      revalidateTag('homepage')
    } catch (error) {
      console.error('Failed to update product sales totals:', error)
    }
  }

  return doc
}
