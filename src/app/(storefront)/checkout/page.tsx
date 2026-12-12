'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, ArrowLeft, Loader2, Tag, ShieldCheck } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

function SectionTitle({ step, label }: { step: string; label?: string | null }) {
  return label ? (
    <h2 className="flex items-baseline gap-3 font-serif text-[1.75rem] italic">
      <span className="font-sans text-[0.6875rem] not-italic tracking-[0.16em] text-[var(--color-text-muted)]">{step}</span>
      {label}
    </h2>
  ) : null
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, clearCart } = useCartStore()
  const settings = useStoreSettings()

  const currency = settings?.currencySymbol || ''
  const provinces: string[] = String(settings?.provinceOptions || '')
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)

  // Form states
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    province: provinces[0] || '',
    postalCode: '',
    country: settings?.defaultCountry || '',
    paymentMethod: 'cod', // cod | bank_transfer | safepay | stripe
    customerNotes: '',
    whatsappUpdates: true,
  })

  // Shipping selection
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard')

  // Coupon state
  const [couponCode, setCouponCode] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const subtotal = getSubtotal()
  const shippingFee = subtotal >= 5000 ? 0 : shippingMethod === 'express' ? 450 : 250
  const grandTotal = Math.max(0, subtotal + shippingFee - discountAmount)

  // Empty cart guard
  if (items.length === 0) {
    return (
      <div className="py-24 max-w-[var(--max-content-width)] mx-auto px-4 text-center">
        {settings?.labelCartEmptyHeading && (
          <h1 className="page-title mb-3">
            {settings.labelCartEmptyHeading}
          </h1>
        )}
        {settings?.labelCartEmptySubtext && (
          <p className="text-sm text-[var(--color-text-secondary)] mb-8">
            {settings.labelCartEmptySubtext}
          </p>
        )}
        {settings?.labelExploreProducts && (
          <Link
            href="/shop"
            className="btn-primary inline-block"
          >
            {settings.labelExploreProducts}
          </Link>
        )}
      </div>
    )
  }

  // Handle coupon validation
  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!couponCode.trim()) return

    setCouponLoading(true)
    setCouponMessage(null)

    try {
      const res = await fetch('/api/checkout/validate-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal }),
      })

      const data = await res.json()

      if (res.ok && data.valid) {
        setDiscountAmount(data.discountAmount)
        setAppliedCoupon(data.code)
        setCouponMessage({ text: data.message, isError: false })
      } else {
        setDiscountAmount(0)
        setAppliedCoupon(null)
        setCouponMessage({ text: data.message, isError: true })
      }
    } catch {
      setCouponMessage({ text: '', isError: true })
    } finally {
      setCouponLoading(false)
    }
  }

  // Handle order submission
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setSubmitError(settings?.messageRequiredFields)
      return
    }

    if (!formData.street.trim() || !formData.city.trim()) {
      setSubmitError(settings?.messageRequiredAddress)
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestInfo: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
          },
          shippingAddress: {
            street: formData.street,
            apartment: formData.apartment,
            city: formData.city,
            province: formData.province,
            postalCode: formData.postalCode,
            country: formData.country,
          },
          paymentMethod: formData.paymentMethod,
          customerNotes: formData.customerNotes,
          appliedDiscountCode: appliedCoupon,
          items: items.map((i) => ({
            productId: i.productId ? Number(i.productId) : undefined,
            title: i.title,
            price: i.price,
            salePrice: i.salePrice,
            quantity: i.quantity,
            inventoryType: i.inventoryType,
            customNotes: i.customNotes,
          })),
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.error)
      }

      // Order created successfully! Clear cart & redirect
      clearCart()
      router.push(data.redirectUrl || `/order-success/${data.orderId}`)
    } catch (err: any) {
      console.error('Checkout error:', err)
      setSubmitError(err.message)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="editorial-container pt-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        {settings?.labelCheckoutTitle && <h1 className="page-title">{settings.labelCheckoutTitle}</h1>}
        {settings?.labelBackToCart && (
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-[0.8125rem] underline underline-offset-4 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{settings.labelBackToCart}</span>
          </Link>
        )}
      </div>

      <form onSubmit={handleSubmitOrder} className="flex flex-col lg:flex-row gap-12">
        {/* Left Form: Details */}
        <div className="flex-1 space-y-10">
          {/* Section 1: Contact Information */}
          <section className="space-y-4">
            <SectionTitle step="01" label={settings?.labelSectionContact} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
              <div className="sm:col-span-2">
                {settings?.labelFullName && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelFullName} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  placeholder={settings?.placeholderFullName}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelEmail && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelEmail}
                  </label>
                )}
                <input
                  type="email"
                  placeholder={settings?.placeholderEmail}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelPhone && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelPhone} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="tel"
                  required
                  placeholder={settings?.placeholderPhone}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="field"
                />
              </div>
            </div>

            {settings?.labelWhatsappUpdates && (
              <label className="flex items-center space-x-2 text-sm text-[var(--color-text-secondary)] cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={formData.whatsappUpdates}
                  onChange={(e) => setFormData({ ...formData, whatsappUpdates: e.target.checked })}
                  className="w-4 h-4 rounded-lg text-[var(--color-accent-tan)] focus:ring-0 border-[var(--color-border-subtle)]"
                />
                <span>{settings.labelWhatsappUpdates}</span>
              </label>
            )}
          </section>

          {/* Section 2: Delivery Address */}
          <section className="space-y-4">
            <SectionTitle step="02" label={settings?.labelSectionDelivery} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
              <div className="sm:col-span-2">
                {settings?.labelStreetAddress && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelStreetAddress} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  placeholder={settings?.placeholderStreetAddress}
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">
                {settings?.labelApartment && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelApartment}
                  </label>
                )}
                <input
                  type="text"
                  placeholder={settings?.placeholderApartment}
                  value={formData.apartment}
                  onChange={(e) => setFormData({ ...formData, apartment: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelCity && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelCity} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  placeholder={settings?.placeholderCity}
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelProvince && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelProvince} <span className="text-red-500">*</span>
                  </label>
                )}
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="field"
                >
                  {provinces.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                {settings?.labelPostalCode && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelPostalCode}
                  </label>
                )}
                <input
                  type="text"
                  placeholder={settings?.placeholderPostalCode}
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelCountry && (
                  <label className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelCountry}
                  </label>
                )}
                <input
                  type="text"
                  disabled
                  value={formData.country}
                  className="field"
                />
              </div>
            </div>
          </section>

          {/* Section 3: Shipping Speed */}
          <section className="space-y-4">
            <SectionTitle step="03" label={settings?.labelSectionShipping} />
            <div className="space-y-3">
              <label
                className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                  shippingMethod === 'standard'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'standard'}
                    onChange={() => setShippingMethod('standard')}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelStandardShippingTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelStandardShippingTitle}
                      </span>
                    )}
                    {settings?.labelStandardShippingSubtitle && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelStandardShippingSubtitle}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {subtotal >= 5000 ? settings?.labelFreeShipping : `${currency} 250`}
                </span>
              </label>

              <label
                className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                  shippingMethod === 'express'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'express'}
                    onChange={() => setShippingMethod('express')}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelExpressShippingTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelExpressShippingTitle}
                      </span>
                    )}
                    {settings?.labelExpressShippingSubtitle && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelExpressShippingSubtitle}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {currency} 450
                </span>
              </label>
            </div>
          </section>

          {/* Section 4: Payment Methods */}
          <section className="space-y-4">
            <SectionTitle step="04" label={settings?.labelSectionPayment} />
            <div className="space-y-3">
              {/* Cash on Delivery */}
              <label
                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.paymentMethod === 'cod'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelCodTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelCodTitle}
                      </span>
                    )}
                    {settings?.labelCodDescription && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelCodDescription}
                      </span>
                    )}
                  </div>
                </div>
              </label>

              {/* Direct Bank Transfer / Raast */}
              <label
                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.paymentMethod === 'bank_transfer'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'bank_transfer'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'bank_transfer' })}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelBankTransferTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelBankTransferTitle}
                      </span>
                    )}
                    {settings?.labelBankTransferDescription && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelBankTransferDescription}
                      </span>
                    )}
                  </div>
                </div>
              </label>

              {/* Safepay (Cards & Digital Wallets) */}
              <label
                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.paymentMethod === 'safepay'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'safepay'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'safepay' })}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelSafepayTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelSafepayTitle}
                      </span>
                    )}
                    {settings?.labelSafepayDescription && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelSafepayDescription}
                      </span>
                    )}
                  </div>
                </div>
              </label>

              {/* Stripe (International) */}
              <label
                className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.paymentMethod === 'stripe'
                    ? 'border-[var(--color-primary)] bg-[var(--color-surface-subtle)]'
                    : 'border-[var(--color-border-subtle)] hover:bg-[var(--color-canvas-bg)]'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={formData.paymentMethod === 'stripe'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'stripe' })}
                    className="w-4 h-4 text-[var(--color-accent-tan)] focus:ring-0"
                  />
                  <div>
                    {settings?.labelStripeTitle && (
                      <span className="font-medium text-sm text-[var(--color-text-primary)] block">
                        {settings.labelStripeTitle}
                      </span>
                    )}
                    {settings?.labelStripeDescription && (
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {settings.labelStripeDescription}
                      </span>
                    )}
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* Special Workshop Notes */}
          <div className="space-y-3">
            {settings?.labelOrderNotes && (
              <label className="block text-sm font-sans font-medium text-[var(--color-text-primary)]">
                {settings.labelOrderNotes}
              </label>
            )}
            <textarea
              rows={3}
              placeholder={settings?.placeholderOrderNotes}
              value={formData.customerNotes}
              onChange={(e) => setFormData({ ...formData, customerNotes: e.target.value })}
              className="field"
            />
          </div>
        </div>

        {/* Right Sidebar: Order Summary & Placement */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="card-cream space-y-6 p-6 lg:sticky lg:top-40">
            {settings?.labelOrderSummary && (
              <h2 className="font-serif text-[1.75rem] italic">
                {settings.labelOrderSummary} ({items.length})
              </h2>
            )}

            {/* Line items thumbnail stack */}
            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => {
                const effectivePrice =
                  typeof item.salePrice === 'number' && item.salePrice > 0 ? item.salePrice : item.price

                return (
                  <div key={item.id} className="flex items-center space-x-3 text-sm">
                    <div className="relative w-14 h-14 bg-[var(--color-canvas-bg)] border border-[var(--color-border-subtle)] shrink-0 overflow-hidden">
                      {item.image && (
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      )}
                      <span className="absolute bottom-0 right-0 bg-black text-white text-sm px-1 font-medium">
                        {item.quantity}x
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[var(--color-text-primary)] truncate">{item.title}</p>
                      {item.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
                        <span className="text-sm text-[var(--color-accent-tan)] font-medium block">
                          {settings.labelStockMadeToOrder}
                        </span>
                      )}
                      {item.customNotes && (
                        <p className="text-sm text-[var(--color-text-secondary)] italic truncate">
                          &quot;{item.customNotes}&quot;
                        </p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-medium text-[var(--color-text-primary)]">
                        {currency} {(effectivePrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Coupon Code Input */}
            <div className="border-t border-[var(--color-border-subtle)] pt-4">
              {settings?.labelCouponCode && (
                <label className="block text-sm font-sans font-medium text-[var(--color-text-secondary)] mb-2 flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>{settings.labelCouponCode}</span>
                </label>
              )}
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder={settings?.placeholderCouponCode}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  className="field flex-1 min-w-0 uppercase"
                />
                {settings?.labelApplyCoupon && (
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={couponLoading || !couponCode.trim()}
                    className="btn-primary disabled:opacity-50 cursor-pointer"
                  >
                    {couponLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : settings.labelApplyCoupon}
                  </button>
                )}
              </div>

              {couponMessage && (
                <p
                  className={`text-sm mt-1.5 font-medium ${
                    couponMessage.isError ? 'text-red-600' : 'text-emerald-700'
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="border-t border-[var(--color-border-subtle)] pt-4 space-y-2.5 text-sm font-sans">
              {settings?.labelItemsSubtotal && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelItemsSubtotal}</span>
                  <span>{currency} {subtotal.toLocaleString()}</span>
                </div>
              )}
              {settings?.labelCourierShipping && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelCourierShipping}</span>
                  <span>{shippingFee === 0 ? settings?.labelFreeShipping : `${currency} ${shippingFee.toLocaleString()}`}</span>
                </div>
              )}
              {discountAmount > 0 && settings?.labelDiscount && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>{settings.labelDiscount} ({appliedCoupon})</span>
                  <span>- {currency} {discountAmount.toLocaleString()}</span>
                </div>
              )}
              {settings?.labelTotalPayable && (
                <div className="border-t border-dashed border-[var(--color-border-subtle)] pt-3 flex justify-between items-center text-sm font-medium text-[var(--color-text-primary)]">
                  <span>{settings.labelTotalPayable}</span>
                  <span className="font-serif text-2xl font-medium text-[var(--color-accent-tan)]">
                    {currency} {grandTotal.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {/* Error banner if submit fails */}
            {submitError && (
              <div className="p-3 bg-red-50 border border-red-200 text-sm text-red-700 leading-relaxed rounded-lg">
                {submitError}
              </div>
            )}

            {/* Submit Button */}
            {settings?.labelPlaceOrder && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-60 flex items-center justify-center space-x-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{settings.labelProcessingOrder}</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>{settings.labelPlaceOrder}</span>
                  </>
                )}
              </button>
            )}

            {/* Trust Badges */}
            {settings?.labelAuthenticBadge && (
              <div className="pt-2 flex items-center justify-center space-x-2 text-sm text-[var(--color-text-secondary)] text-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{settings.labelAuthenticBadge}</span>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
