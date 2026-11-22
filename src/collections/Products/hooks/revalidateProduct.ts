import type { CollectionAfterChangeHook } from 'payload'
import { revalidateTag } from 'next/cache'

export const revalidateProduct: CollectionAfterChangeHook = ({ doc, previousDoc }) => {
  try {
    // Invalidate catalog list cache
    revalidateTag('products')

    // Invalidate individual product page cache
    if (doc.slug) {
      revalidateTag(`product-${doc.slug}`)
    }
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
      revalidateTag(`product-${previousDoc.slug}`)
    }

    // Invalidate homepage if product featured state or sale price changed
    if (doc.isFeatured || previousDoc?.isFeatured || doc.salePrice !== previousDoc?.salePrice) {
      revalidateTag('homepage')
    }
  } catch (error) {
    console.error('Failed to trigger Next.js cache revalidation:', error)
  }

  return doc
}
