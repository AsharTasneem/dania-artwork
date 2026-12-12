import React from 'react'
import type { Metadata } from 'next'
import { Figtree, Instrument_Serif, Nothing_You_Could_Do } from 'next/font/google'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import '@/styles/globals.css'
import { LenisProvider } from '@/providers/LenisProvider'
import { StoreSettingsProvider } from '@/providers/StoreSettingsProvider'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'

const heading = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-heading',
})

const body = Figtree({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

// Handwritten face for the wordmark
const script = Nothing_You_Could_Do({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  variable: '--font-script',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise })
    const seoSettings = await payload.findGlobal({
      slug: 'seo-settings',
    })

    return {
      title: seoSettings?.defaultMetaTitle || 'Dania Artwork & Handmade Crafts',
      description: seoSettings?.defaultMetaDescription || 'Bespoke paintings, crochet creations, and artisanal gifts.',
    }
  } catch {
    return {
      title: 'Dania Artwork & Handmade Crafts',
      description: 'Bespoke paintings, crochet creations, and artisanal gifts.',
    }
  }
}

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let headerData = null
  let navigationData = null
  let announcementData = null
  let footerData = null
  let storeSettings = null

  try {
    const payload = await getPayload({ config: configPromise })

    const [headerRes, navRes, announceRes, footerRes, settingsRes, shippingRes] = await Promise.all([
      payload.findGlobal({ slug: 'header', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'navigation', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'announcement-bar', depth: 1 }).catch(() => null),
      payload.findGlobal({ slug: 'footer', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
      payload.find({ collection: 'shipping-methods', where: { isActive: { equals: true } }, limit: 1 }).catch(() => null),
    ])

    headerData = headerRes
    navigationData = navRes
    announcementData = announceRes
    footerData = footerRes
    storeSettings = settingsRes
      ? { ...settingsRes, freeShippingThreshold: shippingRes?.docs?.[0]?.freeShippingThreshold ?? null }
      : null
  } catch (error) {
    console.warn('Storefront layout using default global state:', error)
  }

  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${script.variable}`}>
      <body className="antialiased min-h-screen bg-[var(--color-canvas-bg)] text-[var(--color-text-primary)] font-sans">
        <LenisProvider>
          <StoreSettingsProvider settings={storeSettings}>
            {/* Top Announcement Bar */}
            <AnnouncementBar data={announcementData} />

            {/* Sticky Storefront Navigation Header */}
            <Header headerData={headerData} navigationData={navigationData} />

            {/* Main Content Area */}
            <main className="min-h-[70vh]">
              {children}
            </main>

            {/* 4-Column Editorial Footer */}
            <Footer data={footerData} />

            {/* Interactive Slide-Out Mini-Cart Drawer */}
            <CartDrawer />
          </StoreSettingsProvider>
        </LenisProvider>
      </body>
    </html>
  )
}
