/**
 * Marks an order paid, but only when everything lines up: it is still waiting for payment, the payment
 * reference is the one we created for it, and (when known) the amount matches the order total.
 * Cancelled, refunded, dispatched or already paid orders are left alone, so a repeated or replayed event changes nothing.
 */
export async function markOrderPaid(args: {
  orderNumber: unknown
  tracker?: string | null
  amountPaisa?: number | null
  currency?: string | null
}): Promise<'updated' | 'ignored'> {
  const { orderNumber } = args
  if (typeof orderNumber !== 'string' || orderNumber.length === 0 || orderNumber.length > 60) return 'ignored'

  // Loaded here so signature helpers elsewhere stay free of the CMS and can be tested alone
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
  const order: any = res.docs[0]
  if (!order) return 'ignored'

  // The payment must be the one we started for this order
  if (args.tracker && order.paymentReference !== args.tracker) return 'ignored'
  // ...for the amount we asked for, in PKR
  if (typeof args.amountPaisa === 'number' && args.amountPaisa !== Math.round(Number(order.totalAmount) * 100)) return 'ignored'
  if (args.currency && args.currency !== 'PKR') return 'ignored'

  await payload.update({
    collection: 'orders',
    id: order.id,
    data: { paymentStatus: 'paid', status: 'in_crafting_queue' },
  })
  return 'updated'
}
