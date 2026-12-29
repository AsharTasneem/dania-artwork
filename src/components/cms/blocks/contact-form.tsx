'use client'

import React, { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { withContent } from '@/lib/cms'

export function ContactForm({ data }: { data: any }) {
  const settings = useStoreSettings()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const topics = withContent<{ label: string; value: string }>(data?.topics, ['label'])
  const label = 'mb-1.5 block text-xs text-[var(--color-text-muted)]'

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    setError(null)
    setFailed(false)
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      })
      if (res.ok) {
        setStatus('sent')
        return
      }
      const body = await res.json().catch(() => null)
      setError(body?.error || settings?.messageContactError || null)
    } catch {
      setError(settings?.messageContactError || null)
    }
    setFailed(true)
    setStatus('idle')
  }

  if (status === 'sent') {
    return (
      <div className="card-cream enter-up mt-7 px-6 py-10" role="status">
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
              <label key={t.value ?? t.label} className="chip">
                <input type="radio" name="topic" value={t.label} defaultChecked={i === 0} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          {data?.nameLabel && <span>{data.nameLabel}</span>}
          <input type="text" name="name" required maxLength={100} autoComplete="name" placeholder={data?.namePlaceholder || undefined} aria-label={!data?.nameLabel ? data?.namePlaceholder || undefined : undefined} className="field mt-1.5" />
        </label>
        <label className={label}>
          {data?.emailLabel && <span>{data.emailLabel}</span>}
          <input type="email" name="email" required maxLength={200} autoComplete="email" placeholder={data?.emailPlaceholder || undefined} aria-label={!data?.emailLabel ? data?.emailPlaceholder || undefined : undefined} className="field mt-1.5" />
        </label>
      </div>
      <label className={label}>
        {data?.phoneLabel && <span>{data.phoneLabel}</span>}
        <input type="tel" name="phone" maxLength={40} autoComplete="tel" placeholder={data?.phonePlaceholder || undefined} aria-label={!data?.phoneLabel ? data?.phonePlaceholder || undefined : undefined} className="field mt-1.5" />
      </label>
      <label className={label}>
        {data?.messageLabel && <span>{data.messageLabel}</span>}
        <textarea name="message" required maxLength={3000} rows={6} placeholder={data?.messagePlaceholder || undefined} aria-label={!data?.messageLabel ? data?.messagePlaceholder || undefined : undefined} className="field mt-1.5 min-h-[140px] resize-y" />
      </label>

      {/* Spam trap: hidden from people, tempting to bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0" />

      {failed && error && (
        <p role="alert" key={error} className="enter-up rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {data?.submitButtonLabel && (
        <button type="submit" disabled={status === 'sending'} className="btn-primary">
          {status === 'sending' ? settings?.labelSending : data.submitButtonLabel}
          {status === 'sending' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ArrowRight className="h-3.5 w-3.5" />}
        </button>
      )}
    </form>
  )
}
