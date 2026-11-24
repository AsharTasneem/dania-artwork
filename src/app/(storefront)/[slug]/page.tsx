import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { FaqAccordionClient } from '@/components/cms/blocks/FaqAccordionClient'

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
  let storeSettings: any = null

  try {
    const payload = await getPayload({ config: configPromise })
    const [res, settingsRes] = await Promise.all([
      payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        depth: 2,
        limit: 1,
      }),
      payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
    ])

    page = res.docs[0]
    storeSettings = settingsRes
  } catch (error) {
    console.warn('Could not query CMS page record:', error)
  }

  if (!page) notFound()

  const isFaqPage = page.slug === 'faq'
  const pageFaqs = (page as any).faqs
  const hasPageFaqs = Boolean(pageFaqs && Array.isArray(pageFaqs) && pageFaqs.length > 0)
  const hasContent = Boolean(!isFaqPage && page.content?.root?.children && page.content.root.children.length > 0)
  const hasBlocks = Boolean(!isFaqPage && page.layout && Array.isArray(page.layout) && page.layout.length > 0)
  const homeLabel = storeSettings?.labelBreadcrumbHome

  return (
    <div className="py-8 md:py-14 min-h-[70vh] bg-[var(--color-canvas-bg)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation (Left-aligned, consistent with Shop & PDP) */}
        {homeLabel && (
          <nav className="text-xs font-sans text-[var(--color-text-secondary)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">{homeLabel}</Link>
            <span className="text-stone-300">/</span>
            <span className="text-[var(--color-text-primary)] font-medium line-clamp-1">{page.title}</span>
          </nav>
        )}

        {/* 1. Direct FAQ Repeater Section (Cleanly renders when FAQs repeater has items) */}
        {hasPageFaqs && (
          <div className="w-full text-left mb-16">
            <header className="w-full text-left pb-6 border-b border-[var(--color-border-subtle)]">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight mb-3">
                {page.title}
              </h1>
            </header>
            <div className="w-full text-left">
              <FaqAccordionClient faqs={pageFaqs} />
            </div>
          </div>
        )}

        {/* 2. Main Page Rich Text Content (Full-width editorial layout directly on canvas, NO floating box) */}
        {hasContent && (
          <article className="w-full text-left mb-16">
            {/* Page Header (Full-width Left-aligned) */}
            <header className="w-full mb-10 pb-6 border-b border-[var(--color-border-subtle)]">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)] leading-tight">
                {page.title}
              </h1>
            </header>

            {/* Content sitting cleanly directly on the warm canvas stretching full width */}
            <div className="w-full text-stone-700 font-sans leading-relaxed space-y-6 text-sm sm:text-base">
              <LexicalNodeRenderer nodes={page.content.root.children} />
            </div>
          </article>
        )}

        {/* 3. Optional Supplementary Layout Blocks */}
        {hasBlocks && (
          <ComponentGenerator blocks={page.layout as any} />
        )}
      </div>
    </div>
  )
}
