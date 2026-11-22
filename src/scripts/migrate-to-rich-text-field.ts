import { getPayload } from 'payload'
import configPromise from '../payload.config'

function makeLexicalParagraph(text: string) {
  return {
    type: 'paragraph',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'text',
        format: 0,
        text,
        version: 1,
      },
    ],
  }
}

function makeLexicalHeading(text: string, tag: 'h2' | 'h3' = 'h3') {
  return {
    type: 'heading',
    tag,
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: [
      {
        type: 'text',
        format: 0,
        text,
        version: 1,
      },
    ],
  }
}

function makeLexicalDoc(nodes: any[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: nodes,
    },
  }
}

async function migrateToRichTextField() {
  console.log('=== Migrating Pages to Dedicated Rich Text Content Field ===')
  const payload = await getPayload({ config: configPromise })

  // 1. Return & Exchange Policy
  const returnRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'return-policy' } },
    limit: 1,
  })
  if (returnRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: returnRes.docs[0].id,
      data: {
        title: 'Return & Exchange Policy',
        content: makeLexicalDoc([
          makeLexicalHeading('1. Handcrafted Nature of Products', 'h3'),
          makeLexicalParagraph(
            'Every creation at Dania’s Paint Brush is individually hand-painted or hand-stitched. Minor natural variations in texture, color nuance, and brushwork are celebrated characteristics of original artisanal work rather than defects.'
          ),
          makeLexicalHeading('2. Transit Damage Guarantee', 'h3'),
          makeLexicalParagraph(
            'If your artwork arrives damaged in transit, please notify our studio within 48 hours of delivery by sending an unboxing photo or video to our WhatsApp at +92 300 1234567 or email at contact@daniaspaintbrush.com. We will immediately arrange a complimentary replacement piece or a complete refund.'
          ),
          makeLexicalHeading('3. Custom & Personalized Orders', 'h3'),
          makeLexicalParagraph(
            'Due to the personalized nature of bespoke commissions, made-to-order pieces cannot be returned for change of mind. However, our studio provides preview photos prior to final varnish and shipping to ensure your total satisfaction.'
          ),
          makeLexicalHeading('4. Ready-to-Ship Returns', 'h3'),
          makeLexicalParagraph(
            'Non-customized, ready-to-ship items may be exchanged within 7 calendar days of receipt, provided the product remains in unused, pristine condition with all original studio packaging.'
          ),
        ]) as any,
        layout: [] as any, // Clear out the awkward imageTextSection marketing block!
      },
    })
    console.log('Migrated Return & Exchange Policy to native richText content field!')
  }

  // 2. Shipping & Delivery Policy
  const shippingRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'shipping-policy' } },
    limit: 1,
  })
  if (shippingRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: shippingRes.docs[0].id,
      data: {
        title: 'Shipping & Delivery Policy',
        content: makeLexicalDoc([
          makeLexicalHeading('1. Crafting & Processing Timelines', 'h3'),
          makeLexicalParagraph(
            'Ready-to-Ship items are dispatched within 24 to 48 hours of order confirmation. Made-to-Order and personalized items require 4 to 8 business days for crafting, paint curing, and quality assurance.'
          ),
          makeLexicalHeading('2. Domestic Shipping Across Pakistan', 'h3'),
          makeLexicalParagraph(
            'We partner with reliable courier services including TCS, Trax, and Leopards Courier. Standard domestic transit takes 3 to 5 business days following dispatch.'
          ),
          makeLexicalHeading('3. Shipping Rates', 'h3'),
          makeLexicalParagraph(
            'Standard nationwide courier is flat-rate Rs. 250. Orders totaling Rs. 3,500 or more qualify for complimentary free shipping anywhere in Pakistan.'
          ),
          makeLexicalHeading('4. Archival Packaging Guarantee', 'h3'),
          makeLexicalParagraph(
            'Canvas artworks are fitted with rigid corner guards, waterproof wrapping, and heavy corrugated boxing to ensure your painting arrives without dents or abrasions.'
          ),
        ]) as any,
        layout: [
          {
            blockType: 'newsletterBar',
            promptText: 'FREE SHIPPING NATIONWIDE ON ORDERS OVER RS. 3,500',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'SUBSCRIBE',
          },
        ] as any,
      },
    })
    console.log('Migrated Shipping & Delivery Policy to native richText content field!')
  }

  // 3. About Our Studio
  const aboutRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'about' } },
    limit: 1,
  })
  if (aboutRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: aboutRes.docs[0].id,
      data: {
        title: 'About Our Studio',
        content: makeLexicalDoc([
          makeLexicalParagraph(
            'Founded as an intimate atelier, Dania’s Paint Brush is dedicated to creating handmade artworks that transform everyday living spaces into realms of tranquility and inspiration. From heavy impasto acrylic canvas paintings to organic cotton crochet accessories and whimsical pipe cleaner botanical sculptures, our creations celebrate the subtle nuances that only human hands can impart.'
          ),
          makeLexicalHeading('Bespoke Customization', 'h3'),
          makeLexicalParagraph(
            'We believe personal art should resonate with your unique memories. That is why our workshop offers bespoke inscriptions, personalized dimensions, and tailored color palettes. Whether marking a wedding, celebrating a new home, or gifting someone cherished, each creation is packaged with archival care.'
          ),
        ]) as any,
        layout: [
          {
            blockType: 'newsletterBar',
            promptText: 'JOIN OUR ARTISANAL CIRCLE FOR BEHIND-THE-SCENES DROPS',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'SUBSCRIBE',
          },
        ] as any,
      },
    })
    console.log('Migrated About Our Studio to native richText content field!')
  }

  // 4. Workshop Story & Blog
  const storyRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'workshop-story' } },
    limit: 1,
  })
  if (storyRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: storyRes.docs[0].id,
      data: {
        title: 'Workshop Story & Blog',
        content: makeLexicalDoc([
          makeLexicalParagraph(
            'In an era dominated by rapid machines and disposable goods, handmade art is a quiet declaration that human connection, patience, and texture still matter deeply.'
          ),
          makeLexicalHeading('1. The Rhythm of Canvas & Acrylics', 'h3'),
          makeLexicalParagraph(
            'Our paintings begin with primed heavy-cotton canvas stretched onto kiln-dried solid wood frames. We work primarily with heavy body acrylics and impasto techniques, using palette knives to sculpt physical relief textures that catch natural daylight in ever-changing ways.'
          ),
          makeLexicalHeading('2. Crochet & Fiber Artistry', 'h3'),
          makeLexicalParagraph(
            'From delicate baby keepsakes to floral bouquets and textured wearables, our fiber crafts are hand-stitched using premium organic cotton and soft acrylic blends. Each stitch is counted and tensioned by hand, ensuring both structural durability and tactile softness.'
          ),
          makeLexicalHeading('3. Bespoke Inscriptions', 'h3'),
          makeLexicalParagraph(
            'Nearly half of our workshop’s work is custom-ordered: wedding anniversary paintings, customized newborn hampers, and personalized color palettes to match specific home interiors.'
          ),
        ]) as any,
        layout: [
          {
            blockType: 'newsletterBar',
            promptText: 'STAY CONNECTED WITH OUR LATEST STUDIO STORIES',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'JOIN NEWSLETTER',
          },
        ] as any,
      },
    })
    console.log('Migrated Workshop Story & Blog to native richText content field!')
  }

  console.log('=== Migration Complete! ===')
  process.exit(0)
}

migrateToRichTextField().catch((err) => {
  console.error('Error during migration:', err)
  process.exit(1)
})
