import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'

export const dynamic = 'force-dynamic'

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const category = res.docs[0]
  if (!category) return { title: 'Category Not Found | Dania Artwork' }

  return {
    title: category.seo?.metaTitle || `${category.name} | Dania Artwork`,
    description: category.seo?.metaDescription || category.description,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const categoryRes = await payload.find({
    collection: 'categories',
    where: {
      and: [
        { slug: { equals: slug } },
        { isVisible: { equals: true } },
      ],
    },
    limit: 1,
  })

  const category = categoryRes.docs[0]
  if (!category) notFound()

  // Find all published products assigned to this category
  const productsRes = await payload.find({
    collection: 'products',
    where: {
      and: [
        { status: { equals: 'published' } },
        { categories: { contains: category.id } },
      ],
    },
    sort: '-createdAt',
    limit: 24,
    depth: 1,
  })

  const products = productsRes.docs as unknown as ProductCardData[]

  return (
    <div className="py-12 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Category Header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
          Category Collection
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)]">
          {category.name}
        </h1>
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-4" />
        {category.description && (
          <p className="text-xs font-sans text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] p-8">
          <p className="font-serif text-xl uppercase tracking-wider text-[var(--color-text-primary)] mb-2">
            No Products Yet
          </p>
          <p className="text-xs text-[var(--color-text-secondary)] mb-6">
            New handmade items in this category are being created in our studio. Check back soon.
          </p>
          <Link
            href="/shop"
            className="px-6 py-2.5 bg-[var(--color-accent-charcoal)] text-white text-xs uppercase font-medium tracking-widest inline-block"
          >
            Explore Other Creations
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} columns={4} />
      )}
    </div>
  )
}
