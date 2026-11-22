import { getPayload } from 'payload'
import configPromise from '../src/payload.config'
import path from 'path'
import fs from 'fs'

async function setupHeaderCms() {
  console.log('=== Setting up Dania\'s Paint Brush Header in CMS ===')
  const payload = await getPayload({ config: configPromise })

  const logoSourcePath = 'C:/Users/hp/Downloads/dania logo/Edited_1795361810250.png'
  if (!fs.existsSync(logoSourcePath)) {
    throw new Error('Upscaled logo not found at: ' + logoSourcePath)
  }

  // Copy to public/images as well for consistency and static backup
  const publicLogoPath = path.resolve('public/images/dania-logo-upscaled.png')
  fs.copyFileSync(logoSourcePath, publicLogoPath)
  console.log('Copied logo to:', publicLogoPath)

  // 1. Upload new upscaled logo to Media collection
  console.log('Uploading logo into Payload Media collection...')
  const mediaDoc = await payload.create({
    collection: 'media',
    data: {
      alt: "Dania's Paintbrush Artisanal Studio Logo",
      caption: 'Official high-resolution watercolor palette & brushes brand mark',
    },
    filePath: logoSourcePath,
  })
  console.log('Created Media Doc ID:', mediaDoc.id, 'URL:', mediaDoc.url)

  // 2. Update Header Global
  console.log('Updating Header Global with dynamic Brand Name & Tagline...')
  await payload.updateGlobal({
    slug: 'header',
    data: {
      brandName: "DANIA'S PAINT BRUSH",
      tagline: 'ARTISANAL STUDIO',
      logo: mediaDoc.id,
      showAnnouncement: true,
    },
  })
  console.log('Header Global successfully updated!')

  // 3. Find existing Pages for FAQ and Contact
  const pages = await payload.find({
    collection: 'pages',
    limit: 100,
  })
  console.log('Found', pages.totalDocs, 'pages in CMS:')
  pages.docs.forEach((p: any) => console.log(' - Page:', p.title, 'slug:', p.slug, 'id:', p.id))

  const faqPage = pages.docs.find((p: any) => p.slug === 'faq' || p.title?.toLowerCase().includes('faq'))
  const contactPage = pages.docs.find((p: any) => p.slug === 'contact' || p.title?.toLowerCase().includes('contact'))

  // 4. Update Header Navigation Menu Global with Header Actions
  console.log('Updating Header Navigation Menu with dynamic Header Actions (FAQ, Contact, Search, My Cart)...')
  
  const headerActions: any[] = [
    {
      actionType: 'link',
      label: 'FAQ',
      linkType: faqPage ? 'internal' : 'custom',
      internalDoc: faqPage ? { relationTo: 'pages', value: faqPage.id } : undefined,
      url: '/faq',
      enabled: true,
    },
    {
      actionType: 'link',
      label: 'CONTACT',
      linkType: contactPage ? 'internal' : 'custom',
      internalDoc: contactPage ? { relationTo: 'pages', value: contactPage.id } : undefined,
      url: '/contact',
      enabled: true,
    },
    {
      actionType: 'search',
      label: 'Search',
      linkType: 'custom',
      url: '/shop',
      enabled: true,
    },
    {
      actionType: 'cart',
      label: 'MY CART',
      enabled: true,
    },
  ]

  const items = [
    { label: 'SALE', url: '/collections/sale', badgeText: 'HOT', linkType: 'custom' as const },
    { label: 'SHOP', url: '/shop', linkType: 'custom' as const },
    { label: 'OUR STORY', url: '/about', linkType: 'custom' as const },
    { label: 'CUSTOMERS', url: '/collections/trending', linkType: 'custom' as const },
    { label: 'BLOG', url: '/workshop-story', linkType: 'custom' as const },
  ]

  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items,
      headerActions,
    },
  })
  console.log('Navigation Global successfully updated with headerActions!')

  console.log('=== All Header CMS setup complete! ===')
  process.exit(0)
}

setupHeaderCms().catch((err) => {
  console.error('Error during setupHeaderCms:', err)
  process.exit(1)
})
