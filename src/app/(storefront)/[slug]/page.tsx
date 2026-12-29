import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { FaqAccordionClient } from '@/components/cms/blocks/FaqAccordionClient'
import { asArray, hasText, withContent } from '@/lib/cms'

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

    return {
      title: page.seo?.metaTitle || page.title || undefined,
      description: page.seo?.metaDescription || undefined,
    }
  } catch {
    return {}
  }
}

export default async function CMSPage({ params }: CMSPageProps) {
  const { slug } = await params
  let page: any = null
  let lookupFailed = false

  try {
    const payload = await getPayload({ config: configPromise })
    const [res] = await Promise.all([
      payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        depth: 2,
        limit: 1,
      }),
    ])

    page = res.docs[0]
  } catch (error) {
    console.warn('Could not query CMS page record:', error)
    lookupFailed = true
  }

  // A database problem is an error page, not a 404: visitors should not think the page was removed
  if (!page && lookupFailed) throw new Error('Could not load the page')
  if (!page) notFound()

  const isFaqPage = page.slug === 'faq'
  const pageFaqs = withContent(page.faqs, ['title', 'question'])
  const hasPageFaqs = pageFaqs.length > 0
  const hasContent = Boolean(!isFaqPage && asArray(page.content?.root?.children).length > 0)
  const hasBlocks = Boolean(!isFaqPage && asArray(page.layout).length > 0)
  const cover = typeof page.coverImage === 'object' ? page.coverImage : null
  // A contact block brings its own heading
  const ownHeading = hasBlocks && page.layout.some((b: any) => b.blockType === 'contactSection')

  const header = (
    <>
      {hasText(page.kicker) && <span className="eyebrow enter-up">{page.kicker}</span>}
      {hasText(page.title) && <h1 className="page-title enter-up enter-d1">{page.title}</h1>}
    </>
  )
  const body = hasContent && (
    <div className="enter-up enter-d2 mt-5 space-y-4 text-[0.9375rem] leading-[1.7]">
      <LexicalNodeRenderer nodes={page.content.root.children} />
    </div>
  )
  const button = page.coverButtonLabel && (
    <Link href={page.coverButtonUrl || '/shop'} className="btn-secondary enter-up enter-d3 mt-7">
      {page.coverButtonLabel}
    </Link>
  )

  return (
    <div className="min-h-[60vh]">
      {cover?.url ? (
        <article className="editorial-container grid items-center gap-10 pt-6 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <div className="max-w-[600px]">
            {header}
            {body}
            {button}
          </div>
          <div className="enter-up enter-d2 relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[var(--color-surface-subtle)]">
            <Image src={cover.url} alt={cover.alt || ''} fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </article>
      ) : hasPageFaqs ? (
        <article className="mx-auto w-full max-w-[760px] px-4 pt-10 text-center">
          {header}
          <div className="mt-9 text-left">
            <FaqAccordionClient faqs={pageFaqs} />
          </div>
        </article>
      ) : ownHeading ? null : (
        <article className="editorial-container pt-6">
          <div className="max-w-[680px]">
            {header}
            {body}
            {button}
          </div>
        </article>
      )}

      {hasBlocks && (
        <div className={ownHeading ? 'pt-8' : ''}>
          <ComponentGenerator blocks={page.layout} />
        </div>
      )}
    </div>
  )
}
