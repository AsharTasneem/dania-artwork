import type { ProductCardData } from './ProductCard'

/** Picks only the public fields a product card needs before they reach the browser. */
export function toCardData(doc: any): ProductCardData {
  return {
    id: String(doc.id),
    title: doc.title,
    slug: doc.slug,
    price: doc.price,
    salePrice: doc.salePrice,
    images: (Array.isArray(doc.images) ? doc.images : []).slice(0, 2),
    isNewArrival: doc.isNewArrival,
    inventoryType: doc.inventoryType,
    prepTimeMinDays: doc.prepTimeMinDays,
    prepTimeMaxDays: doc.prepTimeMaxDays,
    subtitle: doc.cardSubtitle || (typeof doc.categories?.[0] === 'object' ? doc.categories[0].name : null),
  }
}
