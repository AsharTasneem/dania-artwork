'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getLinkHref } from '@/lib/get-link-href'
import { GsapReveal } from '@/components/animation/GsapReveal'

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
  const left = data?.bannerLeft
  const right = data?.bannerRight

  if (!left && !right) return null

  const banners = [left, right].filter(Boolean) as BannerItem[]

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        <GsapReveal stagger={0.15} staggerSelector=".promo-banner-card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {banners.map((banner, index) => {
              const bgClass =
                banner.accentColor === 'olive'
                  ? 'bg-[#687A52] text-white'
                  : banner.accentColor === 'tan'
                  ? 'bg-[var(--color-secondary)] text-white'
                  : 'bg-[var(--color-primary)] text-white'

              const imageUrl = banner.image?.url
              const linkObj = banner.cta || banner
              const label = (banner.label || banner.cta?.label || banner.buttonLabel || '').trim()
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
                        alt={banner.image?.alt || banner.headline}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-80"
                      />
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors duration-300" />
                    </>
                  )}

                  {/* Banner Content (Sentence Case) */}
                  <div className="relative z-10 space-y-2">
                    {banner.tagline && (
                      <span className="text-xs font-sans font-semibold text-white/90 tracking-wide block">
                        {banner.tagline}
                      </span>
                    )}
                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-white leading-tight">
                      {banner.headline}
                    </h3>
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
