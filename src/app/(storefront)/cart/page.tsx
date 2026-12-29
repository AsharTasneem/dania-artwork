'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Plus, Minus, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { Collapse } from '@/components/ui/Collapse'
import { cartUnitPrice } from '@/lib/checkout/pricing'
import { prepRange } from '@/lib/prep-time'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTotalCount, clearCart } = useCartStore()
  const settings = useStoreSettings()

  // A removed line collapses first, then leaves the store, so the rows below glide up
  const [leaving, setLeaving] = useState<string[]>([])
  const remove = (id: string) => setLeaving((l) => (l.includes(id) ? l : [...l, id]))

  // The bag lives in localStorage, so render it after mount
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="min-h-[24rem]" />

  const subtotal = getSubtotal()
  const count = getTotalCount()
  const hasMadeToOrder = items.some((item) => item.inventoryType === 'made_to_order')
  const currency = settings?.currencySymbol || ''
  const stepper = 'flex h-full w-9 cursor-pointer items-center justify-center'

  return (
    <div className="editorial-container pt-10">
      <h1 className="page-title enter-up mb-6 flex items-baseline gap-4">
        {settings?.labelCartHeading && <span>{settings.labelCartHeading}</span>}
        <span className="font-sans text-sm not-italic text-[var(--color-text-muted)]">
          {count} {count === 1 ? settings?.labelCartItem : settings?.labelCartItems}
        </span>
      </h1>

      {items.length === 0 ? (
        <div className="card-cream enter-up enter-d1 px-6 py-12 text-center">
          {settings?.labelCartEmptyHeading && <p className="font-serif text-2xl italic">{settings.labelCartEmptyHeading}</p>}
          {settings?.labelCartEmptySubtext && <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{settings.labelCartEmptySubtext}</p>}
          {settings?.labelExploreProducts && (
            <Link href="/shop" className="btn-secondary mt-6">
              {settings.labelExploreProducts}
            </Link>
          )}
        </div>
      ) : (
        <div className="grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <ul className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
              {items.map((item, index) => {
                const price = cartUnitPrice(item)
                return (
                  <li key={item.id} className="enter-up" style={{ '--enter-delay': `${Math.min(index, 6) * 70 + 80}ms` } as React.CSSProperties}>
                  <Collapse
                    open={!leaving.includes(item.id)}
                    onClosed={() => {
                      removeItem(item.id)
                      setLeaving((l) => l.filter((x) => x !== item.id))
                    }}
                  >
                  <div className="flex gap-5 py-6">
                    <div className="relative h-32 w-[6.4rem] shrink-0 overflow-hidden rounded-lg bg-[var(--color-surface-subtle)]">
                      {item.image && <Image src={item.image} alt={item.title} fill sizes="110px" className="object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-4">
                        {item.title && <h2 className="text-[0.9375rem] leading-snug">{item.title}</h2>}
                        <span className="shrink-0 text-[0.9375rem]">{currency} {(price * item.quantity).toLocaleString('en-US')}</span>
                      </div>
                      <p className="mt-1 text-[0.8125rem] text-[var(--color-text-muted)]">
                        {[item.variantTitle, `${currency} ${price.toLocaleString('en-US')}`].filter(Boolean).join(' · ')}
                      </p>
                      {item.customNotes && <p className="mt-1 text-[0.8125rem] italic text-[var(--color-text-muted)]">{item.customNotes}</p>}
                      {item.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
                        <p className="mt-1 text-[0.8125rem] text-[var(--color-text-muted)]">
                          {settings.labelStockMadeToOrder}
                          {prepRange(item.prepTimeMinDays, item.prepTimeMaxDays) && ` (${prepRange(item.prepTimeMinDays, item.prepTimeMaxDays)}${settings?.labelDays ? ` ${settings.labelDays}` : ''})`}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-4">
                        <div className="flex h-10 items-center rounded-[7px] border border-[var(--color-border-subtle)]">
                          <button type="button" className={stepper} aria-label={settings?.labelDecreaseQty} onClick={() => (item.quantity <= 1 ? remove(item.id) : updateQuantity(item.id, item.quantity - 1))}>
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm">{item.quantity}</span>
                          <button type="button" className={stepper} aria-label={settings?.labelIncreaseQty} onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        {settings?.labelRemoveItem && (
                          <button type="button" onClick={() => remove(item.id)} className="cursor-pointer text-[0.8125rem] text-[var(--color-text-muted)] underline underline-offset-4">
                            {settings.labelRemoveItem}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  </Collapse>
                  </li>
                )
              })}
            </ul>
            {settings?.labelClearEntireCart && (
              <button type="button" onClick={clearCart} className="mt-4 cursor-pointer text-[0.8125rem] text-[var(--color-text-muted)] underline underline-offset-4">
                {settings.labelClearEntireCart}
              </button>
            )}
          </div>

          <div className="card-cream enter-up enter-d2 p-7 lg:sticky lg:top-40">
            {settings?.labelOrderSummary && <h2 className="mb-5 font-serif text-[1.75rem] italic">{settings.labelOrderSummary}</h2>}
            {hasMadeToOrder && settings?.labelCartMadeToOrderNotice && (
              <p className="mb-4 text-[0.8125rem] text-[var(--color-text-secondary)]">{settings.labelCartMadeToOrderNotice}</p>
            )}
            <div className="space-y-2 text-sm">
              {settings?.labelItemsSubtotal && (
                <div className="flex justify-between">
                  <span>{settings.labelItemsSubtotal}</span>
                  <span>{currency} {subtotal.toLocaleString('en-US')}</span>
                </div>
              )}
              {settings?.labelEstimatedShipping && settings?.labelCalculatedAtCheckout && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelEstimatedShipping}</span>
                  <span>{settings.labelCalculatedAtCheckout}</span>
                </div>
              )}
            </div>
            <div className="mt-4 flex justify-between border-t border-[var(--color-border-strong)] pt-4 text-lg">
              {settings?.labelTotalEstimated && <span>{settings.labelTotalEstimated}</span>}
              <span>{currency} {subtotal.toLocaleString('en-US')}</span>
            </div>
            {settings?.labelProceedToCheckout && (
              <Link href="/checkout" className="btn-primary mt-6 w-full">
                {settings.labelProceedToCheckout}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {settings?.labelContinueBrowsing && (
              <Link href="/shop" className="btn-secondary mt-2 w-full">
                {settings.labelContinueBrowsing}
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
