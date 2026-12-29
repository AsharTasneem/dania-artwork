import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CheckCircle2, Package, Clock, Phone, MapPin, CreditCard, ArrowRight } from 'lucide-react'
import { asArray } from '@/lib/cms'
import { parseLabelMap } from '@/lib/label-map'
import { confirmSafepayOrder } from '@/lib/payment-orders'
import { PayNowButton } from '@/components/payment/PayNowButton'

export const dynamic = 'force-dynamic'

interface OrderSuccessPageProps {
  // The folder is still called [id], but the value is the order's random access token, not its database id
  params: Promise<{ id: string }>
  searchParams: Promise<{ payment?: string }>
}

export async function generateMetadata(): Promise<Metadata> {
  let title: string | undefined
  try {
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'store-settings', depth: 0 })
    title = settings?.labelOrderSuccessBadge || settings?.labelOrderSuccessTitle || undefined
  } catch {}
  // The page shows a name, an address and a phone number to anyone with the link, so search engines must skip it
  return { title, robots: { index: false, follow: false } }
}

export default async function OrderSuccessPage({ params, searchParams }: OrderSuccessPageProps) {
  const { id: token } = await params
  const { payment: paymentParam } = await searchParams
  const payload = await getPayload({ config: configPromise })

  // Order ids are sequential and easy to guess; the token is not
  const validToken = /^[A-Za-z0-9_-]{16,64}$/.test(token)

  const [orderRes, storeSettings] = await Promise.all([
    validToken
      ? payload
          .find({ collection: 'orders', where: { accessToken: { equals: token } }, limit: 1, depth: 1 })
          .then((res) => res.docs[0] ?? null)
          .catch(() => null)
      : Promise.resolve(null),
    payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
  ])

  const order: any = orderRes

  if (!order) {
    notFound()
  }

  // Coming back from Safepay: ask Safepay what happened (the buyer's redirect alone proves nothing)
  if (order.paymentMethod === 'safepay' && order.paymentStatus === 'unpaid' && order.status === 'pending_payment') {
    if (await confirmSafepayOrder(order)) {
      order.paymentStatus = 'paid'
      order.status = 'in_crafting_queue'
    }
  }
  const awaitingOnlinePayment =
    order.paymentMethod === 'safepay' && order.paymentStatus === 'unpaid' && order.status === 'pending_payment'

  const isBankTransfer = order.paymentMethod === 'bank_transfer'
  const isCOD = order.paymentMethod === 'cod'
  const currency = storeSettings?.currencySymbol || ''

  // Dynamic WhatsApp text
  const waPhone = (storeSettings?.whatsAppNumber || storeSettings?.supportPhone || '').replace(/[^0-9]/g, '')
  const waTemplate = storeSettings?.whatsappOrderTemplate
  const waOrderText = waTemplate ? encodeURIComponent(String(waTemplate).replace('{orderNumber}', order.orderNumber)) : ''
  // Customer-facing words for the codes stored on the order, taken from Store Settings
  const statusWords = parseLabelMap(storeSettings?.orderStatusLabels)
  const paymentWords = parseLabelMap(storeSettings?.paymentMethodLabels)
  const paymentStatusWords = parseLabelMap(storeSettings?.paymentStatusLabels)

  return (
    <div className="py-12 md:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Success Header */}
      <div className="enter-up text-center mb-12">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        {storeSettings?.labelOrderSuccessBadge && (
          <span className="text-sm font-sans font-medium text-[var(--color-accent-tan)] block mb-2">
            {storeSettings.labelOrderSuccessBadge}
          </span>
        )}
        {storeSettings?.labelOrderSuccessTitle && (
          <h1 className="page-title">
            {storeSettings.labelOrderSuccessTitle}
          </h1>
        )}
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-3" />
        <p className="text-sm text-[var(--color-text-secondary)] font-sans max-w-lg mx-auto">
          <span className="font-mono font-medium text-[var(--color-text-primary)]">{order.orderNumber}</span>
          {storeSettings?.labelOrderSuccessNotice && <span> &bull; {storeSettings.labelOrderSuccessNotice}</span>}
        </p>
      </div>

      <div className="space-y-8">
        {awaitingOnlinePayment && (
          <div className="card-cream enter-up space-y-4 rounded-lg p-6">
            {(paymentParam === 'cancelled' ? storeSettings?.messagePaymentCancelled : storeSettings?.messagePaymentPending) && (
              <p className="text-sm text-[var(--color-text-primary)]">
                {paymentParam === 'cancelled' ? storeSettings?.messagePaymentCancelled : storeSettings?.messagePaymentPending}
              </p>
            )}
            <PayNowButton token={token} />
          </div>
        )}

        {/* Payment Instructions Alert Box */}
        {isBankTransfer && (
          <div className="card-cream enter-up enter-d1 p-6 rounded-lg space-y-3">
            <div className="flex items-center space-x-2 text-[var(--color-text-primary)] font-medium text-sm ">
              <CreditCard className="w-4 h-4" />
              <span>{storeSettings?.labelBankTransferTitle}</span>
            </div>
            {storeSettings?.bankTransferInstructions && (
              <p className="text-sm text-[var(--color-text-primary)] leading-relaxed font-sans">
                {storeSettings.bankTransferInstructions}{' '}
                <strong className="font-medium">{currency} {order.totalAmount?.toLocaleString('en-US')}</strong>
              </p>
            )}
            <div className="bg-white p-4 rounded-lg text-sm font-mono space-y-1.5 text-[var(--color-text-primary)]">
              {storeSettings?.bankName && <p><strong>{storeSettings?.labelBank}:</strong> {storeSettings.bankName}</p>}
              {storeSettings?.accountTitle && <p><strong>{storeSettings?.labelAccountTitle}:</strong> {storeSettings.accountTitle}</p>}
              {storeSettings?.accountNumber && <p><strong>{storeSettings?.labelAccountNumber}:</strong> {storeSettings.accountNumber}</p>}
              {storeSettings?.raastId && <p><strong>{storeSettings?.labelRaastId}:</strong> {storeSettings.raastId}</p>}
              <p><strong>{storeSettings?.labelReference}:</strong> {order.orderNumber}</p>
            </div>
            {storeSettings?.bankTransferReceiptNotice && waPhone && (
              <p className="text-sm text-[var(--color-text-primary)] pt-1">
                {storeSettings.bankTransferReceiptNotice}{' '}
                <a
                  href={`https://wa.me/${waPhone}${waOrderText ? `?text=${waOrderText}` : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium text-[var(--color-text-primary)]"
                >
                  {storeSettings?.whatsAppNumber || storeSettings?.supportPhone}
                </a>
              </p>
            )}
          </div>
        )}

        {isCOD && storeSettings?.codNotice && (
          <div className="enter-up enter-d1 bg-[var(--color-canvas-bg)] border border-[var(--color-border-subtle)] p-6 rounded-lg flex items-start space-x-4">
            <Clock className="w-5 h-5 text-[var(--color-accent-tan)] shrink-0 mt-0.5" />
            <div className="text-sm font-sans space-y-1 text-[var(--color-text-primary)]">
              {storeSettings?.labelCodTitle && (
                <p className="font-medium text-[var(--color-text-primary)]">
                  {storeSettings.labelCodTitle}
                </p>
              )}
              <p>
                <strong>{currency} {order.totalAmount?.toLocaleString('en-US')}</strong> &bull; {storeSettings.codNotice}
              </p>
            </div>
          </div>
        )}

        {/* Order Details Grid */}
        <div className="enter-up enter-d2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Address */}
          <div className="bg-white border border-[var(--color-border-subtle)] p-6 space-y-3">
            <div className="flex items-center space-x-2 text-sm font-medium text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              <MapPin className="w-4 h-4 text-[var(--color-accent-tan)]" />
              <span>{storeSettings?.labelDeliveryDetails}</span>
            </div>
            <div className="text-sm font-sans space-y-1 text-[var(--color-text-secondary)]">
              {order.guestInfo?.fullName && (
                <p className="font-medium text-[var(--color-text-primary)]">
                  {order.guestInfo.fullName}
                </p>
              )}
              {order.shippingAddress?.street && <p>{order.shippingAddress.street}</p>}
              {order.shippingAddress?.apartment && <p>{order.shippingAddress.apartment}</p>}
              <p>
                {order.shippingAddress?.city}{order.shippingAddress?.province ? `, ${order.shippingAddress.province}` : ''}{' '}
                {order.shippingAddress?.postalCode}
              </p>
              {order.shippingAddress?.country && <p>{order.shippingAddress.country}</p>}
              {order.guestInfo?.phone && <p className="pt-2 text-[var(--color-text-primary)]">{order.guestInfo.phone}</p>}
            </div>
          </div>

          {/* Order Summary & Status */}
          <div className="bg-white border border-[var(--color-border-subtle)] p-6 space-y-3">
            <div className="flex items-center space-x-2 text-sm font-medium text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              <Package className="w-4 h-4 text-[var(--color-accent-tan)]" />
              <span>{storeSettings?.labelOrderSummary}</span>
            </div>
            <div className="space-y-2 text-sm font-sans">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">{storeSettings?.labelStatus}</span>
                <span className="font-medium text-sm text-[var(--color-accent-tan)]">
                  {statusWords[order.status as string]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">{storeSettings?.labelPayment}</span>
                <span className="font-medium text-sm text-[var(--color-text-primary)]">
                  {[paymentWords[order.paymentMethod as string], paymentStatusWords[order.paymentStatus as string] && `(${paymentStatusWords[order.paymentStatus as string]})`].filter(Boolean).join(' ')}
                </span>
              </div>
              {storeSettings?.labelItemsSubtotal && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{storeSettings.labelItemsSubtotal}</span>
                  <span>{currency} {order.subtotal?.toLocaleString('en-US')}</span>
                </div>
              )}
              {storeSettings?.labelCourierShipping && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{storeSettings.labelCourierShipping}</span>
                  <span>{order.shippingFee === 0 ? storeSettings?.labelFreeShipping : `${currency} ${order.shippingFee?.toLocaleString('en-US')}`}</span>
                </div>
              )}
              {(order.discountTotal ?? 0) > 0 && storeSettings?.labelDiscount && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>{storeSettings.labelDiscount}</span>
                  <span>- {currency} {order.discountTotal?.toLocaleString('en-US')}</span>
                </div>
              )}
              {storeSettings?.labelTotalPayable && (
                <div className="border-t border-[var(--color-border-subtle)] pt-2 flex justify-between font-medium text-sm text-[var(--color-text-primary)]">
                  <span>{storeSettings.labelTotalPayable}</span>
                  <span>{currency} {order.totalAmount?.toLocaleString('en-US')}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Purchased Items List */}
        <div className="enter-up enter-d3 bg-white border border-[var(--color-border-subtle)] p-6 space-y-4">
          {storeSettings?.labelItemsInOrder && (
            <h3 className="font-sans text-sm font-medium text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              {storeSettings.labelItemsInOrder}
            </h3>
          )}

          <div className="divide-y divide-[var(--color-border-subtle)]">
            {asArray<any>(order.items).map((item: any, idx: number) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-[var(--color-text-primary)] font-sans text-sm">
                    {item.productTitleSnapshot}
                  </p>
                  <p className="text-[var(--color-text-secondary)] text-sm mt-0.5">
                    {item.quantity} &times; {currency} {item.unitPriceSnapshot?.toLocaleString('en-US')}
                  </p>
                  {item.inventoryTypeSnapshot === 'made_to_order' && storeSettings?.labelStockMadeToOrder && (
                    <span className="inline-block mt-1 text-sm font-medium text-[var(--color-accent-tan)] ">
                      {storeSettings.labelStockMadeToOrder}
                    </span>
                  )}
                  {item.customNotes && (
                    <p className="text-sm text-[var(--color-text-secondary)] italic bg-[var(--color-canvas-bg)] p-2 mt-1 border border-[var(--color-border-subtle)]">
                      &quot;{item.customNotes}&quot;
                    </p>
                  )}
                </div>
                <div className="font-medium text-[var(--color-text-primary)] text-sm">
                  {currency} {((item.unitPriceSnapshot || 0) * (item.quantity || 1)).toLocaleString('en-US')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="enter-up enter-d4 pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          {waPhone && storeSettings?.labelWhatsAppSupport && (
            <a
              href={`https://wa.me/${waPhone}${waOrderText ? `?text=${waOrderText}` : ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <Phone className="w-4 h-4" />
              <span>{storeSettings.labelWhatsAppSupport}</span>
            </a>
          )}

          {storeSettings?.labelContinueShopping && (
            <Link
              href="/shop"
              className="btn-primary w-full sm:w-auto text-center flex items-center justify-center space-x-2"
            >
              <span>{storeSettings.labelContinueShopping}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
