import type { CouponFailure } from './pricing'

/** Customer-facing text for a coupon failure, taken from Store Settings. */
export function couponFailureMessage(labels: any, reason: CouponFailure, minOrderValue?: number | null): string {
  switch (reason) {
    case 'notActive':
      return labels?.messageCouponNotActive
    case 'expired':
      return labels?.messageCouponExpired
    case 'limit':
      return labels?.messageCouponLimit
    case 'minimum':
      return String(labels?.messageCouponMinimum || '').replace(
        '{amount}',
        `${labels?.currencySymbol ?? ''} ${(minOrderValue || 0).toLocaleString('en-US')}`,
      )
    default:
      return labels?.messageCouponNotFound
  }
}
