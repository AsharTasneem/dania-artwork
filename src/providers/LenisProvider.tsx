'use client'

import React, { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { SCROLL_LOCK_EVENT } from '@/lib/scroll-lock'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    // 1. Accessibility: Check user's reduced-motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return // Disable smooth scrolling for sensitive users
    }

    // 2. Initialize Single Shared Lenis Instance (Optimized for instant click responsiveness)
    const lenis = new Lenis({
      duration: 0.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
      stopInertiaOnNavigate: true,
    })
    lenisRef.current = lenis

    // Halt inertial scrolling on pointer down so clicks never get dropped or cancelled during scroll
    const handlePointerDown = () => {
      if (lenis && lenis.isScrolling) {
        ;(lenis as any).reset?.()
        lenis.start()
      }
    }
    window.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true })

    // 3. Synchronize Lenis with GSAP Ticker and ScrollTrigger
    function update(time: number) {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(500, 33)

    lenis.on('scroll', ScrollTrigger.update)

    // An open drawer or menu freezes the page behind it
    const onLock = (event: Event) => ((event as CustomEvent).detail ? lenis.stop() : lenis.start())
    window.addEventListener(SCROLL_LOCK_EVENT, onLock)

    // 4. Cleanup on Unmount
    return () => {
      window.removeEventListener(SCROLL_LOCK_EVENT, onLock)
      window.removeEventListener('pointerdown', handlePointerDown, { capture: true })
      gsap.ticker.remove(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // 5. Route Change Management: Reset scroll position to top and refresh ScrollTrigger
  // Back and Forward keep the browser's own scroll position; only a fresh visit starts at the top
  const viaHistory = useRef(false)
  useEffect(() => {
    const mark = () => {
      viaHistory.current = true
    }
    window.addEventListener('popstate', mark)
    return () => window.removeEventListener('popstate', mark)
  }, [])

  useEffect(() => {
    if (lenisRef.current && !viaHistory.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    viaHistory.current = false
    ScrollTrigger.refresh()
  }, [pathname])

  return <>{children}</>
}
