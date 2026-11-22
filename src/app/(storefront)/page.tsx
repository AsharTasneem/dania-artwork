import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let sections: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const homepageLayout = await payload.findGlobal({
      slug: 'homepage-layout',
      depth: 2,
    })

    if (homepageLayout?.sections && Array.isArray(homepageLayout.sections)) {
      sections = homepageLayout.sections
    }
  } catch (error) {
    console.error('Failed to load homepage layout from Payload CMS:', error)
  }

  // If sections are configured in Payload Admin, render via the Component Generator
  if (sections.length > 0) {
    return <ComponentGenerator blocks={sections} />
  }

  // Initial Studio Welcome if database is fresh and no blocks have been published yet
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center py-20">
      <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] mb-4 block">
        Artisanal Commerce Platform
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl uppercase tracking-wider font-light text-[var(--color-text-primary)] max-w-3xl mb-6">
        Dania Artwork & Handmade Crafts
      </h1>
      <div className="w-16 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mb-8" />
      <p className="text-sm font-sans text-[var(--color-text-secondary)] max-w-xl leading-relaxed mb-10">
        Welcome to the studio storefront. The platform is running Next.js 15 App Router with embedded Payload CMS 3.x.
        Log into the admin panel to configure homepage layout blocks, craft disciplines, dynamic collections, and artisanal products.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/admin"
          className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest transition-colors shadow-sm"
        >
          Open Payload Admin
        </Link>
        <Link
          href="/shop"
          className="px-8 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-widest transition-colors shadow-sm"
        >
          Explore All Products
        </Link>
      </div>
    </div>
  )
}
