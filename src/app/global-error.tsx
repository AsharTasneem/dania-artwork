'use client'

import React, { useEffect } from 'react'

// This page replaces the whole layout, so it cannot use the CMS or the site's stylesheet.
// It is the one place with fixed English text and inline colours (the design's cream, ink and dark button).
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global Application Error:', error)
  }, [error])

  // After a deploy or a dev rebuild the page can ask for a file that no longer exists; trying again cannot fetch it, a reload can
  const isChunkError = error?.name === 'ChunkLoadError' || /Loading chunk .* failed|Failed to fetch dynamically imported module/i.test(error?.message || '')

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          background: '#f6f2ec',
          color: '#241d1a',
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        <div style={{ maxWidth: 420, width: '100%', background: '#fff', borderRadius: 14, border: '1px solid rgba(36,29,26,0.12)', padding: 32, textAlign: 'center' }}>
          <h2 style={{ fontSize: 22, margin: '0 0 8px', fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 400 }}>Something went wrong</h2>
          <p style={{ fontSize: 14, margin: '0 0 24px', color: 'rgba(36,29,26,0.64)' }}>An unexpected error occurred while loading this page.</p>
          <button
            onClick={() => (isChunkError ? window.location.reload() : reset())}
            style={{ cursor: 'pointer', border: 0, borderRadius: 8, background: '#2f2521', color: '#fff', padding: '12px 24px', fontSize: 14 }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
