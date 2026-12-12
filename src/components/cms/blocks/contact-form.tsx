'use client'

import React, { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export function ContactForm({ data }: { data: any }) {
  const [submitted, setSubmitted] = useState(false)
  const topics: Array<{ label: string; value: string }> = data?.topics || []
  const label = 'mb-1.5 block text-xs text-[var(--color-text-muted)]'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card-cream mt-7 px-6 py-10">
        <Check className="h-5 w-5" aria-hidden="true" />
        {data?.successTitle && <h2 className="mt-3 font-serif text-2xl italic">{data.successTitle}</h2>}
        {data?.successMessage && <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{data.successMessage}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-4">
      {topics.length > 0 && (
        <fieldset>
          {data?.topicLabel && <legend className={label}>{data.topicLabel}</legend>}
          <div className="flex flex-wrap gap-2">
            {topics.map((t, i) => (
              <label key={t.value} className="chip">
                <input type="radio" name="topic" value={t.value} defaultChecked={i === 0} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          {data?.nameLabel}
          <input type="text" required placeholder={data?.namePlaceholder || undefined} className="field mt-1.5" />
        </label>
        <label className={label}>
          {data?.emailLabel}
          <input type="email" required placeholder={data?.emailPlaceholder || undefined} className="field mt-1.5" />
        </label>
      </div>
      <label className={label}>
        {data?.phoneLabel}
        <input type="tel" placeholder={data?.phonePlaceholder || undefined} className="field mt-1.5" />
      </label>
      <label className={label}>
        {data?.messageLabel}
        <textarea required rows={6} placeholder={data?.messagePlaceholder || undefined} className="field mt-1.5 min-h-[140px] resize-y" />
      </label>

      {data?.submitButtonLabel && (
        <button type="submit" className="btn-primary">
          {data.submitButtonLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  )
}
