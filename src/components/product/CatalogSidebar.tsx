'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Sparkles, Check, Loader2 } from 'lucide-react'

interface CatalogItem {
  id: string | number
  name: string
  slug: string
}

interface CatalogSidebarProps {
  productTypes: CatalogItem[]
  categories: CatalogItem[]
  activeCategorySlug?: string | null
  activeTypeSlug?: string | null
  labels?: {
    labelCatalogDisciplines?: string | null
    labelCatalogCategories?: string | null
    labelCatalogAllCreations?: string | null
  }
}

export function CatalogSidebar({
  productTypes = [],
  categories = [],
  activeCategorySlug = null,
  activeTypeSlug = null,
  labels,
}: CatalogSidebarProps) {
  const pathname = usePathname()
  const [pendingHref, setPendingHref] = useState<string | null>(null)

  // Reset pending state whenever the route navigation successfully finishes
  useEffect(() => {
    setPendingHref(null)
  }, [pathname])

  const handleLinkClick = (href: string, e: React.MouseEvent) => {
    if (pathname === href) {
      e.preventDefault()
      return
    }
    setPendingHref(href)
  }

  const isAllPending = pendingHref === '/shop'
  const isAllActive = (!activeCategorySlug && !activeTypeSlug && !pendingHref) || isAllPending

  const disciplinesHeading = labels?.labelCatalogDisciplines
  const categoriesHeading = labels?.labelCatalogCategories
  const allCreationsLabel = labels?.labelCatalogAllCreations

  return (
    <aside
      data-lenis-prevent
      className="w-full lg:w-64 shrink-0 space-y-6 lg:space-y-8 border-b lg:border-b-0 lg:border-r border-[var(--color-border-subtle)] pb-6 lg:pb-0 lg:pr-8"
    >
      {/* 1. All Creations Link */}
      <div>
        <Link
          href="/shop"
          onClick={(e) => handleLinkClick('/shop', e)}
          className={`flex items-center justify-between px-3.5 py-2.5 sm:py-2 min-h-[38px] sm:min-h-[34px] rounded-xl text-xs font-sans font-medium transition-all cursor-pointer ${
            isAllActive
              ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold shadow-2xs'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
          } ${isAllPending ? 'pointer-events-none opacity-80' : ''}`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className={`w-3.5 h-3.5 ${isAllActive ? 'text-[var(--color-primary)]' : 'text-stone-400'}`} />
            <span>{allCreationsLabel}</span>
          </div>
          {isAllPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-primary)]" />
          ) : isAllActive ? (
            <Check className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          ) : null}
        </Link>
      </div>

      {/* 2. Craft Disciplines (Product Types) */}
      {productTypes.length > 0 && (
        <div>
          <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] mb-3 uppercase tracking-wider text-[11px] text-stone-500">
            {disciplinesHeading}
          </h3>
          <ul className="space-y-1 text-xs font-sans">
            {productTypes.map((type) => {
              const href = `/types/${type.slug}`
              const isThisPending = pendingHref === href
              const isActive = (activeTypeSlug === type.slug && !pendingHref) || isThisPending

              return (
                <li key={type.id}>
                  <Link
                    href={href}
                    onClick={(e) => handleLinkClick(href, e)}
                    className={`flex items-center justify-between px-3.5 py-2 sm:py-1.5 min-h-[36px] sm:min-h-[32px] rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
                    } ${isThisPending ? 'pointer-events-none opacity-80' : ''}`}
                  >
                    <span>{type.name}</span>
                    {isThisPending ? (
                      <Loader2 className="w-3 h-3 animate-spin text-[var(--color-primary)]" />
                    ) : isActive ? (
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* 3. Categories */}
      {categories.length > 0 && (
        <div>
          <h3 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] mb-3 uppercase tracking-wider text-[11px] text-stone-500">
            {categoriesHeading}
          </h3>
          <ul className="space-y-1 text-xs font-sans">
            {categories.map((cat) => {
              const href = `/category/${cat.slug}`
              const isThisPending = pendingHref === href
              const isActive = (activeCategorySlug === cat.slug && !pendingHref) || isThisPending

              return (
                <li key={cat.id}>
                  <Link
                    href={href}
                    onClick={(e) => handleLinkClick(href, e)}
                    className={`flex items-center justify-between px-3.5 py-2 sm:py-1.5 min-h-[36px] sm:min-h-[32px] rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
                    } ${isThisPending ? 'pointer-events-none opacity-80' : ''}`}
                  >
                    <span>{cat.name}</span>
                    {isThisPending ? (
                      <Loader2 className="w-3 h-3 animate-spin text-[var(--color-primary)]" />
                    ) : isActive ? (
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </aside>
  )
}
