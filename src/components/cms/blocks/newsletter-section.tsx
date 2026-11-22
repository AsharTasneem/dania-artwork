'use client'

import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

interface NewsletterSectionProps {
  data: {
    promptText?: string | null
    inputPlaceholder?: string | null
    buttonLabel?: string | null
  }
}

export function NewsletterBar({ data }: NewsletterSectionProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!data?.promptText) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="py-12 md:py-16 bg-white border-y border-[var(--color-border-subtle)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
          {/* Prompt Label (Reference Design) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h3 className="font-sans text-xs sm:text-sm uppercase tracking-[0.15em] font-medium text-[var(--color-text-primary)] leading-relaxed">
              {data.promptText}
            </h3>
          </div>

          {/* Form Input + Action (Reference Design) */}
          <div className="w-full lg:w-1/2 max-w-md">
            {submitted ? (
              <div className="flex items-center space-x-2 text-xs text-green-700 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you for subscribing to our studio newsletter!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.inputPlaceholder || 'EMAIL ADDRESS'}
                  required
                  className="flex-1 px-4 py-3 bg-[var(--color-surface-overlay)] text-xs uppercase tracking-wider text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-accent-tan)] border border-transparent sm:border-r-0"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest transition-colors shrink-0"
                >
                  {data.buttonLabel || 'SIGN UP'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
