'use client'

import React, { useState } from 'react'
import { Plus, Minus, ShoppingBag, Clock, Sparkles } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'

interface ProductPurchaseFormProps {
  product: {
    id: string
    title: string
    price: number
    salePrice?: number | null
    inventoryType?: 'ready_to_ship' | 'made_to_order' | null
    stockQuantity?: number | null
    prepTimeMinDays?: number | null
    prepTimeMaxDays?: number | null
    allowCustomNotes?: boolean | null
    customNotesPrompt?: string | null
    maxCustomChars?: number | null
    images?: Array<{
      image?: {
        url?: string | null
      } | string | null
    }> | null
  }
}

export function ProductPurchaseForm({ product }: ProductPurchaseFormProps) {
  const [quantity, setQuantity] = useState(1)
  const [customNotes, setCustomNotes] = useState('')
  const addItem = useCartStore((state) => state.addItem)

  const isMadeToOrder = product.inventoryType === 'made_to_order'
  const isOutOfStock = product.inventoryType === 'ready_to_ship' && (product.stockQuantity || 0) <= 0
  const maxChars = product.maxCustomChars || 150

  const primaryImage = product.images?.[0]?.image
  const imageUrl = typeof primaryImage === 'object' ? primaryImage?.url : null

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault()
    if (isOutOfStock) return

    addItem({
      id: product.id,
      productId: product.id,
      title: product.title,
      price: product.price,
      salePrice: product.salePrice,
      image: imageUrl,
      quantity,
      customNotes: customNotes.trim() || null,
      inventoryType: product.inventoryType || 'ready_to_ship',
      prepTimeMinDays: product.prepTimeMinDays,
      prepTimeMaxDays: product.prepTimeMaxDays,
    })
  }

  return (
    <form onSubmit={handleAddToCart} className="space-y-6 pt-4">
      {/* Artisanal Preparation / Stock Status Badge */}
      <div className="p-4 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] rounded-xs">
        {isMadeToOrder ? (
          <div className="flex items-start space-x-3 text-xs text-[var(--color-text-secondary)]">
            <Clock className="w-4 h-4 text-[var(--color-accent-tan)] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[var(--color-text-primary)] uppercase tracking-wider block">
                Handmade to Order
              </span>
              <p className="mt-0.5 leading-relaxed">
                Crafted specifically for you. Estimated preparation time: <strong>{product.prepTimeMinDays || 3}–{product.prepTimeMaxDays || 7} business days</strong> before dispatch.
              </p>
            </div>
          </div>
        ) : isOutOfStock ? (
          <div className="flex items-center space-x-2 text-xs text-red-700 font-semibold uppercase tracking-wider">
            <span>Sold Out (1-of-1 Original Piece)</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-xs text-stone-700">
            <Sparkles className="w-4 h-4 text-[var(--color-accent-olive)]" />
            <span className="font-medium">
              Ready to Ship &bull; {product.stockQuantity || 1} available in studio stock
            </span>
          </div>
        )}
      </div>

      {/* Customization Notes Form (If Enabled) */}
      {product.allowCustomNotes && (
        <div className="space-y-2">
          <label className="block text-xs uppercase font-sans font-semibold tracking-wider text-[var(--color-text-primary)]">
            {product.customNotesPrompt || 'Personalization / Custom Notes'}
          </label>
          <div className="relative">
            <textarea
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value.slice(0, maxChars))}
              placeholder="e.g. Inscribe 'For Sarah, Happy Birthday' in gold calligraphy on the frame border."
              rows={3}
              className="w-full p-3 bg-[var(--color-surface-overlay)] border border-[var(--color-border-subtle)] text-xs text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-accent-tan)] leading-relaxed"
            />
            <span className="absolute bottom-2 right-2 text-[10px] text-[var(--color-text-muted)]">
              {customNotes.length}/{maxChars}
            </span>
          </div>
        </div>
      )}

      {/* Quantity & Add to Cart Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
        {/* Quantity Controls */}
        <div className="flex items-center justify-between border border-[var(--color-border-strong)] rounded-xs w-32 shrink-0 h-12 bg-white">
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="w-10 h-full flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-semibold text-stone-900">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((prev) => prev + 1)}
            className="w-10 h-full flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Add to Cart Submit Button */}
        <button
          type="submit"
          disabled={isOutOfStock}
          className={`flex-1 h-12 px-8 flex items-center justify-center space-x-2 text-xs uppercase font-sans font-semibold tracking-[0.2em] shadow-sm transition-all duration-300 ${
            isOutOfStock
              ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
              : 'bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white hover:scale-101'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
        </button>
      </div>
    </form>
  )
}
