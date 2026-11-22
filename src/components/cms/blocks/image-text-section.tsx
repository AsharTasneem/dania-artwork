import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'

interface ImageTextSectionProps {
  data: {
    headline?: string | null
    subhead?: string | null
    content?: any
    image?: { url: string; alt?: string | null } | null
    imagePosition?: 'left' | 'right' | null
    buttonLabel?: string | null
    buttonUrl?: string | null
  }
}

export function ImageTextSection({ data }: ImageTextSectionProps) {
  // If there is neither a headline nor content nor image, do not render
  if (!data?.headline && !data?.content && !data?.image?.url) return null

  const isLeft = data.imagePosition === 'left'
  const imageUrl = data.image?.url
  const contentChildren = data.content?.root?.children

  // If no image is provided, render as a centered, clean editorial story section
  if (!imageUrl) {
    return (
      <section className="py-12 md:py-20 bg-[var(--color-canvas-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            {data.subhead && (
              <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
                {data.subhead}
              </span>
            )}
            {data.headline && (
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)] leading-tight">
                {data.headline}
              </h1>
            )}
            <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
          </div>

          {contentChildren && contentChildren.length > 0 && (
            <div className="prose prose-stone mx-auto text-sm leading-relaxed space-y-4 text-stone-700">
              <LexicalNodeRenderer nodes={contentChildren} />
            </div>
          )}

          {data.buttonLabel && data.buttonUrl && (
            <div className="pt-8 text-center">
              <Link
                href={data.buttonUrl}
                className="px-8 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-[0.2em] transition-all duration-300 hover:scale-102 inline-block shadow-sm"
              >
                {data.buttonLabel}
              </Link>
            </div>
          )}
        </div>
      </section>
    )
  }

  // Two-column split layout with image + editorial text
  return (
    <section className="py-14 md:py-24 bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}>
          {/* Image */}
          <div className="w-full lg:w-1/2 relative h-[380px] sm:h-[460px] md:h-[520px] bg-stone-100 overflow-hidden border border-[var(--color-border-subtle)]">
            <Image
              src={imageUrl}
              alt={data.image?.alt || data.headline || ''}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Editorial Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start space-y-6">
            {data.subhead && (
              <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)]">
                {data.subhead}
              </span>
            )}
            {data.headline && (
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)] leading-tight">
                {data.headline}
              </h2>
            )}
            <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)]" />

            {contentChildren && contentChildren.length > 0 && (
              <div className="prose prose-stone text-sm leading-relaxed space-y-4 text-stone-700">
                <LexicalNodeRenderer nodes={contentChildren} />
              </div>
            )}

            {data.buttonLabel && data.buttonUrl && (
              <div className="pt-4">
                <Link
                  href={data.buttonUrl}
                  className="px-8 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-[0.2em] transition-all duration-300 hover:scale-102 inline-block shadow-sm"
                >
                  {data.buttonLabel}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
