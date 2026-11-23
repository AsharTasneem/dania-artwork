import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { type ProductCardData } from '@/components/product/ProductCard'

export const dynamic = 'force-dynamic'

interface ProductTypePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductTypePageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'product-types',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const typeDoc = res.docs[0]
  if (!typeDoc) return { title: 'Craft Type Not Found | Dania Artwork' }

  return {
    title: typeDoc.seo?.metaTitle || `${typeDoc.name} | Dania Artwork`,
    description: typeDoc.seo?.metaDescription || typeDoc.description,
  }
}

export default async function ProductTypePage({ params }: ProductTypePageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const typeRes = await payload.find({
    collection: 'product-types',
    where: {
      and: [
        { slug: { equals: slug } },
        { isActive: { equals: true } },
      ],
    },
    limit: 1,
  })

  const productType = typeRes.docs[0]
  if (!productType) notFound()

  // Query products classified under this product type
  const productsRes = await payload.find({
    collection: 'products',
    where: {
      and: [
        { status: { equals: 'published' } },
        { productType: { equals: productType.id } },
      ],
    },
    sort: '-createdAt',
    limit: 24,
    depth: 1,
  })

  const products = productsRes.docs as unknown as ProductCardData[]

  return (
    <div className="py-12 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      {/* Craft Type Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-sans font-medium text-[var(--color-secondary)] block mb-2">
          Craft discipline
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
          {productType.name}
        </h1>
        <div className="w-12 h-[2px] bg-[var(--color-accent)] mx-auto mt-4 mb-4 rounded-full" />
        {productType.description && (
          <p className="text-sm font-sans text-[var(--color-text-secondary)] max-w-xl mx-auto leading-relaxed">
            {productType.description}
          </p>
        )}
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8">
          <p className="font-serif text-xl text-[var(--color-text-primary)] mb-2">
            No items currently available
          </p>
          <p className="text-xs text-[var(--color-text-secondary)] mb-6">
            Dania is currently crafting new pieces in this discipline. Browse our other handmade creations in the meantime.
          </p>
          <Link
            href="/shop"
            className="btn-primary"
          >
            Explore all products
          </Link>
        </div>
      ) : (
        <ProductGrid products={products} columns={4} />
      )}
    </div>
  )
}
