import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let sections: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })
    const homepageLayout = await payload.findGlobal({
      slug: 'homepage-layout',
      depth: 2,
    })

    if (homepageLayout?.sections && Array.isArray(homepageLayout.sections) && homepageLayout.sections.length > 0) {
      sections = homepageLayout.sections
    } else {
      // Default Reference Image Layout if no custom blocks have been published in CMS yet
      const categoriesRes = await payload.find({
        collection: 'categories',
        limit: 4,
        depth: 1,
      })

      const quadCategories = categoriesRes.docs.length > 0
        ? categoriesRes.docs.map((cat) => ({
            category: cat,
            labelOverride: cat.name,
          }))
        : [
            { labelOverride: 'CANVAS PAINTINGS' },
            { labelOverride: 'CROCHET BOUQUETS' },
            { labelOverride: 'PIPE CLEANER CRAFTS' },
            { labelOverride: 'CUSTOM COMMISSIONS' },
          ]

      sections = [
        {
          blockType: 'heroSlider',
          slides: [
            {
              subhead: 'NEW ARRIVALS',
              headline: 'HANDMADE BOTANICAL & CROCHET CREATIONS',
              buttonLabel: 'SHOP NOW',
              buttonUrl: '/shop',
            },
          ],
        },
        {
          blockType: 'promoSplitBanners',
          bannerLeft: {
            tagline: 'LIMITED RUN',
            headline: 'SPRING FLOWER DROPS',
            accentColor: 'olive',
            buttonLabel: 'DISCOVER',
            buttonUrl: '/shop',
          },
          bannerRight: {
            tagline: 'MADE TO ORDER',
            headline: 'CUSTOM CANVAS PAINTINGS',
            accentColor: 'tan',
            buttonLabel: 'COMMISSION NOW',
            buttonUrl: '/shop',
          },
        },
        {
          blockType: 'categoryQuadGrid',
          categories: quadCategories,
        },
        {
          blockType: 'productShowcase',
          title: 'STUDIO FAVORITES',
          subtitle: 'Handcrafted with passion in our artisanal workshop',
          queryMode: 'featured',
          limit: 8,
          actionButtonLabel: 'VIEW ALL CREATIONS',
          actionButtonUrl: '/shop',
        },
        {
          blockType: 'newsletterBar',
          promptText: 'SIGN UP FOR OUR ARTISANAL NEWSLETTER AND RECEIVE 10% OFF YOUR FIRST ORDER',
          inputPlaceholder: 'ENTER YOUR EMAIL',
          buttonLabel: 'SUBSCRIBE',
        },
      ]
    }
  } catch (error) {
    console.error('Failed to load homepage layout from Payload CMS:', error)
  }

  // Render homepage sections via the CMS Component Generator
  return <ComponentGenerator blocks={sections} />
}
