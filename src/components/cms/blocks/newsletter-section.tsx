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
    <section className="py-12 md:py-16 bg-[var(--color-surface-subtle)] border-y border-[var(--color-border-subtle)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12">
          {/* Prompt Label (Sentence Case) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h3 className="font-serif text-lg sm:text-xl font-normal text-[var(--color-text-primary)] leading-relaxed">
              {data.promptText || 'Subscribe for studio updates & exclusive craft drops'}
            </h3>
          </div>

          {/* Form Input + Action */}
          <div className="w-full lg:w-1/2 max-w-md">
            {submitted ? (
              <div className="flex items-center space-x-2 text-sm text-green-700 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you for subscribing to our studio newsletter!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.inputPlaceholder || 'Enter your email address'}
                  required
                  className="flex-1 px-5 py-3 bg-white text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)] border border-[var(--color-border-subtle)] sm:border-r-0 rounded-full sm:rounded-r-none"
                />
                <button
                  type="submit"
                  className="btn-primary rounded-full sm:rounded-l-none"
                >
                  {data.buttonLabel || 'Sign up'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
