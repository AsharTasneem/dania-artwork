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

  return (
    <footer className="bg-white border-t border-[var(--color-border-subtle)] text-[var(--color-text-primary)] pt-16 pb-12 mt-20">
      <div className="max-w-[var(--max-content-width)] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Column 1: Brand & Contact Info */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-2xl uppercase tracking-widest font-light text-[var(--color-text-primary)]">
              {colOne?.studioName || 'soul & lane'}
            </h4>
            <div className="text-xs font-sans text-[var(--color-text-secondary)] space-y-2 pt-2">
              {colOne?.supportPhone && (
                <p className="hover:text-[var(--color-text-primary)] transition-colors">
                  <a href={`tel:${colOne.supportPhone}`}>{colOne.supportPhone}</a>
                </p>
              )}
              {colOne?.supportEmail && (
                <p className="hover:text-[var(--color-text-primary)] transition-colors">
                  <a href={`mailto:${colOne.supportEmail}`}>{colOne.supportEmail}</a>
                </p>
              )}
            </div>
          </div>

          {/* Column 2: Brand / Store Links */}
          <div className="flex flex-col space-y-4">
            <h5 className="font-sans text-[11px] uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)]">
              {colTwo?.columnTitle || 'SOUL & LANE'}
            </h5>
            <ul className="space-y-2.5 text-xs font-sans text-[var(--color-text-secondary)]">
              {(colTwo?.links && colTwo.links.length > 0
                ? colTwo.links
                : [
                    { label: 'HOME', url: '/' },
                    { label: 'SHOP', url: '/shop' },
                    { label: 'OUR STORY', url: '/about' },
                    { label: 'CUSTOMERS', url: '/collections/trending' },
                    { label: 'BLOG', url: '/workshop-story' },
                  ]
              ).map((link: any, idx: number) => {
                const href = getLinkHref(link)
                return (
                  <li key={idx}>
                    <Link
                      href={href}
                      target={link?.newTab ? '_blank' : undefined}
                      rel={link?.newTab ? 'noopener noreferrer' : undefined}
                      className="hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div className="flex flex-col space-y-4">
            <h5 className="font-sans text-[11px] uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)]">
              {colThree?.columnTitle || 'CUSTOMER SERVICE'}
            </h5>
            <ul className="space-y-2.5 text-xs font-sans text-[var(--color-text-secondary)]">
              {(colThree?.links && colThree.links.length > 0
                ? colThree.links
                : [
                    { label: 'MY CART', url: '/cart' },
                    { label: 'SHIPPING & DELIVERY', url: '/shipping-policy' },
                    { label: 'RETURN POLICY', url: '/return-policy' },
                    { label: 'FAQ', url: '/faq' },
                    { label: 'CONTACT', url: '/contact' },
                  ]
              ).map((link: any, idx: number) => {
                const href = getLinkHref(link)
                return (
                  <li key={idx}>
                    <Link
                      href={href}
                      target={link?.newTab ? '_blank' : undefined}
                      rel={link?.newTab ? 'noopener noreferrer' : undefined}
                      className="hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 4: Social Media Icons */}
          <div className="flex flex-col space-y-4">
            <h5 className="font-sans text-[11px] uppercase font-semibold tracking-[0.2em] text-[var(--color-text-primary)]">
              {colFour?.columnTitle || 'SOCIAL'}
            </h5>
            <div className="flex items-center space-x-4 pt-1 text-[var(--color-text-secondary)]">
              {colFour?.instagramUrl && (
                <a
                  href={colFour.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[var(--color-accent-tan)] transition-colors p-1"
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
                  className="hover:text-[var(--color-accent-tan)] transition-colors p-1"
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
                  className="hover:text-[var(--color-accent-tan)] transition-colors p-1"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
            </div>
            <p className="text-[11px] text-[var(--color-text-muted)] pt-2 leading-relaxed">
              Connect with our workshop community to see behind-the-scenes painting and crochet drops.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="border-t border-[var(--color-border-subtle)] pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans text-[var(--color-text-muted)]">
          <p>{data?.copyrightText || '© 2026 Dania Artwork & Handmade Crafts. All rights reserved.'}</p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
