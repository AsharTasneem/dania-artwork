import { NextResponse } from 'next/server'
import { markOrderPaid, verifyBodyHmac } from '@/lib/webhooks'

// Fails closed: nothing happens unless SAFEPAY_WEBHOOK_SECRET is set and the signature header is valid.
export async function POST(request: Request) {
  const secret = process.env.SAFEPAY_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 })
  }

  try {
    const rawBody = await request.text()
    if (!verifyBodyHmac(rawBody, request.headers.get('x-sfpy-signature'), secret)) {
      return NextResponse.json({ error: 'Invalid Safepay webhook signature.' }, { status: 400 })
    }

    let event: any
    try {
      event = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid body.' }, { status: 400 })
    }

    if (event?.data?.status === 'PAID' || event?.event === 'payment.completed') {
      await markOrderPaid(event?.data?.metadata?.order_id || event?.data?.tracker)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Safepay webhook error:', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({ error: 'Webhook processing error.' }, { status: 500 })
  }
}
