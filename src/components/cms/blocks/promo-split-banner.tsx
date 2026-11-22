import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BannerItem {
  tagline?: string | null
  headline: string
  buttonLabel: string
  buttonUrl: string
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
    <section className="py-8 md:py-12 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {banners.map((banner, index) => {
            const bgClass =
              banner.accentColor === 'olive'
                ? 'bg-[#7B8A64] text-white'
                : banner.accentColor === 'tan'
                ? 'bg-[#B89658] text-white'
                : 'bg-[#4A5568] text-white'

            const imageUrl = banner.image?.url

            return (
              <div
                key={index}
                className={`relative overflow-hidden min-h-[300px] sm:min-h-[360px] md:min-h-[400px] p-8 sm:p-12 flex flex-col justify-between ${bgClass} group`}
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

                {/* Banner Content */}
                <div className="relative z-10 space-y-2">
                  {banner.tagline && (
                    <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-white/90 block">
                      {banner.tagline}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl uppercase tracking-wider font-light text-white leading-tight">
                    {banner.headline}
                  </h3>
                </div>

                <div className="relative z-10 pt-6">
                  <Link
                    href={banner.buttonUrl || '#'}
                    className="px-6 py-2.5 bg-white text-stone-900 hover:bg-stone-100 text-xs font-sans font-semibold uppercase tracking-[0.2em] shadow-sm transition-all duration-300 inline-block"
                  >
                    {banner.buttonLabel || 'Shop Now'}
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
