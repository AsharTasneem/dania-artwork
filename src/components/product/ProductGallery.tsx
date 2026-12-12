'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

interface GalleryImage {
  image?: { url?: string | null; alt?: string | null } | string | null
}

export function ProductGallery({ images = [], productTitle }: { images?: GalleryImage[] | null; productTitle: string }) {
  const [selected, setSelected] = useState(0)
  const settings = useStoreSettings()

  const list = (images || [])
    .map((row, i) => {
      const img = row?.image
      return typeof img === 'object' && img?.url ? { url: img.url, alt: img.alt || `${productTitle} ${i + 1}` } : null
    })
    .filter(Boolean) as Array<{ url: string; alt: string }>
  const active = list[selected] || list[0]

  return (
    <div className="flex flex-col gap-3 md:flex-row">
      {list.length > 1 && (
        <div className="order-2 flex shrink-0 gap-2.5 overflow-x-auto md:order-1 md:w-[78px] md:flex-col md:overflow-visible">
          {list.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={img.alt}
              aria-pressed={i === selected}
              className={`relative aspect-[4/5] w-[78px] shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-colors ${
                i === selected ? 'border-[var(--color-primary)]' : 'border-transparent'
              }`}
            >
              <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="relative order-1 aspect-[4/5] min-w-0 flex-1 overflow-hidden rounded-xl bg-[var(--color-surface-subtle)] md:order-2">
        {active ? (
          <Image key={active.url} src={active.url} alt={active.alt} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center font-serif italic text-[var(--color-text-muted)]">
            {settings?.labelImagePlaceholder}
          </span>
        )}
      </div>
    </div>
  )
}
