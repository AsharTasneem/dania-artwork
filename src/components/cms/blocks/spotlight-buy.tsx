'use client'

import React, { useState } from 'react'
import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { asArray } from '@/lib/cms'
import { MAX_QUANTITY } from '@/lib/checkout/pricing'

export function SpotlightBuy({ product }: { product: any }) {
  const addItem = useCartStore((state) => state.addItem)
  const settings = useStoreSettings()
  const variants = asArray<any>(product?.variants)
  const [variant, setVariant] = useState<any>(variants[0] || null)
  const [quantity, setQuantity] = useState(1)

  const currency = settings?.currencySymbol || ''
  const override = variant?.priceOverride > 0 ? variant.priceOverride : null
  const price = Number(override ?? (product.salePrice || product.price)) || 0
  const regularPrice = Number(product.price) || 0
  const onSale = override === null && Number(product.salePrice) > 0 && regularPrice > price
  const money = (value: number) => `${currency ? `${currency} ` : ''}${value.toLocaleString('en-US')}`
  const stock = typeof variant?.stockQuantity === 'number' ? variant.stockQuantity : product.stockQuantity || 0
  const soldOut = product.inventoryType === 'ready_to_ship' && stock <= 0
  const maxQuantity = product.inventoryType === 'ready_to_ship' ? Math.max(1, Math.min(MAX_QUANTITY, stock)) : MAX_QUANTITY

  const add = () =>
    addItem({
      id: variant ? `${product.id}-${variant.id}` : String(product.id),
      productId: String(product.id),
      variantId: variant ? String(variant.id) : null,
      title: product.title,
      variantTitle: variant?.title || null,
      price,
      salePrice: variant ? null : product.salePrice,
      image: product.image,
      quantity,
      inventoryType: product.inventoryType || 'ready_to_ship',
      prepTimeMinDays: product.prepTimeMinDays,
      prepTimeMaxDays: product.prepTimeMaxDays,
    })

  const stepper = 'flex h-full w-9 cursor-pointer items-center justify-center'

  return (
    <div className="mt-auto w-full pt-6">
      {variants.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {variants.map((v: any) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={variant?.id === v.id}
              onClick={() => setVariant(v)}
              className={`h-[38px] cursor-pointer rounded-[7px] border bg-white px-3.5 text-sm ${
                variant?.id === v.id ? 'border-[var(--color-text-primary)]' : 'border-[var(--color-border-subtle)]'
              }`}
            >
              {v.title}
            </button>
          ))}
        </div>
      )}
      <p className="mb-4 text-[1.375rem] font-light">
        {money(price)}
        {onSale && <span className="ml-2 text-base text-[var(--color-text-muted)] line-through">{money(regularPrice)}</span>}
      </p>
      <div className="flex gap-2">
        <div className="flex h-[52px] items-center rounded-[7px] border border-[var(--color-border-subtle)]">
          <button type="button" className={stepper} aria-label={settings?.labelDecreaseQty || undefined} onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            {settings?.labelDecreaseQty ? <span className="sr-only">{settings.labelDecreaseQty}</span> : null}
          </button>
          <span className="w-6 text-center text-sm">{quantity}</span>
          <button type="button" className={stepper} aria-label={settings?.labelIncreaseQty || undefined} onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {settings?.labelIncreaseQty ? <span className="sr-only">{settings.labelIncreaseQty}</span> : null}
          </button>
        </div>
        {(soldOut ? settings?.labelSoldOut : settings?.labelAddToCart) && (
          <button type="button" onClick={add} disabled={soldOut} className="btn-secondary !min-h-[52px] flex-1">
            {soldOut ? settings?.labelSoldOut : settings?.labelAddToCart}
            <ShoppingBag className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
