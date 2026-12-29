'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

export interface ProductCardData {
  id: string
  title: string
  slug: string
  price: number
  salePrice?: number | null
  images?: Array<{
    image?: {
      url?: string | null
      alt?: string | null
    } | string | null
  }> | null
  /** Name of the product's first tag, shown as a badge */
  badgeTag?: string | null
  inventoryType?: 'ready_to_ship' | 'made_to_order' | null
  prepTimeMinDays?: number | null
  prepTimeMaxDays?: number | null
  subtitle?: string | null
  needsOptions?: boolean
  soldOut?: boolean
}

interface ProductCardProps {
  product: ProductCardData
  currencySymbol?: string
}

export function ProductCard({ product, currencySymbol }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const settings = useStoreSettings()
  const currency = currencySymbol || settings?.currencySymbol || ''

  if (!product || !product.title || !product.slug) return null

  const firstImage = product.images?.[0]?.image
  const imageUrl = typeof firstImage === 'object' ? firstImage?.url : null
  const imageAlt = typeof firstImage === 'object' ? firstImage?.alt : product.title
  const hasDiscount = typeof product.salePrice === 'number' && product.salePrice > 0 && product.salePrice < product.price
  const badge = product.soldOut
    ? settings?.labelSoldOut
    : hasDiscount
      ? settings?.labelBadgeSale
      : product.badgeTag || null

  const handleQuickAdd = () =>
    addItem({
      id: product.id,
      productId: product.id,
      title: product.title,
      price: product.price,
      salePrice: product.salePrice,
      image: imageUrl,
      inventoryType: product.inventoryType || 'ready_to_ship',
      prepTimeMinDays: product.prepTimeMinDays,
      prepTimeMaxDays: product.prepTimeMaxDays,
      quantity: 1,
    })

  const second = product.images?.[1]?.image
  const altUrl = typeof second === 'object' ? second?.url : null
  const zoom = 'object-cover transition-[transform,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]'
  const sizes = '(max-width: 1024px) 50vw, 25vw'

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[var(--color-surface-subtle)]">
        <Link href={`/products/${product.slug}`} className="absolute inset-0 block">
          {imageUrl ? (
            <>
              <Image src={imageUrl} alt={imageAlt || product.title} fill sizes={sizes} className={`${zoom} group-hover:scale-105`} />
              {altUrl && <Image src={altUrl} alt="" fill sizes={sizes} className={`${zoom} opacity-0 group-hover:scale-105 group-hover:opacity-100`} />}
            </>
          ) : (
            settings?.labelImagePlaceholder ? (
              <span className="flex h-full items-center justify-center p-4 font-serif italic text-[var(--color-text-muted)]">
                {settings.labelImagePlaceholder}
              </span>
            ) : null
          )}
        </Link>

        {badge && <span className="badge pointer-events-none absolute right-2.5 top-2.5">{badge}</span>}

        {/* Sold out: no button. Needs a choice (option or note): the button opens the product page instead. */}
        {!product.soldOut && (product.needsOptions ? settings?.labelSelectOption : settings?.labelAddToCart) && (
          (() => {
            const className =
              'absolute inset-x-2.5 bottom-2.5 flex h-[42px] translate-y-[calc(100%+12px)] cursor-pointer items-center justify-center gap-2 rounded-[7px] bg-white/95 text-xs uppercase tracking-[0.14em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:translate-y-0 group-hover:translate-y-0 [@media(hover:none)]:left-auto [@media(hover:none)]:w-[42px] [@media(hover:none)]:translate-y-0'
            const inner = (
              <>
                <span className="[@media(hover:none)]:sr-only">{product.needsOptions ? settings.labelSelectOption : settings.labelAddToCart}</span>
                <ShoppingBag className="h-4 w-4 shrink-0 stroke-[1.5]" />
              </>
            )
            return product.needsOptions ? (
              <Link href={`/products/${product.slug}`} className={className}>
                {inner}
              </Link>
            ) : (
              <button type="button" onClick={handleQuickAdd} className={className}>
                {inner}
              </button>
            )
          })()
        )}
      </div>

      <Link href={`/products/${product.slug}`} className="px-2 pt-3.5">
        {product.title && <h3 className="text-[0.9375rem] leading-snug">{product.title}</h3>}
        {product.subtitle && <p className="mt-0.5 text-[0.78rem] text-[var(--color-text-muted)]">{product.subtitle}</p>}
        <p className="mt-2 flex flex-wrap gap-x-2.5 text-[0.9rem] text-[var(--color-text-secondary)]">
          {hasDiscount && (
            <span className="line-through opacity-70">
              {currency} {(product.price || 0).toLocaleString('en-US')}
            </span>
          )}
          <span>
            {currency} {((hasDiscount ? product.salePrice : product.price) || 0).toLocaleString('en-US')}
          </span>
        </p>
        {product.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{settings.labelStockMadeToOrder}</p>
        )}
      </Link>
    </article>
  )
}
