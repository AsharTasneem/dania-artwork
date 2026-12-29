'use client'

import React, { useState } from 'react'
import { Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { MAX_QUANTITY } from '@/lib/checkout/pricing'
import { prepRange } from '@/lib/prep-time'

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
    hasVariants
      ? validVariants.find((v) => !(product.inventoryType === 'ready_to_ship' && typeof v.stockQuantity === 'number' && v.stockQuantity <= 0)) ?? validVariants[0]
      : null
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
  const labelSelectOption = settings?.labelSelectOption

  const isMadeToOrder = product.inventoryType === 'made_to_order'

  // Variant effective values
  const isSelectedVariantOverridden = typeof selectedVariant?.priceOverride === 'number' && selectedVariant.priceOverride > 0
  const activePrice = isSelectedVariantOverridden
    ? (selectedVariant!.priceOverride as number)
    : typeof product.salePrice === 'number' && product.salePrice > 0 && product.salePrice < product.price
      ? product.salePrice
      : product.price

  const hasDiscount = !isSelectedVariantOverridden && typeof product.salePrice === 'number' && product.salePrice > 0 && typeof product.price === 'number' && product.salePrice < product.price

  const activeStock = selectedVariant && typeof selectedVariant.stockQuantity === 'number'
    ? selectedVariant.stockQuantity
    : (product.stockQuantity || 0)

  const isOutOfStock = product.inventoryType === 'ready_to_ship' && activeStock <= 0
  const maxChars = product.maxCustomChars || 150
  // Never more than the order limit, and for ready-to-ship items never more than is in stock
  const maxQuantity = isMadeToOrder ? MAX_QUANTITY : Math.max(1, Math.min(MAX_QUANTITY, activeStock))

  const primaryImage = product.images?.[0]?.image
  const productImageUrl = typeof primaryImage === 'object' ? primaryImage?.url : null

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault()
    if (isOutOfStock) return

    const variantImageUrl = selectedVariant?.image && typeof selectedVariant.image === 'object'
      ? selectedVariant.image.url
      : null

    const finalImage = variantImageUrl || productImageUrl
    const itemUniqueId = selectedVariant ? `${product.id}-${selectedVariant.id}` : String(product.id)

    addItem({
      id: itemUniqueId,
      productId: String(product.id),
      variantId: selectedVariant ? String(selectedVariant.id) : null,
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

  const stepper = 'flex h-full w-9 cursor-pointer items-center justify-center'
  const stockLine = isMadeToOrder
    ? [labelMadeToOrder, prepRange(product.prepTimeMinDays, product.prepTimeMaxDays) && `${prepRange(product.prepTimeMinDays, product.prepTimeMaxDays)} ${settings?.labelBusinessDays || ''}`.trim()]
    : isOutOfStock
      ? [labelSoldOut]
      : [labelReadyToShip, labelUnitsAvailable ? `${activeStock} ${labelUnitsAvailable}` : '']

  return (
    <div>
      <p className="mt-6 flex items-baseline gap-3 text-2xl font-light">
        {hasDiscount && (
          <span className="text-base text-[var(--color-text-muted)] line-through">
            {currency} {(product.price || 0).toLocaleString('en-US')}
          </span>
        )}
        <span key={activePrice} className="enter-fade">{currency} {activePrice.toLocaleString('en-US')}</span>
      </p>

      {product.shortDescription && (
        <p className="mt-4 max-w-[477px] text-[0.97rem] leading-[1.65] text-[var(--color-text-secondary)]">{product.shortDescription}</p>
      )}

      <form onSubmit={handleAddToCart} className="mt-6">
        {hasVariants && (
          <div className="mb-5">
            {labelSelectOption && <p className="mb-2 text-xs text-[var(--color-text-muted)]">{labelSelectOption}</p>}
            <div className="flex flex-wrap gap-2">
              {validVariants.map((v) => {
                const soldOut = product.inventoryType === 'ready_to_ship' && typeof v.stockQuantity === 'number' && v.stockQuantity <= 0
                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={soldOut}
                    aria-pressed={selectedVariant?.id === v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`h-[38px] cursor-pointer rounded-[7px] border bg-white px-3.5 text-sm transition-[border-color,box-shadow] duration-300 disabled:cursor-not-allowed disabled:line-through disabled:opacity-50 ${
                      selectedVariant?.id === v.id ? 'border-[var(--color-primary)]' : 'border-[var(--color-border-subtle)]'
                    }`}
                  >
                    {v.title}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {product.allowCustomNotes && (
          <label className="mb-5 block text-xs text-[var(--color-text-muted)]">
            {product.customNotesPrompt || settings?.labelCustomNotesPrompt}
            <textarea
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value.slice(0, maxChars))}
              placeholder={settings?.placeholderCustomNotes || undefined}
              rows={3}
              className="field mt-2"
            />
            <span className="mt-1 block text-right">{customNotes.length}/{maxChars}</span>
          </label>
        )}

        <div className="flex gap-2.5">
          <div className="flex h-[52px] shrink-0 items-center rounded-[7px] border border-[var(--color-border-subtle)]">
            <button type="button" className={stepper} aria-label={settings?.labelDecreaseQty} onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <button type="button" className={stepper} aria-label={settings?.labelIncreaseQty} onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}>
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          {(isOutOfStock ? labelSoldOut : labelAddToCart) && (
            <button type="submit" disabled={isOutOfStock} className="btn-secondary !min-h-[52px] flex-1">
              {isOutOfStock ? labelSoldOut : labelAddToCart}
              <ShoppingBag className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {stockLine.filter(Boolean).length > 0 && (
        <p key={stockLine.join('|')} className="enter-fade mt-4 text-[0.84rem] text-[var(--color-text-muted)]">{stockLine.filter(Boolean).join(' · ')}</p>
      )}
    </div>
  )
}
