import { NextResponse } from 'next/server'
import { markOrderPaid } from '@/lib/webhooks'
import { verifySafepaySignature } from '@/lib/safepay'

// Safepay calls this when a payment succeeds, even if the buyer closed the tab.
// Fails closed: nothing happens unless SAFEPAY_WEBHOOK_SECRET is set and the signature is valid.
export async function POST(request: Request) {
  const secret = process.env.SAFEPAY_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 })
  }

  try {
    const rawBody = await request.text()
    if (!verifySafepaySignature(rawBody, request.headers.get('x-sfpy-signature'), secret)) {
      return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 })
    }

    let event: any
    try {
      event = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid body.' }, { status: 400 })
    }

    // Other event types (failed, refunded, subscriptions...) are acknowledged and ignored for now
    if (event?.type === 'payment.succeeded' && event?.data?.state === 'TRACKER_ENDED') {
      await markOrderPaid({
        orderNumber: event.data.metadata?.order_id,
        tracker: typeof event.data.tracker === 'string' ? event.data.tracker : null,
        amountPaisa: typeof event.data.amount === 'number' ? event.data.amount : null,
        currency: typeof event.data.currency === 'string' ? event.data.currency : null,
      })
    }

    // 200 stops Safepay from retrying
    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Safepay webhook error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'Webhook processing error.' }, { status: 500 })
  }
}
