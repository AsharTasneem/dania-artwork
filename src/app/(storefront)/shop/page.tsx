import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CatalogView, type CatalogFilters } from '@/components/product/CatalogView'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'
import { ComponentGenerator } from '@/components/cms/component-generation'

export const dynamic = 'force-dynamic'

const getShopPage = async () => {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({ collection: 'pages', where: { slug: { equals: 'shop' } }, limit: 1 })
  return res.docs[0] as any
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getShopPage().catch(() => null)
  return {
    title: page?.seo?.metaTitle || "All Creations | Dania's Paint Brush",
    description:
      page?.seo?.metaDescription ||
      'Browse our complete catalog of handmade paintings, crochet bouquets, pipe cleaner crafts, and custom gifts.',
  }
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<CatalogFilters> }) {
  const [filters, page] = await Promise.all([searchParams, getShopPage()])

  return (
    <>
      {page?.layout?.length > 0 && <ComponentGenerator blocks={page.layout} />}
      <CatalogView
        filters={filters}
        kicker={page?.kicker}
        title={page?.title}
        intro={page?.content?.root?.children ? <LexicalNodeRenderer nodes={page.content.root.children} /> : null}
      />
    </>
  )
}
