import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: Request) {
  try {
    const rawBody = await request.text()
    const signature = request.headers.get('stripe-signature')
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

    // Basic structure for Stripe webhook verification
    const event = JSON.parse(rawBody)

    if (event.type === 'checkout.session.completed' || event.type === 'payment_intent.succeeded') {
      const session = event.data?.object
      const orderNumber = session?.metadata?.orderNumber || session?.client_reference_id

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
    console.error('Stripe webhook processing error:', error)
    return NextResponse.json({ error: 'Stripe webhook error.' }, { status: 500 })
  }
}
