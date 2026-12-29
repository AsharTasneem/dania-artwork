import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import { hasText, withContent } from '@/lib/cms'

export function CategoryMosaic({ data }: { data: any }) {
  // A tile needs a name or a picture to be worth showing
  const tiles = withContent(data?.tiles, ['label', 'image'])
  if (tiles.length === 0) return null

  // The tall two-row mosaic only fits exactly three tiles; any other count gets an even grid
  const mosaic = tiles.length === 3

  return (
    <section className="editorial-section">
      <div
        className={`editorial-container grid gap-3 ${
          mosaic ? 'md:h-[860px] md:grid-cols-[1.12fr_1fr] md:grid-rows-2' : tiles.length === 1 ? '' : 'md:grid-cols-2'
        }`}
      >
        {tiles.map((tile, i) => (
          <Link
            key={tile.id || i}
            href={getLinkHref(tile)}
            aria-label={[tile.label, tile.image?.alt, tile.note].find(hasText) || undefined}
            className={`group relative block overflow-hidden rounded-[14px] bg-[var(--color-surface-overlay)] ${
              mosaic
                ? i === 0
                  ? 'aspect-[4/5] md:row-span-2 md:aspect-auto'
                  : 'aspect-[3/2] md:aspect-auto'
                : tiles.length === 1
                ? 'aspect-[4/5] md:aspect-[16/9]'
                : 'aspect-[4/5]'
            }`}
          >
            {tile.image?.url && (
              <Image
                src={tile.image.url}
                alt={tile.image.alt || ''}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(30,22,19,0.7)] via-transparent to-transparent" />
            <span className="absolute inset-x-0 bottom-0 px-6 py-6 text-white md:px-10 md:py-[34px]">
              <span className="flex items-center justify-between gap-4 text-2xl md:text-[2.125rem]">
                {hasText(tile.label) && <span>{tile.label}</span>}
                <ArrowRight className="h-5 w-5 stroke-[1.5] transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
              </span>
              {tile.note && (
                <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                  <span className="overflow-hidden text-[0.9375rem] text-white/80">{tile.note}</span>
                </span>
              )}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
