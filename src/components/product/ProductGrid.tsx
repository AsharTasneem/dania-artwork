import React from 'react'
import { ProductCard, type ProductCardData } from './ProductCard'

interface ProductGridProps {
  products: ProductCardData[]
  currencySymbol?: string
  columns?: 2 | 3 | 4
}

export function ProductGrid({ products, currencySymbol = 'Rs.', columns = 4 }: ProductGridProps) {
  if (!products || products.length === 0) return null

  const colClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }[columns]

  return (
    <div className={`grid ${colClasses} gap-4 sm:gap-6 lg:gap-8`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} currencySymbol={currencySymbol} />
      ))}
    </div>
  )
}
