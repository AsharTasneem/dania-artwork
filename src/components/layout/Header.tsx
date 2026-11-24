'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { HeaderSearch } from './HeaderSearch'

interface HeaderProps {
  headerData?: any
  navigationData?: any
  navigationItems?: any
}

export function Header({ headerData, navigationData, navigationItems }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const lastScrollYRef = useRef(0)

  const cartCount = useCartStore((state) => state.getTotalCount())
  const toggleCart = useCartStore((state) => state.toggleCart)
  const settings = useStoreSettings()
  const cartButtonLabel = settings?.labelCartButton

  // Smart Header Scroll Effect: Disappear on scroll down, reappear on scroll up without re-rendering Header
  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY
          const prevScrollY = lastScrollYRef.current

          // Always visible at the very top of page
          if (currentScrollY < 20) {
            setIsVisible(true)
            lastScrollYRef.current = currentScrollY
            ticking = false
            return
          }

          // Keep visible when mobile drawer is open
          if (mobileMenuOpen) {
            setIsVisible(true)
            lastScrollYRef.current = currentScrollY
            ticking = false
            return
          }

          // Scrolling down past header -> hide smoothly
          if (currentScrollY > prevScrollY + 8 && currentScrollY > 70) {
            setIsVisible(false)
          } 
          // Scrolling up -> reappear smoothly
          else if (prevScrollY - currentScrollY > 6) {
            setIsVisible(true)
          }

          lastScrollYRef.current = currentScrollY
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileMenuOpen])

  // 1. Dynamic Logo configuration from CMS
  const rawLogoUrl = typeof headerData?.logo === 'object' ? headerData?.logo?.url : null
  const logoUrl = rawLogoUrl || null
  const logoAlt =
    (typeof headerData?.logo === 'object' && headerData?.logo?.alt) ||
    headerData?.brandName ||
    ''

  // 2. Dynamic Brand Name & Tagline (Sentence Case, no forced uppercase)
  const brandName = headerData?.brandName
  const tagline = headerData?.tagline

  // 3. Center Navigation links from CMS
  const navLinks = navigationData?.items || navigationItems || []

  return (
    <header
      className={`sticky top-0 z-40 bg-[var(--color-canvas-bg)]/95 backdrop-blur-md border-b border-[var(--color-border-subtle)] transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[4.75rem] sm:min-h-[5.25rem] md:min-h-[5.75rem] py-2 gap-3 md:gap-6">
          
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
              
              {/* Dynamic Brand Name & Tagline (Sentence Case) */}
              {(brandName || tagline) && (
                <div className="flex flex-col justify-center">
                  {brandName && (
                    <span className="font-serif text-lg sm:text-xl md:text-2xl font-normal text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors leading-tight">
                      {brandName}
                    </span>
                  )}
                  {tagline && (
                    <span className="text-[10px] sm:text-[11px] font-sans font-medium text-[var(--color-secondary)] tracking-wider mt-0.5">
                      {tagline}
                    </span>
                  )}
                </div>
              )}
            </Link>
          </div>

          {/* 2. CENTER: Navigation Menu In Between (Sentence Case) */}
          {navLinks.length > 0 && (
            <nav className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-8 flex-1 px-2">
              {navLinks.map((item: any, index: number) => {
                const href = getLinkHref(item)
                return (
                  <Link
                    key={item.id || index}
                    href={href}
                    target={item?.newTab ? '_blank' : undefined}
                    rel={item?.newTab ? 'noopener noreferrer' : undefined}
                    className="text-sm font-sans font-medium text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors relative py-1.5 group shrink-0"
                  >
                    <span>{item.label}</span>
                    {item.badgeText && (
                      <span className="ml-1.5 px-2 py-0.5 text-[10px] bg-[var(--color-secondary)] text-white font-semibold rounded-full">
                        {item.badgeText}
                      </span>
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--color-primary)] transition-all duration-300 ease-out group-hover:w-full rounded-full" />
                  </Link>
                )
              })}
            </nav>
          )}

          {/* 3. RIGHT: Live Product Search & Shopping Cart */}
          <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
            {/* Live Filter Search Input (Desktop & Tablet) */}
            <div className="hidden sm:block">
              <HeaderSearch className="w-52 md:w-60 lg:w-68 xl:w-76" />
            </div>

            {/* Mini-Cart Drawer Trigger Button */}
            <button
              onClick={toggleCart}
              aria-label="View Shopping Cart"
              className="flex items-center space-x-2 py-2 px-2.5 sm:px-3 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] hover:bg-stone-100/70 rounded-full transition-colors relative cursor-pointer"
            >
              <span className="hidden xl:inline-block text-xs font-sans font-semibold tracking-wide">
                {cartButtonLabel}
              </span>
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-[var(--color-primary)]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[var(--color-secondary)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 text-[var(--color-text-primary)] hover:text-[var(--color-primary)] lg:hidden transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-canvas-bg)] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-300">
          {/* Mobile Live Product Search */}
          <div className="mb-5 sm:hidden">
            <HeaderSearch
              className="w-full"
              placeholder={settings?.labelSearchPlaceholder}
              onSelect={() => setMobileMenuOpen(false)}
            />
          </div>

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
                  className="text-sm font-sans font-medium text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between py-1"
                >
                  <span>{item.label}</span>
                  {item.badgeText && (
                    <span className="px-2 py-0.5 text-[10px] bg-[var(--color-secondary)] text-white font-semibold rounded-full">
                      {item.badgeText}
                    </span>
                  )}
                </Link>
              )
            })}

            {/* Mobile Cart Action */}
            <div className="border-t border-[var(--color-border-subtle)] pt-4 flex flex-col space-y-3 text-sm font-sans">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  toggleCart()
                }}
                className="flex items-center space-x-2 text-left text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors py-1 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[var(--color-primary)]" />
                <span>{cartButtonLabel ? `${cartButtonLabel} (${cartCount})` : cartCount}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
