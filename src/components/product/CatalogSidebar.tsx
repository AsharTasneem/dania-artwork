'use client'

import React from 'react'
import Link from 'next/link'
import { Sparkles, Check } from 'lucide-react'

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
  const isAllActive = !activeCategorySlug && !activeTypeSlug

  const disciplinesHeading = labels?.labelCatalogDisciplines || 'Craft disciplines'
  const categoriesHeading = labels?.labelCatalogCategories || 'Categories'
  const allCreationsLabel = labels?.labelCatalogAllCreations || 'All creations'

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-6 lg:space-y-8 border-b lg:border-b-0 lg:border-r border-[var(--color-border-subtle)] pb-6 lg:pb-0 lg:pr-8">
      {/* 1. All Creations Link */}
      <div>
        <Link
          href="/shop"
          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-sans font-medium transition-all ${
            isAllActive
              ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold shadow-2xs'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className={`w-3.5 h-3.5 ${isAllActive ? 'text-[var(--color-primary)]' : 'text-stone-400'}`} />
            <span>{allCreationsLabel}</span>
          </div>
          {isAllActive && <Check className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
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
              const isActive = activeTypeSlug === type.slug
              return (
                <li key={type.id}>
                  <Link
                    href={`/types/${type.slug}`}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
                    }`}
                  >
                    <span>{type.name}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />}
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
              const isActive = activeCategorySlug === cat.slug
              return (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-lg transition-all ${
                      isActive
                        ? 'bg-[var(--color-surface-subtle)] text-[var(--color-primary)] font-semibold'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-stone-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />}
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
