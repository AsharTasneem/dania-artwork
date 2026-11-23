import React from 'react'
import Link from 'next/link'
import { ProductGrid } from '@/components/product/ProductGrid'
import { resolveCollectionProducts } from '@/services/collection-rule-engine'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getLinkHref } from '@/lib/get-link-href'

interface CollectionShowcaseProps {
  data: {
    collection?: any
    titleOverride?: string | null
    subtitle?: string | null
    limit?: number | null
    label?: string | null
    linkType?: 'internal' | 'custom' | null
    internalDoc?: any
    url?: string | null
    newTab?: boolean | null
    cta?: any
    actionButtonLabel?: string | null
    [key: string]: any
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
  if (!products || products.length === 0) return null

  const title = data.titleOverride || collection.title

  // Unified CTA resolution: Render ONLY IF label is provided
  const linkObj = data.cta || data
  const label = (data.label || data.actionButtonLabel || data.cta?.label || '').trim()
  const cmsHref = getLinkHref(linkObj)
  const href = cmsHref !== '#' ? cmsHref : collection.slug ? `/collections/${collection.slug}` : '#'
  const isNewTab = Boolean(data.newTab || data.cta?.newTab)
  const target = isNewTab ? '_blank' : undefined
  const rel = isNewTab ? 'noopener noreferrer' : undefined

  return (
    <section className="py-12 md:py-20 bg-[var(--color-surface-subtle)] border-y border-[var(--color-border-subtle)]">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          {data.subtitle && (
            <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
              {data.subtitle}
            </span>
          )}
          {title && (
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
              {title}
            </h2>
          )}
          <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
        </div>

        <ProductGrid products={products} columns={4} />

        {/* Action Button: Renders ONLY if label exists */}
        {label && (
          <div className="text-center mt-12 md:mt-16">
            <Link
              href={href}
              target={target}
              rel={rel}
              className="btn-primary"
            >
              {label}
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
