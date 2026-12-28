import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ContactForm } from './contact-form'
import { asArray, asDoc } from '@/lib/cms'

/** Contact page: enquiry form beside cards for the person, the studio and quick answers. */
export async function ContactSection({ data }: { data: any }) {
  let faqs: any[] = []
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({ collection: 'pages', where: { slug: { equals: 'faq' } }, limit: 1, depth: 0 })
    faqs = asArray((res.docs[0] as any)?.faqs).filter((f: any) => f?.title || f?.question).slice(0, 4)
  } catch (error) {
    console.error('Failed to load quick answers:', error)
  }

  const phone = data?.phone
  const email = data?.email
  const whatsapp = String(data?.whatsappNumber || data?.phone || '').replace(/[^0-9]/g, '')
  const image = asDoc(data?.personImage)
  const link = 'underline underline-offset-4'

  return (
    <section className="editorial-container">
      <div className="grid items-start gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
        <div>
          {data?.subhead && <span className="eyebrow">{data.subhead}</span>}
          {data?.headline && <h1 className="page-title">{data.headline}</h1>}
          {data?.description && (
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-[var(--color-text-secondary)]">{data.description}</p>
          )}
          <ContactForm data={data} />
        </div>

        <aside className="space-y-3.5 lg:pt-20">
          <div className="card-cream p-6">
            <div className="flex items-center gap-4">
              {image?.url && (
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                  <Image src={image.url} alt={image.alt || ''} fill sizes="56px" className="object-cover" />
                </span>
              )}
              <div>
                {data?.personName && <p className="text-[0.9375rem]">{data.personName}</p>}
                {data?.personRole && <p className="text-[0.8125rem] text-[var(--color-text-muted)]">{data.personRole}</p>}
              </div>
            </div>
            {data?.replyNote && <p className="mt-4 text-sm text-[var(--color-text-secondary)]">{data.replyNote}</p>}
            {email && (
              <a href={`mailto:${email}`} className={`mt-2 block break-all text-sm ${link}`}>
                {email}
              </a>
            )}
          </div>

          <div className="card-cream p-6 text-sm text-[var(--color-text-secondary)]">
            {data?.studioHeading && <h2 className="mb-3 font-serif text-[1.625rem] italic text-[var(--color-text-primary)]">{data.studioHeading}</h2>}
            {data?.location && <p>{data.location}</p>}
            {data?.hours && <p className="mt-1">{data.hours}</p>}
            {phone && (
              <a href={`tel:${phone}`} className={`mt-2 block ${link}`}>
                {phone}
              </a>
            )}
            {whatsapp && data?.whatsappButtonLabel && (
              <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={`mt-2 block ${link}`}>
                {data.whatsappButtonLabel}
              </a>
            )}
          </div>

          {faqs.length > 0 && data?.quickHeading && (
            <div className="card-cream p-6">
              <h2 className="mb-3 font-serif text-[1.625rem] italic">{data.quickHeading}</h2>
              <ul className="space-y-2.5 text-sm text-[var(--color-text-secondary)]">
                {faqs.map((f, i) => (
                  <li key={f.id || i}>
                    <Link href="/faq" className="hover:text-[var(--color-text-primary)]">
                      {f.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}
