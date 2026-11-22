'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'

interface HeaderProps {
  headerData?: any
  navigationItems?: any
}

export function Header({ headerData, navigationItems }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = useCartStore((state) => state.getTotalCount())
  const toggleCart = useCartStore((state) => state.toggleCart)

  const rawLogoUrl = typeof headerData?.logo === 'object' ? headerData?.logo?.url : null
  const logoUrl = rawLogoUrl || '/images/dania-logo.svg'
  const logoAlt = typeof headerData?.logo === 'object' && headerData?.logo?.alt ? headerData.logo.alt : "Dania's Paint Brush Logo"
  const brandName = headerData?.brandName || "Dania's Paint Brush"

  // Navigation items from CMS or standard fallback
  const navLinks =
    navigationItems && navigationItems.length > 0
      ? navigationItems
      : [
          { label: 'SALE', url: '/collections/sale', badgeText: 'HOT' },
          { label: 'SHOP', url: '/shop' },
          { label: 'OUR STORY', url: '/about' },
          { label: 'CUSTOMERS', url: '/collections/trending' },
          { label: 'BLOG', url: '/workshop-story' },
        ]

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-canvas-bg)]/95 backdrop-blur-md border-b border-[var(--color-border-subtle)] transition-colors">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-22 gap-4">
          
          {/* 1. LEFT: Brand Logo Lockup */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-11 h-11 md:w-12 md:h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={logoUrl}
                  alt={logoAlt}
                  fill
                  sizes="48px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg md:text-xl font-light tracking-[0.12em] uppercase text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-tan)] transition-colors leading-tight">
                  {brandName}
                </span>
                <span className="text-[9px] uppercase font-sans tracking-[0.25em] text-[var(--color-accent-tan)] font-semibold mt-0.5">
                  Artisanal Studio
                </span>
              </div>
            </Link>
          </div>

          {/* 2. CENTER: Navigation Menu In Between */}
          <nav className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-8 flex-1 px-4">
            {navLinks.map((item: any, index: number) => {
              const href = getLinkHref(item)
              return (
                <Link
                  key={index}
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

          {/* 3. RIGHT: Utilities & Shopping Cart */}
          <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
            {/* Quick Links */}
            <Link
              href="/faq"
              className="hidden xl:inline-block text-xs uppercase font-sans font-medium tracking-[0.14em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="hidden xl:inline-block text-xs uppercase font-sans font-medium tracking-[0.14em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              Contact
            </Link>

            {/* Catalog Search */}
            <Link
              href="/shop"
              aria-label="Search Catalog"
              className="p-2 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] hover:bg-stone-100/70 rounded-full transition-colors"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>

            {/* Mini-Cart Trigger Button */}
            <button
              onClick={toggleCart}
              aria-label="View Shopping Cart"
              className="flex items-center space-x-2 py-2 px-2.5 sm:px-3 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] hover:bg-stone-100/70 rounded-full transition-colors relative cursor-pointer"
            >
              <span className="hidden sm:inline-block text-xs uppercase font-sans font-semibold tracking-[0.15em]">
                MY CART
              </span>
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[var(--color-accent-tan)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>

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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas-bg)] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((item: any, index: number) => {
              const href = getLinkHref(item)
              return (
                <Link
                  key={index}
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
            <div className="border-t border-[var(--color-border-subtle)] pt-4 flex flex-col space-y-3 text-xs uppercase font-sans tracking-[0.15em] text-[var(--color-text-secondary)]">
              <Link href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <Link href="/cart" onClick={() => setMobileMenuOpen(false)}>My Cart</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
