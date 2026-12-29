'use client'

import React, { useState } from 'react'
import { CreditCard, Loader2 } from 'lucide-react'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

/** Starts (or restarts) the online payment for an order that is still waiting for one, then goes to Safepay. */
export function PayNowButton({ token }: { token: string }) {
  const settings = useStoreSettings()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pay = async () => {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/payments/safepay/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await res.json().catch(() => ({}))
      if (data.paid) {
        window.location.reload() // the payment had already gone through
        return
      }
      if (res.ok && typeof data.url === 'string' && /^https:\/\//.test(data.url)) {
        window.location.assign(data.url)
        return
      }
      setError(data.error || settings?.messagePaymentUnavailable || null)
    } catch {
      setError(settings?.messagePaymentUnavailable || null)
    }
    setBusy(false)
  }

  return (
    <div>
      {error && (
        <p role="alert" className="enter-up mb-3 rounded-lg bg-red-50 px-3.5 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button type="button" onClick={pay} disabled={busy} aria-label={settings?.labelPayNow || undefined} className="btn-primary disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <CreditCard className="h-4 w-4" aria-hidden="true" />}
        {settings?.labelPayNow && <span>{settings.labelPayNow}</span>}
      </button>
    </div>
  )
}
