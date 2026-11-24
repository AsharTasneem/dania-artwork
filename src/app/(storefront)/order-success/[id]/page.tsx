import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CheckCircle2, Package, Clock, Phone, MapPin, CreditCard, ArrowRight } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface OrderSuccessPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Order Confirmed',
  }
}

export default async function OrderSuccessPage({ params }: OrderSuccessPageProps) {
  const { id } = await params
  const payload = await getPayload({ config: configPromise })

  const [orderRes, storeSettings] = await Promise.all([
    payload.findByID({
      collection: 'orders',
      id: Number(id) || id,
      depth: 2,
    }).catch(() => null),
    payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
  ])

  const order = orderRes

  if (!order) {
    notFound()
  }

  const isBankTransfer = order.paymentMethod === 'bank_transfer'
  const isCOD = order.paymentMethod === 'cod'
  const currency = storeSettings?.currencySymbol || ''

  // Dynamic WhatsApp text
  const waPhone = (storeSettings?.whatsAppNumber || storeSettings?.supportPhone || '').replace(/[^0-9]/g, '')
  const waTemplate = storeSettings?.whatsappOrderTemplate || 'Hello! I have placed Order {orderNumber}.'
  const waOrderText = encodeURIComponent(waTemplate.replace('{orderNumber}', order.orderNumber))

  return (
    <div className="py-12 md:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        {storeSettings?.labelOrderSuccessBadge && (
          <span className="text-xs uppercase font-sans font-semibold tracking-[0.25em] text-[var(--color-accent-tan)] block mb-2">
            {storeSettings.labelOrderSuccessBadge}
          </span>
        )}
        {storeSettings?.labelOrderSuccessTitle && (
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
            {storeSettings.labelOrderSuccessTitle}
          </h1>
        )}
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4 mb-3" />
        <p className="text-xs text-[var(--color-text-secondary)] font-sans max-w-lg mx-auto">
          <span className="font-mono font-bold text-[var(--color-text-primary)]">{order.orderNumber}</span>
          {storeSettings?.labelOrderSuccessNotice && <span> &bull; {storeSettings.labelOrderSuccessNotice}</span>}
        </p>
      </div>

      <div className="space-y-8">
        {/* Payment Instructions Alert Box */}
        {isBankTransfer && (
          <div className="bg-amber-50/80 border border-amber-200 p-6 rounded-xs space-y-3">
            <div className="flex items-center space-x-2 text-amber-800 font-semibold text-xs uppercase tracking-wider">
              <CreditCard className="w-4 h-4" />
              <span>{storeSettings?.labelBankTransferTitle}</span>
            </div>
            {storeSettings?.bankTransferInstructions && (
              <p className="text-xs text-amber-900 leading-relaxed font-sans">
                {storeSettings.bankTransferInstructions}{' '}
                <strong className="font-bold">{currency} {order.totalAmount?.toLocaleString()}</strong>
              </p>
            )}
            <div className="bg-white/80 p-4 rounded border border-amber-200 text-xs font-mono space-y-1.5 text-stone-800">
              {storeSettings?.bankName && <p><strong>Bank:</strong> {storeSettings.bankName}</p>}
              {storeSettings?.accountTitle && <p><strong>Account Title:</strong> {storeSettings.accountTitle}</p>}
              {storeSettings?.accountNumber && <p><strong>Account Number:</strong> {storeSettings.accountNumber}</p>}
              {storeSettings?.raastId && <p><strong>Raast ID:</strong> {storeSettings.raastId}</p>}
              <p><strong>Reference:</strong> {order.orderNumber}</p>
            </div>
            {storeSettings?.bankTransferReceiptNotice && waPhone && (
              <p className="text-xs text-amber-900 pt-1">
                {storeSettings.bankTransferReceiptNotice}{' '}
                <a
                  href={`https://wa.me/${waPhone}?text=${waOrderText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-amber-950"
                >
                  {storeSettings?.whatsAppNumber || storeSettings?.supportPhone}
                </a>
              </p>
            )}
          </div>
        )}

        {isCOD && storeSettings?.codNotice && (
          <div className="bg-stone-50 border border-stone-200 p-6 rounded-xs flex items-start space-x-4">
            <Clock className="w-5 h-5 text-[var(--color-accent-tan)] shrink-0 mt-0.5" />
            <div className="text-xs font-sans space-y-1 text-stone-700">
              {storeSettings?.labelCodTitle && (
                <p className="font-semibold uppercase tracking-wider text-[var(--color-text-primary)]">
                  {storeSettings.labelCodTitle}
                </p>
              )}
              <p>
                <strong>{currency} {order.totalAmount?.toLocaleString()}</strong> &bull; {storeSettings.codNotice}
              </p>
            </div>
          </div>
        )}

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Shipping Address */}
          <div className="bg-white border border-[var(--color-border-subtle)] p-6 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              <MapPin className="w-4 h-4 text-[var(--color-accent-tan)]" />
              <span>{storeSettings?.labelDeliveryDetails}</span>
            </div>
            <div className="text-xs font-sans space-y-1 text-[var(--color-text-secondary)]">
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
              {order.guestInfo?.phone && <p className="pt-2 text-stone-700">{order.guestInfo.phone}</p>}
            </div>
          </div>

          {/* Order Summary & Status */}
          <div className="bg-white border border-[var(--color-border-subtle)] p-6 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              <Package className="w-4 h-4 text-[var(--color-accent-tan)]" />
              <span>{storeSettings?.labelOrderSummary}</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">Status</span>
                <span className="font-semibold uppercase text-xs text-[var(--color-accent-tan)]">
                  {order.status?.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-secondary)]">Payment</span>
                <span className="font-semibold uppercase text-xs text-stone-700">
                  {order.paymentMethod?.replace(/_/g, ' ')} ({order.paymentStatus})
                </span>
              </div>
              {storeSettings?.labelItemsSubtotal && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{storeSettings.labelItemsSubtotal}</span>
                  <span>{currency} {order.subtotal?.toLocaleString()}</span>
                </div>
              )}
              {storeSettings?.labelCourierShipping && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{storeSettings.labelCourierShipping}</span>
                  <span>{order.shippingFee === 0 ? storeSettings?.labelFreeShipping : `${currency} ${order.shippingFee?.toLocaleString()}`}</span>
                </div>
              )}
              {(order.discountTotal ?? 0) > 0 && storeSettings?.labelDiscount && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>{storeSettings.labelDiscount}</span>
                  <span>- {currency} {order.discountTotal?.toLocaleString()}</span>
                </div>
              )}
              {storeSettings?.labelTotalPayable && (
                <div className="border-t border-stone-200 pt-2 flex justify-between font-bold text-sm text-[var(--color-text-primary)]">
                  <span>{storeSettings.labelTotalPayable}</span>
                  <span>{currency} {order.totalAmount?.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Purchased Items List */}
        <div className="bg-white border border-[var(--color-border-subtle)] p-6 space-y-4">
          {storeSettings?.labelItemsInOrder && (
            <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-3">
              {storeSettings.labelItemsInOrder}
            </h3>
          )}

          <div className="divide-y divide-[var(--color-border-subtle)]">
            {order.items?.map((item: any, idx: number) => (
              <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between text-xs">
                <div>
                  <p className="font-medium text-stone-900 font-sans text-sm">
                    {item.productTitleSnapshot}
                  </p>
                  <p className="text-stone-500 text-[11px] mt-0.5">
                    {item.quantity} &times; {currency} {item.unitPriceSnapshot?.toLocaleString()}
                  </p>
                  {item.inventoryTypeSnapshot === 'made_to_order' && storeSettings?.labelStockMadeToOrder && (
                    <span className="inline-block mt-1 text-[10px] font-semibold text-[var(--color-accent-tan)] uppercase">
                      {storeSettings.labelStockMadeToOrder}
                    </span>
                  )}
                  {item.customNotes && (
                    <p className="text-[11px] text-stone-600 italic bg-stone-50 p-2 mt-1 border border-stone-200">
                      &quot;{item.customNotes}&quot;
                    </p>
                  )}
                </div>
                <div className="font-semibold text-stone-900 text-sm">
                  {currency} {((item.unitPriceSnapshot || 0) * (item.quantity || 1)).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          {waPhone && storeSettings?.labelWhatsAppSupport && (
            <a
              href={`https://wa.me/${waPhone}?text=${waOrderText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs uppercase font-sans font-semibold tracking-widest text-center shadow-sm transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>{storeSettings.labelWhatsAppSupport}</span>
            </a>
          )}

          {storeSettings?.labelContinueShopping && (
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest text-center shadow-sm transition-colors flex items-center justify-center space-x-2"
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
