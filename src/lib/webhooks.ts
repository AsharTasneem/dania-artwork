import { createHmac, timingSafeEqual } from 'node:crypto'

/** Constant-time comparison of two hex strings. */
export function safeEqualHex(a: string, b: string): boolean {
  const left = Buffer.from(a, 'utf8')
  const right = Buffer.from(b, 'utf8')
  return left.length === right.length && timingSafeEqual(left, right)
}

/** Safepay style: hex HMAC-SHA256 of the raw body, sent in a header. */
export function verifyBodyHmac(rawBody: string, signature: string | null, secret: string | undefined): boolean {
  if (!secret || !signature) return false
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex')
  return safeEqualHex(expected, signature.trim())
}

/** Stripe style: header "t=<unix>,v1=<hmac>" where hmac signs "<t>.<rawBody>". Rejects old timestamps. */
export function verifyStripeSignature(rawBody: string, header: string | null, secret: string | undefined, toleranceSeconds = 300): boolean {
  if (!secret || !header) return false
  const parts = header.split(',').map((p) => p.trim().split('='))
  const timestamp = parts.find(([k]) => k === 't')?.[1]
  const signatures = parts.filter(([k]) => k === 'v1').map(([, v]) => v)
  if (!timestamp || signatures.length === 0) return false
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > toleranceSeconds) return false
  const expected = createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex')
  return signatures.some((s) => safeEqualHex(expected, s))
}

/**
 * Marks an order paid, but only if it is still waiting for payment. Cancelled, refunded, dispatched or
 * already paid orders are left alone, so a repeated or replayed event changes nothing.
 */
export async function markOrderPaid(orderNumber: unknown): Promise<'updated' | 'ignored'> {
  if (typeof orderNumber !== 'string' || orderNumber.length === 0 || orderNumber.length > 60) return 'ignored'
  // Loaded here so the signature helpers above stay free of the CMS and can be tested alone
  const [{ getPayload }, { default: configPromise }] = await Promise.all([import('payload'), import('@payload-config')])
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'orders',
    where: {
      and: [
        { orderNumber: { equals: orderNumber } },
        { paymentStatus: { equals: 'unpaid' } },
        { status: { equals: 'pending_payment' } },
      ],
    },
    limit: 1,
    depth: 0,
  })
  const order = res.docs[0]
  if (!order) return 'ignored'
  await payload.update({
    collection: 'orders',
    id: order.id,
    data: { paymentStatus: 'paid', status: 'in_crafting_queue' },
  })
  return 'updated'
}
