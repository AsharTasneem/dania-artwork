'use client'

import React, { useState, useEffect, useRef, useId } from 'react'
import gsap from 'gsap'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { hasText, withContent } from '@/lib/cms'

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
  const uid = useId()
  const buttonId = `${uid}-button`
  const panelId = `${uid}-panel`

  // Lock initial inline style once so React never overwrites GSAP's animated height/opacity/visibility on toggle
  const [initialStyle] = useState<React.CSSProperties>(() => ({
    height: isOpen ? 'auto' : 0,
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
  }))

  useEffect(() => {
    const content = contentRef.current
    return () => {
      if (content) gsap.killTweensOf(content)
    }
  }, [])

  useEffect(() => {
    const content = contentRef.current
    const inner = innerRef.current
    if (!content || !inner) return

    // Skip animation on initial mount; initialStyle already matches SSR & hydration state
    if (!isMountedRef.current) {
      isMountedRef.current = true
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.killTweensOf(content)

    if (prefersReducedMotion) {
      gsap.set(
        content,
        isOpen
          ? { height: 'auto', opacity: 1, visibility: 'visible' }
          : { height: 0, opacity: 0, visibility: 'hidden' }
      )
      return
    }

    if (isOpen) {
      const targetHeight = inner.getBoundingClientRect().height || inner.offsetHeight
      gsap.set(content, { visibility: 'visible' })
      gsap.to(content, {
        height: targetHeight,
        opacity: 1,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: () => {
          // Keep height auto for responsive fluid typography on resize
          gsap.set(content, { height: 'auto' })
        },
      })
    } else {
      // Lock current pixel height (converting 'auto' cleanly) before collapsing to 0
      const currentHeight = content.getBoundingClientRect().height || content.offsetHeight
      gsap.set(content, { height: currentHeight, visibility: 'visible' })
      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(content, { visibility: 'hidden' })
        },
      })
    }
  }, [isOpen])

  return (
    <div className="w-full rounded-[10px] bg-[var(--color-surface-subtle)] px-[22px]">
      {/* Header Button: Full-width, uppercase bold title on left, minimalist plus/minus SVG on right */}
      <button
        type="button"
        onClick={onToggle}
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group w-full py-4 flex items-center justify-between text-left gap-6 cursor-pointer select-none"
      >
        <span className="text-[0.9375rem]">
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
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="overflow-hidden w-full"
        style={initialStyle}
      >
        <div
          ref={innerRef}
          className="pb-5 pr-8 text-sm leading-relaxed text-[var(--color-text-secondary)] space-y-4"
        >
          {hasText(faq.description) ? (
            <p className="whitespace-pre-line">{faq.description}</p>
          ) : Array.isArray(faq.answer?.root?.children) && faq.answer.root.children.length > 0 ? (
            <LexicalNodeRenderer nodes={faq.answer.root.children} />
          ) : hasText(faq.answer) ? (
            <p>{faq.answer}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function FaqAccordionClient({ faqs }: FaqAccordionClientProps) {
  // Only the first FAQ is opened on initial load
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  // Rows with no question are skipped, so there is never an empty clickable bar
  const rows = withContent<FaqItem>(faqs, ['title', 'question'])
  if (rows.length === 0) return null

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <div className="flex w-full flex-col gap-2.5">
      {rows.map((faq, index) => (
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
