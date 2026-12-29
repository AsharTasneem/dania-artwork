import { createHmac, timingSafeEqual } from 'node:crypto'
import Safepay from '@sfpy/node-core'

/**
 * Safepay (Pakistan) hosted checkout, server side only. The browser never sees the keys or decides an amount.
 *
 * Environment variables:
 *   SAFEPAY_PUBLIC_KEY, SAFEPAY_SECRET_KEY   from the Safepay dashboard (sandbox and live have different keys)
 *   SAFEPAY_ENVIRONMENT                      "sandbox" or "production". In development it defaults to sandbox.
 *                                            In production it must be set on purpose, so test money is never mistaken for real.
 *   SAFEPAY_WEBHOOK_SECRET                   the "shared secret" of the webhook endpoint (Developers > Endpoints)
 */

export type SafepayEnvironment = 'sandbox' | 'production'

const HOSTS: Record<SafepayEnvironment, string> = {
  sandbox: 'https://sandbox.api.getsafepay.com',
  production: 'https://api.getsafepay.com',
}

/** "sandbox", "production", or null when this server must not take online payments. */
export function safepayEnvironment(): SafepayEnvironment | null {
  const configured = process.env.SAFEPAY_ENVIRONMENT?.trim().toLowerCase()
  if (configured === 'sandbox' || configured === 'production') return configured
  return process.env.NODE_ENV === 'production' ? null : 'sandbox'
}

export const safepayConfigured = (): boolean =>
  Boolean(process.env.SAFEPAY_PUBLIC_KEY && process.env.SAFEPAY_SECRET_KEY && safepayEnvironment())

const client = (): any => {
  const environment = safepayEnvironment()
  if (!environment || !process.env.SAFEPAY_SECRET_KEY) throw new Error('Safepay is not configured')
  return new (Safepay as any)(process.env.SAFEPAY_SECRET_KEY, { authType: 'secret', host: HOSTS[environment] })
}

/** Safepay amounts are in the smallest unit: paisa. Rs 100.00 is 10000. */
export const toPaisa = (rupees: number): number => Math.round(rupees * 100)

/** The public address of this site, for the pages Safepay sends the buyer back to. */
export function siteUrl(request?: Request): string {
  const configured = process.env.NEXT_PUBLIC_SERVER_URL?.trim().replace(/\/+$/, '')
  if (configured) return configured
  if (request) return new URL(request.url).origin
  throw new Error('NEXT_PUBLIC_SERVER_URL is not set')
}

export type PaymentSession = { tracker: string; checkoutUrl: string }

/**
 * Starts a payment for an order and returns the Safepay page to send the buyer to.
 * The amount comes from the order total saved on the server, never from the browser.
 */
export async function createPaymentSession(args: {
  orderNumber: string
  totalRupees: number
  accessToken: string
  baseUrl: string
}): Promise<PaymentSession> {
  const environment = safepayEnvironment()!
  const safepay = client()

  const session = await safepay.payments.session.setup({
    merchant_api_key: process.env.SAFEPAY_PUBLIC_KEY,
    intent: 'CYBERSOURCE',
    mode: 'payment',
    entry_mode: 'raw',
    currency: 'PKR',
    amount: toPaisa(args.totalRupees),
    metadata: { source: 'hosted', order_id: args.orderNumber },
  })
  const tracker: string | undefined = session?.data?.tracker?.token
  if (!tracker) throw new Error('Safepay did not return a tracker')

  const passport = await safepay.client.passport.create()
  const tbt: string | undefined = typeof passport?.data === 'string' ? passport.data : undefined
  if (!tbt) throw new Error('Safepay did not return a checkout token')

  const back = `${args.baseUrl}/order-success/${args.accessToken}`
  const checkoutUrl: string = safepay.checkout.createCheckoutUrl({
    env: environment,
    tbt,
    tracker,
    source: 'hosted',
    // Safepay adds ?tracker=... when it sends the buyer back; the page checks the payment itself
    redirect_url: back,
    cancel_url: `${back}?payment=cancelled`,
  })
  return { tracker, checkoutUrl }
}

export type TrackerStatus = { tracker: string; state: string; paid: boolean; amountPaisa: number | null; currency: string | null; orderNumber: string | null }

/** Asks Safepay directly what happened to a payment. This is the source of truth, not the browser's redirect. */
export async function fetchPaymentStatus(tracker: string): Promise<TrackerStatus> {
  const response = await client().reporter.payments.fetch(tracker)
  // The lookup returns the tracker directly under "data"; older docs show it under "data.tracker"
  const t = response?.data?.tracker ?? response?.data ?? {}
  const quote = t.purchase_totals?.quote_amount
  const state = String(t.state || '')
  return {
    tracker,
    state,
    paid: state === 'TRACKER_ENDED',
    amountPaisa: typeof quote?.amount === 'number' ? quote.amount : null,
    currency: typeof quote?.currency === 'string' ? quote.currency : null,
    orderNumber: typeof t.metadata?.order_id === 'string' ? t.metadata.order_id : null,
  }
}

/** Webhook signature: HMAC-SHA512 (hex) of the raw request body, using the endpoint's shared secret. */
export function verifySafepaySignature(rawBody: string, signature: string | null, secret: string | undefined): boolean {
  if (!secret || !signature) return false
  const expected = createHmac('sha512', secret).update(rawBody).digest('hex')
  const a = Buffer.from(expected, 'utf8')
  const b = Buffer.from(signature.trim().toLowerCase(), 'utf8')
  return a.length === b.length && timingSafeEqual(a, b)
}
