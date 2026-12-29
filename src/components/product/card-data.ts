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
    // The first tag (when it has been loaded with its name) is the badge on the card
    badgeTag: (Array.isArray(doc.tags) ? doc.tags : []).map((t: any) => (t && typeof t === 'object' && typeof t.name === 'string' ? t.name.trim() : '')).find(Boolean) || null,
    inventoryType: doc.inventoryType,
    prepTimeMinDays: doc.prepTimeMinDays,
    prepTimeMaxDays: doc.prepTimeMaxDays,
    // A custom note must be written on the product page, so the card cannot add these directly
    needsOptions: Boolean(doc.allowCustomNotes),
    soldOut: doc.inventoryType === 'ready_to_ship' && !(Number(doc.stockQuantity) > 0),
    subtitle: doc.cardSubtitle || (typeof doc.categories?.[0] === 'object' ? doc.categories[0].name : null),
  }
}
