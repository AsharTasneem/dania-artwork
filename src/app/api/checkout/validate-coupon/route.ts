import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { clientKey, isRateLimited } from '@/lib/rate-limit'
import { couponFailureMessage } from '@/lib/checkout/coupon-messages'
import { evaluateCoupon } from '@/lib/checkout/pricing'

// Same rules as order creation. The subtotal sent here is only a preview; the order recalculates it.
export async function POST(request: Request) {
  let labels: any = {}
  try {
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings' })

    // Stops people guessing codes
    if (isRateLimited(`coupon:${clientKey(request)}`, 10 * 60 * 1000, 20)) {
      return NextResponse.json({ valid: false, message: labels.messageCheckoutTooMany }, { status: 429 })
    }

    let body: any = null
    try {
      body = await request.json()
    } catch {}
    const { code, subtotal } = body || {}

    if (!code || typeof code !== 'string' || code.length > 60) {
      return NextResponse.json({ valid: false, message: labels.messageCouponMissing }, { status: 400 })
    }

    const res = await payload.find({
      collection: 'discounts',
      where: { code: { equals: code.trim().toUpperCase() } },
      limit: 1,
      depth: 0,
    })
    const discount = res.docs[0]

    const result = evaluateCoupon(discount, Math.max(0, Number(subtotal) || 0))
    if (!result.ok) {
      return NextResponse.json(
        { valid: false, message: couponFailureMessage(labels, result.reason, discount?.minOrderValue) },
        { status: 400 }, // same status for every failure, so a missing code looks like an expired one
      )
    }

    return NextResponse.json({
      valid: true,
      code: discount.code,
      type: discount.type,
      value: discount.value,
      discountAmount: result.amount,
      message: String(labels.messageCouponApplied || '').replace(
        '{discount}',
        discount.type === 'percentage' ? `${discount.value}%` : `${labels.currencySymbol} ${discount.value.toLocaleString()}`,
      ),
    })
  } catch (error) {
    console.error('Coupon validation error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ valid: false, message: labels.messageCouponError }, { status: 500 })
  }
}
