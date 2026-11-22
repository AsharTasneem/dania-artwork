import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { resolveCollectionProducts } from '@/services/collection-rule-engine'

export const dynamic = 'force-dynamic'

interface CollectionPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'collections',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const collection = res.docs[0]
  if (!collection) return { title: 'Collection Not Found | Dania Artwork' }

  return {
    title: collection.seo?.metaTitle || `${collection.title} | Dania Artwork`,
    description: collection.seo?.metaDescription || collection.description,
  }
}

export default async function CollectionDetailPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const collectionRes = await payload.find({
    collection: 'collections',
    where: {
      and: [
        { slug: { equals: slug } },
        { isActive: { equals: true } },
      ],
    },
    limit: 1,
  })

  const collection = collectionRes.docs[0]
  if (!collection) notFound()

  const products = await resolveCollectionProducts(collection, 36)

  return (
    <div className="py-12 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Collection Header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Curated Showcase
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          {collection.title}
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
        {collection.description && (
          <p className="text-xs font-sans text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
            {collection.description}
          </p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] p-8">
          <p className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)] mb-2">
            No Products in Collection
          </p>
          <p className="text-xs text-[var(--color-text-secondary)] mb-6">
            There are currently no items matching the rules for this collection.
          </p>
          <Link
            href="/shop"
            className="px-6 py-2.5 bg-[var(--color-accent-charcoal)] text-white text-xs uppercase font-medium tracking-widest inline-block"
          >
            Explore All Products
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} columns={4} />
      )}
    </div>
  )
}
