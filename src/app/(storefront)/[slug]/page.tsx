import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'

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

  return (
    <div className="py-6 min-h-[60vh]">
      <ComponentGenerator blocks={page.layout as any} />
    </div>
  )
}
