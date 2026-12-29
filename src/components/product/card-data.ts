import type { ProductCardData } from './ProductCard'
import { asArray } from '@/lib/cms'

/** Picks only the public fields a product card needs before they reach the browser. */
export function toCardData(doc: any): ProductCardData {
  const hasVariants = Boolean(doc.hasVariants) && asArray(doc.variants).length > 0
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
    // Options or a custom note must be chosen on the product page, so the card cannot add these directly
    needsOptions: hasVariants || Boolean(doc.allowCustomNotes),
    soldOut: !hasVariants && doc.inventoryType === 'ready_to_ship' && !(Number(doc.stockQuantity) > 0),
    subtitle: doc.cardSubtitle || (typeof doc.categories?.[0] === 'object' ? doc.categories[0].name : null),
  }
}
