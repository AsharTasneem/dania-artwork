import { NextResponse } from 'next/server'
import { markOrderPaid, verifyStripeSignature } from '@/lib/webhooks'

// Fails closed: nothing happens unless STRIPE_WEBHOOK_SECRET is set and the signature is valid.
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 })
  }

  try {
    const rawBody = await request.text()
    if (!verifyStripeSignature(rawBody, request.headers.get('stripe-signature'), secret)) {
      return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 })
    }

    let event: any
    try {
      event = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid body.' }, { status: 400 })
    }

    if (event?.type === 'checkout.session.completed' || event?.type === 'payment_intent.succeeded') {
      const object = event.data?.object
      await markOrderPaid(object?.metadata?.orderNumber || object?.client_reference_id)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Stripe webhook processing error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'Webhook processing error.' }, { status: 500 })
  }
}
