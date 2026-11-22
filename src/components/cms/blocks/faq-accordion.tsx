import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { HelpCircle } from 'lucide-react'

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
    <section className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      {(title || subtitle || description) && (
        <div className="text-center mb-16">
          {subtitle && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {subtitle}
            </span>
          )}
          {title && (
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
              {title}
            </h2>
          )}
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
          {description && (
            <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-md mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      {/* FAQ Items */}
      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={faq.id || index}
            className="bg-white border border-[var(--color-border-subtle)] p-6 sm:p-8 rounded-xs shadow-xs space-y-3"
          >
            {faq.category && (
              <span className="text-[10px] uppercase font-semibold font-sans tracking-widest text-[var(--color-accent-tan)]">
                {faq.category}
              </span>
            )}
            <h3 className="font-serif text-lg text-[var(--color-text-primary)] font-medium">
              {faq.question}
            </h3>
            <div className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-sans pt-1">
              {faq.answer?.root?.children ? (
                <LexicalNodeRenderer nodes={faq.answer.root.children} />
              ) : (
                <p>{String(faq.answer || '')}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Contact Prompt */}
      <div className="mt-16 p-8 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] text-center space-y-4">
        <HelpCircle className="w-8 h-8 text-[var(--color-accent-tan)] mx-auto" />
        <h3 className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)] font-light">
          Have a unique idea or custom request?
        </h3>
        <p className="text-xs text-[var(--color-text-secondary)] max-w-md mx-auto">
          We welcome custom bespoke craft ideas, canvas portraits, and bulk wedding or event gifts.
        </p>
        <div className="pt-2">
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest inline-block shadow-sm transition-colors"
          >
            Chat with the Artisan on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
