import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: Request) {
  try {
    const { code, subtotal } = await request.json()

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { valid: false, message: 'Please provide a valid coupon code.' },
        { status: 400 }
      )
    }

    const payload = await getPayload({ config: configPromise })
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
        { valid: false, message: 'Coupon code not found or has expired.' },
        { status: 404 }
      )
    }

    const discount = discountRes.docs[0]
    const now = new Date()

    if (discount.validFrom && new Date(discount.validFrom) > now) {
      return NextResponse.json(
        { valid: false, message: 'This coupon is not active yet.' },
        { status: 400 }
      )
    }

    if (discount.validUntil && new Date(discount.validUntil) < now) {
      return NextResponse.json(
        { valid: false, message: 'This coupon has expired.' },
        { status: 400 }
      )
    }

    if (discount.maxRedemptions && (discount.redemptionCount || 0) >= discount.maxRedemptions) {
      return NextResponse.json(
        { valid: false, message: 'Coupon redemption limit has been reached.' },
        { status: 400 }
      )
    }

    const orderSubtotal = Number(subtotal) || 0
    if (discount.minOrderValue && orderSubtotal < discount.minOrderValue) {
      return NextResponse.json(
        {
          valid: false,
          message: `Minimum order value of Rs. ${discount.minOrderValue.toLocaleString()} required for this coupon.`,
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
      message:
        discount.type === 'percentage'
          ? `${discount.value}% discount applied!`
          : `Rs. ${discount.value.toLocaleString()} discount applied!`,
    })
  } catch (error) {
    console.error('Coupon validation error:', error)
    return NextResponse.json(
      { valid: false, message: 'Error validating coupon code.' },
      { status: 500 }
    )
  }
}
