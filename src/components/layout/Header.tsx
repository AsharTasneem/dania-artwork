'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'

interface NavItem {
  label: string
  url: string
  badgeText?: string | null
  children?: Array<{ label: string; url: string }> | null
}

interface HeaderProps {
  headerData?: any
  navigationItems?: any
}

export function Header({ headerData, navigationItems }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = useCartStore((state) => state.getTotalCount())
  const toggleCart = useCartStore((state) => state.toggleCart)

  const logoUrl = typeof headerData?.logo === 'object' ? headerData?.logo?.url : null
  const logoAlt = typeof headerData?.logo === 'object' ? headerData?.logo?.alt : (headerData?.brandName || "Dania's Paint Brush")
  const brandName = headerData?.brandName || "Dania's Paint Brush"

  // Default left navigation links matching reference asset if not customized in CMS
  const navLinks = navigationItems && navigationItems.length > 0
    ? navigationItems
    : [
        { label: 'SALE', url: '/collections/sale' },
        { label: 'SHOP', url: '/shop' },
        { label: 'OUR STORY', url: '/about' },
        { label: 'CUSTOMERS', url: '/collections/trending' },
        { label: 'BLOG', url: '/workshop-story' },
      ]

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-canvas-bg)]/95 backdrop-blur-md border-b border-[var(--color-border-subtle)] transition-colors">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* 1. Mobile Menu Button (Mobile Only) */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* 2. Left Navigation Links (Desktop - Reference Layout) */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.slice(0, 5).map((item: any, index: number) => {
              const href = getLinkHref(item)
              return (
                <Link
                  key={index}
                  href={href}
                  target={item?.newTab ? '_blank' : undefined}
                  rel={item?.newTab ? 'noopener noreferrer' : undefined}
                  className="text-xs uppercase font-sans font-medium tracking-[0.15em] text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors relative group py-1"
                >
                  <span>{item.label}</span>
                  {item.badgeText && (
                    <span className="ml-1.5 px-1.5 py-0.2 text-[9px] bg-[var(--color-accent-coral)] text-white font-semibold rounded-xs">
                      {item.badgeText}
                    </span>
                  )}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[var(--color-accent-tan)] transition-all duration-300 group-hover:w-full" />
                </Link>
              )
            })}
          </nav>

          {/* 3. Center Brand Logo (Reference Design Botanical Identity) */}
          <div className="flex-1 lg:flex-initial flex justify-center text-center">
            <Link href="/" className="flex flex-col items-center group">
              {logoUrl ? (
                <div className="relative w-40 h-12">
                  <Image src={logoUrl} alt={logoAlt || 'Logo'} fill className="object-contain" priority />
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="font-serif text-2xl md:text-3xl tracking-widest uppercase font-light text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-tan)] transition-colors">
                    {brandName}
                  </span>
                  <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-[var(--color-text-secondary)] mt-0.5">
                    Artisanal Studio
                  </span>
                </div>
              )}
            </Link>
          </div>

          {/* 4. Right Utility Links & Cart (Desktop & Mobile - Reference Layout) */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <Link
              href="/faq"
              className="hidden md:inline-block text-xs uppercase font-sans font-medium tracking-[0.15em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="hidden md:inline-block text-xs uppercase font-sans font-medium tracking-[0.15em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              Contact
            </Link>

            {/* Search Link */}
            <Link
              href="/shop"
              aria-label="Search Catalog"
              className="p-1.5 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={toggleCart}
              aria-label="View Shopping Cart"
              className="flex items-center space-x-1.5 p-1.5 text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors relative group"
            >
              <span className="hidden sm:inline-block text-xs uppercase font-sans font-medium tracking-[0.15em]">
                MY CART
              </span>
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[var(--color-accent-tan)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas-bg)] px-6 py-8 shadow-xl animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col space-y-5">
            {navLinks.map((item: any, index: number) => {
              const href = getLinkHref(item)
              return (
                <Link
                  key={index}
                  href={href}
                  target={item?.newTab ? '_blank' : undefined}
                  rel={item?.newTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase font-sans font-medium tracking-[0.15em] text-[var(--color-text-primary)] hover:text-[var(--color-accent-tan)] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  {item.badgeText && (
                    <span className="px-2 py-0.5 text-[9px] bg-[var(--color-accent-coral)] text-white font-semibold rounded-xs">
                      {item.badgeText}
                    </span>
                  )}
                </Link>
              )
            })}
            <div className="border-t border-[var(--color-border-subtle)] pt-4 flex flex-col space-y-3 text-xs uppercase font-sans tracking-[0.15em] text-[var(--color-text-secondary)]">
              <Link href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <Link href="/account" onClick={() => setMobileMenuOpen(false)}>My Account</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
