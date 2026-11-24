import React from 'react'
import Link from 'next/link'
import { Compass, ArrowRight } from 'lucide-react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export default async function NotFound() {
  let settings: any = null
  try {
    const payload = await getPayload({ config: configPromise })
    settings = await payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null)
  } catch {}

  const badge = settings?.labelNotFoundBadge
  const heading = settings?.labelNotFoundHeading
  const description = settings?.labelNotFoundDescription
  const homeButton = settings?.labelNotFoundHomeButton
  const shopButton = settings?.labelNotFoundShopButton

  return (
    <div className="py-24 md:py-32 max-w-xl mx-auto px-4 text-center">
      <div className="w-16 h-16 bg-stone-100 border border-stone-200 text-[var(--color-accent-tan)] rounded-full flex items-center justify-center mx-auto mb-6">
        <Compass className="w-8 h-8" />
      </div>
      {badge && (
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          {badge}
        </span>
      )}
      {heading && (
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--color-text-primary)] mb-4">
          {heading}
        </h1>
      )}
      <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mb-6" />
      {description && (
        <p className="text-xs text-[var(--color-text-secondary)] font-sans leading-relaxed mb-8">
          {description}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {homeButton && (
          <Link
            href="/"
            className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest transition-colors shadow-sm inline-flex items-center space-x-2"
          >
            <span>{homeButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
        {shopButton && (
          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-widest transition-colors shadow-sm"
          >
            {shopButton}
          </Link>
        )}
      </div>
    </div>
  )
}
