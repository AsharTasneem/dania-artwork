'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getLinkHref } from '@/lib/get-link-href'

interface CategoryGridProps {
  data: {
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
      (typeof item?.category === 'object' && item?.category !== null ? item?.category?.name || item?.category?.title : '') ||
      item?.customLabel ||
      ''
    ).trim()
    return label.length > 0
  })

  if (validItems.length === 0) return null

  return (
    <section className="py-8 md:py-14 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {validItems.map((item, index) => {
            const label = (
              item.labelOverride ||
              item.label ||
              (typeof item.category === 'object' && item.category !== null ? item.category?.name || item.category?.title : '') ||
              item.customLabel ||
              ''
            ).trim()

            // Dynamic Image resolution
            const customImgUrl = typeof item.customImage === 'object' ? item.customImage?.url : null
            const catImgUrl =
              typeof item.category === 'object' && typeof item.category?.image === 'object'
                ? item.category?.image?.url
                : null
            const fallbackImgUrl = typeof item.image === 'object' ? item.image?.url : null
            const imageUrl = customImgUrl || catImgUrl || fallbackImgUrl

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
                ? `/category/${item.category.slug}`
                : item.customUrl || '/shop'

            const isNewTab = Boolean(item.newTab || item.cta?.newTab)
            const target = isNewTab ? '_blank' : undefined
            const rel = isNewTab ? 'noopener noreferrer' : undefined

            return (
              <Link
                key={item.id || index}
                href={linkHref}
                target={target}
                rel={rel}
                className="group relative h-72 sm:h-80 md:h-92 w-full overflow-hidden rounded-2xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] shadow-xs transition-all duration-300 hover:shadow-lg flex items-center justify-center"
              >
                {/* Background Lifestyle Image */}
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f2eee9] via-[#e8e2d8] to-[#ded6c9] group-hover:scale-105 transition-transform duration-700" />
                )}

                {/* Ambient Soft Dark Vignette on Hover */}
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-300" />

                {/* Centered Floating White Pill Label (Dynamic CMS content) */}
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
