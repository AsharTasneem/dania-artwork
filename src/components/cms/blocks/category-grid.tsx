'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import { GsapReveal } from '@/components/animation/GsapReveal'

interface CategoryGridProps {
  data: {
    title?: string | null
    subtitle?: string | null
    categories?: any[] | null
    items?: any[] | null
  }
}

export function CategoryGrid({ data }: CategoryGridProps) {
  const rawList = data?.categories || data?.items || []
  if (!rawList || !Array.isArray(rawList) || rawList.length === 0) return null

  // Filter items that have at least a label or a category assigned
  const validItems = rawList.filter((item) => {
    const label = (
      item?.labelOverride ||
      item?.label ||
      (typeof item?.category === 'object' && item?.category !== null
        ? item?.category?.name || item?.category?.title
        : '') ||
      item?.customLabel ||
      ''
    ).trim()
    return label.length > 0
  })

  if (validItems.length === 0) return null

  const sectionTitle = data?.title
  const sectionSubtitle = data?.subtitle

  return (
    <section className="py-10 md:py-16 bg-[var(--color-canvas-bg)] overflow-hidden">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <GsapReveal stagger={0.12} staggerSelector=".category-card">
          {/* Dynamic Section Header (if CMS provided) */}
          {(sectionTitle || sectionSubtitle) && (
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              {sectionSubtitle && (
                <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-secondary)] tracking-wide uppercase">
                  {sectionSubtitle}
                </span>
              )}
              {sectionTitle && (
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[var(--color-text-primary)] mt-1.5 leading-tight">
                  {sectionTitle}
                </h2>
              )}
              <div className="w-12 h-0.5 bg-[var(--color-primary)]/30 mx-auto mt-3 rounded-full" />
            </div>
          )}

          {/* Luxury 4-Card Artisanal Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {validItems.map((item, index) => {
              const label = (
                item.labelOverride ||
                item.label ||
                (typeof item.category === 'object' && item.category !== null
                  ? item.category?.name || item.category?.title
                  : '') ||
                item.customLabel ||
                ''
              ).trim()

              // Dynamic Image resolution
              const customImgUrl =
                typeof item.customImage === 'object' ? item.customImage?.url : null
              const catThumbnail =
                typeof item.category === 'object' &&
                typeof item.category?.thumbnail === 'object'
                  ? item.category?.thumbnail?.url
                  : null
              const catCover =
                typeof item.category === 'object' &&
                typeof item.category?.coverImage === 'object'
                  ? item.category?.coverImage?.url
                  : null
              const catImgUrl =
                typeof item.category === 'object' && typeof item.category?.image === 'object'
                  ? item.category?.image?.url
                  : null
              const fallbackImgUrl = typeof item.image === 'object' ? item.image?.url : null
              const imageUrl = customImgUrl || catThumbnail || catCover || catImgUrl || fallbackImgUrl

              const imageAlt =
                (typeof item.customImage === 'object' ? item.customImage?.alt : null) ||
                (typeof item.category === 'object' && typeof item.category?.image === 'object'
                  ? item.category?.image?.alt
                  : null) ||
                label

              // Dynamic Link resolution
              const cmsHref = getLinkHref(item.cta || item)
              const linkHref =
                cmsHref && cmsHref !== '#'
                  ? cmsHref
                  : typeof item.category === 'object' && item.category?.slug
                  ? `/shop?category=${item.category.slug}`
                  : item.customUrl || '/shop'

              const isNewTab = Boolean(item.newTab || item.cta?.newTab)
              const target = isNewTab ? '_blank' : undefined
              const rel = isNewTab ? 'noopener noreferrer' : undefined

              // Dynamic CTA label if set in CMS
              const ctaLabel = (item.cta?.label || item.label || '').trim()
              const displayAction = ctaLabel

              const paddedIndex = String(index + 1).padStart(2, '0')

              return (
                <Link
                  key={item.id || index}
                  href={linkHref}
                  target={target}
                  rel={rel}
                  className="category-card group relative h-80 sm:h-96 md:h-[410px] w-full overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-[var(--color-primary)]/40 flex flex-col justify-between p-5 sm:p-6"
                >
                  {/* Background Full Cover Lifestyle Photo */}
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#f2eee9] via-[#e8e2d8] to-[#ded6c9] group-hover:scale-105 transition-transform duration-700" />
                  )}

                  {/* Multi-Stop Artisanal Ambient Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 group-hover:from-black/90 group-hover:via-black/40 transition-colors duration-500" />

                  {/* Top Floating Artisanal Index Pill */}
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="px-2.5 py-1 text-[11px] font-sans font-semibold text-stone-800 bg-white/90 backdrop-blur-md rounded-full shadow-2xs group-hover:bg-white group-hover:scale-105 transition-all">
                      {paddedIndex}
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white/80">
                      <Sparkles className="w-4 h-4 text-amber-200" />
                    </span>
                  </div>

                  {/* Bottom Content: Sentence Case Title & Animated Action Hint */}
                  <div className="relative z-10 space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white drop-shadow-sm leading-snug group-hover:translate-x-1 transition-transform duration-300">
                      {label}
                    </h3>
                    {displayAction && (
                      <div className="flex items-center gap-1.5 text-xs font-sans font-medium text-stone-200 group-hover:text-amber-200 transition-colors pt-0.5">
                        <span>{displayAction}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </GsapReveal>
      </div>
    </section>
  )
}

export const CategoryQuadGrid = CategoryGrid
