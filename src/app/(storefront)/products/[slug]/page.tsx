import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductPurchaseForm } from '@/components/product/ProductPurchaseForm'
import { LexicalNodeRenderer } from '@/components/cms/blocks/rich-text-section'

export const dynamic = 'force-dynamic'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const product = res.docs[0]

  if (!product) return { title: 'Product Not Found | Dania Artwork' }

  return {
    title: product.seo?.metaTitle || `${product.title} | Dania Artwork`,
    description: product.seo?.metaDescription || product.shortDescription,
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const res = await payload.find({
    collection: 'products',
    where: {
      and: [
        { slug: { equals: slug } },
        { status: { equals: 'published' } },
      ],
    },
    depth: 2,
    limit: 1,
  })

  const product = res.docs[0]
  if (!product) notFound()

  const hasDiscount = typeof product.salePrice === 'number' && product.salePrice > 0 && typeof product.price === 'number' && product.salePrice < product.price
  const images = (product.images || []) as Array<{ image: { url: string; alt?: string } }>
  const primaryImageUrl = images[0]?.image?.url
  const productType = typeof product.productType === 'object' ? product.productType : null
  const dynamicAttributes = Array.isArray(product.dynamicAttributes) ? product.dynamicAttributes : []

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.title,
    image: primaryImageUrl ? [primaryImageUrl] : [],
    description: product.shortDescription,
    sku: product.sku,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: hasDiscount ? product.salePrice : (product.price || 0),
      availability:
        product.inventoryType === 'made_to_order' || (product.stockQuantity || 0) > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="py-10 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs font-sans uppercase tracking-widest text-[var(--color-text-muted)] mb-8 flex items-center space-x-2">
          <Link href="/" className="hover:text-[var(--color-text-primary)]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--color-text-primary)]">Shop</Link>
          {productType && (
            <>
              <span>/</span>
              <Link href={`/types/${productType.slug}`} className="hover:text-[var(--color-text-primary)]">
                {productType.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-[var(--color-text-primary)] font-medium line-clamp-1">{product.title}</span>
        </nav>

        {/* Product Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Product Imagery Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square w-full bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] overflow-hidden">
              {primaryImageUrl ? (
                <Image
                  src={primaryImageUrl}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-stone-400">
                  Artwork Photo
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {images.map((imgObj, idx) => {
                  const url = imgObj.image?.url
                  if (!url) return null
                  return (
                    <div
                      key={idx}
                      className="relative w-20 h-20 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] shrink-0 overflow-hidden"
                    >
                      <Image src={url} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Product Story, Pricing & Actions */}
          <div className="flex flex-col space-y-6">
            <div>
              {productType && (
                <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
                  {productType.name}
                </span>
              )}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-wider font-light text-[var(--color-text-primary)] leading-tight">
                {product.title}
              </h1>
              <span className="text-[11px] font-sans text-[var(--color-text-muted)] tracking-widest block mt-2">
                SKU: {product.sku}
              </span>
            </div>

            {/* Price Display */}
            <div className="flex items-center space-x-4 py-2 border-y border-[var(--color-border-subtle)]">
              {hasDiscount ? (
                <>
                  <span className="font-serif text-3xl font-light text-[var(--color-text-primary)]">
                    Rs. {product.salePrice?.toLocaleString()}
                  </span>
                  <span className="text-base line-through text-stone-400 font-sans">
                    Rs. {(product.price || 0).toLocaleString()}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[var(--color-accent-coral)] text-white rounded-xs">
                    Sale
                  </span>
                </>
              ) : (
                <span className="font-serif text-3xl font-light text-[var(--color-text-primary)]">
                  Rs. {(product.price || 0).toLocaleString()}
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="text-xs font-sans text-[var(--color-text-secondary)] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Interactive Purchase & Inscription Form */}
            <ProductPurchaseForm product={product as any} />

            {/* Dynamic Specifications Table (If Configured) */}
            {dynamicAttributes.length > 0 && (
              <div className="pt-8 border-t border-[var(--color-border-subtle)] space-y-4">
                <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)]">
                  Artisanal Specifications
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs font-sans">
                  {dynamicAttributes.map((attr: any, idx: number) => {
                    if (!attr.attributeName || attr.value === undefined || attr.value === null) return null
                    return (
                      <div key={idx} className="flex justify-between border-b border-stone-100 pb-1.5">
                        <dt className="text-[var(--color-text-secondary)]">{attr.attributeName}:</dt>
                        <dd className="font-medium text-[var(--color-text-primary)] text-right">
                          {String(attr.value)} {attr.unit ? ` ${attr.unit}` : ''}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </div>
            )}

            {/* Full Rich Text Story */}
            {product.description?.root?.children && (
              <div className="pt-8 border-t border-[var(--color-border-subtle)] space-y-4">
                <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)]">
                  The Story Behind This Piece
                </h3>
                <div className="prose prose-stone text-xs leading-relaxed">
                  <LexicalNodeRenderer nodes={product.description.root.children} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
