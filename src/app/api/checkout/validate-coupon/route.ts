import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: Request) {
  let labels: any = {}
  try {
    const { code, subtotal } = await request.json()
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings' })

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { valid: false, message: labels.messageCouponMissing },
        { status: 400 }
      )
    }

    const normalizedCode = code.trim().toUpperCase()

    const discountRes = await payload.find({
      collection: 'discounts',
      where: {
        code: { equals: normalizedCode },
        isActive: { equals: true },
      },
      limit: 1,
    })

    if (!discountRes.docs || discountRes.docs.length === 0) {
      return NextResponse.json(
        { valid: false, message: labels.messageCouponNotFound },
        { status: 404 }
      )
    }

    const discount = discountRes.docs[0]
    const now = new Date()

    if (discount.validFrom && new Date(discount.validFrom) > now) {
      return NextResponse.json(
        { valid: false, message: labels.messageCouponNotActive },
        { status: 400 }
      )
    }

    if (discount.validUntil && new Date(discount.validUntil) < now) {
      return NextResponse.json(
        { valid: false, message: labels.messageCouponExpired },
        { status: 400 }
      )
    }

    if (discount.maxRedemptions && (discount.redemptionCount || 0) >= discount.maxRedemptions) {
      return NextResponse.json(
        { valid: false, message: labels.messageCouponLimit },
        { status: 400 }
      )
    }

    const orderSubtotal = Number(subtotal) || 0
    if (discount.minOrderValue && orderSubtotal < discount.minOrderValue) {
      return NextResponse.json(
        {
          valid: false,
          message: String(labels.messageCouponMinimum || '').replace('{amount}', `${labels.currencySymbol} ${discount.minOrderValue.toLocaleString()}`),
        },
        { status: 400 }
      )
    }

    let calculatedDiscount = 0
    if (discount.type === 'percentage') {
      calculatedDiscount = Math.round((orderSubtotal * discount.value) / 100)
    } else {
      calculatedDiscount = Math.min(discount.value, orderSubtotal)
    }

    return NextResponse.json({
      valid: true,
      code: discount.code,
      type: discount.type,
      value: discount.value,
      discountAmount: calculatedDiscount,
      message: String(labels.messageCouponApplied || '').replace(
        '{discount}',
        discount.type === 'percentage' ? `${discount.value}%` : `${labels.currencySymbol} ${discount.value.toLocaleString()}`,
      ),
    })
  } catch (error) {
    console.error('Coupon validation error:', error)
    return NextResponse.json(
      { valid: false, message: labels.messageCouponError },
      { status: 500 }
    )
  }
}
