'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

interface Option {
  id: string | number
  name: string
  slug: string
}

interface CatalogSidebarProps {
  productTypes: Option[]
  categories: Option[]
  activeCategorySlug?: string | null
  activeTypeSlug?: string | null
  labels?: any
}

/** Search box, type chips and category / price / sort menus for the catalog. */
export function CatalogSidebar({ productTypes = [], categories = [], activeCategorySlug, activeTypeSlug, labels }: CatalogSidebarProps) {
  const router = useRouter()
  const params = useSearchParams()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState(params.get('search') || '')

  const onSale = params.get('sale') === '1'
  const category = activeCategorySlug || ''
  const type = activeTypeSlug || ''

  // Build a /shop address from the current filters plus the change
  const hrefFor = (changes: Record<string, string>) => {
    const next = new URLSearchParams()
    const current: Record<string, string> = {
      search: params.get('search') || '',
      sort: params.get('sort') || '',
      price_max: params.get('price_max') || '',
      sale: params.get('sale') || '',
      category,
      type,
      ...changes,
    }
    Object.entries(current).forEach(([key, value]) => value && next.set(key, value))
    const qs = next.toString()
    return qs ? `/shop?${qs}` : '/shop'
  }

  const go = (changes: Record<string, string>) => router.replace(hrefFor(changes), { scroll: false })

  useEffect(() => {
    if (params.get('focus') === 'search') inputRef.current?.focus()
  }, [params])

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed === (params.get('search') || '')) return
    const timer = setTimeout(() => go({ search: trimmed }), 300)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const chip = (label: React.ReactNode, href: string, active: boolean, key: React.Key) => (
    <Link key={key} href={href} scroll={false} aria-current={active ? 'page' : undefined} className="chip">
      {label}
    </Link>
  )

  const select = 'field min-w-0 !py-3 !px-2 text-sm cursor-pointer lg:!w-auto lg:!pl-3.5 lg:!pr-8'
  const prices = String(labels?.priceOptions || '').split('\n').map((p) => p.trim()).filter(Boolean)

  return (
    <div>
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={labels?.labelSearchPlaceholder}
        aria-label={labels?.labelSearchOpen}
        className="field max-w-[680px]"
      />

      <div className="mt-7 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div data-lenis-prevent className="flex min-w-0 gap-2 overflow-x-auto pb-1">
          {labels?.labelAll && chip(labels.labelAll, '/shop', !category && !type && !onSale, 'all')}
          {productTypes.map((t) => chip(t.name, hrefFor({ type: t.slug, category: '', sale: '' }), type === t.slug, t.id))}
          {labels?.labelBadgeSale && chip(labels.labelBadgeSale, hrefFor({ sale: '1', type: '', category: '' }), onSale, 'sale')}
        </div>

        <div className="grid grid-cols-3 gap-2 lg:flex lg:shrink-0">
          <select aria-label={labels?.labelCatalogCategories} value={category} onChange={(e) => go({ category: e.target.value })} className={select}>
            <option value="">{labels?.labelAllCategories}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
          <select aria-label={labels?.labelAnyPrice} value={params.get('price_max') || ''} onChange={(e) => go({ price_max: e.target.value })} className={select}>
            <option value="">{labels?.labelAnyPrice}</option>
            {prices.map((p) => (
              <option key={p} value={p}>
                {labels?.labelUpTo} {labels?.currencySymbol} {Number(p).toLocaleString()}
              </option>
            ))}
          </select>
          <select aria-label={labels?.labelSortFeatured} value={params.get('sort') || ''} onChange={(e) => go({ sort: e.target.value })} className={select}>
            <option value="">{labels?.labelSortFeatured}</option>
            <option value="price_asc">{labels?.labelSortPriceAsc}</option>
            <option value="price_desc">{labels?.labelSortPriceDesc}</option>
          </select>
        </div>
      </div>
    </div>
  )
}
