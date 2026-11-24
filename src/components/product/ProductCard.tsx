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
  isFeatured?: boolean | null
  isNewArrival?: boolean | null
  inventoryType?: 'ready_to_ship' | 'made_to_order' | null
  prepTimeMinDays?: number | null
  prepTimeMaxDays?: number | null
}

interface ProductCardProps {
  product: ProductCardData
  currencySymbol?: string
}

export function ProductCard({ product, currencySymbol }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const settings = useStoreSettings()

  const activeCurrency = currencySymbol || settings?.currencySymbol || ''
  const labelSale = settings?.labelBadgeSale
  const labelNew = settings?.labelBadgeNew
  const labelMadeToOrder = settings?.labelStockMadeToOrder
  const labelAddToCart = settings?.labelAddToCart

  if (!product || !product.title || !product.slug) return null

  // Resolve primary image URL
  const firstImage = product.images?.[0]?.image
  const imageUrl = typeof firstImage === 'object' ? firstImage?.url : null
  const imageAlt = typeof firstImage === 'object' ? firstImage?.alt : product.title

  const hasDiscount =
    typeof product.salePrice === 'number' && product.salePrice > 0 && product.salePrice < product.price

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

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
  }

  return (
    <div className="group relative bg-white border border-[var(--color-border-subtle)] rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-10px_rgba(22,78,116,0.14)] hover:border-[var(--color-primary)]/25">
      {/* Media Container with 1:1 Aspect Ratio */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#FAF6F0]">
        {/* Status Badges (Sentence Case & Dynamic from CMS) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {hasDiscount && (
            <span className="px-2.5 py-0.5 text-[11px] font-sans font-medium text-white bg-[var(--color-secondary)] rounded-full shadow-xs">
              {labelSale}
            </span>
          )}
          {!hasDiscount && product.isNewArrival && (
            <span className="px-2.5 py-0.5 text-[11px] font-sans font-medium text-white bg-[#687A52] rounded-full shadow-xs">
              {labelNew}
            </span>
          )}
          {product.inventoryType === 'made_to_order' && (
            <span className="px-2 py-0.5 text-[10px] font-sans font-medium text-stone-700 bg-white/90 backdrop-blur-xs rounded-full shadow-xs border border-stone-200/60">
              {labelMadeToOrder}
            </span>
          )}
        </div>

        {/* Product Image Link */}
        <Link href={`/products/${product.slug}`} className="block w-full h-full relative cursor-pointer">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt || product.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-text-muted)] text-xs p-4 bg-[#F5EFE6]">
              <svg className="w-8 h-8 mb-2 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-serif italic text-stone-500">Handmade artwork</span>
            </div>
          )}
        </Link>

        {/* Quick Add to Cart Button (Sentence Case & Clean Icon) */}
        {labelAddToCart && (
          <div className="absolute bottom-3 inset-x-3 translate-y-12 opacity-0 pointer-events-none group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out z-20">
            <button
              onClick={handleQuickAdd}
              className="w-full py-2.5 px-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-sans font-medium rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{labelAddToCart}</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Details Section (Sentence Case) */}
      <Link href={`/products/${product.slug}`} className="p-4 sm:p-5 flex flex-col flex-1 justify-between text-left">
        <div>
          <h3 className="font-serif text-sm sm:text-base font-normal text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2 leading-snug mb-2">
            {product.title}
          </h3>
        </div>

        {/* Price Display */}
        <div className="flex items-baseline gap-2 pt-2 border-t border-stone-100 mt-2">
          {hasDiscount ? (
            <>
              <span className="font-serif text-base sm:text-lg font-semibold text-[var(--color-secondary)]">
                {activeCurrency} {product.salePrice?.toLocaleString()}
              </span>
              <span className="text-xs line-through text-stone-400 font-sans">
                {activeCurrency} {(product.price || 0).toLocaleString()}
              </span>
            </>
          ) : (
            <span className="font-serif text-base sm:text-lg font-medium text-[var(--color-primary)]">
              {activeCurrency} {(product.price || 0).toLocaleString()}
            </span>
          )}
        </div>
      </Link>
    </div>
  )
}
