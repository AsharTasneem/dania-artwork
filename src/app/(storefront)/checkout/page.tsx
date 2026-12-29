'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, ArrowLeft, Loader2, Tag, ShieldCheck } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { Select } from '@/components/ui/Select'
import {
  FALLBACK_STANDARD_FEE,
  cartUnitPrice,
  isPaymentEnabled,
  shippingFeeFor,
  type ShippingOption,
  type ShippingSpeed,
} from '@/lib/checkout/pricing'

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
  const { items, getSubtotal, clearCart, applyServerPrices, removeItems } = useCartStore()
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
  const [shippingMethod, setShippingMethodState] = useState<ShippingSpeed>('standard')
  const setShippingMethod = (speed: ShippingSpeed) => {
    setShippingMethodState(speed)
    setFeeOverride(null)
  }
  // Fees come from the CMS through /api/checkout/shipping; this is only the value shown until they load
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([
    { speed: 'standard', baseFee: FALLBACK_STANDARD_FEE, freeShippingThreshold: null },
  ])
  useEffect(() => {
    fetch('/api/checkout/shipping')
      .then((res) => res.json())
      .then((data) => Array.isArray(data.options) && data.options.length && setShippingOptions(data.options))
      .catch(() => {})
  }, [])

  // Coupon state
  const [couponCode, setCouponCode] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [placed, setPlaced] = useState(false) // the order went through; keep the page quiet while we navigate away
  const [feeOverride, setFeeOverride] = useState<number | null>(null) // the server's shipping fee after a total mismatch
  const [submitError, setSubmitError] = useState<string | null>(null)

  const subtotal = getSubtotal()
  const standardOption = shippingOptions.find((o) => o.speed === 'standard')
  const expressOption = shippingOptions.find((o) => o.speed === 'express')
  const activeOption = shippingOptions.find((o) => o.speed === shippingMethod) ?? standardOption
  const shippingFee = feeOverride ?? (activeOption ? shippingFeeFor(activeOption, subtotal) : 0)
  const feeLabel = (option?: ShippingOption) => {
    const fee = option ? shippingFeeFor(option, subtotal) : 0
    return fee === 0 ? settings?.labelFreeShipping : `${currency} ${fee.toLocaleString('en-US')}`
  }
  const grandTotal = Math.max(0, subtotal + shippingFee - discountAmount)

  // The bag lives in localStorage, so render after mount (the server cannot know what is in it)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted || placed) return <div className="min-h-[24rem]" />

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

      const data = await res.json().catch(() => ({}))

      if (res.ok && data.valid) {
        setDiscountAmount(data.discountAmount)
        setAppliedCoupon(data.code)
        setCouponMessage({ text: data.message, isError: false })
      } else {
        setDiscountAmount(0)
        setAppliedCoupon(null)
        if (data.message) setCouponMessage({ text: data.message, isError: true })
      }
    } catch {
      if (settings?.messageCouponError) setCouponMessage({ text: settings.messageCouponError, isError: true })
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
          shippingMethod,
          customerNotes: formData.customerNotes,
          whatsappUpdates: formData.whatsappUpdates,
          appliedDiscountCode: appliedCoupon,
          // What the customer saw. The server compares it with its own total before creating the order.
          expectedTotal: grandTotal,
          // Only what the customer chose. The server looks up prices, titles and stock itself.
          items: items.map((i) => ({
            id: i.id,
            productId: i.productId ? Number(i.productId) : undefined,
            variantId: i.variantId ? Number(i.variantId) : undefined,
            quantity: i.quantity,
            customNotes: i.customNotes,
          })),
        }),
      })

      // A server error page is not JSON; treat that as "no details" instead of crashing
      const data = await res.json().catch(() => ({}))
      const fallbackError = settings?.messageOrderError || null

      if (res.status === 409 && data.code === 'prices_changed') {
        // Show the real prices and let the customer confirm again. The shipping fee can be the difference too.
        applyServerPrices(data.items || [])
        setDiscountAmount(Number(data.discountAmount) || 0)
        setFeeOverride(typeof data.shippingFee === 'number' ? data.shippingFee : null)
        setSubmitError(data.error || fallbackError)
        setIsSubmitting(false)
        return
      }

      if (res.status === 409 && (data.code === 'unavailable' || data.code === 'choose_option')) {
        const ids: string[] = Array.isArray(data.unavailableIds) ? data.unavailableIds : []
        const names = items.filter((i) => ids.includes(i.id)).map((i) => i.title).filter(Boolean)
        setSubmitError(String(data.error || fallbackError || '').replace('{title}', names.join(', ')) || null)
        // Gone items leave the bag; items that need an option stay so the customer can go and pick one
        if (data.code === 'unavailable' && ids.length) removeItems(ids)
        setIsSubmitting(false)
        return
      }

      if (!res.ok || !data.success) {
        setSubmitError(data.error || fallbackError)
        setIsSubmitting(false)
        return
      }

      // Order created. Hide the form first so the "empty bag" screen never flashes while we navigate.
      setPlaced(true)
      clearCart()
      router.push(data.redirectUrl || '/')
    } catch (err) {
      console.error('Checkout error:', err instanceof Error ? err.message : 'unknown error')
      setSubmitError(settings?.messageOrderError || null)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="editorial-container pt-8">
      {/* Header */}
      <div className="enter-up mb-8 flex flex-wrap items-end justify-between gap-4">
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
          <section className="enter-up enter-d1 space-y-4">
            <SectionTitle step="01" label={settings?.labelSectionContact} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
              <div className="sm:col-span-2">
                {settings?.labelFullName && (
                  <label htmlFor="co-fullName" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelFullName} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  id="co-fullName"
                  placeholder={settings?.placeholderFullName}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelEmail && (
                  <label htmlFor="co-email" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelEmail}
                  </label>
                )}
                <input
                  type="email"
                  id="co-email"
                  placeholder={settings?.placeholderEmail}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelPhone && (
                  <label htmlFor="co-phone" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelPhone} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="tel"
                  required
                  id="co-phone"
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
          <section className="enter-up enter-d2 space-y-4">
            <SectionTitle step="02" label={settings?.labelSectionDelivery} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans">
              <div className="sm:col-span-2">
                {settings?.labelStreetAddress && (
                  <label htmlFor="co-street" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelStreetAddress} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  id="co-street"
                  placeholder={settings?.placeholderStreetAddress}
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">
                {settings?.labelApartment && (
                  <label htmlFor="co-apartment" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelApartment}
                  </label>
                )}
                <input
                  type="text"
                  id="co-apartment"
                  placeholder={settings?.placeholderApartment}
                  value={formData.apartment}
                  onChange={(e) => setFormData({ ...formData, apartment: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelCity && (
                  <label htmlFor="co-city" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelCity} <span className="text-red-500">*</span>
                  </label>
                )}
                <input
                  type="text"
                  required
                  id="co-city"
                  placeholder={settings?.placeholderCity}
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                {settings?.labelProvince && (
                  <label htmlFor="co-postalCode" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelProvince} <span className="text-red-500">*</span>
                  </label>
                )}
                <Select
                  ariaLabel={settings?.labelProvince}
                  value={formData.province}
                  onChange={(province) => setFormData({ ...formData, province })}
                  options={provinces.map((prov) => ({ value: prov, label: prov }))}
                />
              </div>

              <div>
                {settings?.labelPostalCode && (
                  <label htmlFor="co-country" className="block text-[var(--color-text-secondary)] mb-1.5 font-medium">
                    {settings.labelPostalCode}
                  </label>
                )}
                <input
                  type="text"
                  id="co-postalCode"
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
                  id="co-country"
                  disabled
                  value={formData.country}
                  className="field"
                />
              </div>
            </div>
          </section>

          {/* Section 3: Shipping Speed */}
          <section className="enter-up enter-d3 space-y-4">
            <SectionTitle step="03" label={settings?.labelSectionShipping} />
            <fieldset className="m-0 min-w-0 space-y-3 border-0 p-0">
              {settings?.labelSectionShipping && <legend className="sr-only">{settings.labelSectionShipping}</legend>}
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
                  {feeLabel(standardOption)}
                </span>
              </label>

              {expressOption && (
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
                  {feeLabel(expressOption)}
                </span>
              </label>
              )}
            </fieldset>
          </section>

          {/* Section 4: Payment Methods */}
          <section className="enter-up enter-d4 space-y-4">
            <SectionTitle step="04" label={settings?.labelSectionPayment} />
            <fieldset className="m-0 min-w-0 space-y-3 border-0 p-0">
              {settings?.labelSectionPayment && <legend className="sr-only">{settings.labelSectionPayment}</legend>}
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

              {/* Online gateways stay hidden until they are connected; the server only accepts the methods above */}
              {isPaymentEnabled('safepay') && (
              <>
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
              </>
              )}
            </fieldset>
          </section>

          {/* Special Workshop Notes */}
          <div className="space-y-3">
            {settings?.labelOrderNotes && (
              <label htmlFor="co-notes" className="block text-sm font-sans font-medium text-[var(--color-text-primary)]">
                {settings.labelOrderNotes}
              </label>
            )}
            <textarea
              rows={3}
              id="co-notes"
                  placeholder={settings?.placeholderOrderNotes}
              value={formData.customerNotes}
              onChange={(e) => setFormData({ ...formData, customerNotes: e.target.value })}
              className="field"
            />
          </div>
        </div>

        {/* Right Sidebar: Order Summary & Placement */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="card-cream enter-up enter-d2 space-y-6 p-6 lg:sticky lg:top-40">
            {settings?.labelOrderSummary && (
              <h2 className="font-serif text-[1.75rem] italic">
                {settings.labelOrderSummary} ({items.length})
              </h2>
            )}

            {/* Line items thumbnail stack */}
            <div data-lenis-prevent className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {items.map((item) => {
                const effectivePrice =
                  cartUnitPrice(item)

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
                        {currency} {(effectivePrice * item.quantity).toLocaleString('en-US')}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Coupon Code Input */}
            <div className="border-t border-[var(--color-border-subtle)] pt-4">
              {settings?.labelCouponCode && (
                <label htmlFor="co-coupon" className="block text-sm font-sans font-medium text-[var(--color-text-secondary)] mb-2 flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  <span>{settings.labelCouponCode}</span>
                </label>
              )}
              <div className="flex space-x-2">
                <input
                  type="text"
                  id="co-coupon"
                  placeholder={settings?.placeholderCouponCode}
                  value={couponCode}
                  onChange={(e) => {
                    const value = e.target.value.toUpperCase()
                    setCouponCode(value)
                    if (appliedCoupon && value !== appliedCoupon) {
                      setAppliedCoupon(null)
                      setDiscountAmount(0)
                      setCouponMessage(null)
                    }
                  }}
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
                  key={couponMessage.text}
                  className={`enter-up text-sm mt-1.5 font-medium ${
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
                  <span>{currency} {subtotal.toLocaleString('en-US')}</span>
                </div>
              )}
              {settings?.labelCourierShipping && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelCourierShipping}</span>
                  <span>{shippingFee === 0 ? settings?.labelFreeShipping : `${currency} ${shippingFee.toLocaleString('en-US')}`}</span>
                </div>
              )}
              {discountAmount > 0 && settings?.labelDiscount && (
                <div className="enter-fade flex justify-between text-emerald-700 font-medium">
                  <span>{settings.labelDiscount} ({appliedCoupon})</span>
                  <span>- {currency} {discountAmount.toLocaleString('en-US')}</span>
                </div>
              )}
              {settings?.labelTotalPayable && (
                <div className="border-t border-dashed border-[var(--color-border-subtle)] pt-3 flex justify-between items-center text-sm font-medium text-[var(--color-text-primary)]">
                  <span>{settings.labelTotalPayable}</span>
                  <span className="font-serif text-2xl font-medium text-[var(--color-accent-tan)]">
                    {currency} {grandTotal.toLocaleString('en-US')}
                  </span>
                </div>
              )}
            </div>

            {/* Error banner if submit fails */}
            {submitError && (
              <div key={submitError} className="enter-up p-3 bg-red-50 border border-red-200 text-sm text-red-700 leading-relaxed rounded-lg">
                {submitError}
              </div>
            )}

            {/* Submit Button */}
            {/* Never hidden: without a label the button shows just its icon, so the form can still be sent */}
            <button
              type="submit"
              disabled={isSubmitting}
              aria-label={settings?.labelPlaceOrder || undefined}
              className="btn-primary w-full disabled:opacity-60 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  {settings?.labelProcessingOrder && <span>{settings.labelProcessingOrder}</span>}
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  {settings?.labelPlaceOrder && <span>{settings.labelPlaceOrder}</span>}
                </>
              )}
            </button>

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
