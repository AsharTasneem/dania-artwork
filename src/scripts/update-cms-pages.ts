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

async function updateCmsContent() {
  console.log('=== Updating Payload CMS Pages & FAQs ===')
  const payload = await getPayload({ config: configPromise })

  // 1. Seed FAQs if empty
  const faqsCount = await payload.count({ collection: 'faqs' as any })
  if (faqsCount.totalDocs === 0) {
    console.log('Seeding FAQs into Payload CMS...')
    const faqs = [
      {
        question: 'How do custom painting or craft commissions work?',
        category: 'Custom Orders' as const,
        displayOrder: 1,
        answer: makeLexicalDoc([
          makeLexicalParagraph(
            'You can contact our studio on WhatsApp (+92 300 1234567) with reference photos and custom dimensions. We will consult with you on color palettes, materials, and crafting timeline before starting.'
          ),
        ]),
      },
      {
        question: 'What is the estimated crafting lead time?',
        category: 'Custom Orders' as const,
        displayOrder: 2,
        answer: makeLexicalDoc([
          makeLexicalParagraph(
            'Ready-to-ship creations dispatch within 1–2 business days. Bespoke paintings and intricate crochet pieces require 5 to 10 business days depending on paint drying cycles and detail intricacy.'
          ),
        ]),
      },
      {
        question: 'Which courier services do you use across Pakistan?',
        category: 'Shipping' as const,
        displayOrder: 3,
        answer: makeLexicalDoc([
          makeLexicalParagraph(
            'We ship nationally via TCS, Trax, and Leopards Courier. Every package is sealed with shock-absorbent protective bubble wrap, corner guards for canvas artwork, and rigid outer boxing.'
          ),
        ]),
      },
      {
        question: 'Do you offer Cash on Delivery (COD)?',
        category: 'Shipping' as const,
        displayOrder: 4,
        answer: makeLexicalDoc([
          makeLexicalParagraph(
            'Yes! Cash on Delivery is available across Pakistan. Our studio representative verifies each order by WhatsApp or phone call prior to courier handover.'
          ),
        ]),
      },
      {
        question: 'How should I care for canvas paintings and crochet crafts?',
        category: 'Care' as const,
        displayOrder: 5,
        answer: makeLexicalDoc([
          makeLexicalParagraph(
            'Keep canvas artwork away from direct excessive moisture and intense prolonged direct sunlight. Dust gently using a dry, soft microfiber cloth. For crochet products, hand wash in lukewarm water with mild detergent and lay flat to dry in shade.'
          ),
        ]),
      },
    ]

    for (const f of faqs) {
      await payload.create({
        collection: 'faqs' as any,
        data: f as any,
      })
    }
    console.log(`Seeded ${faqs.length} FAQs!`)
  }

  // 2. Update Contact Page in CMS
  const contactRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'contact' } },
    limit: 1,
  })
  if (contactRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: contactRes.docs[0].id,
      data: {
        title: 'Contact Us',
        layout: [
          {
            blockType: 'contactSection',
            headline: 'Contact Our Studio',
            subhead: 'GET IN TOUCH',
            description:
              'Have a question about an existing piece, interested in a custom commission, or planning bespoke gifts? We would love to hear from you.',
            phone: '+92 300 1234567',
            email: 'contact@daniaspaintbrush.com',
            whatsappNumber: '+923001234567',
            hours: 'Monday – Saturday: 10:00 AM – 7:00 PM PKT',
            location: 'Lahore, Punjab, Pakistan',
          },
          {
            blockType: 'newsletterBar',
            promptText: "SUBSCRIBE TO DANIA'S PAINT BRUSH FOR NEW PRODUCT DROPS AND EXCLUSIVE OFFERS",
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'SIGN UP',
          },
        ] as any,
      },
    })
    console.log('Updated Contact page with contactSection block!')
  }

  // 3. Update FAQ Page in CMS
  const faqRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'faq' } },
    limit: 1,
  })
  if (faqRes.docs.length > 0) {
    await payload.update({
      collection: 'pages',
      id: faqRes.docs[0].id,
      data: {
        title: 'Frequently Asked Questions',
        layout: [
          {
            blockType: 'faqAccordion',
            title: 'Frequently Asked Questions',
            subtitle: 'STUDIO KNOWLEDGE BASE',
            description:
              'Everything you need to know about our artisanal craftsmanship, custom commissions, and doorstep delivery.',
            supportWhatsapp: '+92 300 1234567',
          },
        ] as any,
      },
    })
    console.log('Updated FAQ page with faqAccordion block!')
  }

  // 4. Update About Page in CMS with rich text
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
        layout: [
          {
            blockType: 'imageTextSection',
            subhead: 'THE ARTISAN STORY',
            headline: 'CRAFTED BY HAND, CHERISHED FOR LIFE',
            content: makeLexicalDoc([
              makeLexicalParagraph(
                'Founded as an intimate atelier, Dania’s Paint Brush is dedicated to creating handmade artworks that transform everyday living spaces into realms of tranquility and inspiration. From heavy impasto acrylic canvas paintings to organic cotton crochet accessories and whimsical pipe cleaner botanical sculptures, our creations celebrate the subtle nuances that only human hands can impart.'
              ),
              makeLexicalHeading('Bespoke Customization', 'h3'),
              makeLexicalParagraph(
                'We believe personal art should resonate with your unique memories. That is why our workshop offers bespoke inscriptions, personalized dimensions, and tailored color palettes. Whether marking a wedding, celebrating a new home, or gifting someone cherished, each creation is packaged with archival care.'
              ),
            ]),
            buttonLabel: 'EXPLORE OUR SHOP',
            buttonUrl: '/shop',
            imagePosition: 'left',
          },
          {
            blockType: 'newsletterBar',
            promptText: 'JOIN OUR ARTISANAL CIRCLE FOR BEHIND-THE-SCENES DROPS',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'SUBSCRIBE',
          },
        ] as any,
      },
    })
    console.log('Updated About page with full editorial storytelling!')
  }

  // 5. Update Workshop Story Page in CMS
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
        layout: [
          {
            blockType: 'imageTextSection',
            subhead: 'STUDIO JOURNAL',
            headline: 'THE STORY INSIDE OUR ATELIER',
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
            ]),
            buttonLabel: 'VIEW ALL PRODUCTS',
            buttonUrl: '/shop',
            imagePosition: 'left',
          },
          {
            blockType: 'newsletterBar',
            promptText: 'STAY CONNECTED WITH OUR LATEST STUDIO STORIES',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'JOIN NEWSLETTER',
          },
        ] as any,
      },
    })
    console.log('Updated Workshop Story page with full journal content!')
  }

  // 6. Update Shipping Policy Page in CMS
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
        layout: [
          {
            blockType: 'imageTextSection',
            subhead: 'STUDIO LOGISTICS',
            headline: 'SHIPPING & DELIVERY POLICY',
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
            ]),
            buttonLabel: 'CONTINUE SHOPPING',
            buttonUrl: '/shop',
            imagePosition: 'left',
          },
          {
            blockType: 'newsletterBar',
            promptText: 'FREE SHIPPING NATIONWIDE ON ORDERS OVER RS. 3,500',
            inputPlaceholder: 'ENTER YOUR EMAIL',
            buttonLabel: 'SUBSCRIBE',
          },
        ] as any,
      },
    })
    console.log('Updated Shipping Policy page with full details!')
  }

  // 7. Update Return Policy Page in CMS (PRESERVING user's edited headline!)
  const returnRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'return-policy' } },
    limit: 1,
  })
  if (returnRes.docs.length > 0) {
    const existingDoc = returnRes.docs[0]
    const existingBlock = (existingDoc.layout && existingDoc.layout[0]) as any
    const preservedHeadline = existingBlock?.headline || 'HANDMADE SATISFACTION GUARANTEESSSSSSS'

    await payload.update({
      collection: 'pages',
      id: existingDoc.id,
      data: {
        title: 'Return & Exchange Policy',
        layout: [
          {
            blockType: 'imageTextSection',
            subhead: 'CUSTOMER CARE & PROMISE',
            headline: preservedHeadline,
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
            ]),
            buttonLabel: 'CONTACT SUPPORT',
            buttonUrl: '/contact',
            imagePosition: 'right',
          },
        ] as any,
      },
    })
    console.log(`Updated Return Policy page while preserving user headline: "${preservedHeadline}"!`)
  }

  console.log('=== All CMS Content Successfully Synchronized! ===')
  process.exit(0)
}

updateCmsContent().catch((err) => {
  console.error('Error updating CMS content:', err)
  process.exit(1)
})
