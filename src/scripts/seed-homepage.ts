import { getPayload } from 'payload'
import configPromise from '../payload.config'

async function seed() {
  const payload = await getPayload({ config: configPromise })

  console.log('Checking categories...')
  let catDocs = await payload.find({ collection: 'categories', limit: 4 })
  if (catDocs.docs.length === 0) {
    const defaultCats = [
      { name: 'Canvas Paintings', slug: 'canvas-paintings' },
      { name: 'Crochet Bouquets', slug: 'crochet-bouquets' },
      { name: 'Pipe Cleaner Crafts', slug: 'pipe-cleaner-crafts' },
      { name: 'Custom Commissions', slug: 'custom-commissions' },
    ]
    for (const cat of defaultCats) {
      await payload.create({
        collection: 'categories',
        data: cat,
      })
    }
    catDocs = await payload.find({ collection: 'categories', limit: 4 })
  }

  const quadCategories = catDocs.docs.map((c) => ({
    category: c.id,
    labelOverride: c.name.toUpperCase(),
  }))

  console.log('Updating Homepage Layout global with reference blocks...')
  const updated = await payload.updateGlobal({
    slug: 'homepage-layout',
    data: {
      sections: [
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
            buttonLabel: 'DISCOVER',
            buttonUrl: '/shop',
            accentColor: 'olive',
          },
          bannerRight: {
            tagline: 'MADE TO ORDER',
            headline: 'CUSTOM CANVAS PAINTINGS',
            buttonLabel: 'COMMISSION NOW',
            buttonUrl: '/shop',
            accentColor: 'tan',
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
      ] as any,
    },
  })

  console.log('Homepage Layout successfully updated! Sections count:', updated.sections?.length)
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error seeding homepage:', err)
  process.exit(1)
})
