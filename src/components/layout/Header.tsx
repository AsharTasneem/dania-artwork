'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, Search, ChevronDown } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'
import { getLinkHref } from '@/lib/get-link-href'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'
import { usePresence } from '@/lib/use-presence'
import { asArray, withContent } from '@/lib/cms'

interface HeaderProps {
  headerData?: any
  navigationData?: any
  navigationItems?: any
}

const linkProps = (item: any) => ({
  href: getLinkHref(item),
  target: item?.newTab ? '_blank' : undefined,
  rel: item?.newTab ? 'noopener noreferrer' : undefined,
})

const hasPanel = (item: any) => asArray(item?.children).length > 0 || asArray(item?.featured).length > 0

export function Header({ headerData, navigationData, navigationItems }: HeaderProps) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openPanel, setOpenPanel] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)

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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const overlay = Boolean(headerData?.overlayOnHome) && pathname === '/'
  const transparent = overlay && !scrolled

  const logo = typeof headerData?.logo === 'object' ? headerData?.logo : null
  const brandName = headerData?.brandName
  // Menu entries need a label to be clickable; empty rows from the admin are skipped
  const navLinks = withContent(navigationData?.items ?? navigationItems, ['label'])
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

  return (
    <header
      onMouseLeave={() => setOpenPanel(null)}
      onKeyDown={(e) => e.key === 'Escape' && setOpenPanel(null)}
      className={`sticky top-0 z-40 transition-[background-color,color] duration-[400ms] ${
        overlay ? '-mb-16 lg:-mb-[8.5rem]' : ''
      } ${transparent ? 'bg-transparent text-white' : 'bg-white text-[var(--color-text-primary)] shadow-[0_1px_0_var(--color-border-subtle)]'}`}
    >
      <div className="editorial-container grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 lg:h-[5.5rem]">
        <div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={settings?.labelMenuToggle}
            aria-expanded={menuOpen}
            className={`${iconButton} lg:hidden`}
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>
        <Link href="/">{wordmark}</Link>
        <div className="flex justify-end gap-1.5">
          <Link href="/shop?focus=search" aria-label={settings?.labelSearchOpen} className={iconButton}>
            <Search className="h-[1.125rem] w-[1.125rem] stroke-[1.5]" />
          </Link>
          <button type="button" onClick={toggleCart} aria-label={settings?.labelCartOpen} className={iconButton}>
            <ShoppingBag className="h-[1.125rem] w-[1.125rem] stroke-[1.5]" />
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
        <nav className="hidden h-12 items-start justify-center gap-1 lg:flex">
          {navLinks.map((item, index) => (
            <Link
              key={item.id || index}
              {...linkProps(item)}
              onMouseEnter={() => setOpenPanel(hasPanel(item) ? index : null)}
              onFocus={() => setOpenPanel(hasPanel(item) ? index : null)}
              onClick={() => setOpenPanel(null)}
              aria-expanded={hasPanel(item) ? openPanel === index : undefined}
              className="flex h-9 items-center gap-[5px] rounded-[7px] px-3 text-[0.9375rem] hover:bg-current/10"
            >
              {item.label}
              {item.badgeText && <span className="badge !py-0">{item.badgeText}</span>}
              {hasPanel(item) && (
                <ChevronDown className={`h-3 w-3 transition-transform ${openPanel === index ? 'rotate-180' : ''}`} />
              )}
            </Link>
          ))}
        </nav>
      )}

      {dropdown.mounted && shownPanel !== null && navLinks[shownPanel] && (
        <div
          key={shownPanel}
          className={`${dropdown.closing ? 'fade-up-out pointer-events-none' : 'fade-down'} absolute inset-x-0 top-full hidden justify-center px-6 text-[var(--color-text-primary)] lg:flex`}
        >
          <div className="flex gap-6 rounded-[14px] bg-white p-7 shadow-[0_24px_60px_-20px_rgba(36,29,26,0.25)]">
            <div className="w-52">
              <p className="mb-4 font-serif text-3xl italic">{navLinks[shownPanel].label}</p>
              <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
                {withContent(navLinks[shownPanel].children, ['label']).map((child: any, i: number) => (
                  <li key={child.id || i}>
                    <Link {...linkProps(child)} onClick={() => setOpenPanel(null)} className="hover:text-[var(--color-text-primary)]">
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {withContent(navLinks[shownPanel].featured, ['title', 'image']).map((card: any, i: number) => (
              <Link key={card.id || i} {...linkProps(card.cta)} onClick={() => setOpenPanel(null)} className="group w-60">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-[var(--color-surface-subtle)]">
                  {card.image?.url && (
                    <Image src={card.image.url} alt="" fill sizes="240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  )}
                </span>
                <span className="mt-2.5 block text-sm">{card.title}</span>
                {card.subtitle && <span className="block text-xs text-[var(--color-text-muted)]">{card.subtitle}</span>}
                {card.cta?.label && <span className="mt-1.5 block text-xs underline underline-offset-4">{card.cta.label}</span>}
              </Link>
            ))}
          </div>
        </div>
      )}

      {menu.mounted && (
        <nav
          data-lenis-prevent
          className={`${menu.closing ? 'fade-up-out pointer-events-none' : 'fade-down'} fixed inset-0 z-50 overflow-y-auto bg-white px-4 pb-10 text-[var(--color-text-primary)] lg:hidden`}
        >
          <div className="flex h-16 items-center justify-between">
            <Link href="/" onClick={() => setMenuOpen(false)}>{wordmark}</Link>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={settings?.labelMenuToggle} className={iconButton}>
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>
          <ul className="mt-4 space-y-2">
            {navLinks.map((item, index) => (
              <li key={item.id || index} className="enter-up" style={{ '--enter-delay': `${index * 55 + 100}ms` } as React.CSSProperties}>
                <Link {...linkProps(item)} onClick={() => setMenuOpen(false)} className="font-serif text-4xl italic">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
