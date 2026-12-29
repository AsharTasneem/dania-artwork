'use client'

import React, { useEffect } from 'react'
import { RotateCcw } from 'lucide-react'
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

  // A missing script file (after a rebuild or deploy) cannot be fetched by re-rendering; a reload can
  const isChunkError = error?.name === 'ChunkLoadError' || /Loading chunk .* failed|Failed to fetch dynamically imported module/i.test(error?.message || '')

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 bg-[var(--color-canvas-bg)]">
      <div className="max-w-md w-full bg-[var(--color-surface-card)] rounded-lg border border-[var(--color-border-subtle)] p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-medium text-xl">
          !
        </div>
        {settings?.labelErrorHeading && (
          <h2 className="text-xl font-serif font-medium text-[var(--color-primary)] mb-2">
            {settings.labelErrorHeading}
          </h2>
        )}
        {settings?.labelErrorDescription && (
          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            {settings.labelErrorDescription}
          </p>
        )}
        {/* Always keep a way to retry, even if the label is missing: fall back to an icon */}
        <button
          onClick={() => (isChunkError ? window.location.reload() : reset())}
          aria-label={settings?.labelTryAgain || undefined}
          className="btn-primary"
        >
          {settings?.labelTryAgain || <RotateCcw className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
