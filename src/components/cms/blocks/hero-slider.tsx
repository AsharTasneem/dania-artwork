'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import gsap from 'gsap'
import { hasText, withContent } from '@/lib/cms'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

interface SlideItem {
  headline: string
  subhead?: string | null
  image?: { url: string; alt?: string | null } | null
  label?: string | null
  linkType?: 'internal' | 'custom' | null
  internalDoc?: any
  url?: string | null
  newTab?: boolean | null
  cta?: any
  buttonLabel?: string | null
  buttonUrl?: string | null
}

interface HeroSliderProps {
  data: {
    slides?: SlideItem[] | null
  }
}

export function HeroSlider({ data }: HeroSliderProps) {
  // A slide with neither a headline nor a picture is an empty row in the admin, so skip it
  const slides = withContent<SlideItem>(data?.slides, ['headline', 'image'])
  const settings = useStoreSettings()
  const [current, setCurrent] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [holding, setHolding] = useState(false) // pointer over or focus inside the slider
  const [reducedMotion, setReducedMotion] = useState(false)
  const isFirstMount = useRef(true)
  const leftContentRef = useRef<HTMLDivElement>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Auto-play every 6 seconds. The timer restarts whenever the slide changes (including by hand),
  // and stops for reduced motion, the pause button, hover and focus.
  useEffect(() => {
    if (slides.length <= 1 || reducedMotion || userPaused || holding) return
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearTimeout(timer)
  }, [slides.length, current, reducedMotion, userPaused, holding])

  // GSAP Smooth Entrance Animation ONLY when slide changes (never on initial mount/refresh)
  useEffect(() => {
    // Skip initial mount to prevent SSR hydration flash where image disappears and reappears
    if (isFirstMount.current) {
      isFirstMount.current = false
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      if (leftContentRef.current) {
        gsap.fromTo(
          leftContentRef.current.children,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
          }
        )
      }

      if (imageContainerRef.current) {
        gsap.fromTo(
          imageContainerRef.current,
          {
            opacity: 0,
            scale: 0.96,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
          }
        )
      }
    })

    return () => ctx.revert()
  }, [current])

  // If no slides, render nothing
  if (!slides || slides.length === 0) return null

  const activeSlide = slides[current]
  const imageUrl = activeSlide?.image?.url

  const linkObj = activeSlide?.cta || activeSlide
  const label = [activeSlide?.label, activeSlide?.cta?.label, activeSlide?.buttonLabel].find(hasText)?.trim() || ''
  const goToLabel = (idx: number) => (hasText(settings?.labelGoToSlide) ? settings.labelGoToSlide.replace('{n}', String(idx + 1)) : undefined)
  const href = getLinkHref(linkObj) || '#'
  const isNewTab = Boolean(activeSlide?.newTab || activeSlide?.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  return (
    <section
      className="relative w-full bg-[var(--color-surface-subtle)] overflow-hidden"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHolding(false)
      }}
    >
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="relative min-h-[400px] md:min-h-[500px] lg:min-h-[560px] flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          
          {/* Left / Editorial Content (Sentence Case & GSAP Entrance) */}
          <div ref={leftContentRef} className="w-full lg:w-1/2 flex flex-col items-start z-10 space-y-5">
            {hasText(activeSlide?.subhead) && (
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-secondary)] tracking-wide">
                {activeSlide.subhead}
              </span>
            )}
            
            {hasText(activeSlide?.headline) && (
              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[var(--color-text-primary)] leading-[1.15]">
                {activeSlide.headline}
              </h1>
            )}

            {Boolean(label) && (
              <div className="pt-2">
                <Link
                  href={href}
                  target={target}
                  rel={rel}
                  className="btn-primary"
                >
                  {label}
                </Link>
              </div>
            )}
          </div>

          {/* Right / Hero Imagery (GSAP Entrance) */}
          <div ref={imageContainerRef} className="w-full lg:w-1/2 relative h-[320px] sm:h-[420px] md:h-[480px] flex items-center justify-center">
            {imageUrl ? (
              <div className="relative w-full h-full">
                <Image
                  src={imageUrl}
                  alt={activeSlide?.image?.alt || activeSlide?.headline || ''}
                  fill
                  priority
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ) : null}
          </div>

        </div>

        {/* Carousel Controls (If > 1 slide) */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between pt-6 border-t border-[var(--color-border-subtle)] mt-8">
            <div className="flex items-center">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={goToLabel(idx)}
                  aria-current={idx === current ? 'true' : undefined}
                  className="group flex h-6 min-w-6 cursor-pointer items-center justify-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      idx === current ? 'w-8 bg-[var(--color-primary)]' : 'w-2 bg-stone-300 group-hover:bg-stone-400'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  className="p-2 rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:bg-white transition-colors cursor-pointer"
                  aria-label={(userPaused ? settings?.labelPlaySlides : settings?.labelPauseSlides) || undefined}
                >
                  {userPaused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
                className="p-2 rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:bg-white transition-colors cursor-pointer"
                aria-label={settings?.labelPreviousSlide || undefined}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
                className="p-2 rounded-full border border-[var(--color-border-strong)] text-[var(--color-text-primary)] hover:bg-white transition-colors cursor-pointer"
                aria-label={settings?.labelNextSlide || undefined}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
