'use client'

import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'

export interface FaqItem {
  id?: string | number
  question: string
  category?: string | null
  answer?: any
}

interface FaqAccordionClientProps {
  faqs: FaqItem[]
}

export function FaqAccordionClient({ faqs }: FaqAccordionClientProps) {
  // First item open by default for immediate context, or click to toggle
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!faqs || faqs.length === 0) return null

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <div className="border-t border-[var(--color-border-subtle)] divide-y divide-[var(--color-border-subtle)] border-b border-[var(--color-border-subtle)]">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index

        return (
          <div key={faq.id || index} className="transition-colors">
            {/* Accordion Question Trigger */}
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="w-full py-5 sm:py-6 flex items-start sm:items-center justify-between text-left gap-6 group cursor-pointer focus:outline-hidden"
            >
              <div className="space-y-1 flex-1 pr-2">
                {faq.category && (
                  <span className="text-[10px] uppercase font-semibold font-sans tracking-widest text-[var(--color-secondary)] block">
                    {faq.category}
                  </span>
                )}
                <span className="font-serif text-lg sm:text-xl font-normal text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors leading-snug block">
                  {faq.question}
                </span>
              </div>

              {/* Minimalist Plus / Minus Accordion Indicator */}
              <div
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white rotate-45'
                    : 'border-[var(--color-border-strong)] text-[var(--color-text-secondary)] group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-primary)]'
                }`}
              >
                <Plus className="w-4 h-4" />
              </div>
            </button>

            {/* Accordion Answer (Appears underneath when clicked) */}
            {isOpen && (
              <div className="pb-6 pt-1 pr-8 sm:pr-12 text-sm text-[var(--color-text-secondary)] font-sans leading-relaxed space-y-3">
                {faq.answer?.root?.children ? (
                  <LexicalNodeRenderer nodes={faq.answer.root.children} />
                ) : (
                  <p>{String(faq.answer || '')}</p>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
