import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getLinkHref } from '@/lib/get-link-href'
import { withContent } from '@/lib/cms'
import { FaqAccordionClient } from './FaqAccordionClient'

export function FaqPanel({ data }: { data: any }) {
  const faqs = withContent(data?.faqs, ['title', 'question'])
  if (faqs.length === 0) return null
  const image = data.personImage && typeof data.personImage === 'object' ? data.personImage : null

  return (
    <section className="editorial-section">
      <div className="mx-auto grid w-full max-w-[1120px] items-start gap-10 px-4 lg:grid-cols-[320px_1fr] lg:gap-[126px] lg:px-[52px]">
        {(image?.url || data.personNote) && (
          <aside className="card-cream flex flex-col items-center px-7 py-8 text-center lg:sticky lg:top-44">
            {image?.url && (
              <span className="relative mb-5 h-24 w-24 overflow-hidden rounded-full">
                <Image src={image.url} alt={image.alt || ''} fill sizes="96px" className="object-cover" />
              </span>
            )}
            {data.personNote && <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{data.personNote}</p>}
            {data.personLink?.label && (
              <Link href={getLinkHref(data.personLink)} className="mt-1 text-sm underline underline-offset-4">
                {data.personLink.label}
              </Link>
            )}
            {data.signature && <p className="mt-4 font-serif text-2xl italic">{data.signature}</p>}
          </aside>
        )}
        <div className="min-w-0">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          {data.title && <h2 className="section-title mb-9">{data.title}</h2>}
          <FaqAccordionClient faqs={faqs} />
          {data.button?.label && (
            <Link href={getLinkHref(data.button)} className="btn-secondary mt-6">
              {data.button.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
