import React from 'react'
import Image from 'next/image'
import { Instagram } from 'lucide-react'
import { asArray, hasText } from '@/lib/cms'

// Only web addresses; anything else (for example "javascript:") is dropped
const safeUrl = (url: unknown) => (typeof url === 'string' && /^https?:\/\//i.test(url.trim()) ? url.trim() : null)

interface InstagramPhotoItem {
  image?: { url: string; alt?: string | null } | null
  postUrl?: string | null
}

interface InstagramSectionProps {
  data: {
    tagline?: string | null
    headline?: string | null
    instagramUrl?: string | null
    photos?: InstagramPhotoItem[] | null
  }
}

export function InstagramCommunity({ data }: InstagramSectionProps) {
  // Only photos that actually have an uploaded image
  const photos = asArray<InstagramPhotoItem>(data?.photos).filter((p) => p?.image?.url)
  if (photos.length === 0) return null
  const profileUrl = safeUrl(data?.instagramUrl)

  return (
    <section className="py-12 md:py-20 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading (Reference Design) */}
        <div className="text-center mb-8 md:mb-12">
          {hasText(data.tagline) && (
            <span className="text-[11px] uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-text-secondary)] block mb-1">
              {data.tagline}
            </span>
          )}
          {hasText(data.headline) && (
            <h2 className="font-sans text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-[var(--color-text-primary)]">
              {profileUrl ? (
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent-tan)] transition-colors"
                >
                  {data.headline}
                </a>
              ) : (
                data.headline
              )}
            </h2>
          )}
        </div>

        {/* 5-Column x 2-Row Lifestyle Photo Grid (Reference Design) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
          {photos.map((item, index) => {
            const imageUrl = item.image?.url as string
            const href = safeUrl(item.postUrl) || profileUrl
            const name = [item.image?.alt, data.headline].find(hasText)

            return (
              <a
                key={index}
                href={href || '#'}
                target={href ? '_blank' : undefined}
                rel={href ? 'noopener noreferrer' : undefined}
                aria-label={name || undefined}
                className="group relative aspect-square w-full overflow-hidden bg-stone-100 block"
              >
                <Image
                  src={imageUrl}
                  alt={item.image?.alt || ''}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Dark Hover Overlay with Centered Instagram Icon (Reference Design) */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-stone-900 shadow-md">
                    <Instagram className="w-5 h-5" />
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
