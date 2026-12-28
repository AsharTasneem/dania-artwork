'use client'

import React from 'react'
import { ProductCard, type ProductCardData } from './ProductCard'
import { GsapReveal } from '@/components/animation/GsapReveal'
import { asArray } from '@/lib/cms'

interface ProductGridProps {
  products: ProductCardData[]
  currencySymbol?: string
  columns?: 2 | 3 | 4
}

export function ProductGrid({ products: rawProducts, currencySymbol, columns = 4 }: ProductGridProps) {
  // A card needs a name and an address to link to; anything else is a half-filled record
  const products = asArray<ProductCardData>(rawProducts).filter((p) => p && p.title && p.slug)
  if (products.length === 0) return null

  const colClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 lg:grid-cols-4',
  }[columns]

  return (
    <GsapReveal stagger={0.08} staggerSelector=".product-card-wrap">
      <div className={`grid ${colClasses} gap-x-1.5 gap-y-7`}>
        {products.map((product, index) => (
          <div
            key={product.id}
            // The first two rows play a CSS entrance; later rows are revealed on scroll by GsapReveal
            className={`product-card-wrap ${index < columns * 2 ? 'enter-up' : ''}`}
            style={index < columns * 2 ? ({ '--enter-delay': `${(index % columns) * 70 + Math.floor(index / columns) * 90}ms` } as React.CSSProperties) : undefined}
          >
            <ProductCard product={product} currencySymbol={currencySymbol} />
          </div>
        ))}
      </div>
    </GsapReveal>
  )
}
