'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Plus, Minus, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { Collapse } from '@/components/ui/Collapse'
import { cartUnitPrice } from '@/lib/checkout/pricing'
import { usePresence } from '@/lib/use-presence'
import { lockScroll } from '@/lib/scroll-lock'
import { useFocusTrap } from '@/lib/use-focus-trap'
import { prepRange } from '@/lib/prep-time'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTotalCount } = useCartStore()
  const settings = useStoreSettings()
  const currency = settings?.currencySymbol || ''

  // Stay mounted while the drawer slides out
  const { mounted, closing } = usePresence(isOpen, 350)

  // Lines being removed collapse first, then leave the store
  const [leaving, setLeaving] = useState<string[]>([])
  const remove = (id: string) => setLeaving((l) => (l.includes(id) ? l : [...l, id]))

  // Lines already in the bag when the drawer opened just slide in with it; later additions grow in
  const seen = useRef<Set<string> | null>(null)
  if (isOpen && seen.current === null) seen.current = new Set(items.map((i) => i.id))
  if (!isOpen && !mounted) seen.current = null

  // The page behind stays put while the drawer is open; focus stays inside it and returns to the cart button after
  const dialogRef = useRef<HTMLDivElement>(null)
  useEffect(() => (isOpen ? lockScroll() : undefined), [isOpen])
  useFocusTrap(isOpen, dialogRef, closeCart)

  if (!mounted) return null

  const subtotal = getSubtotal()
  const count = getTotalCount()
  const threshold = Number(settings?.freeShippingThreshold) || 0
  const remaining = Math.max(0, threshold - subtotal)
  const hasMadeToOrder = items.some((item) => item.inventoryType === 'made_to_order')

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className={`fixed inset-0 z-50 outline-none ${closing ? 'pointer-events-none' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={settings?.labelCartHeading}
    >
      <div onClick={closeCart} className={`absolute inset-0 bg-[rgba(36,29,26,0.4)] ${closing ? 'fade-out' : 'fade-in'}`} />

      <div
        data-lenis-prevent
        className={`${closing ? 'slide-out' : 'slide-in'} absolute inset-y-0 right-0 flex w-full max-w-[29rem] flex-col bg-white`}
      >
        <div className="flex items-center justify-between px-7 pb-4 pt-5">
          <h2 className="flex items-baseline gap-3 font-serif text-4xl italic">
            {settings?.labelCartHeading && <span>{settings.labelCartHeading}</span>}
            <span className="font-sans text-[0.8125rem] not-italic text-[var(--color-text-muted)]">
              {count} {count === 1 ? settings?.labelCartItem : settings?.labelCartItems}
            </span>
          </h2>
          <button
            type="button"
            autoFocus
            onClick={closeCart}
            aria-label={settings?.labelCartClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {threshold > 0 && items.length > 0 && (
          <div className="mx-7 rounded-[10px] bg-[var(--color-surface-subtle)] p-4 text-[0.8125rem]">
            <p>
              {remaining > 0
                ? String(settings?.messageFreeShippingAway || '').replace('{amount}', `${currency} ${remaining.toLocaleString('en-US')}`)
                : settings?.messageFreeShippingDone}
            </p>
            <div className="mt-3 h-0.5 bg-[var(--color-border-subtle)]">
              <div className="h-full bg-[var(--color-primary)] transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / threshold) * 100)}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-7 pt-6">
          {items.length === 0 ? (
            <div className="card-cream enter-up mb-6 px-6 py-10 text-center">
              {settings?.labelCartEmptyHeading && <p className="font-serif text-2xl italic">{settings.labelCartEmptyHeading}</p>}
              {settings?.labelCartEmptySubtext && (
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{settings.labelCartEmptySubtext}</p>
              )}
              {settings?.labelExploreProducts && (
                <Link href="/shop" onClick={closeCart} className="btn-secondary mt-6">
                  {settings.labelExploreProducts}
                </Link>
              )}
            </div>
          ) : (
            items.map((item) => {
              const price = cartUnitPrice(item)
              return (
                <Collapse
                  key={item.id}
                  open={!leaving.includes(item.id)}
                  appear={Boolean(seen.current) && !seen.current!.has(item.id)}
                  onClosed={() => {
                    removeItem(item.id)
                    setLeaving((l) => l.filter((x) => x !== item.id))
                  }}
                >
                <div className="flex gap-4 pb-6">
                  <div className="relative h-24 w-[4.75rem] shrink-0 overflow-hidden rounded-lg bg-[var(--color-surface-subtle)]">
                    {item.image && <Image src={item.image} alt={item.title} fill sizes="80px" className="object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-3 text-sm">
                      {item.title && <h3 className="leading-snug">{item.title}</h3>}
                      <span className="shrink-0">{currency} {(price * item.quantity).toLocaleString('en-US')}</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                      {[item.variantTitle, `${currency} ${price.toLocaleString('en-US')}`].filter(Boolean).join(' · ')}
                    </p>
                    {item.customNotes && <p className="mt-1 text-xs italic text-[var(--color-text-muted)]">{item.customNotes}</p>}
                    {item.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
                      <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                        {settings.labelStockMadeToOrder}
                        {prepRange(item.prepTimeMinDays, item.prepTimeMaxDays) && ` (${prepRange(item.prepTimeMinDays, item.prepTimeMaxDays)}${settings?.labelDays ? ` ${settings.labelDays}` : ''})`}
                      </p>
                    )}
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex h-8 items-center rounded-[7px] border border-[var(--color-border-subtle)]">
                        <button type="button" aria-label={settings?.labelDecreaseQty} onClick={() => (item.quantity <= 1 ? remove(item.id) : updateQuantity(item.id, item.quantity - 1))} className="flex h-full w-8 items-center justify-center">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-[0.8125rem]">{item.quantity}</span>
                        <button type="button" aria-label={settings?.labelIncreaseQty} onClick={() => updateQuantity(item.id, item.quantity + 1)} className="flex h-full w-8 items-center justify-center">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      {settings?.labelRemoveItem && (
                        <button type="button" onClick={() => remove(item.id)} className="text-xs text-[var(--color-text-muted)] underline underline-offset-4">
                          {settings.labelRemoveItem}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                </Collapse>
              )
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="bg-[var(--color-surface-subtle)] px-7 py-5">
            {hasMadeToOrder && settings?.labelCartMadeToOrderNotice && (
              <p className="mb-3 text-xs text-[var(--color-text-secondary)]">{settings.labelCartMadeToOrderNotice}</p>
            )}
            <div className="flex justify-between text-[0.9375rem]">
              {settings?.labelCartSubtotal && <span>{settings.labelCartSubtotal}</span>}
              <span>{currency} {subtotal.toLocaleString('en-US')}</span>
            </div>
            {settings?.labelCartNote && <p className="mt-2 text-xs text-[var(--color-text-muted)]">{settings.labelCartNote}</p>}
            {settings?.labelCartCheckout && (
              <Link href="/checkout" onClick={closeCart} className="btn-primary mt-4 w-full">
                {settings.labelCartCheckout}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {settings?.labelViewBag && (
              <Link href="/cart" onClick={closeCart} className="btn-secondary mt-2 w-full">
                {settings.labelViewBag}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
