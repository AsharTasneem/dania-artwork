import React from 'react'
import Link from 'next/link'
import { Instagram, Youtube, Facebook } from 'lucide-react'
import { getLinkHref } from '@/lib/get-link-href'

interface FooterProps {
  data?: any
}

export function Footer({ data }: FooterProps) {
  const colOne = data?.columnOne
  const colTwo = data?.columnTwo
  const colThree = data?.columnThree
  const colFour = data?.columnFour
  const legalLinks = data?.legalLinks || []

  return (
    <footer className="bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-subtle)] text-[var(--color-text-primary)] pt-16 pb-12 mt-20 transition-colors">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Column 1: Brand & Contact Info */}
          <div className="flex flex-col space-y-4">
            {colOne?.studioName && (
              <h4 className="font-serif text-2xl font-normal text-[var(--color-text-primary)]">
                {colOne.studioName}
              </h4>
            )}
            <div className="text-xs font-sans text-[var(--color-text-secondary)] space-y-2 pt-2">
              {colOne?.supportPhone && (
                <p className="hover:text-[var(--color-primary)] transition-colors">
                  <a href={`tel:${colOne.supportPhone}`}>{colOne.supportPhone}</a>
                </p>
              )}
              {colOne?.supportEmail && (
                <p className="hover:text-[var(--color-primary)] transition-colors">
                  <a href={`mailto:${colOne.supportEmail}`}>{colOne.supportEmail}</a>
                </p>
              )}
            </div>
          </div>

          {/* Column 2: Brand / Store Links */}
          {colTwo?.links && colTwo.links.length > 0 && (
            <div className="flex flex-col space-y-4">
              {colTwo?.columnTitle && (
                <h5 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] tracking-wide">
                  {colTwo.columnTitle}
                </h5>
              )}
              <ul className="space-y-2.5 text-xs font-sans text-[var(--color-text-secondary)]">
                {colTwo.links.map((link: any, idx: number) => {
                  const href = getLinkHref(link)
                  return (
                    <li key={idx}>
                      <Link
                        href={href}
                        target={link?.newTab ? '_blank' : undefined}
                        rel={link?.newTab ? 'noopener noreferrer' : undefined}
                        className="hover:text-[var(--color-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {/* Column 3: Customer Service */}
          {colThree?.links && colThree.links.length > 0 && (
            <div className="flex flex-col space-y-4">
              {colThree?.columnTitle && (
                <h5 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] tracking-wide">
                  {colThree.columnTitle}
                </h5>
              )}
              <ul className="space-y-2.5 text-xs font-sans text-[var(--color-text-secondary)]">
                {colThree.links.map((link: any, idx: number) => {
                  const href = getLinkHref(link)
                  return (
                    <li key={idx}>
                      <Link
                        href={href}
                        target={link?.newTab ? '_blank' : undefined}
                        rel={link?.newTab ? 'noopener noreferrer' : undefined}
                        className="hover:text-[var(--color-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {/* Column 4: Social Media Icons */}
          <div className="flex flex-col space-y-4">
            {colFour?.columnTitle && (
              <h5 className="font-sans text-xs font-semibold text-[var(--color-text-primary)] tracking-wide">
                {colFour.columnTitle}
              </h5>
            )}
            <div className="flex items-center space-x-4 pt-1 text-[var(--color-text-secondary)]">
              {colFour?.instagramUrl && (
                <a
                  href={colFour.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[var(--color-secondary)] transition-colors p-1"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {colFour?.youtubeUrl && (
                <a
                  href={colFour.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-[var(--color-secondary)] transition-colors p-1"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              )}
              {colFour?.facebookUrl && (
                <a
                  href={colFour.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[var(--color-secondary)] transition-colors p-1"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
            </div>
            {colFour?.socialDescription && (
              <p className="text-xs text-[var(--color-text-muted)] pt-2 leading-relaxed">
                {colFour.socialDescription}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Dynamic Legal Links */}
        {(data?.copyrightText || legalLinks.length > 0) && (
          <div className="border-t border-[var(--color-border-subtle)] pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[var(--color-text-muted)]">
            {data?.copyrightText && <p>{data.copyrightText}</p>}
            {legalLinks.length > 0 && (
              <div className="flex items-center space-x-6 mt-4 sm:mt-0">
                {legalLinks.map((link: any, idx: number) => {
                  const href = getLinkHref(link)
                  return (
                    <Link
                      key={idx}
                      href={href}
                      target={link?.newTab ? '_blank' : undefined}
                      rel={link?.newTab ? 'noopener noreferrer' : undefined}
                      className="hover:underline"
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </footer>
  )
}
