'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, Search, ChevronDown } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { usePresence } from '@/lib/use-presence'
import { lockScroll } from '@/lib/scroll-lock'
import { useFocusTrap } from '@/lib/use-focus-trap'
import { asArray, asDoc, hasText, withContent } from '@/lib/cms'

interface HeaderProps {
  headerData?: any
  navigationData?: any
}

const linkProps = (item: any) => ({
  href: getLinkHref(item),
  target: item?.newTab ? '_blank' : undefined,
  rel: item?.newTab ? 'noopener noreferrer' : undefined,
})

const hasPanel = (item: any) => asArray(item?.children).length > 0 || asArray(item?.featured).length > 0

export function Header({ headerData, navigationData }: HeaderProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openPanel, setOpenPanel] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Menus stay mounted briefly so they can animate out. The dropdown remembers its last panel for that.
  const menu = usePresence(menuOpen, 250)
  const [lastPanel, setLastPanel] = useState<number | null>(null)
  useEffect(() => {
    if (openPanel !== null) setLastPanel(openPanel)
  }, [openPanel])
  const dropdown = usePresence(openPanel !== null, 200)
  const shownPanel = openPanel ?? lastPanel

  const storedCount = useCartStore((state) => state.getTotalCount())
  const toggleCart = useCartStore((state) => state.toggleCart)
  const settings = useStoreSettings()

  // The cart lives in localStorage, so show its count only after mount
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const cartCount = mounted ? storedCount : 0

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setOpenPanel(null)
  }, [pathname])

  // The page behind the full-screen menu stays put; focus stays inside it; Escape closes it
  useEffect(() => (menuOpen ? lockScroll() : undefined), [menuOpen])
  useFocusTrap(menuOpen, menuRef, () => setMenuOpen(false))

  const overlay = Boolean(headerData?.overlayOnHome) && pathname === '/'
  const transparent = overlay && !scrolled

  const logo = asDoc(headerData?.logo)
  const brandName = headerData?.brandName
  // Menu entries need a label to be clickable; empty rows from the admin are skipped
  const navLinks = withContent(navigationData?.items, ['label'])
  const iconButton = 'relative flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer'

  const wordmark = (
    <span className="flex items-center gap-2">
      {headerData?.showLogoImage && logo?.url && (
        <span className="relative h-9 w-9 shrink-0">
          <Image src={logo.url} alt={logo.alt || ''} fill sizes="36px" className="object-contain" />
        </span>
      )}
      {brandName && <span className="wordmark text-xl sm:text-[1.7rem]">{brandName}</span>}
    </span>
  )

  // The hero slides under a transparent header on the home page; the desktop menu row adds height only when it exists
  const overlayPull = overlay ? (navLinks.length > 0 ? '-mb-16 lg:-mb-[8.5rem]' : '-mb-16 lg:-mb-[5.5rem]') : ''

  return (
    <header
      onMouseLeave={() => setOpenPanel(null)}
      onKeyDown={(e) => e.key === 'Escape' && setOpenPanel(null)}
      // Keyboard focus leaving the header closes the dropdown
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenPanel(null)
      }}
      className={`sticky top-0 z-40 transition-[background-color,color] duration-[400ms] ${overlayPull} ${
        transparent ? 'bg-transparent text-white' : 'bg-white text-[var(--color-text-primary)] shadow-[0_1px_0_var(--color-border-subtle)]'
      }`}
    >
      {hasText(settings?.labelSkipToContent) && (
        <a
          href="#main-content"
          className="absolute left-3 top-3 z-50 -translate-y-24 rounded-lg bg-white px-4 py-2 text-sm text-[var(--color-text-primary)] shadow-lg focus:translate-y-0"
        >
          {settings.labelSkipToContent}
        </a>
      )}
      <div className="editorial-container grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:h-[5.5rem]">
        <div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={settings?.labelMenuToggle}
            aria-expanded={menuOpen}
            className={`${iconButton} lg:hidden`}
          >
            <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>
        <Link href="/" aria-label={!brandName && !logo?.alt ? settings?.storeName || undefined : undefined}>
          {wordmark}
        </Link>
        <div className="flex justify-end gap-1.5">
          <Link href="/shop?focus=search" aria-label={settings?.labelSearchOpen} className={iconButton}>
            <Search className="h-[1.125rem] w-[1.125rem] stroke-[1.5]" aria-hidden="true" />
          </Link>
          <button type="button" onClick={toggleCart} aria-label={settings?.labelCartOpen} className={iconButton}>
            <ShoppingBag className="h-[1.125rem] w-[1.125rem] stroke-[1.5]" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                className={`absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.625rem] ${
                  transparent ? 'bg-white text-[var(--color-text-primary)]' : 'bg-[var(--color-primary)] text-white'
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {navLinks.length > 0 && (
        <nav aria-label={settings?.labelMainNavigation || undefined} className="hidden h-12 items-start justify-center gap-1 lg:flex">
          {navLinks.map((item, index) => (
            <div key={item.id || index}>
              <Link
                {...linkProps(item)}
                onMouseEnter={() => setOpenPanel(hasPanel(item) ? index : null)}
                onFocus={() => setOpenPanel(hasPanel(item) ? index : null)}
                onClick={() => setOpenPanel(null)}
                className="flex h-9 items-center gap-[5px] rounded-[7px] px-3 text-[0.9375rem] hover:bg-current/10"
              >
                {item.label}
                {item.badgeText && <span className="badge !py-0">{item.badgeText}</span>}
                {hasPanel(item) && (
                  <ChevronDown aria-hidden="true" className={`h-3 w-3 transition-transform ${openPanel === index ? 'rotate-180' : ''}`} />
                )}
              </Link>

              {/* The panel sits right after its link in the page order, so Tab moves from the link into it */}
              {dropdown.mounted && shownPanel === index && (
                <div
                  className={`${dropdown.closing ? 'fade-up-out pointer-events-none' : 'fade-down'} absolute inset-x-0 top-full flex justify-center px-6 text-[var(--color-text-primary)]`}
                >
                  <div className="flex gap-6 rounded-[14px] bg-white p-7 shadow-[0_24px_60px_-20px_rgba(36,29,26,0.25)]">
                    <div className="w-52">
                      <p className="mb-4 font-serif text-3xl italic">{item.label}</p>
                      <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                        {withContent(item.children, ['label']).map((child: any, i: number) => (
                          <li key={child.id || i}>
                            <Link {...linkProps(child)} onClick={() => setOpenPanel(null)} className="hover:text-[var(--color-text-primary)]">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {withContent(item.featured, ['title', 'image']).map((card: any, i: number) => (
                      <Link key={card.id || i} {...linkProps(card.cta)} onClick={() => setOpenPanel(null)} className="group w-60">
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-[var(--color-surface-subtle)]">
                          {card.image?.url && (
                            <Image src={card.image.url} alt="" fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                          )}
                        </span>
                        {hasText(card.title) && <span className="mt-2.5 block text-sm">{card.title}</span>}
                        {card.subtitle && <span className="block text-xs text-[var(--color-text-muted)]">{card.subtitle}</span>}
                        {card.cta?.label && <span className="mt-1.5 block text-xs underline underline-offset-4">{card.cta.label}</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
      )}

      {menu.mounted && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={settings?.labelMenuToggle || undefined}
          tabIndex={-1}
          data-lenis-prevent
          className={`${menu.closing ? 'fade-up-out pointer-events-none' : 'fade-down'} fixed inset-0 z-50 overflow-y-auto bg-white px-4 pb-10 text-[var(--color-text-primary)] outline-none lg:hidden`}
        >
          <div className="flex h-16 items-center justify-between">
            <Link href="/" onClick={() => setMenuOpen(false)}>{wordmark}</Link>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={settings?.labelMenuToggle} className={iconButton}>
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={settings?.labelMainNavigation || undefined}>
            <ul className="mt-4 space-y-4">
              {navLinks.map((item, index) => (
                <li key={item.id || index} className="enter-up" style={{ '--enter-delay': `${index * 55 + 100}ms` } as React.CSSProperties}>
                  <Link {...linkProps(item)} onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-3 font-serif text-4xl italic">
                    {item.label}
                    {item.badgeText && <span className="badge !py-0 font-sans text-xs not-italic">{item.badgeText}</span>}
                  </Link>
                  {/* Sub-links, which only the desktop dropdown showed before */}
                  {withContent(item.children, ['label']).length > 0 && (
                    <ul className="mt-2 space-y-1.5 pl-1">
                      {withContent(item.children, ['label']).map((child: any, i: number) => (
                        <li key={child.id || i}>
                          <Link {...linkProps(child)} onClick={() => setMenuOpen(false)} className="text-base text-[var(--color-text-secondary)]">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
