'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTotalCount } = useCartStore()
  const settings = useStoreSettings()

  const cartHeading = settings?.labelCartHeading
  const cartEmptyHeading = settings?.labelCartEmptyHeading
  const cartEmptySubtext = settings?.labelCartEmptySubtext
  const cartSubtotal = settings?.labelCartSubtotal
  const cartCheckout = settings?.labelCartCheckout
  const labelExploreCatalog = settings?.labelExploreProducts
  const labelViewFullCart = settings?.labelViewFullCart
  const currency = settings?.currencySymbol || ''

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  const subtotal = getSubtotal()
  const totalCount = getTotalCount()

  // Check if any items are made to order to calculate lead time notice
  const hasMadeToOrder = items.some((item) => item.inventoryType === 'made_to_order')

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          data-lenis-prevent
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="p-6 border-b border-[var(--color-border-subtle)] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[var(--color-primary)]" />
              {cartHeading && (
                <h3 className="font-serif text-lg sm:text-xl font-normal text-[var(--color-text-primary)]">
                  {cartHeading} ({totalCount})
                </h3>
              )}
            </div>
            <button
              onClick={closeCart}
              aria-label="Close Shopping Cart"
              className="p-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-[var(--color-border-subtle)]">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-[var(--color-border-strong)] mb-4" />
                {cartEmptyHeading && (
                  <p className="font-serif text-lg font-normal text-[var(--color-text-primary)] mb-2">
                    {cartEmptyHeading}
                  </p>
                )}
                {cartEmptySubtext && (
                  <p className="text-xs text-[var(--color-text-secondary)] mb-6 max-w-xs leading-relaxed">
                    {cartEmptySubtext}
                  </p>
                )}
                {labelExploreCatalog && (
                  <button
                    onClick={closeCart}
                    className="px-6 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-sans font-medium rounded-xl shadow-sm transition-colors cursor-pointer"
                  >
                    {labelExploreCatalog}
                  </button>
                )}
              </div>
            ) : (
              items.map((item) => {
                const effectivePrice =
                  typeof item.salePrice === 'number' && item.salePrice > 0 ? item.salePrice : item.price

                return (
                  <div key={item.id} className="pt-6 first:pt-0 flex space-x-4">
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 bg-[var(--color-surface-subtle)] shrink-0 overflow-hidden border border-[var(--color-border-subtle)]">
                      {item.image && (
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs uppercase font-sans font-medium tracking-wider text-[var(--color-text-primary)] line-clamp-1">
                            {item.title}
                          </h4>
                          {item.variantTitle && (
                            <span className="text-[10px] text-[var(--color-text-muted)] block mt-0.5">
                              {item.variantTitle}
                            </span>
                          )}
                          {item.customNotes && (
                            <p className="text-[10px] italic text-[var(--color-text-secondary)] mt-1 line-clamp-2">
                              {item.customNotes}
                            </p>
                          )}
                          {item.inventoryType === 'made_to_order' && settings?.labelStockMadeToOrder && (
                            <span className="text-[9px] uppercase font-semibold text-[var(--color-accent-tan)] tracking-wider block mt-1">
                              {settings.labelStockMadeToOrder} ({item.prepTimeMinDays || 3}–{item.prepTimeMaxDays || 7} days)
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label="Remove item"
                          className="text-stone-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between pt-3">
                        <div className="flex items-center border border-[var(--color-border-strong)] rounded-xs">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-stone-100 transition-colors"
                          >
                            <Minus className="w-3 h-3 text-stone-600" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-stone-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-stone-100 transition-colors"
                          >
                            <Plus className="w-3 h-3 text-stone-600" />
                          </button>
                        </div>

                        <span className="text-xs font-semibold text-stone-900">
                          {currency} {(effectivePrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas-bg)] space-y-4">
              {hasMadeToOrder && settings?.labelCartMadeToOrderNotice && (
                <div className="p-3 bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] rounded-xs text-[10px] text-[var(--color-text-secondary)] leading-relaxed">
                  {settings.labelCartMadeToOrderNotice}
                </div>
              )}

              <div className="flex items-center justify-between text-xs font-sans">
                {cartSubtotal && <span className="text-[var(--color-text-secondary)]">{cartSubtotal}</span>}
                <span className="font-serif text-lg font-bold text-[var(--color-text-primary)]">
                  {currency} {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                {cartCheckout && (
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="w-full py-3.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-sans font-medium rounded-xl text-center flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <span>{cartCheckout}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                {labelViewFullCart && (
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="w-full py-2.5 border border-[var(--color-border-strong)] hover:bg-white text-[var(--color-text-primary)] text-xs uppercase font-sans font-medium tracking-widest text-center transition-colors"
                  >
                    {labelViewFullCart}
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
