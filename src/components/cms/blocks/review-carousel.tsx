'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { asArray, hasText, withContent } from '@/lib/cms'

// Whole number from 0 to 5, whatever the editor typed (repeat() throws on a negative count)
const clampRating = (value: unknown) => Math.min(5, Math.max(0, Math.round(Number(value) || 0)))

const Stars = ({ rating = 5 }: { rating?: number }) => {
  const stars = clampRating(rating)
  return (
    <span role="img" aria-label={`${stars} / 5`} className="text-xs tracking-[0.2em] text-[var(--color-text-primary)]">
      {'★'.repeat(stars)}
      <span className="text-[var(--color-border-strong)]">{'★'.repeat(5 - stars)}</span>
    </span>
  )
}

export function ReviewCarousel({ data }: { data: any }) {
  const [paused, setPaused] = useState(false)
  const reviews = withContent(data?.reviews, ['quote'])
  if (reviews.length === 0) return null

  // Repeat short lists so the loop has no gap, then double for the seamless scroll
  const base = reviews.length < 4 ? [...reviews, ...reviews] : reviews
  const loop = [...base, ...base]

  return (
    <section className="editorial-section">
      <div className="editorial-container flex flex-col gap-5 lg:flex-row">
        <div className="flex shrink-0 flex-col rounded-[14px] bg-[var(--color-surface-overlay)] px-[42px] py-10 lg:h-[350px] lg:w-[380px]">
          {asArray(data.avatars).some((a: any) => a?.url) && (
            <div className="mb-5 flex -space-x-2.5">
              {asArray(data.avatars).map((avatar: any, i: number) =>
                avatar?.url ? (
                  <span key={i} className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[var(--color-surface-overlay)]">
                    <Image src={avatar.url} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                ) : null,
              )}
            </div>
          )}
          {data.title && <h2 className="font-serif text-[2.5rem] italic leading-[1.05]">{data.title}</h2>}
          {data.description && <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--color-text-secondary)]">{data.description}</p>}
          {data.ratingText && <p className="mt-6 text-[0.8125rem] text-[var(--color-text-secondary)] lg:mt-auto">{data.ratingText}</p>}
        </div>

        <div className="marquee relative min-w-0 flex-1 overflow-hidden rounded-[14px]" data-paused={paused}>
          <ul className="marquee-track">
            {loop.map((review, i) => (
              <li key={i} aria-hidden={i >= reviews.length} className="mr-5 flex h-[350px] w-[300px] shrink-0 flex-col rounded-[14px] bg-[var(--color-surface-subtle)] px-[38px] py-9 sm:w-[400px]">
                <Stars rating={review.rating ?? 5} />
                <blockquote className="mt-10 text-base leading-relaxed">{review.quote}</blockquote>
                {review.author && <p className="mt-auto text-sm">{review.author}</p>}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="absolute bottom-4 right-4 flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-lg bg-white/90"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            {hasText(paused ? data.playLabel : data.pauseLabel) && <span className="sr-only">{paused ? data.playLabel : data.pauseLabel}</span>}
          </button>
        </div>
      </div>
    </section>
  )
}
