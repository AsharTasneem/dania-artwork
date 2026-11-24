'use client'

import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'

export interface FaqItem {
  id?: string | number
  title?: string | null
  question?: string | null
  description?: string | null
  answer?: any
}

interface FaqAccordionClientProps {
  faqs: FaqItem[]
}

interface FaqRowProps {
  faq: FaqItem
  isOpen: boolean
  onToggle: () => void
}

function FaqRow({ faq, isOpen, onToggle }: FaqRowProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const isMountedRef = useRef(false)

  useEffect(() => {
    const content = contentRef.current
    const inner = innerRef.current
    if (!content || !inner) return

    // Prevent animation flash on first client render
    if (!isMountedRef.current) {
      isMountedRef.current = true
      if (isOpen) {
        gsap.set(content, { height: 'auto', opacity: 1, visibility: 'visible' })
      } else {
        gsap.set(content, { height: 0, opacity: 0, visibility: 'hidden' })
      }
      return
    }

    if (isOpen) {
      // Smooth GSAP expansion transition
      gsap.killTweensOf(content)
      gsap.set(content, { visibility: 'visible' })
      gsap.fromTo(
        content,
        { height: 0, opacity: 0 },
        {
          height: inner.offsetHeight,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          onComplete: () => {
            // Keep height auto for responsive fluid typography on resize
            gsap.set(content, { height: 'auto' })
          },
        }
      )
    } else {
      // Smooth GSAP collapse transition
      gsap.killTweensOf(content)
      const currentHeight = content.offsetHeight
      gsap.fromTo(
        content,
        { height: currentHeight, opacity: 1 },
        {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.set(content, { visibility: 'hidden' })
          },
        }
      )
    }
  }, [isOpen])

  return (
    <div className="w-full">
      {/* Header Button: Full-width, uppercase bold title on left, minimalist plus/minus SVG on right */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 sm:py-6 flex items-center justify-between text-left gap-6 group cursor-pointer focus:outline-hidden select-none"
      >
        <span className="font-sans font-bold text-xs sm:text-sm uppercase tracking-wider text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors leading-relaxed">
          {faq.title || faq.question}
        </span>

        {/* Minimalist SVG Plus/Minus Icon matching screenshot exactly (no background circle) */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
          className="shrink-0 text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors ml-4"
          aria-hidden="true"
        >
          {/* Horizontal minus bar (always visible) */}
          <line x1="2" y1="8" x2="14" y2="8" />
          {/* Vertical bar (smoothly collapses into minus when open) */}
          <line
            x1="8"
            y1="2"
            x2="8"
            y2="14"
            className="transition-all duration-300 ease-out origin-center"
            style={{
              transform: isOpen ? 'rotate(90deg) scale(0)' : 'rotate(0deg) scale(1)',
              opacity: isOpen ? 0 : 1,
              transformOrigin: '8px 8px',
            }}
          />
        </svg>
      </button>

      {/* GSAP Animated Content Container */}
      <div
        ref={contentRef}
        className="overflow-hidden w-full"
        style={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? 'visible' : 'hidden',
        }}
      >
        <div
          ref={innerRef}
          className="pb-6 sm:pb-8 pt-1 pr-6 sm:pr-12 text-sm sm:text-base text-stone-700 font-sans leading-relaxed space-y-4"
        >
          {faq.description ? (
            <p className="whitespace-pre-line">{faq.description}</p>
          ) : faq.answer?.root?.children ? (
            <LexicalNodeRenderer nodes={faq.answer.root.children} />
          ) : (
            <p>{String(faq.answer || '')}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function FaqAccordionClient({ faqs }: FaqAccordionClientProps) {
  // Only the first FAQ is opened on initial load
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!faqs || faqs.length === 0) return null

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <div className="w-full divide-y divide-[var(--color-border-subtle)] border-b border-[var(--color-border-subtle)]">
      {faqs.map((faq, index) => (
        <FaqRow
          key={faq.id || index}
          faq={faq}
          isOpen={openIndex === index}
          onToggle={() => toggle(index)}
        />
      ))}
    </div>
  )
}
