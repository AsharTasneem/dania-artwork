import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'

export const dynamic = 'force-dynamic'

interface CMSPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CMSPageProps): Promise<Metadata> {
  try {
    const { slug } = await params
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    const page = res.docs[0]
    if (!page) return {}

    const storeSettings = await payload.findGlobal({ slug: 'store-settings' }).catch(() => null)
    const siteTitle = storeSettings?.storeName || ''

    return {
      title: page.seo?.metaTitle || (page.title ? (siteTitle ? `${page.title} | ${siteTitle}` : page.title) : undefined),
      description: page.seo?.metaDescription || undefined,
    }
  } catch {
    return {}
  }
}

export default async function CMSPage({ params }: CMSPageProps) {
  const { slug } = await params
  let page: any = null

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    })

    page = res.docs[0]
  } catch (error) {
    console.warn('Could not query CMS page record:', error)
  }

  if (!page) notFound()

  const hasContent = Boolean(page.content?.root?.children && page.content.root.children.length > 0)
  const hasBlocks = Boolean(page.layout && Array.isArray(page.layout) && page.layout.length > 0)

  return (
    <div className="py-8 md:py-14 min-h-[70vh] bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation (Left-aligned, consistent with Shop & PDP) */}
        <nav className="text-xs font-sans text-[var(--color-text-secondary)] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
          <span className="text-stone-300">/</span>
          <span className="text-[var(--color-text-primary)] font-medium line-clamp-1">{page.title}</span>
        </nav>

        {/* 1. Main Page Rich Text Content (Full-width editorial layout directly on canvas, NO floating box) */}
        {hasContent && (
          <article className="w-full text-left mb-16">
            {/* Page Header (Full-width Left-aligned) */}
            <header className="w-full mb-10 pb-6 border-b border-[var(--color-border-subtle)]">
              <span className="text-xs font-sans font-medium text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
                Studio Policies & Information
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight">
                {page.title}
              </h1>
            </header>

            {/* Content sitting cleanly directly on the warm canvas stretching full width */}
            <div className="w-full text-stone-700 font-sans leading-relaxed space-y-6 text-sm sm:text-base">
              <LexicalNodeRenderer nodes={page.content.root.children} />
            </div>

            {/* Direct Studio Support Note */}
            <div className="mt-14 pt-8 border-t border-[var(--color-border-subtle)] w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-[var(--color-text-secondary)]">
              <p>
                Have a specific question about an order, return, or delivery? Reach out to Dania directly.
              </p>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-primary)] font-semibold hover:underline shrink-0"
              >
                WhatsApp Us (+92 300 1234567) &rarr;
              </a>
            </div>
          </article>
        )}

        {/* 2. Optional Supplementary Layout Blocks */}
        {hasBlocks && (
          <ComponentGenerator blocks={page.layout as any} />
        )}
      </div>
    </div>
  )
}
