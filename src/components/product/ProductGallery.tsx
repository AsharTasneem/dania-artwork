'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { asArray } from '@/lib/cms'

interface GalleryImage {
  image?: { url?: string | null; alt?: string | null } | string | null
}

export function ProductGallery({ images = [], productTitle }: { images?: GalleryImage[] | null; productTitle: string }) {
  const [selected, setSelected] = useState(0)
  const settings = useStoreSettings()

  const list = asArray<GalleryImage>(images)
    .map((row, i) => {
      const img = row?.image
      return typeof img === 'object' && img?.url ? { url: img.url, alt: img.alt || `${productTitle} ${i + 1}` } : null
    })
    .filter(Boolean) as Array<{ url: string; alt: string }>
  const activeIndex = list[selected] ? selected : 0
  const active = list[activeIndex]

  return (
    <div className="enter-up enter-d1 flex flex-col gap-3 md:flex-row">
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
        {list.length > 0 ? (
          // Every image sits in the stack, so they are already loaded and the change is a smooth crossfade
          list.map((img, i) => (
            <Image
              key={i}
              src={img.url}
              alt={img.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 45vw"
              aria-hidden={i !== activeIndex}
              className={`object-cover transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                i === activeIndex ? 'scale-100 opacity-100' : 'pointer-events-none scale-[1.03] opacity-0'
              }`}
            />
          ))
        ) : (
          settings?.labelImagePlaceholder ? (
            <span className="flex h-full items-center justify-center font-serif italic text-[var(--color-text-muted)]">
              {settings.labelImagePlaceholder}
            </span>
          ) : null
        )}
      </div>
    </div>
  )
}
