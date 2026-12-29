/**
 * Order maths, kept free of Payload and Next so it can be tested on its own.
 * The browser never decides a price: everything here runs on the server from database values.
 */

export const MAX_LINES = 50
export const MAX_QUANTITY = 20
export const MAX_NOTE_CHARS = 500

/** Payment methods that can complete today. Online gateways are not wired up yet. */
export const ENABLED_PAYMENT_METHODS = ['cod', 'bank_transfer'] as const
export type EnabledPaymentMethod = (typeof ENABLED_PAYMENT_METHODS)[number]

export type ShippingSpeed = 'standard' | 'express'

/** Used only when no standard shipping method has been set up in the CMS. */
export const FALLBACK_STANDARD_FEE = 250

type PriceFields = {
  price?: number | null
  salePrice?: number | null
}

/** Price of one unit: a variant's own price wins, then a valid sale price, then the regular price. */
export function unitPrice(product: PriceFields, variant?: { priceOverride?: number | null } | null): number {
  if (variant && typeof variant.priceOverride === 'number' && variant.priceOverride > 0) {
    return variant.priceOverride
  }
  const price = Number(product.price) || 0
  const sale = Number(product.salePrice) || 0
  return sale > 0 && sale < price ? sale : price
}

export type ShippingOption = {
  speed: ShippingSpeed
  baseFee: number
  freeShippingThreshold?: number | null
}

/** Shipping fee for one option; free once the subtotal reaches the option's threshold. */
export function shippingFeeFor(option: ShippingOption, subtotal: number): number {
  const threshold = option.freeShippingThreshold
  if (typeof threshold === 'number' && threshold > 0 && subtotal >= threshold) return 0
  return Math.max(0, Number(option.baseFee) || 0)
}

export type CouponLike = {
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrderValue?: number | null
  maxRedemptions?: number | null
  redemptionCount?: number | null
  validFrom?: string | null
  validUntil?: string | null
  isActive?: boolean | null
}

export type CouponFailure = 'notFound' | 'notActive' | 'expired' | 'limit' | 'minimum'

export type CouponResult = { ok: true; amount: number } | { ok: false; reason: CouponFailure }

/** Checks every coupon rule and works out the discount. The amount never exceeds the subtotal. */
export function evaluateCoupon(coupon: CouponLike | null | undefined, subtotal: number, now = new Date()): CouponResult {
  if (!coupon || coupon.isActive === false) return { ok: false, reason: 'notFound' }
  if (coupon.validFrom && new Date(coupon.validFrom) > now) return { ok: false, reason: 'notActive' }
  if (coupon.validUntil && new Date(coupon.validUntil) < now) return { ok: false, reason: 'expired' }
  if (coupon.maxRedemptions && (coupon.redemptionCount || 0) >= coupon.maxRedemptions) {
    return { ok: false, reason: 'limit' }
  }
  if (coupon.minOrderValue && subtotal < coupon.minOrderValue) return { ok: false, reason: 'minimum' }

  const value = Math.max(0, Number(coupon.value) || 0)
  const raw = coupon.type === 'percentage' ? Math.round((subtotal * Math.min(value, 100)) / 100) : value
  return { ok: true, amount: Math.min(raw, subtotal) }
}

export function isPaymentEnabled(method: string): boolean {
  return (ENABLED_PAYMENT_METHODS as readonly string[]).includes(method)
}

/** What one unit in the bag costs: the sale price when it is lower than the regular one (the same rule the server applies). */
export function cartUnitPrice(item: { price: number; salePrice?: number | null }): number {
  const sale = Number(item.salePrice) || 0
  return sale > 0 && sale < item.price ? sale : item.price
}
