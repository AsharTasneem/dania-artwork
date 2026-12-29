'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getLinkHref } from '@/lib/get-link-href'
import { GsapReveal } from '@/components/animation/GsapReveal'
import { hasText, withContent } from '@/lib/cms'

interface BannerItem {
  tagline?: string | null
  headline: string
  label?: string | null
  linkType?: 'internal' | 'custom' | null
  internalDoc?: any
  url?: string | null
  newTab?: boolean | null
  cta?: any
  buttonLabel?: string | null
  buttonUrl?: string | null
  image?: { url: string; alt?: string | null } | null
  accentColor?: 'olive' | 'neutral' | 'tan' | null
}

interface PromoSplitBannersProps {
  data: {
    bannerLeft?: BannerItem | null
    bannerRight?: BannerItem | null
  }
}

export function PromoSplitBanners({ data }: PromoSplitBannersProps) {
  // An empty group in the admin arrives as an object with no content, so check for real content
  const banners = withContent<BannerItem>([data?.bannerLeft, data?.bannerRight], ['headline', 'image'])
  if (banners.length === 0) return null

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        <GsapReveal stagger={0.15} staggerSelector=".promo-banner-card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {banners.map((banner, index) => {
              const bgClass =
                banner.accentColor === 'olive'
                  ? 'bg-[var(--color-surface-subtle)] text-[var(--color-text-primary)]'
                  : banner.accentColor === 'tan'
                  ? 'bg-[var(--color-surface-overlay)] text-[var(--color-text-primary)]'
                  : 'bg-[var(--color-dark)] text-white'

              const imageUrl = banner.image?.url
              // With a photo the text sits on the dark overlay; without one it follows the panel colour
              const textClass = imageUrl ? 'text-white' : 'text-inherit'
              const linkObj = banner.cta || banner
              const label = String(banner.label || banner.cta?.label || banner.buttonLabel || '').trim()
              const href = getLinkHref(linkObj) || '#'
              const isNewTab = Boolean(banner.newTab || banner.cta?.newTab)
              const target = isNewTab ? '_blank' : undefined
              const rel = isNewTab ? 'noopener noreferrer' : undefined

              return (
                <div
                  key={index}
                  className={`promo-banner-card relative overflow-hidden min-h-[300px] sm:min-h-[360px] md:min-h-[390px] p-8 sm:p-12 flex flex-col justify-between rounded-2xl ${bgClass} group shadow-sm transition-all duration-300 hover:shadow-xl`}
                >
                  {/* Background Image with Overlay */}
                  {imageUrl && (
                    <>
                      <Image
                        src={imageUrl}
                        alt={banner.image?.alt || banner.headline || ''}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-80"
                      />
                      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors duration-300" />
                    </>
                  )}

                  {/* Banner Content (Sentence Case) */}
                  <div className="relative z-10 space-y-2">
                    {hasText(banner.tagline) && (
                      <span className={`text-xs font-sans font-semibold tracking-wide block ${imageUrl ? 'text-white/90' : 'text-inherit opacity-80'}`}>
                        {banner.tagline}
                      </span>
                    )}
                    {hasText(banner.headline) && (
                      <h3 className={`font-serif text-2xl sm:text-3xl md:text-4xl font-normal leading-tight ${textClass}`}>
                        {banner.headline}
                      </h3>
                    )}
                  </div>

                  {Boolean(label) && (
                    <div className="relative z-10 pt-6">
                      <Link
                        href={href}
                        target={target}
                        rel={rel}
                        className="btn-secondary bg-white text-[var(--color-text-primary)] hover:bg-stone-100 border-none"
                      >
                        {label}
                      </Link>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </GsapReveal>
      </div>
    </section>
  )
}
