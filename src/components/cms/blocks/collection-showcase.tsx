import React from 'react'
import Link from 'next/link'
import { ProductGrid } from '@/components/product/ProductGrid'
import { resolveCollectionProducts } from '@/services/collection-rule-engine'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

interface CollectionShowcaseProps {
  data: {
    collection?: any
    titleOverride?: string | null
    subtitle?: string | null
    limit?: number | null
    actionButtonLabel?: string | null
  }
}

export async function CollectionShowcase({ data }: CollectionShowcaseProps) {
  if (!data?.collection) return null

  let collection = data.collection

  // If only an ID was provided, resolve the full collection document
  if (typeof collection === 'string') {
    try {
      const payload = await getPayload({ config: configPromise })
      collection = await payload.findByID({
        collection: 'collections',
        id: collection,
        depth: 1,
      })
    } catch (err) {
      console.error('Failed to resolve collection by ID:', err)
      return null
    }
  }

  if (!collection || !collection.isActive) return null

  const products = await resolveCollectionProducts(collection, data.limit || 8)
  // Strict No-Fallback: If no products match the collection rules, do not render an empty block
  if (!products || products.length === 0) return null

  const title = data.titleOverride || collection.title
  const actionLabel = data.actionButtonLabel || 'VIEW COLLECTION'

  return (
    <section className="py-12 md:py-20 bg-[var(--color-surface-subtle)] border-y border-[var(--color-border-subtle)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          {data.subtitle && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {data.subtitle}
            </span>
          )}
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
            {title}
          </h2>
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
        </div>

        <ProductGrid products={products} columns={4} />

        <div className="text-center mt-12 md:mt-16">
          <Link
            href={`/collections/${collection.slug}`}
            className="px-10 py-3.5 bg-[var(--color-accent-charcoal)] hover:bg-[var(--color-accent-charcoal-hover)] text-white text-xs uppercase font-sans font-medium tracking-[0.2em] transition-all duration-300 hover:scale-102 inline-block shadow-sm"
          >
            {actionLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
