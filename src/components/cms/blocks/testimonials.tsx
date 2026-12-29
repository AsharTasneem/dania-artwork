import React from 'react'
import Image from 'next/image'
import { Star } from 'lucide-react'
import { withContent } from '@/lib/cms'

interface TestimonialItem {
  id: string
  quote: string
  author: string
  authorTitle?: string | null
  rating?: number | null
  avatar?: { url: string; alt?: string | null } | null
}

interface TestimonialsProps {
  data: {
    title?: string | null
    subtitle?: string | null
    items?: TestimonialItem[] | null
  }
}

export function TestimonialsSection({ data }: TestimonialsProps) {
  const items = withContent<TestimonialItem>(data?.items, ['quote'])
  if (items.length === 0) return null

  return (
    <section className="py-14 md:py-24 bg-[var(--color-surface-subtle)] border-y border-[var(--color-border-subtle)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          {data.subtitle && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {data.subtitle}
            </span>
          )}
          {data.title && (
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
              {data.title}
            </h2>
          )}
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const rating = Math.min(5, Math.max(0, Math.round(Number(item.rating ?? 5)) || 0))

            return (
              <div
                key={item.id || index}
                className="bg-white p-8 border border-[var(--color-border-subtle)] flex flex-col justify-between shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1 text-[var(--color-accent-tan)] mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < rating ? 'fill-current' : 'text-[var(--color-border-strong)]'}`}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm font-sans text-[var(--color-text-secondary)] italic leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-3 pt-4 border-t border-[var(--color-border-subtle)]">
                  {item.avatar?.url ? (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[var(--color-border-subtle)]">
                      <Image src={item.avatar.url} alt={item.author || ''} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[var(--color-surface-overlay)] flex items-center justify-center font-serif text-sm font-semibold text-[var(--color-text-primary)]">
                      {String(item.author || '').charAt(0)}
                    </div>
                  )}

                  <div>
                    {item.author && (
                      <h3 className="text-xs uppercase font-sans font-semibold tracking-wider text-[var(--color-text-primary)]">
                        {item.author}
                      </h3>
                    )}
                    {item.authorTitle && (
                      <span className="text-xs text-[var(--color-text-secondary)] block">
                        {item.authorTitle}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
