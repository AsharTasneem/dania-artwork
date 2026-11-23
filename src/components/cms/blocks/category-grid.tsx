import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface QuadItem {
  image?: { url: string; alt?: string | null } | null
  customLabel?: string | null
  categoryRef?: {
    id: string | number
    title: string
    slug: string
  } | null
  customUrl?: string | null
}

interface CategoryGridProps {
  data: {
    items?: QuadItem[] | null
  }
}

export function CategoryGrid({ data }: CategoryGridProps) {
  const items = data?.items || []

  if (!items || items.length === 0) return null

  return (
    <section className="py-8 md:py-14 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, index) => {
            const imageUrl = item.image?.url
            const imageAlt = item.image?.alt || item.customLabel || item.categoryRef?.title || 'Craft Category'
            const label = item.customLabel || item.categoryRef?.title || 'Artisanal Collection'
            const linkHref = item.customUrl || (item.categoryRef?.slug ? `/category/${item.categoryRef.slug}` : '/shop')

            return (
              <Link
                key={index}
                href={linkHref}
                className="group relative h-72 sm:h-80 md:h-92 w-full overflow-hidden rounded-2xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] shadow-xs transition-all duration-300 hover:shadow-lg flex items-center justify-center"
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
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-300" />

                {/* Centered Floating White Pill Label (Sentence Case) */}
                <div className="relative z-10 px-6 py-2.5 bg-white/95 backdrop-blur-xs text-[var(--color-text-primary)] text-xs font-sans font-semibold rounded-full shadow-sm transition-all duration-300 group-hover:bg-white group-hover:scale-105 border border-stone-200/50">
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

export const CategoryQuadGrid = CategoryGrid

