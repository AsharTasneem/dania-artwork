import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ComponentGenerator } from '@/components/cms/component-generation'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config: configPromise })
    const homePageRes = await payload.find({
      collection: 'pages',
      where: {
        or: [
          { slug: { equals: 'home' } },
          { slug: { equals: '' } },
          { id: { equals: 1 } },
        ],
      },
      limit: 1,
    })
    const homePage = homePageRes.docs[0]
    if (homePage?.seo?.metaTitle) {
      return {
        title: homePage.seo.metaTitle,
        description: homePage.seo.metaDescription || undefined,
      }
    }

    const seoSettings = await payload.findGlobal({ slug: 'seo-settings' }).catch(() => null)
    if (seoSettings?.defaultMetaTitle) {
      return {
        title: seoSettings.defaultMetaTitle,
        description: seoSettings.defaultMetaDescription || undefined,
      }
    }
  } catch {}

  return {}
}

export default async function HomePage() {
  let sections: any[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    // 1. First check if a 'home' page exists in Pages collection
    const homePageRes = await payload.find({
      collection: 'pages',
      where: {
        or: [
          { slug: { equals: 'home' } },
          { slug: { equals: '' } },
          { id: { equals: 1 } },
        ],
      },
      depth: 2,
      limit: 1,
    })
    const homePage = homePageRes.docs[0]

    if (homePage?.layout && Array.isArray(homePage.layout) && homePage.layout.length > 0) {
      sections = homePage.layout
    } else {
      // 2. If no 'home' page layout, query 'homepage-layout' global
      const homepageLayout = await payload.findGlobal({
        slug: 'homepage-layout',
        depth: 2,
      })

      if (homepageLayout?.sections && Array.isArray(homepageLayout.sections) && homepageLayout.sections.length > 0) {
        sections = homepageLayout.sections
      }
    }
  } catch (error) {
    console.error('Failed to load homepage layout from Payload CMS:', error)
  }

  // Strict No-Fallback: If no blocks configured in CMS, render null
  if (!sections || sections.length === 0) {
    return null
  }

  return <ComponentGenerator blocks={sections} />
}
