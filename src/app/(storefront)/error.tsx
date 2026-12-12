'use client'

import React, { useEffect } from 'react'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

export default function StorefrontError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const settings = useStoreSettings()

  useEffect(() => {
    console.error('Storefront Route Error:', error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 bg-[var(--color-canvas-bg)]">
      <div className="max-w-md w-full bg-[var(--color-surface-card)] rounded-lg border border-[var(--color-border-subtle)] p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-medium text-xl">
          !
        </div>
        <h2 className="text-xl font-serif font-medium text-[var(--color-primary)] mb-2">
          {settings?.labelErrorHeading}
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] mb-6">
          {settings?.labelErrorDescription}
        </p>
        <button
          onClick={() => reset()}
          className="btn-primary"
        >
          {settings?.labelTryAgain}
        </button>
      </div>
    </div>
  )
}
