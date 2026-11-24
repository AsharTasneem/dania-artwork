'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTotalCount, clearCart } = useCartStore()
  const settings = useStoreSettings()

  const subtotal = getSubtotal()
  const totalCount = getTotalCount()
  const hasMadeToOrder = items.some((item) => item.inventoryType === 'made_to_order')
  const currency = settings?.currencySymbol || ''

  if (items.length === 0) {
    return (
      <div className="py-24 max-w-[var(--max-content-width)] mx-auto px-4 text-center">
        <ShoppingBag className="w-16 h-16 text-stone-300 mx-auto mb-4" />
        {settings?.labelCartEmptyHeading && (
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--color-text-primary)] mb-3">
            {settings.labelCartEmptyHeading}
          </h1>
        )}
        {settings?.labelCartEmptySubtext && (
          <p className="text-xs text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto leading-relaxed">
            {settings.labelCartEmptySubtext}
          </p>
        )}
        {settings?.labelExploreProducts && (
          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-widest inline-block shadow-sm transition-colors"
          >
            {settings.labelExploreProducts}
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="py-12 md:py-16 max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        {settings?.labelCartHeading && (
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-text-primary)]">
            {settings.labelCartHeading} ({totalCount})
          </h1>
        )}
        <div className="w-12 h-[1.5px] bg-[var(--color-accent-tan)] mx-auto mt-4" />
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Item List */}
        <div className="flex-1 space-y-6 divide-y divide-[var(--color-border-subtle)]">
          {items.map((item) => {
            const effectivePrice =
              typeof item.salePrice === 'number' && item.salePrice > 0 ? item.salePrice : item.price

            return (
              <div key={item.id} className="pt-6 first:pt-0 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                {/* Thumbnail */}
                <div className="relative w-28 h-28 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] shrink-0 overflow-hidden">
                  {item.image && (
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-sans text-sm uppercase font-medium tracking-wider text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                      {item.variantTitle && (
                        <span className="text-xs text-[var(--color-text-muted)] block mt-0.5">
                          {item.variantTitle}
                        </span>
                      )}
                      {item.customNotes && (
                        <p className="text-xs italic text-[var(--color-text-secondary)] mt-1.5 bg-stone-50 p-2 border border-stone-200">
                          {item.customNotes}
                        </p>
                      )}
                      {item.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
                        <span className="text-[10px] uppercase font-semibold text-[var(--color-accent-tan)] tracking-wider block mt-1.5">
                          {settings.labelStockMadeToOrder} &bull; {item.prepTimeMinDays || 3}–{item.prepTimeMaxDays || 7} days
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between pt-4 mt-2 border-t border-stone-100">
                    <div className="flex items-center border border-[var(--color-border-strong)] rounded-xs bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-stone-50 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5 text-stone-600" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-stone-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-stone-50 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5 text-stone-600" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-semibold text-stone-900">
                        {currency} {(effectivePrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {settings?.labelClearEntireCart && (
            <div className="pt-4 flex justify-end">
              <button
                onClick={clearCart}
                className="text-xs text-stone-500 hover:text-red-600 underline transition-colors"
              >
                {settings.labelClearEntireCart}
              </button>
            </div>
          )}
        </div>

        {/* Order Summary Box */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="bg-white border border-[var(--color-border-subtle)] p-6 sm:p-8 space-y-6 shadow-xs">
            {settings?.labelOrderSummary && (
              <h3 className="font-sans text-xs uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)] border-b border-[var(--color-border-subtle)] pb-4">
                {settings.labelOrderSummary}
              </h3>
            )}

            {hasMadeToOrder && settings?.labelCartMadeToOrderNotice && (
              <div className="p-3 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] text-xs text-[var(--color-text-secondary)] leading-relaxed">
                {settings.labelCartMadeToOrderNotice}
              </div>
            )}

            <div className="space-y-3 text-xs font-sans">
              {settings?.labelItemsSubtotal && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelItemsSubtotal}</span>
                  <span>{currency} {subtotal.toLocaleString()}</span>
                </div>
              )}
              {settings?.labelEstimatedShipping && (
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>{settings.labelEstimatedShipping}</span>
                  <span className="text-stone-700">{settings.labelCalculatedAtCheckout}</span>
                </div>
              )}
            </div>

            {settings?.labelTotalEstimated && (
              <div className="border-t border-[var(--color-border-subtle)] pt-4 flex justify-between items-center text-sm font-sans font-semibold text-[var(--color-text-primary)]">
                <span>{settings.labelTotalEstimated}</span>
                <span className="font-serif text-xl font-bold">{currency} {subtotal.toLocaleString()}</span>
              </div>
            )}

            {settings?.labelProceedToCheckout && (
              <Link
                href="/checkout"
                className="w-full py-4 bg-[var(--color-accent-tan)] hover:bg-[var(--color-accent-tan-hover)] text-white text-xs uppercase font-sans font-semibold tracking-[0.2em] text-center flex items-center justify-center space-x-2 shadow-sm transition-all duration-300"
              >
                <span>{settings.labelProceedToCheckout}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            {settings?.labelContinueBrowsing && (
              <Link
                href="/shop"
                className="block text-center text-xs uppercase font-sans tracking-widest text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors pt-2"
              >
                {settings.labelContinueBrowsing}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
