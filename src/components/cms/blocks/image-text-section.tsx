import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { getLinkHref } from '@/lib/get-link-href'
import { hasText } from '@/lib/cms'

interface ImageTextSectionProps {
  data: {
    headline?: string | null
    subhead?: string | null
    content?: any
    image?: { url: string; alt?: string | null } | null
    imagePosition?: 'left' | 'right' | null
    label?: string | null
    linkType?: 'internal' | 'custom' | null
    internalDoc?: any
    url?: string | null
    newTab?: boolean | null
    cta?: any
    buttonLabel?: string | null
    buttonUrl?: string | null
  }
}

export function ImageTextSection({ data }: ImageTextSectionProps) {
  const imageUrl = data?.image?.url
  const contentChildren = Array.isArray(data?.content?.root?.children) ? data.content.root.children : undefined
  const hasBody = Boolean(contentChildren && contentChildren.length > 0)
  if (!hasText(data?.headline) && !hasBody && !imageUrl) return null

  // The schema default is image on the left
  const isLeft = data.imagePosition !== 'right'

  const linkObj = data.cta || data
  const label = [data.label, data.cta?.label, data.buttonLabel].find(hasText)?.trim() || ''
  const href = getLinkHref(linkObj) || '#'
  const isNewTab = Boolean(data.newTab || data.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  // Left-aligned editorial layout directly on canvas when no image is provided
  if (!imageUrl) {
    return (
      <section className="py-8 md:py-14">
        <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full text-left mb-8 pb-6 border-b border-[var(--color-border-subtle)]">
            {hasText(data.subhead) && (
              <span className="text-xs font-sans font-medium text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
                {data.subhead}
              </span>
            )}
            {hasText(data.headline) && (
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight">
                {data.headline}
              </h2>
            )}
          </div>

          {hasBody && (
            <div className="w-full text-stone-700 font-sans leading-relaxed space-y-6 text-sm sm:text-base text-left">
              <LexicalNodeRenderer nodes={contentChildren} />
            </div>
          )}

          {Boolean(label) && (
            <div className="pt-8 text-left">
              <Link
                href={href}
                target={target}
                rel={rel}
                className="btn-primary"
              >
                {label}
              </Link>
            </div>
          )}
        </div>
      </section>
    )
  }

  // Two-column split layout with image + editorial text
  return (
    <section className="editorial-section">
      <div className="editorial-container">
        <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 lg:gap-16`}>
          {/* Image */}
          <div className="w-full lg:w-1/2 relative h-[360px] sm:h-[440px] md:h-[500px] rounded-2xl overflow-hidden border border-[var(--color-border-subtle)] bg-stone-100">
            <Image
              src={imageUrl}
              alt={data.image?.alt || data.headline || ''}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          {/* Editorial Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start space-y-5">
            {hasText(data.subhead) && (
              <span className="section-subtitle">
                {data.subhead}
              </span>
            )}
            {hasText(data.headline) && (
              <h2 className="section-title">
                {data.headline}
              </h2>
            )}
            <div className="w-12 h-0.5 bg-[var(--color-accent)] rounded-full" />

            {hasBody && (
              <div className="prose prose-stone text-base leading-relaxed space-y-4 text-stone-700">
                <LexicalNodeRenderer nodes={contentChildren} />
              </div>
            )}

            {Boolean(label) && (
              <div className="pt-4">
                <Link
                  href={href}
                  target={target}
                  rel={rel}
                  className="btn-primary"
                >
                  {label}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
