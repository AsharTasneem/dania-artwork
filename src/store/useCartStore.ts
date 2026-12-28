import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.id === newItem.id && (i.customNotes || '') === (newItem.customNotes || '')
          )

          const addQuantity = newItem.quantity || 1

          if (existingIndex > -1) {
            const updated = [...state.items]
            updated[existingIndex].quantity += addQuantity
            return { items: updated, isOpen: true }
          }

          return {
            items: [...state.items, { ...newItem, quantity: addQuantity }],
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
            items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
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
          const effectivePrice = typeof item.salePrice === 'number' && item.salePrice > 0 ? item.salePrice : item.price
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
      merge: (saved: any, current) => ({ ...current, items: saved?.items || [] }),
    }
  )
)
