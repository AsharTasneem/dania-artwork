'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Select } from '@/components/ui/Select'

interface Option {
  id: string | number
  name: string
  slug: string
}

interface CatalogSidebarProps {
  productTypes: Option[]
  categories: Option[]
  tags?: Option[]
  activeTagSlug?: string | null
  activeCategorySlug?: string | null
  activeTypeSlug?: string | null
  labels?: any
}

/** Search box, type chips and category / price / sort menus for the catalog. */
export function CatalogSidebar({ productTypes = [], categories = [], tags = [], activeTagSlug, activeCategorySlug, activeTypeSlug, labels }: CatalogSidebarProps) {
  const router = useRouter()
  const params = useSearchParams()
  const inputRef = useRef<HTMLInputElement>(null)
  const urlSearch = params.get('search') || ''
  const [query, setQuery] = useState(urlSearch)
  // Back, forward and "Clear filters" change the address without touching the box; keep them in step
  useEffect(() => {
    setQuery(urlSearch)
  }, [urlSearch])

  const onSale = params.get('sale') === '1'
  const category = activeCategorySlug || ''
  const type = activeTypeSlug || ''
  const tag = activeTagSlug || ''

  // Build a /shop address from the current filters plus the change
  const hrefFor = (changes: Record<string, string>) => {
    const next = new URLSearchParams()
    const current: Record<string, string> = {
      search: params.get('search') || '',
      price_max: params.get('price_max') || '',
      sale: params.get('sale') || '',
      category,
      type,
      tag,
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

  // Desktop only (lg:): the search box and every dropdown share one height, font size and side padding
  const field = '!py-3 !pl-3 !pr-2.5 text-sm lg:h-[46px] lg:min-w-[10.5rem] lg:!py-0 lg:!pl-3.5 lg:!pr-3'
  // Price limits: whole numbers only, and each needs its CMS words so a missing label never prints "undefined"
  const prices = String(labels?.priceOptions || '')
    .split('\n')
    .map((p) => p.trim())
    .filter((p) => /^\d+(\.\d+)?$/.test(p) && Number(p) > 0)

  // One menu for "All / each product type / Sale", since those are mutually exclusive
  const kind = onSale ? 'sale' : type ? `type:${type}` : ''
  const onKindChange = (value: string) => {
    if (value === '') router.replace('/shop', { scroll: false })
    else if (value === 'sale') go({ sale: '1', type: '', category: '' })
    else go({ type: value.replace('type:', ''), category: '', sale: '' })
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={labels?.labelSearchPlaceholder}
        aria-label={labels?.labelSearchOpen}
        className="field lg:h-[46px] lg:max-w-[420px] lg:flex-1 lg:!py-0 lg:!px-3.5 lg:text-sm"
      />

      <div className="grid grid-cols-2 gap-2 lg:ml-auto lg:flex lg:shrink-0">
        <Select
          ariaLabel={labels?.labelCatalogType || labels?.labelAll}
          value={kind}
          onChange={onKindChange}
          className={field}
          options={[
            { value: '', label: labels?.labelAll },
            ...productTypes.map((t) => ({ value: `type:${t.slug}`, label: t.name })),
            ...(labels?.labelBadgeSale ? [{ value: 'sale', label: labels.labelBadgeSale }] : []),
          ]}
        />
        <Select
          ariaLabel={labels?.labelCatalogCategories}
          value={category}
          onChange={(v) => go({ category: v })}
          className={field}
          align="right"
          options={[{ value: '', label: labels?.labelAllCategories }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]}
        />
        {tags.length > 0 && labels?.labelAllTags && (
          <Select
            ariaLabel={labels.labelAllTags}
            value={tag}
            onChange={(v) => go({ tag: v })}
            className={field}
            options={[{ value: '', label: labels.labelAllTags }, ...tags.map((t) => ({ value: t.slug, label: t.name }))]}
          />
        )}
        <Select
          ariaLabel={labels?.labelAnyPrice}
          value={params.get('price_max') || ''}
          onChange={(v) => go({ price_max: v })}
          className={field}
          align="right"
          options={[
            { value: '', label: labels?.labelAnyPrice },
            ...prices.map((p) => ({
              value: p,
              label: [labels?.labelUpTo, labels?.currencySymbol, Number(p).toLocaleString('en-US')].filter(Boolean).join(' '),
            })),
          ]}
        />
      </div>
    </div>
  )
}
