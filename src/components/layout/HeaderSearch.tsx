'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Search, X, Loader2, Sparkles, ArrowRight } from 'lucide-react'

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
  placeholder = 'Search products...',
  onSelect,
}: HeaderSearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ProductSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Handle clicking outside to close results dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim()) setIsOpen(true)
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search all products"
          className="w-full pl-9 pr-8 py-2 text-xs md:text-sm bg-stone-100/80 hover:bg-stone-100 focus:bg-white text-[var(--color-text-primary)] placeholder-stone-400 border border-stone-200/90 rounded-full focus:outline-none focus:ring-1.5 focus:ring-[var(--color-accent-tan)] transition-all duration-200"
        />
        
        {/* Left Search Icon / Spinner */}
        <div className="absolute left-3 pointer-events-none text-stone-400 flex items-center justify-center">
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin text-[var(--color-accent-tan)]" />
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

      {/* Floating Live Search Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/98 backdrop-blur-md border border-stone-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in-0 zoom-in-95 duration-150 min-w-[280px] sm:min-w-[340px] md:min-w-[380px]">
          
          {/* Results Header */}
          <div className="px-4 py-2.5 bg-stone-50/90 border-b border-stone-100 flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-medium">
            <span>
              {loading
                ? 'Searching catalog...'
                : hasSearched
                ? `${results.length} product${results.length === 1 ? '' : 's'} found`
                : 'Live Product Search'}
            </span>
            {results.length > 0 && (
              <span className="text-[10px] text-stone-400 lowercase">Press Enter to view all</span>
            )}
          </div>

          {/* Product Items List */}
          <div className="max-h-[360px] overflow-y-auto divide-y divide-stone-100">
            {results.length > 0 ? (
              results.map((product) => {
                const displayPrice = product.salePrice ?? product.price

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={handleItemClick}
                    className="flex items-center gap-3 p-3 hover:bg-stone-50 transition-colors group cursor-pointer"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-stone-100 shrink-0 border border-stone-100">
                      {product.image?.url ? (
                        <Image
                          src={product.image.url}
                          alt={product.image.alt || product.title}
                          fill
                          sizes="48px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-300">
                          <Sparkles className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    {/* Information */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-tan)] transition-colors truncate">
                        {product.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        {(product.productType || product.category) && (
                          <span className="text-[10px] uppercase tracking-wider text-stone-400 truncate">
                            {product.category || product.productType}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right shrink-0">
                      <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                        Rs. {displayPrice?.toLocaleString()}
                      </span>
                      {product.salePrice && product.salePrice < product.price && (
                        <span className="block text-[10px] text-stone-400 line-through">
                          Rs. {product.price?.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </Link>
                )
              })
            ) : hasSearched && !loading ? (
              <div className="p-6 text-center">
                <p className="text-xs text-stone-500 font-medium">
                  No products found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-[11px] text-stone-400 mt-1">
                  Try searching for flowers, paintings, crochet, or keychains.
                </p>
              </div>
            ) : null}
          </div>

          {/* Results Footer */}
          {results.length > 0 && (
            <Link
              href={`/shop?search=${encodeURIComponent(query.trim())}`}
              onClick={handleItemClick}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-stone-50/80 hover:bg-stone-100 text-stone-600 hover:text-[var(--color-accent-tan)] text-xs font-medium tracking-wide transition-colors border-t border-stone-100"
            >
              <span>View all matching products in shop</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}

        </div>
      )}
    </div>
  )
}
