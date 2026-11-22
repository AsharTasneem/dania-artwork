import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { HelpCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Dania Artwork',
  description: 'Find answers about our handmade paintings, crochet crafts, custom commissions, and shipping across Pakistan.',
}

export default async function FAQPage() {
  let faqs: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'faqs',
      sort: 'displayOrder',
      limit: 50,
    })
    faqs = res.docs
  } catch (error) {
    console.error('Failed to load FAQs:', error)
  }

  // Fallback default FAQs if CMS collection is not yet populated
  const defaultFaqs = [
    {
      category: 'Custom Orders & Commissions',
      question: 'How do custom painting or craft commissions work?',
      answerText:
        'You can select any "Made to Order" product and write your custom inscription directly on the product page, or contact our studio on WhatsApp (+92 300 1234567) with reference photos and custom dimensions. We will consult with you on color palettes, materials, and timeline before starting.',
    },
    {
      category: 'Custom Orders & Commissions',
      question: 'What is the estimated crafting lead time?',
      answerText:
        'Ready-to-ship creations dispatch within 1–2 business days. Bespoke paintings and intricate crochet pieces require 5 to 10 business days depending on paint drying cycles and detail intricacy.',
    },
    {
      category: 'Shipping & Delivery',
      question: 'Which courier services do you use across Pakistan?',
      answerText:
        'We ship nationally via TCS, Trax, and Leopards Courier. Every package is sealed with shock-absorbent protective bubble wrap, corner guards for canvas artwork, and rigid outer boxing.',
    },
    {
      category: 'Shipping & Delivery',
      question: 'Do you offer Cash on Delivery (COD)?',
      answerText:
        'Yes! Cash on Delivery is available across Pakistan. Our studio representative verifies each order by WhatsApp or phone call prior to courier handover.',
    },
    {
      category: 'Craft Care & Preservation',
      question: 'How should I care for canvas paintings and crochet crafts?',
      answerText:
        'Keep canvas artwork away from direct excessive moisture and intense prolonged direct sunlight. Dust gently using a dry, soft microfiber cloth or soft bristle brush. For crochet products, hand wash in lukewarm water with mild detergent and lay flat to dry in shade.',
    },
  ]

  const categories = ['All', 'Custom Orders & Commissions', 'Shipping & Delivery', 'Craft Care & Preservation', 'General']

  return (
    <div className="py-12 md:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Studio Knowledge Base
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          Frequently Asked Questions
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
        <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-md mx-auto leading-relaxed">
          Everything you need to know about our artisanal craftsmanship, custom commissions, and doorstep delivery.
        </p>
      </div>

      {/* FAQ Accordion / Listing */}
      <div className="space-y-6">
        {faqs.length > 0 ? (
          faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-[var(--color-border-subtle)] p-6 sm:p-8 rounded-xs shadow-xs space-y-3"
            >
              {faq.category && (
                <span className="text-[10px] uppercase font-semibold font-sans tracking-widest text-[var(--color-accent-tan)]">
                  {faq.category}
                </span>
              )}
              <h2 className="font-serif text-lg text-[var(--color-text-primary)] font-medium">
                {faq.question}
              </h2>
              <div className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-sans pt-1">
                {faq.answer?.root?.children ? (
                  <LexicalNodeRenderer nodes={faq.answer.root.children} />
                ) : (
                  <p>{String(faq.answer || '')}</p>
                )}
              </div>
            </div>
          ))
        ) : (
          defaultFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-[var(--color-border-subtle)] p-6 sm:p-8 rounded-xs shadow-xs space-y-3"
            >
              <span className="text-[10px] uppercase font-semibold font-sans tracking-widest text-[var(--color-accent-tan)]">
                {faq.category}
              </span>
              <h2 className="font-serif text-lg text-[var(--color-text-primary)] font-medium">
                {faq.question}
              </h2>
              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-sans pt-1">
                {faq.answerText}
              </p>
            </div>
          ))
        )}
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
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest inline-block shadow-sm transition-colors"
          >
            Chat with the Artisan on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
