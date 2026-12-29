'use client'

import React, { useEffect, useState } from 'react'

/** Small photo of the product for the admin Products list (first image of the gallery). */
export default function ProductThumbCell({ rowData }: { rowData?: any }) {
  const first = Array.isArray(rowData?.images) ? rowData.images[0]?.image : null
  const direct = first && typeof first === 'object' ? first.filename : null
  const id = first && typeof first !== 'object' ? first : null
  const [fetched, setFetched] = useState<string | null>(null)

  useEffect(() => {
    if (direct || !id) return
    let cancelled = false
    fetch(`/api/media/${id}?depth=0`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (!cancelled && m?.filename) setFetched(m.filename)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [direct, id])

  const filename = direct || fetched
  const box: React.CSSProperties = { width: 44, height: 44, borderRadius: 6, background: 'var(--theme-elevation-100)', overflow: 'hidden' }
  const picture = filename ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/api/media/file/${encodeURIComponent(filename)}`} alt="" style={{ ...box, objectFit: 'cover', display: 'block' }} />
  ) : (
    <div style={box} />
  )
  // The photo opens the product too, like the title does
  return rowData?.id ? (
    <a href={`/admin/collections/products/${rowData.id}`} style={{ display: 'inline-block' }}>
      {picture}
    </a>
  ) : (
    picture
  )
}
