'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search, X, Loader2, Sparkles, ArrowRight } from 'lucide-react'
import { useStoreSettings } from '@/providers/StoreSettingsProvider'

interface ProductSearchResult {
  id: number
  title: string
  slug: string
  price: number
  salePrice?: number | null
  category?: string | null
  productType?: string | null
  image?: {
    url: string
    alt: string
  } | null
}

interface HeaderSearchProps {
  className?: string
  placeholder?: string
  onSelect?: () => void
}

export function HeaderSearch({
  className = '',
  placeholder,
  onSelect,
}: HeaderSearchProps) {
  const settings = useStoreSettings()

  const dynamicPlaceholder = placeholder || settings?.labelSearchPlaceholder
  const resultsCountSuffix = settings?.labelSearchResultsCount
  const viewAllLabel = settings?.labelSearchViewAll
  const currency = settings?.currencySymbol || ''

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ProductSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Handle clicking outside to close results dropdown ONLY when open
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isOpen])

  // Live filter / fetch products as soon as words are typed
  useEffect(() => {
    const trimmed = query.trim()

    if (!trimmed) {
      setResults([])
      setIsOpen(false)
      setHasSearched(false)
      setLoading(false)
      return
    }

    setLoading(true)
    setIsOpen(true)

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`)
        if (res.ok) {
          const data = await res.json()
          setResults(data.products || [])
          setHasSearched(true)
        }
      } catch (err) {
        console.error('Failed to search products:', err)
      } finally {
        setLoading(false)
      }
    }, 180) // 180ms responsive debounce

    return () => clearTimeout(timer)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      inputRef.current?.blur()
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const trimmed = query.trim()
      if (trimmed) {
        setIsOpen(false)
        if (onSelect) onSelect()
        router.push(`/shop?search=${encodeURIComponent(trimmed)}`)
      }
    }
  }

  const handleClear = () => {
    setQuery('')
    setResults([])
    setIsOpen(false)
    setHasSearched(false)
    inputRef.current?.focus()
  }

  const handleItemClick = () => {
    setIsOpen(false)
    setQuery('')
    if (onSelect) onSelect()
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Search Input Box */}
      <div className="relative flex items-center w-full">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim()) setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder={dynamicPlaceholder}
          aria-label="Search all products"
          className="w-full pl-9 pr-8 py-2 text-xs md:text-sm bg-stone-100/90 hover:bg-stone-100 focus:bg-white text-[var(--color-text-primary)] placeholder-stone-400 border border-stone-200/90 rounded-full focus:outline-none focus:ring-1.5 focus:ring-[var(--color-primary)] transition-all duration-200"
        />

        {/* Left Search Icon / Spinner */}
        <div className="absolute left-3 pointer-events-none text-stone-400 flex items-center justify-center">
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin text-[var(--color-primary)]" />
          ) : (
            <Search className="w-3.5 h-3.5 md:w-4 md:h-4" />
          )}
        </div>

        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search text"
            className="absolute right-2.5 p-0.5 text-stone-400 hover:text-stone-700 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Floating Live Search Dropdown: Solid White Background & Exact Width Match */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 w-full mt-2 bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden z-50">
          {/* Results Header: Solid Background */}
          <div className="px-3.5 py-2.5 bg-stone-50 border-b border-stone-100 flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-medium">
            <span className="truncate">
              {loading
                ? 'Searching...'
                : hasSearched
                ? `${results.length} ${resultsCountSuffix}`
                : 'Search results'}
            </span>
          </div>

          {/* Product Items List: Pure Solid White Background */}
          <div className="max-h-[340px] overflow-y-auto divide-y divide-stone-100 bg-white">
            {results.length > 0 ? (
              results.map((product) => {
                const displayPrice = product.salePrice ?? product.price

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={handleItemClick}
                    className="flex items-center gap-2.5 p-2.5 hover:bg-stone-50 transition-colors group cursor-pointer"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-100">
                      {product.image?.url ? (
                        <Image
                          src={product.image.url}
                          alt={product.image.alt || product.title}
                          fill
                          sizes="40px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-300">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Information */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors truncate">
                        {product.title}
                      </h4>
                      {(product.productType || product.category) && (
                        <span className="text-[10px] text-stone-400 truncate block">
                          {product.category || product.productType}
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0">
                      <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                        {currency} {displayPrice?.toLocaleString()}
                      </span>
                    </div>
                  </Link>
                )
              })
            ) : hasSearched && !loading ? (
              <div className="p-5 text-center bg-white">
                <p className="text-xs text-stone-500 font-medium">
                  No products found for &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : null}
          </div>

          {/* Results Footer: Solid Background */}
          {results.length > 0 && (
            <Link
              href={`/shop?search=${encodeURIComponent(query.trim())}`}
              onClick={handleItemClick}
              className="block px-3.5 py-2.5 bg-stone-50 hover:bg-stone-100 text-center text-xs font-medium text-[var(--color-primary)] border-t border-stone-100 transition-colors group"
            >
              <div className="flex items-center justify-center gap-1.5">
                <span className="truncate">{viewAllLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
