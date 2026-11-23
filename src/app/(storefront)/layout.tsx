import React from 'react'
import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import '@/styles/globals.css'
import { LenisProvider } from '@/providers/LenisProvider'
import { StoreSettingsProvider } from '@/providers/StoreSettingsProvider'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700'],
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

    const [headerRes, navRes, announceRes, footerRes, settingsRes] = await Promise.all([
      payload.findGlobal({ slug: 'header', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'navigation', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'announcement-bar', depth: 1 }).catch(() => null),
      payload.findGlobal({ slug: 'footer', depth: 2 }).catch(() => null),
      payload.findGlobal({ slug: 'store-settings', depth: 1 }).catch(() => null),
    ])

    headerData = headerRes
    navigationData = navRes
    announcementData = announceRes
    footerData = footerRes
    storeSettings = settingsRes
  } catch (error) {
    console.warn('Storefront layout using default global state:', error)
  }

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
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
