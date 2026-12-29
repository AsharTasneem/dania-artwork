'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger once on client side
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Late layout changes (images, web fonts) move trigger points, so measure again once after they settle
let refreshScheduled = false
function scheduleRefreshAfterLoad() {
  if (typeof window === 'undefined' || refreshScheduled) return
  refreshScheduled = true
  const refresh = () => ScrollTrigger.refresh()
  if (document.readyState === 'complete') refresh()
  else window.addEventListener('load', refresh, { once: true })
  document.fonts?.ready?.then(refresh).catch(() => {})
}

interface GsapRevealProps {
  children: React.ReactNode
  className?: string
  y?: number
  duration?: number
  delay?: number
  stagger?: number
  staggerSelector?: string
}

export function GsapReveal({
  children,
  className = '',
  y = 36,
  duration = 0.85,
  delay = 0,
  stagger,
  staggerSelector,
}: GsapRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Accessibility check: do not animate if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !containerRef.current) return

    const el = containerRef.current
    scheduleRefreshAfterLoad()

    // Grids and rows: reveal each item as it scrolls in. Items already on screen at load are left
    // alone (the page animates those in with CSS), so the first row never flashes.
    if (staggerSelector) {
      const items = Array.from(el.querySelectorAll<HTMLElement>(staggerSelector)).filter(
        (item) => item.getBoundingClientRect().top >= window.innerHeight,
      )
      if (items.length === 0) return

      const ctx = gsap.context(() => {
        gsap.set(items, { opacity: 0, y })
        ScrollTrigger.batch(items, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration,
              delay,
              stagger: stagger || 0.08,
              ease: 'power3.out',
              overwrite: true,
              onComplete: () => {
                gsap.set(batch, { clearProps: 'willChange,transform' })
              },
            }),
        })
      }, el)
      return () => ctx.revert()
    }

    // If the element is already inside the viewport on initial page load / refresh,
    // do NOT hide it with opacity: 0 because that causes an ugly flash/flicker where
    // already-painted SSR content disappears and reappears!
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      return
    }

    const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : el

    if (!targets || (targets instanceof NodeList && targets.length === 0)) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y,
          willChange: 'transform, opacity',
        },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger: stagger || 0,
          ease: 'power3.out',
          onComplete: () => {
            gsap.set(targets, { clearProps: 'willChange,transform' })
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [y, duration, delay, stagger, staggerSelector])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
