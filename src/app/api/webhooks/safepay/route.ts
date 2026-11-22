import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import crypto from 'crypto'

export async function POST(request: Request) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('x-sfpy-signature')
    const secret = process.env.SAFEPAY_WEBHOOK_SECRET

    // If secret configured, verify HMAC signature
    if (secret && signature) {
      const hmac = crypto.createHmac('sha256', secret).update(rawBody).digest('hex')
      if (hmac !== signature) {
        return NextResponse.json({ error: 'Invalid Safepay webhook signature.' }, { status: 400 })
      }
    }

    const event = JSON.parse(rawBody)

    // Check for Safepay payment completed event
    if (event?.data?.status === 'PAID' || event?.event === 'payment.completed') {
      const orderNumber = event?.data?.metadata?.order_id || event?.data?.tracker
      if (orderNumber) {
        const payload = await getPayload({ config: configPromise })
        const ordersRes = await payload.find({
          collection: 'orders',
          where: {
            orderNumber: { equals: orderNumber },
          },
          limit: 1,
        })

        if (ordersRes.docs && ordersRes.docs.length > 0) {
          const order = ordersRes.docs[0]
          await payload.update({
            collection: 'orders',
            id: order.id,
            data: {
              paymentStatus: 'paid',
              status: 'in_crafting_queue',
            },
          })
        }
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Safepay webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing error.' }, { status: 500 })
  }
}
