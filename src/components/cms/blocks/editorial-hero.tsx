'use client'

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import { asDoc, hasText } from '@/lib/cms'

export function EditorialHero({ data }: { data: any }) {
  const mediaRef = useRef<HTMLDivElement>(null)
  const image = asDoc(data?.image)
  const button = data?.button

  // Gentle parallax: the photo moves slower than the page
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      if (mediaRef.current) mediaRef.current.style.transform = `translate3d(0, ${y * 0.25 - 54}px, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  if (!image?.url && !hasText(data?.headline)) return null

  let index = 0
  const lines: string[] = hasText(data?.headline) ? data.headline.split('\n') : []

  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full flex-col items-center justify-center overflow-hidden bg-[var(--color-dark)] text-white">
      {image?.url && (
        <div ref={mediaRef} className="absolute inset-x-0 top-0 h-[calc(100%+54px)]">
          <Image src={image.url} alt={image.alt || ''} fill priority sizes="100vw" className="object-cover object-center" />
        </div>
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(30,22,19,0.55) 0%, rgba(30,22,19,0.28) 32%, rgba(30,22,19,0.34) 70%, rgba(30,22,19,0.62) 100%)',
        }}
      />

      <div className="relative z-10 flex max-w-[1180px] flex-col items-center px-5 pb-16 pt-24 text-center">
        {lines.length > 0 && (
          <h1 className="hero-title">
            {lines.map((line, l) => (
              <span key={l} className="block">
                {line.split(' ').map((word) => {
                  const delay = 0.08 * index++
                  return (
                    <React.Fragment key={index}>
                      <span className="hero-word" style={{ animationDelay: `${delay}s` }}>{word}</span>{' '}
                    </React.Fragment>
                  )
                })}
              </span>
            ))}
          </h1>
        )}
        {hasText(data?.text) && <p className="mt-6 max-w-[440px] text-base leading-relaxed text-white/85 sm:text-lg">{data.text}</p>}
        {hasText(button?.label) && (
          <Link
            href={getLinkHref(button)}
            target={button.newTab ? '_blank' : undefined}
            rel={button.newTab ? 'noopener noreferrer' : undefined}
            className="btn-light mt-9"
          >
            {button.label}
            <ArrowRight className="h-[15px] w-[15px]" />
          </Link>
        )}
      </div>

      {hasText(data?.footnote) && <p className="absolute bottom-5 z-10 px-5 text-center text-[0.8125rem] text-white/70">{data.footnote}</p>}
    </section>
  )
}
