import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface CategoryQuadItem {
  category?: {
    id: string
    name: string
    slug: string
    thumbnail?: { url: string; alt?: string | null } | null
  } | null
  labelOverride?: string | null
  customImage?: { url: string; alt?: string | null } | null
}

interface CategoryGridProps {
  data: {
    categories?: CategoryQuadItem[] | null
  }
}

export function CategoryQuadGrid({ data }: CategoryGridProps) {
  const items = data?.categories || []
  if (!items || items.length === 0) return null

  return (
    <section className="py-10 md:py-16 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, index) => {
            const cat = item.category
            const label = item.labelOverride || cat?.name || 'Handmade Creations'
            const linkHref = cat?.slug ? `/category/${cat.slug}` : '/shop'
            const imageUrl = item.customImage?.url || cat?.thumbnail?.url
            const imageAlt = item.customImage?.alt || cat?.thumbnail?.alt || label

            return (
              <Link
                key={cat?.id || index}
                href={linkHref}
                className="group relative h-72 sm:h-80 md:h-96 w-full overflow-hidden bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] shadow-xs transition-shadow duration-300 hover:shadow-lg flex items-center justify-center"
              >
                {/* Background Lifestyle Image */}
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2eee9] via-[#e8e2d8] to-[#ded6c9] group-hover:scale-105 transition-transform duration-700" />
                )}

                {/* Ambient Soft Dark Vignette on Hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Centered Floating White Pill Label (Reference Design) */}
                <div className="relative z-10 px-8 py-3 bg-white/95 backdrop-blur-xs text-[var(--color-text-primary)] text-xs font-sans font-semibold uppercase tracking-[0.2em] shadow-sm transition-all duration-300 group-hover:bg-white group-hover:scale-105 border border-stone-200/50">
                  {label}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
