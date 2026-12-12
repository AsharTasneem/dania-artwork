/**
 * Fills the homepage with the editorial blocks. Run once: npx payload run src/scripts/seed-reference-home.ts
 * Reuses existing CMS copy and product photos; anything invented is labelled "Placeholder".
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { writeFileSync, mkdirSync } from 'node:fs'

const payload = await getPayload({ config })
const idOf = (v: any) => (v && typeof v === 'object' ? v.id : v)
const custom = (label: string, url: string) => ({ label, linkType: 'custom' as const, url })

const home: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, depth: 0, limit: 1 })).docs[0]
if (!home) throw new Error('No page with slug "home"')
if (home.layout?.some((b: any) => b.blockType === 'editorialHero')) {
  console.log('Homepage already uses the editorial blocks; nothing to do.')
  process.exit(0)
}
mkdirSync('../dania-db-backups', { recursive: true })
writeFileSync('../dania-db-backups/home-layout-before.json', JSON.stringify(home.layout, null, 2))

const media = async (filename: string) =>
  (await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1 })).docs[0]?.id
const old = (type: string): any => home.layout?.find((b: any) => b.blockType === type) || {}
const slide = old('heroSlider').slides?.[0] || {}
const showcase = old('productShowcase')
const quad = old('categoryQuadGrid')
const settings: any = await payload.findGlobal({ slug: 'store-settings' })
const faqPage: any = (await payload.find({ collection: 'pages', where: { slug: { equals: 'faq' } }, limit: 1 })).docs[0]

const categories = (await payload.find({ collection: 'categories', limit: 50, depth: 0 })).docs as any[]
const tiles = []
for (const [i, item] of (quad.categories || []).slice(0, 3).entries()) {
  const category = categories.find((c) => c.id === idOf(item.category))
  tiles.push({
    image: idOf(item.customImage) || (await media(['sunflower-bouquet-kraft-wrap.jpg', 'whirling-dervish-acrylic-canvas.jpg', 'potted-sunflower-desk-companion-front.jpg'][i])),
    ...custom(item.labelOverride || category?.name || '', category ? `/category/${category.slug}` : '/shop'),
  })
}

const spotlight = (await payload.find({ collection: 'products', where: { slug: { equals: 'pastel-lavender-lily-pipe-cleaner-bouquet' } }, limit: 1, depth: 0 })).docs[0]

await payload.update({
  collection: 'pages',
  id: home.id,
  data: {
    layout: [
      {
        blockType: 'editorialHero',
        image: await media('crimson-rose-artisanal-bouquet.jpg'),
        headline: slide.headline || 'Placeholder headline',
        text: slide.subhead || 'Placeholder supporting line.',
        button: custom(slide.cta?.label || slide.label || slide.buttonLabel || 'Shop now', '/shop'),
        footnote: 'Placeholder offer: 10% off your first order with code SAMPLE10.',
      },
      {
        blockType: 'statementText',
        parts: [
          { text: 'For the gifts you make by hand,', image: await media('pastel-tulip-desk-flowerpot-handheld.jpg') },
          { text: 'the colours you paint at home', image: await media('golden-sunrise-river-framed-watercolor.jpg') },
          { text: 'and every small ritual', image: await media('rainbow-cloud-chenille-charm.jpg') },
          { text: 'that turns an ordinary day into one you' },
        ],
        mutedText: 'remember.',
        button: custom('Browse the collection', '/shop'),
      },
      {
        blockType: 'featuredProducts',
        title: showcase.title || 'Most loved right now',
        description: showcase.subtitle || '',
        source: 'latest',
        limit: 8,
      },
      {
        blockType: 'benefitCards',
        items: [
          { icon: 'sparkle', title: settings.labelTrustHandmade, text: 'Placeholder description.' },
          { icon: 'truck', title: settings.labelTrustDelivery, text: 'Placeholder description.' },
          { icon: 'shield', title: settings.labelTrustGuarantee, text: 'Placeholder description.' },
          { icon: 'chat', title: settings.labelTrustInquiries, text: 'Placeholder description.' },
        ].filter((item) => item.title),
      },
      { blockType: 'categoryMosaic', tiles },
      {
        blockType: 'reviewCarousel',
        title: 'What people say about us',
        description: 'Placeholder reviews. Replace them with real customer notes.',
        ratingText: 'Placeholder rating',
        reviews: [1, 2, 3, 4].map((n) => ({
          quote: `Placeholder review ${n}: a short note from a customer about their handmade piece will appear here.`,
          author: `Sample customer ${n}`,
          rating: 5,
        })),
      },
      {
        blockType: 'productSpotlight',
        eyebrow: 'Bestseller',
        title: "Everyone's favourite right now",
        product: spotlight?.id,
        tag: 'Studio pick',
      },
      {
        blockType: 'faqPanel',
        personImage: await media('daisy-chain-floral-accessories.jpg'),
        personNote: 'Placeholder note: your question is not here?',
        personLink: custom('Just write to us.', '/contact'),
        signature: 'Dania',
        eyebrow: 'Good to know',
        title: 'Questions, answered',
        faqs: (faqPage?.faqs || []).slice(0, 6).map((f: any) => ({ title: f.title, description: f.description })),
        button: custom('Ask us something', '/contact'),
      },
    ] as any,
  },
})

// Placeholder offer: created switched off so it cannot be redeemed by accident
const existing = await payload.find({ collection: 'discounts', where: { code: { equals: 'SAMPLE10' } }, limit: 1 })
if (!existing.totalDocs) {
  await payload.create({ collection: 'discounts', data: { code: 'SAMPLE10', type: 'percentage', value: 10, isActive: false } as any })
}

const header: any = await payload.findGlobal({ slug: 'header', depth: 0 })
const footer: any = await payload.findGlobal({ slug: 'footer', depth: 0 })
await payload.updateGlobal({
  slug: 'footer',
  data: {
    columnOne: { ...footer.columnOne, description: footer.columnOne?.description || 'Placeholder: a few words about the studio and how each piece is made.' },
    watermarkText: footer.watermarkText || header.brandName || footer.columnOne?.studioName,
  } as any,
})

// Dropdown under "Shop", built from the active product types
const nav: any = await payload.findGlobal({ slug: 'navigation', depth: 0 })
const types = (await payload.find({ collection: 'product-types', where: { isActive: { equals: true } }, limit: 8 })).docs as any[]
await payload.updateGlobal({
  slug: 'navigation',
  data: {
    items: nav.items.map((item: any) =>
      item.url === '/shop' && !item.children?.length
        ? { ...item, children: types.map((t) => custom(t.name, `/types/${t.slug}`)) }
        : item,
    ),
  } as any,
})

console.log('Homepage seeded.')
process.exit(0)
