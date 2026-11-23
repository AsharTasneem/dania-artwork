'use client'

import React, { useEffect } from 'react'

export default function StorefrontError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Storefront Route Error:', error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 bg-[var(--color-canvas-bg)]">
      <div className="max-w-md w-full bg-[var(--color-surface-card)] rounded-2xl shadow-sm border border-[var(--color-border-subtle)] p-8 text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xl">
          !
        </div>
        <h2 className="text-xl font-serif font-bold text-[var(--color-primary)] mb-2">
          Unable to load content
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] mb-6">
          We experienced an issue loading this section. Please try again or refresh the page.
        </p>
        <button
          onClick={() => reset()}
          className="btn-primary"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
