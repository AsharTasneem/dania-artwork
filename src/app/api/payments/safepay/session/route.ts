import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { clientKey, isRateLimited } from '@/lib/rate-limit'
import { confirmSafepayOrder } from '@/lib/payment-orders'
import { createPaymentSession, safepayConfigured, siteUrl } from '@/lib/safepay'

// "Pay now" on the confirmation page: starts a fresh Safepay payment for an order that is still waiting for one.
// The order is found by its secret token, and the amount is always the saved order total.
export async function POST(request: Request) {
  let labels: any = {}
  try {
    const payload = await getPayload({ config: configPromise })
    labels = await payload.findGlobal({ slug: 'store-settings', depth: 0 })

    if (isRateLimited(`pay:${clientKey(request)}`, 10 * 60 * 1000, 15)) {
      return NextResponse.json({ error: labels.messageCheckoutTooMany }, { status: 429 })
    }

    let body: any = null
    try {
      body = await request.json()
    } catch {}
    const token = typeof body?.token === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(body.token) ? body.token : null
    if (!token) return NextResponse.json({ error: labels.messageOrderError }, { status: 400 })

    if (!safepayConfigured()) return NextResponse.json({ error: labels.messagePaymentUnavailable }, { status: 503 })

    const res = await payload.find({ collection: 'orders', where: { accessToken: { equals: token } }, limit: 1, depth: 0 })
    const order: any = res.docs[0]
    if (!order || order.paymentMethod !== 'safepay') return NextResponse.json({ error: labels.messageOrderError }, { status: 404 })

    // Already paid (for example the webhook arrived first): nothing to pay
    if (await confirmSafepayOrder(order)) return NextResponse.json({ paid: true })
    if (order.paymentStatus !== 'unpaid' || order.status !== 'pending_payment') {
      return NextResponse.json({ error: labels.messageOrderError }, { status: 409 })
    }

    const session = await createPaymentSession({
      orderNumber: order.orderNumber,
      totalRupees: Number(order.totalAmount),
      accessToken: order.accessToken,
      baseUrl: siteUrl(request),
    })
    await payload.update({ collection: 'orders', id: order.id, data: { paymentReference: session.tracker } })
    return NextResponse.json({ url: session.checkoutUrl })
  } catch (error) {
    console.error('Could not start the Safepay payment:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: labels.messagePaymentUnavailable || labels.messageOrderError }, { status: 502 })
  }
}
