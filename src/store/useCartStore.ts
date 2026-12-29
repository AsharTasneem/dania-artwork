import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MAX_QUANTITY, cartUnitPrice } from '@/lib/checkout/pricing'

const clampQuantity = (value: unknown) => Math.min(MAX_QUANTITY, Math.max(1, Math.floor(Number(value)) || 1))

// Short, stable fingerprint of a custom note, so two notes on one product are two separate lines
const noteKey = (notes: string) => {
  let hash = 5381
  for (let i = 0; i < notes.length; i++) hash = ((hash << 5) + hash + notes.charCodeAt(i)) | 0
  return (hash >>> 0).toString(36)
}

/**
 * One tidy cart line, or null if the saved data is unusable. Ids are always strings (older saves held
 * numbers), quantities are whole numbers within the order limit.
 */
const cleanLine = (raw: any): CartItem | null => {
  if (!raw || typeof raw !== 'object') return null
  const id = String(raw.id ?? '')
  const productId = String(raw.productId ?? '')
  const price = Number(raw.price)
  if (!id || !productId || !Number.isFinite(price)) return null
  return {
    ...raw,
    id,
    productId,
    variantId: raw.variantId != null && raw.variantId !== '' ? String(raw.variantId) : null,
    title: String(raw.title ?? ''),
    price,
    quantity: clampQuantity(raw.quantity),
  }
}

export interface CartItem {
  id: string // unique identifier (productId or variantId)
  productId: string
  /** Chosen variant, if the product has options. The server re-checks it. */
  variantId?: string | null
  title: string
  price: number
  salePrice?: number | null
  image?: string | null
  quantity: number
  customNotes?: string | null
  inventoryType: 'ready_to_ship' | 'made_to_order'
  prepTimeMinDays?: number | null
  prepTimeMaxDays?: number | null
  variantTitle?: string | null
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  /** Replace stored prices with the ones the server calculated */
  applyServerPrices: (prices: Array<{ id?: string; price: number; salePrice?: number | null }>) => void
  removeItems: (ids: string[]) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  getSubtotal: () => number
  getTotalCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (newItem) => {
        // A line with a custom note gets its own id, so changing or removing it never touches the plain one
        const notes = (newItem.customNotes || '').trim()
        const line = cleanLine({ ...newItem, id: notes ? `${newItem.id}#${noteKey(notes)}` : newItem.id, customNotes: notes || null })
        if (!line) return

        set((state) => {
          const exists = state.items.some((i) => i.id === line.id)
          return {
            items: exists
              ? state.items.map((i) => (i.id === line.id ? { ...i, quantity: clampQuantity(i.quantity + line.quantity) } : i))
              : [...state.items, line],
            isOpen: true,
          }
        })
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }))
      },

      updateQuantity: (id, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.id !== id) }
          }
          return {
            items: state.items.map((i) => (i.id === id ? { ...i, quantity: clampQuantity(quantity) } : i)),
          }
        })
      },

      applyServerPrices: (prices) => {
        set((state) => ({
          items: state.items.map((i) => {
            const fresh = prices.find((p) => p.id === i.id)
            return fresh ? { ...i, price: fresh.price, salePrice: fresh.salePrice ?? null } : i
          }),
        }))
      },

      removeItems: (ids) => set((state) => ({ items: state.items.filter((i) => !ids.includes(i.id)) })),

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => {
          const effectivePrice = cartUnitPrice(item)
          return sum + effectivePrice * item.quantity
        }, 0)
      },

      getTotalCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'dania_cart_store_v1',
      // Keep only the items, so the drawer never reopens on reload
      partialize: (state) => ({ items: state.items }),
      // Saved carts can be old or damaged; keep only lines that are still valid
      merge: (saved: any, current) => ({
        ...current,
        items: Array.isArray(saved?.items) ? saved.items.map(cleanLine).filter(Boolean) : [],
      }),
    }
  )
)
