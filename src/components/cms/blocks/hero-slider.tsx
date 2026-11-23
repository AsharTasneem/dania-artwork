'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'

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
  const slides = data?.slides || []
  const [current, setCurrent] = useState(0)

  // Auto-play slider every 6 seconds if multiple slides exist
  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  // If no slides, render nothing
  if (!slides || slides.length === 0) return null

  const activeSlide = slides[current]
  const imageUrl = activeSlide?.image?.url

  const linkObj = activeSlide?.cta || activeSlide
  const label = activeSlide?.label?.trim() || activeSlide?.cta?.label?.trim() || activeSlide?.buttonLabel?.trim() || ''
  const href = getLinkHref(linkObj)
  const isNewTab = Boolean(activeSlide?.newTab || activeSlide?.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  return (
    <section className="relative w-full bg-[var(--color-surface-subtle)] overflow-hidden">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="relative min-h-[400px] md:min-h-[500px] lg:min-h-[560px] flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          
          {/* Left / Editorial Content (Sentence Case) */}
          <div className="w-full lg:w-1/2 flex flex-col items-start z-10 space-y-5">
            {activeSlide?.subhead && (
              <span className="text-xs sm:text-sm font-sans font-semibold text-[var(--color-secondary)] tracking-wide">
                {activeSlide.subhead}
              </span>
            )}
            
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[var(--color-text-primary)] leading-[1.15]">
              {activeSlide.headline}
            </h1>

            {label && href && (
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

          {/* Right / Hero Imagery */}
          <div className="w-full lg:w-1/2 relative h-[320px] sm:h-[420px] md:h-[480px] flex items-center justify-center">
            {imageUrl ? (
              <div className="relative w-full h-full">
                <Image
                  src={imageUrl}
                  alt={activeSlide?.image?.alt || activeSlide.headline}
                  fill
                  priority
                  className="object-contain object-center transition-all duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ) : (
              <div className="relative w-full h-full max-h-[440px] flex flex-col items-center justify-center rounded-2xl bg-white/60 border border-[var(--color-border-subtle)] p-8 text-center shadow-xs">
                <div className="w-20 h-20 rounded-full bg-white border border-[var(--color-border-subtle)] flex items-center justify-center mb-5 shadow-xs">
                  <span className="font-serif text-3xl">🎨</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[var(--color-text-primary)] font-normal mb-2">
                  Artisanal creations
                </h3>
                <div className="section-divider my-3" />
                <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-xs leading-relaxed">
                  Paintings • Crochet • Pipe cleaner flowers • Bespoke crafts
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Slider Controls (If multiple slides exist) */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between pt-6 border-t border-[var(--color-border-subtle)] mt-8">
            {/* Dots */}
            <div className="flex items-center space-x-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === current ? 'w-8 bg-[var(--color-primary)]' : 'bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                aria-label="Previous Slide"
                className="p-2 border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] rounded-full transition-colors bg-white/80"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
                aria-label="Next Slide"
                className="p-2 border border-[var(--color-border-subtle)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] rounded-full transition-colors bg-white/80"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
