'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/useCartStore'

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

export function ProductCard({ product, currencySymbol = 'Rs.' }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  if (!product || !product.title || !product.slug) return null

  // Resolve primary image URL
  const firstImage = product.images?.[0]?.image
  const imageUrl = typeof firstImage === 'object' ? firstImage?.url : null
  const imageAlt = typeof firstImage === 'object' ? firstImage?.alt : product.title

  const hasDiscount = typeof product.salePrice === 'number' && product.salePrice > 0 && product.salePrice < product.price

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
    <div className="group relative bg-white border border-[var(--color-border-subtle)] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-[0_12px_30px_-8px_rgba(43,42,39,0.08)]">
      {/* Media Container with 1:1 Aspect Ratio */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--color-surface-subtle)]">
        {/* Status Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {hasDiscount && (
            <span className="px-2 py-0.5 text-[10px] uppercase font-semibold tracking-wider text-white bg-[var(--color-accent-coral)] rounded-xs">
              Sale
            </span>
          )}
          {!hasDiscount && product.isNewArrival && (
            <span className="px-2 py-0.5 text-[10px] uppercase font-semibold tracking-wider text-white bg-[var(--color-accent-olive)] rounded-xs">
              New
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
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-text-muted)] text-xs p-4 bg-stone-100/70 group-hover:bg-stone-200/60 transition-colors">
              <svg className="w-8 h-8 mb-2 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-serif italic text-stone-500">Handmade Artwork</span>
            </div>
          )}
        </Link>

        {/* Hover Slide-Up "ADD TO CART" Action Button (Reference Design) */}
        <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-20">
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-[11px] font-sans font-medium uppercase tracking-[0.15em] transition-colors shadow-md"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <Link href={`/products/${product.slug}`} className="p-4 flex flex-col items-center text-center">
        <h3 className="font-sans text-xs uppercase font-medium tracking-[0.1em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-tan)] transition-colors line-clamp-1 mb-2">
          {product.title}
        </h3>

        {/* Price Display */}
        <div className="flex items-center gap-2 text-xs">
          {hasDiscount ? (
            <>
              <span className="line-through text-stone-400">
                {currencySymbol} {product.price.toLocaleString()}
              </span>
              <span className="font-semibold text-stone-900">
                {currencySymbol} {product.salePrice?.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="font-normal text-stone-800">
              {currencySymbol} {product.price.toLocaleString()}
            </span>
          )}
        </div>
      </Link>
    </div>
  )
}
