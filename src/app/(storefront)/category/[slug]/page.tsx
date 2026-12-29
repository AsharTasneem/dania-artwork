import React, { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CatalogView, type CatalogFilters } from '@/components/product/CatalogView'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
  searchParams: Promise<CatalogFilters>
}

// Cached for the request: the page title and the page itself both look the record up
const find = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'categories',
    where: { and: [{ slug: { equals: slug } }, { isVisible: { equals: true } }] },
    limit: 1,
  })
  return res.docs[0] as any
})

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const doc = await find((await params).slug)
  if (!doc) return {}
  return {
    title: doc.seo?.metaTitle || doc.name,
    description: doc.seo?.metaDescription || doc.description,
  }
}

export default async function Page({ params, searchParams }: PageProps) {
  const [{ slug }, filters] = await Promise.all([params, searchParams])
  const doc = await find(slug)
  if (!doc) notFound()

  return <CatalogView basePath={`/category/${slug}`} filters={{ ...filters, category: slug }} title={doc.name} intro={doc.description} />
}
