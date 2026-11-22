'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'

interface HeaderProps {
  headerData?: any
  navigationData?: any
  navigationItems?: any
}

export function Header({ headerData, navigationData, navigationItems }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = useCartStore((state) => state.getTotalCount())
  const toggleCart = useCartStore((state) => state.toggleCart)

  // 1. Dynamic Logo configuration from CMS
  const rawLogoUrl = typeof headerData?.logo === 'object' ? headerData?.logo?.url : null
  const logoUrl = rawLogoUrl || null
  const logoAlt =
    (typeof headerData?.logo === 'object' && headerData?.logo?.alt) ||
    headerData?.brandName ||
    "Dania's Paint Brush Logo"

  // 2. Dynamic Brand Name & Tagline (no hardcoded fallback strings)
  const brandName = headerData?.brandName
  const tagline = headerData?.tagline

  // 3. Center Navigation links from CMS
  const navLinks = navigationData?.items || navigationItems || []

  // 4. Right-side Header Actions (FAQ, Contact, Search, My Cart) from CMS
  const rawActions = navigationData?.headerActions || []
  const activeActions = rawActions.filter((action: any) => action?.enabled !== false)

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-canvas-bg)]/95 backdrop-blur-md border-b border-[var(--color-border-subtle)] transition-colors">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[5rem] sm:min-h-[5.5rem] md:min-h-[6rem] py-2 gap-4">
          
          {/* 1. LEFT: Brand Logo Lockup & Dynamic Studio Identity */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center space-x-3.5 group">
              {logoUrl && (
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-22 lg:h-22 shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={logoUrl}
                    alt={logoAlt}
                    fill
                    sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 88px"
                    className="object-contain mix-blend-multiply"
                    priority
                  />
                </div>
              )}
              
              {/* Dynamic Brand Name & Tagline (displayed only if CMS field contains text) */}
              {(brandName || tagline) && (
                <div className="flex flex-col justify-center">
                  {brandName && (
                    <span className="font-serif text-base sm:text-lg md:text-xl font-light tracking-[0.12em] uppercase text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-tan)] transition-colors leading-tight">
                      {brandName}
                    </span>
                  )}
                  {tagline && (
                    <span className="text-[8.5px] sm:text-[9.5px] uppercase font-sans tracking-[0.22em] text-[var(--color-accent-tan)] font-semibold mt-0.5">
                      {tagline}
                    </span>
                  )}
                </div>
              )}
            </Link>
          </div>

          {/* 2. CENTER: Navigation Menu In Between */}
          {navLinks.length > 0 && (
            <nav className="hidden lg:flex items-center justify-center space-x-5 xl:space-x-8 flex-1 px-2">
              {navLinks.map((item: any, index: number) => {
                const href = getLinkHref(item)
                return (
                  <Link
                    key={item.id || index}
                    href={href}
                    target={item?.newTab ? '_blank' : undefined}
                    rel={item?.newTab ? 'noopener noreferrer' : undefined}
                    className="text-xs uppercase font-sans font-medium tracking-[0.16em] text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors relative py-1.5 group shrink-0"
                  >
                    <span>{item.label}</span>
                    {item.badgeText && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-[8.5px] bg-[var(--color-accent-coral)] text-white font-bold tracking-wider rounded-xs uppercase">
                        {item.badgeText}
                      </span>
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[var(--color-accent-tan)] transition-all duration-300 ease-out group-hover:w-full" />
                  </Link>
                )
              })}
            </nav>
          )}

          {/* 3. RIGHT: Dynamic Header Actions & Utilities Managed through CMS */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
            {activeActions.map((action: any, index: number) => {
              if (action.actionType === 'link') {
                const href = getLinkHref(action)
                return (
                  <Link
                    key={action.id || index}
                    href={href}
                    target={action.newTab ? '_blank' : undefined}
                    rel={action.newTab ? 'noopener noreferrer' : undefined}
                    className="hidden xl:inline-block text-xs uppercase font-sans font-medium tracking-[0.14em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors px-1.5 py-1"
                  >
                    {action.label}
                  </Link>
                )
              }

              if (action.actionType === 'search') {
                const href = getLinkHref(action) || '/shop'
                return (
                  <Link
                    key={action.id || index}
                    href={href}
                    aria-label={action.label || 'Search Catalog'}
                    title={action.label || 'Search Catalog'}
                    className="p-2 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] hover:bg-stone-100/70 rounded-full transition-colors flex items-center gap-1.5"
                  >
                    <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </Link>
                )
              }

              if (action.actionType === 'cart') {
                return (
                  <button
                    key={action.id || index}
                    onClick={toggleCart}
                    aria-label={action.label || 'View Shopping Cart'}
                    title={action.label || 'View Shopping Cart'}
                    className="flex items-center space-x-2 py-2 px-2.5 sm:px-3 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] hover:bg-stone-100/70 rounded-full transition-colors relative cursor-pointer"
                  >
                    {action.label && (
                      <span className="hidden sm:inline-block text-xs uppercase font-sans font-semibold tracking-[0.15em]">
                        {action.label}
                      </span>
                    )}
                    <div className="relative">
                      <ShoppingBag className="w-5 h-5" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-2 bg-[var(--color-accent-tan)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                          {cartCount}
                        </span>
                      )}
                    </div>
                  </button>
                )
              }

              return null
            })}

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] lg:hidden transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Dynamic Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas-bg)] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((item: any, index: number) => {
              const href = getLinkHref(item)
              return (
                <Link
                  key={item.id || index}
                  href={href}
                  target={item?.newTab ? '_blank' : undefined}
                  rel={item?.newTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs uppercase font-sans font-medium tracking-[0.15em] text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors flex items-center justify-between py-1"
                >
                  <span>{item.label}</span>
                  {item.badgeText && (
                    <span className="px-2 py-0.5 text-[8.5px] bg-[var(--color-accent-coral)] text-white font-bold rounded-xs">
                      {item.badgeText}
                    </span>
                  )}
                </Link>
              )
            })}

            {/* Dynamic Mobile Header Actions */}
            {activeActions.length > 0 && (
              <div className="border-t border-[var(--color-border-subtle)] pt-4 flex flex-col space-y-3 text-xs uppercase font-sans tracking-[0.15em] text-[var(--color-text-secondary)]">
                {activeActions.map((action: any, index: number) => {
                  if (action.actionType === 'link') {
                    const href = getLinkHref(action)
                    return (
                      <Link
                        key={action.id || index}
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="hover:text-[var(--color-text-primary)] transition-colors py-1"
                      >
                        {action.label}
                      </Link>
                    )
                  }

                  if (action.actionType === 'search') {
                    const href = getLinkHref(action) || '/shop'
                    return (
                      <Link
                        key={action.id || index}
                        href={href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center space-x-2 hover:text-[var(--color-text-primary)] transition-colors py-1"
                      >
                        <Search className="w-4 h-4" />
                        <span>{action.label || 'Search'}</span>
                      </Link>
                    )
                  }

                  if (action.actionType === 'cart') {
                    return (
                      <button
                        key={action.id || index}
                        onClick={() => {
                          setMobileMenuOpen(false)
                          toggleCart()
                        }}
                        className="flex items-center space-x-2 text-left hover:text-[var(--color-text-primary)] transition-colors py-1"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>{action.label || 'Cart'} ({cartCount})</span>
                      </button>
                    )
                  }

                  return null
                })}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
