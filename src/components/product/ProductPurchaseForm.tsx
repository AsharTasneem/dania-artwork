'use client'

import React, { useState } from 'react'
import { Plus, Minus, ShoppingBag, Clock, Sparkles } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

interface ProductVariantItem {
  id: string | number
  title: string
  sku?: string | null
  priceOverride?: number | null
  stockQuantity?: number | null
  options?: any
  image?: {
    url?: string | null
  } | string | null
}

interface ProductPurchaseFormProps {
  product: {
    id: string
    title: string
    price: number
    salePrice?: number | null
    shortDescription?: string | null
    inventoryType?: 'ready_to_ship' | 'made_to_order' | null
    stockQuantity?: number | null
    prepTimeMinDays?: number | null
    prepTimeMaxDays?: number | null
    allowCustomNotes?: boolean | null
    customNotesPrompt?: string | null
    maxCustomChars?: number | null
    hasVariants?: boolean | null
    variants?: ProductVariantItem[] | null
    images?: Array<{
      image?: {
        url?: string | null
      } | string | null
    }> | null
  }
}

export function ProductPurchaseForm({ product }: ProductPurchaseFormProps) {
  const rawVariants = Array.isArray(product.variants) ? (product.variants as ProductVariantItem[]) : []
  const validVariants = rawVariants.filter((v) => v && typeof v === 'object' && v.title)
  const hasVariants = Boolean(product.hasVariants) && validVariants.length > 0

  const [selectedVariant, setSelectedVariant] = useState<ProductVariantItem | null>(
    hasVariants ? validVariants[0] : null
  )
  const [quantity, setQuantity] = useState(1)
  const [customNotes, setCustomNotes] = useState('')
  const addItem = useCartStore((state) => state.addItem)
  const settings = useStoreSettings()

  const currency = settings?.currencySymbol || ''
  const labelAddToCart = settings?.labelAddToCart
  const labelSoldOut = settings?.labelSoldOut
  const labelReadyToShip = settings?.labelStockReadyToShip
  const labelUnitsAvailable = settings?.labelStockUnitsAvailable
  const labelMadeToOrder = settings?.labelStockMadeToOrder
  const labelSelectOption = (settings as any)?.labelSelectOption
  const labelSale = settings?.labelBadgeSale

  const isMadeToOrder = product.inventoryType === 'made_to_order'

  // Variant effective values
  const isSelectedVariantOverridden = typeof selectedVariant?.priceOverride === 'number' && selectedVariant.priceOverride > 0
  const activePrice = isSelectedVariantOverridden
    ? (selectedVariant!.priceOverride as number)
    : (product.salePrice || product.price)

  const hasDiscount = !isSelectedVariantOverridden && typeof product.salePrice === 'number' && product.salePrice > 0 && typeof product.price === 'number' && product.salePrice < product.price

  const activeStock = selectedVariant && typeof selectedVariant.stockQuantity === 'number'
    ? selectedVariant.stockQuantity
    : (product.stockQuantity || 0)

  const isOutOfStock = product.inventoryType === 'ready_to_ship' && activeStock <= 0
  const maxChars = product.maxCustomChars || 150

  const primaryImage = product.images?.[0]?.image
  const productImageUrl = typeof primaryImage === 'object' ? primaryImage?.url : null

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault()
    if (isOutOfStock) return

    const variantImageUrl = selectedVariant?.image && typeof selectedVariant.image === 'object'
      ? selectedVariant.image.url
      : null

    const finalImage = variantImageUrl || productImageUrl
    const itemUniqueId = selectedVariant ? `${product.id}-${selectedVariant.id}` : product.id

    addItem({
      id: itemUniqueId,
      productId: product.id,
      title: product.title,
      variantTitle: selectedVariant?.title || null,
      price: activePrice,
      salePrice: selectedVariant ? null : product.salePrice,
      image: finalImage,
      quantity,
      customNotes: customNotes.trim() || null,
      inventoryType: product.inventoryType || 'ready_to_ship',
      prepTimeMinDays: product.prepTimeMinDays,
      prepTimeMaxDays: product.prepTimeMaxDays,
    })
  }

  return (
    <div className="space-y-6">
      {/* Prominent Reactive Price Display */}
      <div className="flex items-baseline gap-3 py-3 border-y border-[var(--color-border-subtle)]">
        {hasDiscount ? (
          <>
            <span className="font-serif text-3xl font-medium text-[var(--color-secondary)]">
              {currency} {activePrice.toLocaleString()}
            </span>
            <span className="text-base line-through text-stone-400 font-sans">
              {currency} {(product.price || 0).toLocaleString()}
            </span>
            {labelSale && (
              <span className="px-2.5 py-0.5 text-xs font-sans font-medium bg-[var(--color-secondary)] text-white rounded-full">
                {labelSale}
              </span>
            )}
          </>
        ) : (
          <span className="font-serif text-3xl font-medium text-[var(--color-primary)]">
            {currency} {activePrice.toLocaleString()}
          </span>
        )}
      </div>

      {/* Short Description */}
      {product.shortDescription && (
        <p className="text-sm font-sans text-[var(--color-text-secondary)] leading-relaxed">
          {product.shortDescription}
        </p>
      )}

      <form onSubmit={handleAddToCart} className="space-y-6 pt-2">
      {/* Artisanal Preparation / Stock Status Badge (Sentence Case & CMS Dynamic) */}
      <div className="p-4 bg-[#FAF6F0] border border-[var(--color-border-subtle)] rounded-xl">
        {isMadeToOrder ? (
          <div className="flex items-start space-x-3 text-xs text-[var(--color-text-secondary)]">
            <Clock className="w-4 h-4 text-[var(--color-secondary)] shrink-0 mt-0.5" />
            <div>
              {labelMadeToOrder && (
                <span className="font-semibold text-[var(--color-text-primary)] block">
                  {labelMadeToOrder}
                </span>
              )}
              <p className="mt-0.5 leading-relaxed">
                {product.prepTimeMinDays || 3}–{product.prepTimeMaxDays || 7} business days
              </p>
            </div>
          </div>
        ) : isOutOfStock ? (
          <div className="flex items-center space-x-2 text-xs text-rose-700 font-semibold">
            {labelSoldOut && <span>{labelSoldOut}</span>}
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-xs text-stone-700">
            <Sparkles className="w-4 h-4 text-[#687A52]" />
            <span className="font-medium">
              {labelReadyToShip} {labelUnitsAvailable ? `• ${activeStock} ${labelUnitsAvailable}` : ''}
            </span>
          </div>
        )}
      </div>

      {/* Variant Selection (If Enabled) */}
      {hasVariants && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs font-sans">
            {labelSelectOption && (
              <span className="font-semibold text-[var(--color-text-primary)]">
                {labelSelectOption}
              </span>
            )}
            {selectedVariant && (
              <span className="text-[var(--color-text-secondary)] font-medium">
                {selectedVariant.title}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {validVariants.map((v) => {
              const isSelected = selectedVariant?.id === v.id
              const vPrice = typeof v.priceOverride === 'number' && v.priceOverride > 0
                ? v.priceOverride
                : (product.salePrice || product.price)
              const isVariantOutOfStock = product.inventoryType === 'ready_to_ship' && typeof v.stockQuantity === 'number' && v.stockQuantity <= 0

              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={isVariantOutOfStock}
                  onClick={() => setSelectedVariant(v)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-sans border transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 text-[var(--color-primary)] font-semibold shadow-xs ring-1 ring-[var(--color-primary)]/30'
                      : isVariantOutOfStock
                      ? 'border-stone-200 bg-stone-50 text-stone-400 cursor-not-allowed line-through'
                      : 'border-[var(--color-border-subtle)] bg-white text-[var(--color-text-primary)] hover:border-stone-400 hover:bg-stone-50'
                  }`}
                >
                  <span>{v.title}</span>
                  <span className={`text-[11px] ${isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}>
                    &bull; {currency} {vPrice.toLocaleString()}
                  </span>
                  {isVariantOutOfStock && labelSoldOut && (
                    <span className="text-[10px] text-rose-500 font-normal">({labelSoldOut})</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Customization Notes Form (If Enabled) */}
      {product.allowCustomNotes && (
        <div className="space-y-2">
          {(product.customNotesPrompt || settings?.labelCustomNotesPrompt) && (
            <label className="block text-xs font-sans font-semibold text-[var(--color-text-primary)]">
              {product.customNotesPrompt || settings?.labelCustomNotesPrompt}
            </label>
          )}
          <div className="relative">
            <textarea
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value.slice(0, maxChars))}
              placeholder={settings?.placeholderCustomNotes || undefined}
              rows={3}
              className="w-full p-3.5 bg-white border border-[var(--color-border-subtle)] rounded-xl text-xs text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-hidden focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] leading-relaxed transition-all"
            />
            <span className="absolute bottom-2.5 right-3 text-[10px] text-[var(--color-text-muted)]">
              {customNotes.length}/{maxChars}
            </span>
          </div>
        </div>
      )}

      {/* Quantity & Add to Cart Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
        {/* Quantity Controls */}
        <div className="flex items-center justify-between border border-[var(--color-border-strong)] rounded-xl w-32 shrink-0 h-12 bg-white px-1">
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-sm font-semibold text-stone-900">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((prev) => prev + 1)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Add to Cart Submit Button (Sentence Case & Clean Boutique Style) */}
        <button
          type="submit"
          disabled={isOutOfStock}
          className={`flex-1 h-12 px-8 rounded-xl flex items-center justify-center space-x-2.5 text-sm font-sans font-medium shadow-sm transition-all duration-300 cursor-pointer ${
            isOutOfStock
              ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
              : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white hover:shadow-md hover:-translate-y-0.5'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{isOutOfStock ? labelSoldOut : labelAddToCart}</span>
        </button>
      </div>
    </form>
    </div>
  )
}
