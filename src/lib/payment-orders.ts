import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { fetchPaymentStatus, safepayConfigured } from '@/lib/safepay'
import { markOrderPaid } from '@/lib/webhooks'

/** How long an online order may wait for payment before it is cancelled and its stock returned. */
export const paymentExpiryMinutes = () => {
  const value = Number(process.env.PAYMENT_EXPIRY_MINUTES)
  return Number.isFinite(value) && value >= 10 ? value : 60
}

/**
 * Asks Safepay whether an order's payment went through and, if so, marks the order paid.
 * Safe to call any time and as often as you like: it only ever acts on a verified payment for this exact order and amount.
 * Returns true when the order is paid afterwards.
 */
export async function confirmSafepayOrder(order: any): Promise<boolean> {
  if (order?.paymentStatus === 'paid') return true
  if (order?.paymentMethod !== 'safepay' || !order.paymentReference || !safepayConfigured()) return false
  try {
    const status = await fetchPaymentStatus(order.paymentReference)
    if (!status.paid) return false
    if (status.orderNumber && status.orderNumber !== order.orderNumber) return false
    const result = await markOrderPaid({
      orderNumber: order.orderNumber,
      tracker: order.paymentReference,
      amountPaisa: status.amountPaisa,
      currency: status.currency,
    })
    return result === 'updated'
  } catch (error) {
    console.error('Could not confirm the Safepay payment:', error instanceof Error ? error.message : 'unknown error')
    return false
  }
}

/**
 * Cancels online orders that were never paid. Each one is checked with Safepay first, in case the buyer paid and the
 * confirmation has not arrived yet. Cancelling gives the reserved stock back (the order's cancel hook does that).
 */
export async function expireUnpaidOrders(limit = 25): Promise<{ cancelled: number; paid: number }> {
  const payload = await getPayload({ config: configPromise })
  const cutoff = new Date(Date.now() - paymentExpiryMinutes() * 60 * 1000).toISOString()
  const res = await payload.find({
    collection: 'orders',
    where: {
      and: [
        { paymentMethod: { equals: 'safepay' } },
        { paymentStatus: { equals: 'unpaid' } },
        { status: { equals: 'pending_payment' } },
        { createdAt: { less_than: cutoff } },
      ],
    },
    limit,
    depth: 0,
  })

  let cancelled = 0
  let paid = 0
  for (const order of res.docs as any[]) {
    if (await confirmSafepayOrder(order)) {
      paid += 1
      continue
    }
    await payload.update({ collection: 'orders', id: order.id, data: { status: 'cancelled' } })
    cancelled += 1
  }
  return { cancelled, paid }
}
