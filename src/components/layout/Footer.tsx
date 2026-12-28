import React from 'react'
import Link from 'next/link'
import { Instagram, Youtube, Facebook } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'
import { withContent } from '@/lib/cms'

interface FooterProps {
  data?: any
}

const FooterLink = ({ link }: { link: any }) =>
  !link?.label ? null : (
  <Link
    href={getLinkHref(link)}
    target={link?.newTab ? '_blank' : undefined}
    rel={link?.newTab ? 'noopener noreferrer' : undefined}
    className="transition-colors hover:text-[var(--color-text-primary)]"
  >
    {link.label}
  </Link>
  )

const heading = 'mb-6 text-xs uppercase tracking-[0.22em] text-[var(--color-text-primary)]'

export function Footer({ data }: FooterProps) {
  const colOne = data?.columnOne
  const colFour = data?.columnFour
  const legalLinks = withContent(data?.legalLinks, ['label'])
  const socials = [
    { url: colFour?.instagramUrl, label: 'Instagram', Icon: Instagram },
    { url: colFour?.youtubeUrl, label: 'YouTube', Icon: Youtube },
    { url: colFour?.facebookUrl, label: 'Facebook', Icon: Facebook },
  ].filter((s) => typeof s.url === 'string' && /^https?:\/\//i.test(s.url.trim()))

  return (
    <footer className="mt-20 overflow-hidden bg-[var(--color-surface-subtle)] pb-9 pt-16 text-[var(--color-text-secondary)] lg:mt-28 lg:pt-[7.5rem]">
      <div className="editorial-container">
        <div className="grid grid-cols-2 gap-10 text-sm lg:grid-cols-[1.5fr_1fr_1fr_1.37fr]">
          <div className="col-span-2 lg:col-span-1">
            {colOne?.studioName && <h2 className={heading}>{colOne.studioName}</h2>}
            {colOne?.description && <p className="max-w-xs leading-[1.7]">{colOne.description}</p>}
          </div>

          {[data?.columnTwo, data?.columnThree].map((column, i) => {
            const links = withContent(column?.links, ['label'])
            return links.length > 0 ? (
              <div key={i}>
                {column.columnTitle && <h2 className={heading}>{column.columnTitle}</h2>}
                <ul className="space-y-3">
                  {links.map((link: any, idx: number) => (
                    <li key={idx}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null
          })}

          <div className="col-span-2 lg:col-span-1">
            {colFour?.columnTitle && <h2 className={heading}>{colFour.columnTitle}</h2>}
            {colFour?.socialDescription && <p className="mb-4 leading-[1.7]">{colFour.socialDescription}</p>}
            {colOne?.supportPhone && (
              <p>
                <a href={`tel:${colOne.supportPhone}`}>{colOne.supportPhone}</a>
              </p>
            )}
            {colOne?.supportEmail && (
              <p className="break-all">
                <a href={`mailto:${colOne.supportEmail}`}>{colOne.supportEmail}</a>
              </p>
            )}
            <div className="mt-4 flex gap-2.5">
              {socials.map(({ url, label, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-[7px] border border-[rgba(36,29,26,0.3)] transition-colors hover:bg-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {data?.watermarkText && (
          <p aria-hidden="true" className="wordmark mt-16 select-none text-center text-[8.6vw] text-[rgba(36,29,26,0.1)] lg:mt-24 2xl:text-[7.75rem]">
            {data.watermarkText}
          </p>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.8125rem]">
          {data?.copyrightText && <p>{data.copyrightText}</p>}
          {legalLinks.map((link: any, idx: number) => (
            <FooterLink key={idx} link={link} />
          ))}
        </div>
      </div>
    </footer>
  )
}
