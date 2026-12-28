import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'
import { BenefitCards } from '@/components/cms/blocks/benefit-cards'
import { AnimatedDetails } from '@/components/ui/AnimatedDetails'
import { asArray, asDoc, hasText } from '@/lib/cms'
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

  const settings: any = storeSettings
  const doc: any = product
  const hasDiscount = typeof doc.salePrice === 'number' && doc.salePrice > 0 && typeof doc.price === 'number' && doc.salePrice < doc.price
  const primaryImageUrl = doc.images?.[0]?.image?.url
  const productType = asDoc(doc.productType)
  const dynamicAttributes = Array.isArray(doc.dynamicAttributes) ? doc.dynamicAttributes : []
  const lines = (text?: string | null) => String(text || '').split('\n').map((l) => l.trim()).filter(Boolean)

  const categoryIds = asArray<any>(doc.categories).map((c) => (c && typeof c === 'object' ? c.id : c)).filter(Boolean)
  const [relatedRes, reviewsRes, homeRes] = await Promise.all([
    payload.find({
      collection: 'products',
      where: {
        and: [
          { status: { equals: 'published' } },
          { id: { not_equals: doc.id } },
          ...(categoryIds.length ? [{ categories: { in: categoryIds } }] : []),
        ],
      },
      limit: 4,
      depth: 1,
    }),
    payload.find({ collection: 'reviews', where: { and: [{ product: { equals: doc.id } }, { status: { equals: 'approved' } }] }, limit: 100, depth: 0 }),
    payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1, depth: 0 }),
  ])
  // Top up "Pairs well with" from the rest of the shop when the category is small
  let related = relatedRes.docs as any[]
  if (related.length < 4) {
    const more = await payload.find({
      collection: 'products',
      where: { and: [{ status: { equals: 'published' } }, { id: { not_in: [doc.id, ...related.map((r) => r.id)] } }] },
      limit: 4 - related.length,
      depth: 1,
    })
    related = [...related, ...more.docs]
  }
  const hasDetails = Boolean(
    lines(doc.details).length || dynamicAttributes.length || doc.sku || doc.description?.root?.children?.length,
  )
  const reviews = asArray<any>(reviewsRes.docs)
  const rating = reviews.length ? Math.min(5, reviews.reduce((sum, r) => sum + (Number(r?.rating) || 0), 0) / reviews.length) : 0
  const benefits = (homeRes.docs[0] as any)?.layout?.find((b: any) => b.blockType === 'benefitCards')

  // Internal figures must not reach the browser
  const { costPrice: _cost, totalSales: _sales, ...publicProduct } = doc

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: doc.title,
    image: primaryImageUrl ? [primaryImageUrl] : [],
    description: doc.shortDescription,
    sku: doc.sku,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: hasDiscount ? doc.salePrice : doc.price || 0,
      availability:
        doc.inventoryType === 'made_to_order' || (doc.stockQuantity || 0) > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
    },
  }

  const crumb = 'transition-colors hover:text-[var(--color-text-primary)]'
  const panel = 'panel rounded-[10px] bg-[var(--color-surface-subtle)]'
  const panelBody = 'space-y-1.5 px-[22px] pb-5 text-sm leading-relaxed text-[var(--color-text-secondary)]'

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <div className="editorial-container pt-6">
        <nav className="enter-up mb-6 flex flex-wrap gap-2 text-[0.8125rem] text-[var(--color-text-muted)]">
          {hasText(settings?.labelBreadcrumbHome) && (
            <>
              <Link href="/" className={crumb}>{settings.labelBreadcrumbHome}</Link>
              <span>/</span>
            </>
          )}
          {hasText(settings?.labelBreadcrumbShop) && (
            <>
              <Link href="/shop" className={crumb}>{settings.labelBreadcrumbShop}</Link>
              <span>/</span>
            </>
          )}
          {productType && hasText(productType.slug) && hasText(productType.name) && (
            <>
              <Link href={`/types/${productType.slug}`} className={crumb}>{productType.name}</Link>
              <span>/</span>
            </>
          )}
          {hasText(doc.title) && <span className="text-[var(--color-text-primary)]">{doc.title}</span>}
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-[72px]">
          <ProductGallery images={doc.images} productTitle={doc.title} />

          <div className="enter-up enter-d2 pt-2 lg:sticky lg:top-40">
            {productType && hasText(productType.name) && <span className="eyebrow">{productType.name}</span>}
            {hasText(doc.title) && <h1 className="page-title">{doc.title}</h1>}
            {rating > 0 && (
              <p className="mt-4 text-[0.8125rem] text-[var(--color-text-muted)]">
                <span className="tracking-[0.2em] text-[var(--color-text-primary)]">{'★'.repeat(Math.round(rating))}</span>{' '}
                {rating.toFixed(1)} ({reviews.length})
              </p>
            )}

            <ProductPurchaseForm product={publicProduct} />

            <div className="mt-8 space-y-2.5">
              {hasDetails && (
              <AnimatedDetails className={panel} defaultOpen summary={settings?.labelDetails}>
                <div className={panelBody}>
                  {lines(doc.details).map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                  {dynamicAttributes.map((attr: any, i: number) =>
                    attr.attributeName && attr.value !== undefined && attr.value !== null ? (
                      <p key={`a${i}`}>{attr.attributeName}: {String(attr.value)} {attr.unit || ''}</p>
                    ) : null,
                  )}
                  {doc.sku && <p>{settings?.labelSku}: {doc.sku}</p>}
                  {doc.description?.root?.children && <LexicalNodeRenderer nodes={doc.description.root.children} />}
                </div>
              </AnimatedDetails>
              )}
              {lines(doc.care).length > 0 && (
                <AnimatedDetails className={panel} summary={settings?.labelCare}>
                  <div className={panelBody}>
                    {lines(doc.care).map((l, i) => (
                      <p key={i}>{l}</p>
                    ))}
                  </div>
                </AnimatedDetails>
              )}
              {settings?.textShippingReturns && (
                <AnimatedDetails className={panel} summary={settings.labelShippingReturns}>
                  <div className={panelBody}>
                    <p className="whitespace-pre-line">{settings.textShippingReturns}</p>
                  </div>
                </AnimatedDetails>
              )}
            </div>
            {settings?.textShipNote && <p className="mt-4 text-[0.84rem] text-[var(--color-text-muted)]">{settings.textShipNote}</p>}
          </div>
        </div>

        {related.length > 0 && (
          <section className="editorial-section">
            {settings?.labelPairsWell && <h2 className="section-title mb-9">{settings.labelPairsWell}</h2>}
            <ProductGrid products={related.map(toCardData)} columns={4} />
          </section>
        )}
      </div>

      {benefits && <BenefitCards data={benefits} />}
    </>
  )
}
