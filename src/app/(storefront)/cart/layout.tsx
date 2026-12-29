import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ProductGrid } from '@/components/product/ProductGrid'
import { toCardData } from '@/components/product/card-data'

export const dynamic = 'force-dynamic'

/** Adds a row of favourites under the bag. */
export default async function CartLayout({ children }: { children: React.ReactNode }) {
  // The bag itself is browser-side, so a failed lookup here only hides the favourites row
  let settings: any = null
  let res: any = { docs: [] }
  try {
    const payload = await getPayload({ config: configPromise })
    ;[settings, res] = await Promise.all([
      payload.findGlobal({ slug: 'store-settings', depth: 0 }),
      payload.find({ collection: 'products', where: { status: { equals: 'published' } }, sort: '-totalSales', limit: 4, depth: 1 }),
    ])
  } catch (error) {
    console.error('Could not load the favourites row:', error instanceof Error ? error.message : 'unknown error')
  }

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
