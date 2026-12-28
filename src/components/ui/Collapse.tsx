'use client'

import React, { useEffect, useRef, useState } from 'react'

interface CollapseProps {
  open: boolean
  /** Start closed and grow open on mount (for things that appear after the page loads) */
  appear?: boolean
  /** Called after the closing animation ends; use it to remove the thing from state */
  onClosed?: () => void
  children: React.ReactNode
}

const CLOSE_MS = 450

/**
 * Grows and shrinks its content to the natural height, with a fade.
 * Used for anything that appears or disappears inside a flowing layout, so the content around it
 * slides into place instead of jumping.
 */
export function Collapse({ open, appear = false, onClosed, children }: CollapseProps) {
  const [shown, setShown] = useState(appear ? false : open)
  const onClosedRef = useRef(onClosed)
  onClosedRef.current = onClosed

  useEffect(() => {
    // Two frames, so the closed state is painted before it transitions
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setShown(open))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [open])

  useEffect(() => {
    if (open) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => onClosedRef.current?.(), reduced ? 0 : CLOSE_MS)
    return () => clearTimeout(timer)
  }, [open])

  return (
    <div className="collapse" data-open={shown}>
      <div className="collapse-inner">{children}</div>
    </div>
  )
}
