/**
 * Content for the fields added to match the reference layout.
 * Run: HERO_FILE=<path to hero image> npx payload run src/scripts/seed-reference-match.ts
 * Only fills empty fields (apart from the hero image and the Sale link), so it is safe to re-run.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
const media = async (filename: string) =>
  (await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1 })).docs[0]?.id
const page = async (slug: string): Promise<any> =>
  (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0]
const custom = (label: string, url: string) => ({ label, linkType: 'custom' as const, url })

let hero = await media('hero-gifts.webp')
if (!hero && process.env.HERO_FILE) {
  hero = (await payload.create({ collection: 'media', data: { alt: 'Wrapped gifts and glassware on a warm backdrop' }, filePath: process.env.HERO_FILE })).id
}

const announcement: any = await payload.findGlobal({ slug: 'announcement-bar' })

/* Homepage */
const home = await page('home')
const layout = home.layout.map((block: any) => {
  if (block.blockType === 'editorialHero') {
    const headline = block.headline?.includes('\n') ? block.headline : block.headline?.replace(' & ', ' &\n')
    const footnote = block.footnote?.startsWith('Placeholder offer') ? announcement.messageText : block.footnote
    return { ...block, image: hero || block.image, headline, footnote }
  }
  if (block.blockType === 'categoryMosaic') {
    return { ...block, tiles: block.tiles.map((t: any) => ({ ...t, note: t.note || 'Placeholder: a short note about this collection.' })) }
  }
  return block
})
const spotlight = layout.find((b: any) => b.blockType === 'productSpotlight')
if (spotlight && !spotlight.images?.length) {
  spotlight.images = (
    await Promise.all(
      [
        'pastel-lavender-lily-flowerpot-top.jpg',
        'pastel-lavender-lily-flowerpot-angle.jpg',
        'sunflower-bouquet-detail-view.jpg',
        'pastel-tulip-desk-flowerpot-handheld.jpg',
        'yellow-lily-starflower-charms.jpg',
      ].map(media),
    )
  ).filter(Boolean)
}
const reviews = layout.find((b: any) => b.blockType === 'reviewCarousel')
if (reviews && !reviews.avatars?.length) {
  reviews.avatars = (await Promise.all(['daisy-chain-floral-accessories.jpg', 'red-cherry-chenille-charms.jpg', 'sunflower-chenille-charms.jpg'].map(media))).filter(Boolean)
}
await payload.update({ collection: 'pages', id: home.id, data: { layout } as any })

if (announcement.isActive) await payload.updateGlobal({ slug: 'announcement-bar', data: { isActive: false } as any })

/* Menu: Sale goes to the sale filter; Shop gets two picture cards */
const nav: any = await payload.findGlobal({ slug: 'navigation', depth: 0 })
const paintings = await media('arched-door-framed-watercolor.jpg')
const flowers = await media('sunflower-bouquet-kraft-wrap.jpg')
await payload.updateGlobal({
  slug: 'navigation',
  data: {
    items: nav.items.map((item: any) => {
      if (item.url === '/collections/sale') return { ...item, url: '/shop?sale=1' }
      if (item.url === '/shop' && !item.featured?.length) {
        return {
          ...item,
          featured: [
            { image: paintings, title: 'Paintings', subtitle: 'Placeholder caption', cta: custom('', '/types/paintings') },
            { image: flowers, title: 'Pipe cleaner flowers', subtitle: 'Placeholder caption', cta: custom('', '/types/pipe-cleaner-crafts') },
          ],
        }
      }
      return item
    }),
  } as any,
})

/* Pages */
const about = await page('about')
if (about && !about.coverImage) {
  await payload.update({
    collection: 'pages',
    id: about.id,
    data: { kicker: 'A little about us', coverImage: await media('pastel-tulip-desk-flowerpot-handheld.jpg'), coverButtonLabel: 'Explore the collection', coverButtonUrl: '/shop' } as any,
  })
}
const contact = await page('contact')
if (contact?.layout?.some((b: any) => b.blockType === 'contactSection' && !b.personName)) {
  const personImage = await media('daisy-chain-floral-accessories.jpg')
  await payload.update({
    collection: 'pages',
    id: contact.id,
    data: {
      layout: contact.layout.map((b: any) =>
        b.blockType === 'contactSection' && !b.personName
          ? {
              ...b,
              personImage,
              personName: 'Dania',
              personRole: 'Placeholder role',
              replyNote: 'Placeholder: when you usually reply.',
              studioHeading: 'Studio and pickup',
              quickHeading: 'Quick answers',
              topicLabel: b.topicLabel || 'What is it about?',
              topics: b.topics?.length
                ? b.topics
                : [
                    { label: 'An order', value: 'order' },
                    { label: 'A product', value: 'product' },
                    { label: 'Custom work', value: 'custom' },
                    { label: 'Something else', value: 'other' },
                  ],
            }
          : b,
      ),
    } as any,
  })
}

/* Products: Care panel */
const products = await payload.find({ collection: 'products', limit: 200, depth: 0 })
for (const product of products.docs as any[]) {
  if (!product.details) {
    await payload.update({ collection: 'products', id: product.id, data: { details: 'Placeholder: materials\nPlaceholder: size' } as any })
  }
  if (!product.care) {
    await payload.update({ collection: 'products', id: product.id, data: { care: 'Placeholder: add care instructions for this piece.' } as any })
  }
}

console.log('Reference content seeded.')
process.exit(0)
