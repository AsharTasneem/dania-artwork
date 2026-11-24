import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { FaqAccordionClient } from '@/components/cms/blocks/FaqAccordionClient'
import { MessageCircle } from 'lucide-react'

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
  const whatsapp = data?.supportWhatsapp?.replace(/[^0-9]/g, '') || '923001234567'

  return (
    <section className="py-8 md:py-14">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Full-Width Editorial Header */}
        {(title || subtitle || description) && (
          <header className="w-full text-left mb-10 pb-6 border-b border-[var(--color-border-subtle)]">
            {subtitle && (
              <span className="text-xs font-sans font-medium text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight mb-3">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm text-[var(--color-text-secondary)] font-sans leading-relaxed">
                {description}
              </p>
            )}
          </header>
        )}

        {/* Interactive Accordion Rows (Full-width editorial list with dividing lines, NO boxes) */}
        <div className="w-full text-left">
          <FaqAccordionClient faqs={faqs} />
        </div>

        {/* Understated Help Prompt (Full-width) */}
        <div className="mt-14 pt-8 border-t border-[var(--color-border-subtle)] w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm font-sans text-[var(--color-text-secondary)]">
          <p>
            Have a custom idea or question not answered here? Reach out to Dania directly on WhatsApp.
          </p>
          <a
            href={`https://wa.me/${whatsapp}?text=Hi%20Dania!%20I%20have%20a%20question%20about%20your%20handmade%20creations.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--color-primary)] font-semibold hover:underline shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp (+{whatsapp})</span>
          </a>
        </div>
      </div>
    </section>
  )
}
