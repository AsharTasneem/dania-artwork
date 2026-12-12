import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'

export const dynamic = 'force-dynamic'

/** Adds a row of favourites under the bag. */
export default async function CartLayout({ children }: { children: React.ReactNode }) {
  const payload = await getPayload({ config: configPromise })
  const [settings, res]: any[] = await Promise.all([
    payload.findGlobal({ slug: 'store-settings', depth: 0 }),
    payload.find({ collection: 'products', where: { status: { equals: 'published' } }, sort: '-totalSales', limit: 4, depth: 1 }),
  ])

  return (
    <>
      {children}
      {res.docs.length > 0 && (
        <section className="editorial-section">
          <div className="editorial-container">
            {settings?.labelMostLoved && <h2 className="section-title mb-9">{settings.labelMostLoved}</h2>}
            <ProductGrid products={res.docs.map(toCardData)} columns={4} />
          </div>
        </section>
      )}
    </>
  )
}
