import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { SpotlightBuy } from './spotlight-buy'
import { asArray, hasText } from '@/lib/cms'

export async function ProductSpotlight({ data }: { data: any }) {
  const id = typeof data?.product === 'object' ? data.product?.id : data?.product
  if (!id) return null

  let product: any = null
  try {
    const payload = await getPayload({ config: configPromise })
    product = await payload.findByID({ collection: 'products', id, depth: 2 })
  } catch (error) {
    console.error('Failed to load spotlight product:', error)
  }
  if (!product || product.status !== 'published' || !hasText(product.slug)) return null

  const chosen = asArray(data?.images).filter((m: any) => m?.url)
  const own = asArray(product.images).map((row: any) => row?.image).filter((m: any) => m?.url)
  const images = (chosen.length ? chosen : own).slice(0, 3)
  const [main, ...thumbs] = images

  // Pass only public fields to the client component
  const buyable = {
    id: String(product.id),
    title: product.title,
    price: product.price || 0,
    salePrice: product.salePrice,
    inventoryType: product.inventoryType,
    stockQuantity: product.stockQuantity,
    prepTimeMinDays: product.prepTimeMinDays,
    prepTimeMaxDays: product.prepTimeMaxDays,
    image: own[0]?.url || null,
    variants: product.hasVariants
      ? asArray(product.variants)
          .filter((v: any) => v && typeof v === 'object' && v.title)
          .map((v: any) => ({ id: v.id, title: v.title, priceOverride: v.priceOverride, stockQuantity: v.stockQuantity }))
      : [],
  }

  return (
    <section className="editorial-section">
      <div className="editorial-container">
        {hasText(data?.eyebrow) && <span className="eyebrow">{data.eyebrow}</span>}
        {hasText(data?.title) && <h2 className="section-title mb-8">{data.title}</h2>}

        <div className="grid gap-3 lg:grid-cols-[421fr_405fr_486fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[var(--color-surface-subtle)] lg:aspect-auto lg:h-[580px]">
            {main && <Image src={main.url} alt={main.alt || product.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />}
          </div>
          <div className={`grid gap-3 lg:h-[580px] ${thumbs.length > 1 ? 'grid-cols-2 lg:grid-cols-1 lg:grid-rows-2' : 'grid-cols-1'}`}>
            {thumbs.map((image: any, i: number) => (
              <div key={i} className="relative min-h-[14rem] overflow-hidden rounded-xl bg-[var(--color-surface-subtle)] lg:min-h-0">
                <Image src={image.url} alt={image.alt || product.title} fill sizes="(max-width: 1024px) 50vw, 16vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start rounded-xl bg-[var(--color-surface-subtle)] p-7 lg:h-[580px] lg:p-[46px]">
            {hasText(data?.tag) && <span className="mb-5 rounded-md bg-[var(--color-surface-overlay)] px-3 py-[7px] text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">{data.tag}</span>}
            <h3 className="font-serif text-[2.5rem] italic leading-[1.05]">
              <Link href={`/products/${product.slug}`}>{product.title}</Link>
            </h3>
            {(hasText(data?.description) || hasText(product.shortDescription)) && (
              <p className="mt-[22px] text-[0.9375rem] leading-[1.65] text-[var(--color-text-secondary)]">{hasText(data?.description) ? data.description : product.shortDescription}</p>
            )}
            <SpotlightBuy product={buyable} />
            {hasText(data?.viewProductLabel) && (
              <Link href={`/products/${product.slug}`} className="mt-[18px] self-center text-[0.8125rem] text-[var(--color-text-muted)] underline underline-offset-4">
                {data.viewProductLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
