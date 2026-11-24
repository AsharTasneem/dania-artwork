import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ShieldCheck, Truck, Sparkles, MessageCircle } from 'lucide-react'
import { ProductGallery } from '@/components/product/ProductGallery'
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
    title: product.seo?.metaTitle || `${product.title} | Dania's Paint Brush`,
    description: product.seo?.metaDescription || product.shortDescription,
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const [res, storeSettings] = await Promise.all([
    payload.find({
      collection: 'products',
      where: {
        and: [
          { slug: { equals: slug } },
          { status: { equals: 'published' } },
        ],
      },
      depth: 2,
      limit: 1,
    }),
    payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
  ])

  const product = res.docs[0]
  if (!product) notFound()

  const labelStoryHeading = storeSettings?.labelProductStoryHeading
  const labelSpecsHeading = storeSettings?.labelArtisanalSpecsHeading
  const labelTrust1 = storeSettings?.labelTrustHandmade
  const labelTrust2 = storeSettings?.labelTrustDelivery
  const labelTrust3 = storeSettings?.labelTrustGuarantee
  const labelTrust4 = storeSettings?.labelTrustInquiries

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

      <div className="py-8 md:py-14 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation (Sentence Case) */}
        <nav className="text-xs font-sans text-[var(--color-text-secondary)] mb-8 flex items-center flex-wrap gap-2">
          <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
          <span className="text-stone-300">/</span>
          <Link href="/shop" className="hover:text-[var(--color-primary)] transition-colors">Shop</Link>
          {productType && (
            <>
              <span className="text-stone-300">/</span>
              <Link href={`/types/${productType.slug}`} className="hover:text-[var(--color-primary)] transition-colors">
                {productType.name}
              </Link>
            </>
          )}
          <span className="text-stone-300">/</span>
          <span className="text-[var(--color-text-primary)] font-medium line-clamp-1">{product.title}</span>
        </nav>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Interactive Imagery Gallery */}
          <div className="lg:sticky lg:top-28">
            <ProductGallery
              images={product.images as any}
              productTitle={product.title}
              hasDiscount={hasDiscount}
              isNewArrival={product.isNewArrival || false}
              inventoryType={product.inventoryType}
            />
          </div>

          {/* Right: Product Story, Pricing & Actions */}
          <div className="flex flex-col space-y-6">
            <div>
              {productType && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-sans font-medium text-[var(--color-primary)] bg-[var(--color-primary)]/10 mb-3">
                  {productType.name}
                </span>
              )}
              {/* Product Title in Sentence Case (rendered exactly as in CMS, never uppercase) */}
              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[var(--color-text-primary)] leading-snug">
                {product.title}
              </h1>
              {product.sku && (
                <span className="text-xs font-sans text-[var(--color-text-muted)] block mt-2">
                  SKU: {product.sku}
                </span>
              )}
            </div>

            {/* Interactive Purchase & Inscription Form (Contains Dynamic Price & Options) */}
            <ProductPurchaseForm product={product as any} />

            {/* Studio Trust & Quality Guarantee Banner */}
            {(labelTrust1 || labelTrust2 || labelTrust3 || labelTrust4) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[var(--color-border-subtle)] text-xs text-[var(--color-text-secondary)]">
                {labelTrust1 && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-100 shadow-2xs">
                    <Sparkles className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                    <span>{labelTrust1}</span>
                  </div>
                )}
                {labelTrust2 && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-100 shadow-2xs">
                    <Truck className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                    <span>{labelTrust2}</span>
                  </div>
                )}
                {labelTrust3 && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-100 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-[#687A52] shrink-0" />
                    <span>{labelTrust3}</span>
                  </div>
                )}
                {labelTrust4 && (
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-stone-100 shadow-2xs">
                    <MessageCircle className="w-4 h-4 text-[var(--color-secondary)] shrink-0" />
                    <span>{labelTrust4}</span>
                  </div>
                )}
              </div>
            )}

            {/* Dynamic Specifications Table (If Configured) */}
            {dynamicAttributes.length > 0 && (
              <div className="pt-6 border-t border-[var(--color-border-subtle)] space-y-3">
                <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)]">
                  {labelSpecsHeading}
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs font-sans">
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
              <div className="pt-6 border-t border-[var(--color-border-subtle)] space-y-3">
                <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)]">
                  {labelStoryHeading}
                </h3>
                <div className="prose prose-stone text-xs leading-relaxed max-w-none text-[var(--color-text-secondary)]">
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
