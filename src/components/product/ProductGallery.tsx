'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface GalleryImage {
  image?: {
    url?: string | null
    alt?: string | null
  } | string | null
}

interface ProductGalleryProps {
  images?: GalleryImage[] | null
  productTitle: string
  hasDiscount?: boolean
  isNewArrival?: boolean
  inventoryType?: 'ready_to_ship' | 'made_to_order' | null
}

export function ProductGallery({
  images = [],
  productTitle,
  hasDiscount = false,
  isNewArrival = false,
  inventoryType = 'ready_to_ship',
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const normalizedImages: Array<{ url: string; alt: string }> = []

  if (Array.isArray(images)) {
    images.forEach((imgObj, i) => {
      const img = imgObj?.image
      if (typeof img === 'object' && img?.url) {
        normalizedImages.push({
          url: img.url,
          alt: img.alt || `${productTitle} - View ${i + 1}`,
        })
      } else if (typeof img === 'string') {
        normalizedImages.push({
          url: img,
          alt: `${productTitle} - View ${i + 1}`,
        })
      }
    })
  }

  const activeImage = normalizedImages[selectedIndex] || normalizedImages[0]

  return (
    <div className="space-y-4">
      {/* Main Featured Image Container */}
      <div className="relative aspect-square w-full rounded-2xl bg-[#FAF6F0] border border-[var(--color-border-subtle)] overflow-hidden shadow-xs">
        {/* Floating Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 items-start">
          {hasDiscount && (
            <span className="px-3 py-1 text-xs font-sans font-medium text-white bg-[var(--color-secondary)] rounded-full shadow-sm">
              Sale
            </span>
          )}
          {!hasDiscount && isNewArrival && (
            <span className="px-3 py-1 text-xs font-sans font-medium text-white bg-[#687A52] rounded-full shadow-sm">
              New arrival
            </span>
          )}
          {inventoryType === 'made_to_order' && (
            <span className="px-2.5 py-1 text-xs font-sans font-medium text-stone-700 bg-white/95 backdrop-blur-xs rounded-full shadow-xs border border-stone-200/80">
              Made to order
            </span>
          )}
        </div>

        {activeImage?.url ? (
          <Image
            src={activeImage.url}
            alt={activeImage.alt || productTitle}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-all duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[var(--color-text-muted)] text-sm p-6 bg-[#FAF6F0]">
            <svg className="w-12 h-12 mb-3 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-serif italic text-stone-500">Handcrafted artisanal piece</span>
          </div>
        )}
      </div>

      {/* Thumbnails Row */}
      {normalizedImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 pt-1 scrollbar-none">
          {normalizedImages.map((img, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-[var(--color-primary)] border-transparent shadow-sm scale-102'
                    : 'border-[var(--color-border-subtle)] hover:border-stone-400 opacity-80 hover:opacity-100'
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
