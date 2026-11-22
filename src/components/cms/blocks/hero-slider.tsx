'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface SlideItem {
  headline: string
  subhead?: string | null
  image?: { url: string; alt?: string | null } | null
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

  // Strict No-Fallback: If no slides, render nothing
  if (!slides || slides.length === 0) return null

  const activeSlide = slides[current]
  const imageUrl = activeSlide?.image?.url

  return (
    <section className="relative w-full bg-[var(--color-surface-subtle)] overflow-hidden">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="relative min-h-[420px] md:min-h-[520px] lg:min-h-[600px] flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          
          {/* Left / Editorial Content (Reference Design) */}
          <div className="w-full lg:w-1/2 flex flex-col items-start z-10 space-y-6">
            {activeSlide?.subhead && (
              <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)]">
                {activeSlide.subhead}
              </span>
            )}
            
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-wider font-light text-[var(--color-text-primary)] leading-[1.1]">
              {activeSlide.headline}
            </h1>

            {activeSlide.buttonLabel && activeSlide.buttonUrl && (
              <div className="pt-2">
                <Link
                  href={activeSlide.buttonUrl}
                  className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs font-sans font-semibold uppercase tracking-[0.2em] shadow-sm transition-all duration-300 hover:scale-102 inline-block"
                >
                  {activeSlide.buttonLabel}
                </Link>
              </div>
            )}
          </div>

          {/* Right / Hero Imagery (Reference Design Hanging Planter / Studio Art) */}
          <div className="w-full lg:w-1/2 relative h-[320px] sm:h-[420px] md:h-[500px] flex items-center justify-center">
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
              <div className="relative w-full h-full max-h-[460px] flex flex-col items-center justify-center rounded-2xl bg-gradient-to-tr from-[#ece6dc] via-[#f7f5f0] to-[#eae3d8] border border-[#e4ded4] p-8 text-center shadow-inner">
                <div className="w-24 h-24 rounded-full bg-white/90 border border-stone-200/70 flex items-center justify-center mb-6 shadow-sm">
                  <span className="font-serif text-4xl">🎨</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text-primary)] font-light mb-3">
                  Artisanal Creations
                </h3>
                <div className="w-12 h-0.5 bg-[var(--color-accent-tan)] mb-4" />
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-secondary)] font-sans max-w-xs leading-relaxed">
                  Paintings • Crochet • Pipe Cleaners • Bespoke Crafts
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Slider Controls (If multiple slides exist) */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between pt-6">
            {/* Left / Right Arrow Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                aria-label="Previous Slide"
                className="p-2 border border-[var(--color-border-strong)] rounded-full hover:bg-white text-[var(--color-text-primary)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
                aria-label="Next Slide"
                className="p-2 border border-[var(--color-border-strong)] rounded-full hover:bg-white text-[var(--color-text-primary)] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center space-x-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`w-2 h-2 rounded-full transition-all ${
                    current === idx ? 'w-6 bg-[var(--color-accent-tan)]' : 'bg-stone-300'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
