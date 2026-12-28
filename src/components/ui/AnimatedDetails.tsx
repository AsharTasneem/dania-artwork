'use client'

import React, { useRef } from 'react'

interface AnimatedDetailsProps {
  summary: React.ReactNode
  children: React.ReactNode
  className?: string
  defaultOpen?: boolean
}

const DURATION = 380
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * A <details> panel whose height glides open and shut instead of snapping.
 * Still a real <details>: it works without JavaScript, and with reduced motion it toggles instantly.
 * Clicking mid-animation reverses from wherever the panel currently is.
 */
export function AnimatedDetails({ summary, children, className = '', defaultOpen = false }: AnimatedDetailsProps) {
  const ref = useRef<HTMLDetailsElement>(null)
  const running = useRef<Animation[]>([])

  const onToggleClick = (event: React.MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return // native, instant toggle

    event.preventDefault()
    const summaryEl = event.currentTarget
    const body = Array.from(el.children).filter((c) => c !== summaryEl) as HTMLElement[]

    // Where the panel is right now (it may be mid-animation), then stop whatever is running
    const from = el.getBoundingClientRect().height
    running.current.forEach((a) => a.cancel())
    running.current = []

    const opening = !(el.open && el.dataset.open !== 'false')
    let to: number

    if (opening) {
      el.open = true
      el.dataset.open = 'true'
      to = el.getBoundingClientRect().height // natural open height
    } else {
      el.dataset.open = 'false' // the + icon turns straight away
      to = summaryEl.getBoundingClientRect().height
    }

    el.style.overflow = 'hidden'
    const height = el.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASING })
    const fades = body.map((b) =>
      b.animate({ opacity: opening ? [0, 1] : [1, 0] }, { duration: DURATION * 0.8, easing: 'ease-out', fill: 'backwards' }),
    )
    running.current = [height, ...fades]

    height.onfinish = () => {
      el.style.overflow = ''
      if (!opening) el.open = false
      running.current = []
    }
    height.oncancel = () => {
      el.style.overflow = ''
    }
  }

  // A panel with no title would be a blank clickable bar, so show nothing
  if (!summary) return null

  return (
    <details ref={ref} className={className} open={defaultOpen || undefined}>
      <summary onClick={onToggleClick}>{summary}</summary>
      {children}
    </details>
  )
}
