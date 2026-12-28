import React from 'react'
import { FaqAccordionClient } from '@/components/cms/blocks/FaqAccordionClient'
import { withContent } from '@/lib/cms'

interface FaqAccordionProps {
  data: {
    title?: string | null
    description?: string | null
    faqs?: Array<{
      title?: string | null
      description?: string | null
      [key: string]: any
    }> | null
  }
}

export function FaqAccordion({ data }: FaqAccordionProps) {
  // Strict No-Fallback: only entries that have a question are shown, and nothing renders if there are none
  const faqs = withContent(data?.faqs, ['title', 'question'])
  if (faqs.length === 0) return null

  const title = data?.title
  const description = data?.description

  return (
    <div className="w-full text-left mb-16">
      {/* Left-Aligned Full-Width Editorial Header */}
      {(title || description) && (
        <header className="w-full text-left pb-6 border-b border-[var(--color-border-subtle)]">
          {title && (
            <h1 className="page-title mb-3">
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
