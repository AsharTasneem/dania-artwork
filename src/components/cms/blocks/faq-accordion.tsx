import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { FaqAccordionClient } from '@/components/cms/blocks/FaqAccordionClient'

interface FaqAccordionProps {
  data: {
    title?: string | null
    subtitle?: string | null
    description?: string | null
    supportWhatsapp?: string | null
  }
}

export async function FaqAccordion({ data }: FaqAccordionProps) {
  let faqs: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'faqs',
      sort: 'displayOrder',
      limit: 50,
      depth: 1,
    })
    faqs = res.docs
  } catch (error) {
    console.error('Failed to load FAQs for accordion block:', error)
  }

  // Strict No-Fallback: If no FAQs in CMS, do not render dummy entries
  if (!faqs || faqs.length === 0) return null

  const title = data?.title
  const subtitle = data?.subtitle
  const description = data?.description

  return (
    <div className="w-full text-left mb-16">
      {/* Left-Aligned Full-Width Editorial Header (Spacing matches shipping policy exactly) */}
      {(title || subtitle || description) && (
        <header className="w-full text-left pb-6 border-b border-[var(--color-border-subtle)]">
          {subtitle && (
            <span className="text-xs font-sans font-medium text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
              {subtitle}
            </span>
          )}
          {title && (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight mb-3">
              {title}
            </h1>
          )}
          {description && (
            <p className="text-sm text-[var(--color-text-secondary)] font-sans leading-relaxed">
              {description}
            </p>
          )}
        </header>
      )}

      {/* Interactive Accordion Rows: Begins directly under the single header divider */}
      <div className="w-full text-left">
        <FaqAccordionClient faqs={faqs} />
      </div>
    </div>
  )
}
