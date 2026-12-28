'use client'

import { useEffect, useState } from 'react'

/**
 * Keeps something mounted for a short while after it is closed, so it can play an exit animation.
 * `mounted` is true while open and during the exit; `closing` is true only during the exit.
 */
export function usePresence(open: boolean, exitMs = 300) {
  const [lingering, setLingering] = useState(open)

  useEffect(() => {
    if (open) {
      setLingering(true)
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => setLingering(false), reduced ? 0 : exitMs)
    return () => clearTimeout(timer)
  }, [open, exitMs])

  return { mounted: open || lingering, closing: !open }
}
