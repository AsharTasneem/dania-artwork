'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLinkHref } from '@/lib/get-link-href'
import { hasText, withContent } from '@/lib/cms'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

export function StatementText({ data }: { data: any }) {
  const textRef = useRef<HTMLParagraphElement>(null)
  const parts = withContent(data?.parts, ['text', 'image'])
  const button = data?.button

  // Words brighten as the section scrolls into view
  useEffect(() => {
    const el = textRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-word]'),
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: true } },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  if (parts.length === 0) return null

  const words = (text: string, key: string) =>
    text.split(/\s+/).filter(Boolean).map((word, i) => (
      <React.Fragment key={`${key}-${i}`}>
        <span data-word>{word}</span>{' '}
      </React.Fragment>
    ))

  return (
    <section className="pt-24 lg:pt-[11.25rem]">
      <div className="editorial-container flex flex-col items-center text-center">
        <p ref={textRef} className="statement max-w-[1120px] font-serif text-[2.125rem] leading-[1.1] tracking-[-0.015em] sm:text-[clamp(3rem,5.14vw,4.625rem)]">
          {parts.map((part, i) => (
            <React.Fragment key={part.id || i}>
              {hasText(part.text) && words(part.text, String(i))}
              {part.image?.url && (
                <span data-word className="relative mx-[0.12em] inline-block h-[0.42em] w-[0.86em] overflow-hidden rounded-[10px] bg-[var(--color-surface-subtle)] align-baseline">
                  <Image src={part.image.url} alt="" fill sizes="96px" className="object-cover" />
                </span>
              )}{' '}
            </React.Fragment>
          ))}
          {hasText(data?.mutedText) && <span className="text-[rgba(36,29,26,0.5)]">{words(data.mutedText, 'muted')}</span>}
        </p>

        {button?.label && (
          <Link href={getLinkHref(button)} className="btn-secondary mt-11">
            {button.label}
            <ShoppingBag className="h-4 w-4" />
          </Link>
        )}
      </div>
    </section>
  )
}
