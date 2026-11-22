import React from 'react'
import type { Metadata } from 'next'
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
    <div className="py-12 md:py-20 min-h-[60vh] bg-[var(--color-canvas-bg)]">
      {/* 1. Main Page Rich Text Content (Clean editorial container) */}
      {hasContent && (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
              {page.title}
            </h1>
            <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
          </div>

          {/* Lexical Rich Text Body */}
          <div className="bg-white border border-[var(--color-border-subtle)] p-8 sm:p-12 shadow-xs rounded-xs">
            <div className="prose prose-stone max-w-none text-xs sm:text-sm text-stone-700 font-sans leading-relaxed space-y-4">
              <LexicalNodeRenderer nodes={page.content.root.children} />
            </div>
          </div>
        </article>
      )}

      {/* 2. Optional Supplementary Layout Blocks */}
      {hasBlocks && (
        <ComponentGenerator blocks={page.layout as any} />
      )}
    </div>
  )
}
