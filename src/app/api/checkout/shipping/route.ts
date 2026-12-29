import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { FALLBACK_STANDARD_FEE, type ShippingOption } from '@/lib/checkout/pricing'
import { safepayConfigured } from '@/lib/safepay'

export const dynamic = 'force-dynamic'

/** Delivery options and fees from the CMS, so the checkout page never hardcodes them. */
export async function GET() {
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'shipping-methods',
      where: { isActive: { equals: true } },
      limit: 50,
      depth: 0,
      pagination: false,
    })

    const cheapest = new Map<string, ShippingOption>()
    for (const m of res.docs as any[]) {
      const speed = (m.speed || 'standard') as ShippingOption['speed']
      const current = cheapest.get(speed)
      if (!current || m.baseFee < current.baseFee) {
        cheapest.set(speed, { speed, baseFee: m.baseFee, freeShippingThreshold: m.freeShippingThreshold ?? null })
      }
    }
    if (!cheapest.has('standard')) {
      cheapest.set('standard', { speed: 'standard', baseFee: FALLBACK_STANDARD_FEE, freeShippingThreshold: null })
    }

    return NextResponse.json({ options: [...cheapest.values()], onlinePayment: safepayConfigured() })
  } catch (error) {
    console.error('Shipping options error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ options: [{ speed: 'standard', baseFee: FALLBACK_STANDARD_FEE, freeShippingThreshold: null }] })
  }
}
