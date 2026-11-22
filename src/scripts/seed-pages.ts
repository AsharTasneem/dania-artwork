import { getPayload } from 'payload'
import configPromise from '../payload.config'

async function seedPages() {
  console.log('=== Seeding Core Pages into Payload CMS ===')
  const payload = await getPayload({ config: configPromise })

  const pagesToCreate = [
    {
      title: 'Home',
      slug: 'home',
      layout: [
        {
          blockType: 'heroSlider',
          slides: [
            {
              subhead: "DANIA'S PAINT BRUSH • ARTISANAL STUDIO",
              headline: 'HANDMADE BOTANICAL & FLORAL CREATIONS',
              buttonLabel: 'EXPLORE SHOP',
              buttonUrl: '/shop',
            },
          ],
        },
        {
          blockType: 'promoSplitBanners',
          bannerLeft: {
            tagline: 'FOREVER BLOOMS',
            headline: 'PIPE CLEANER BOUQUETS',
            buttonLabel: 'SHOP BOUQUETS',
            buttonUrl: '/category/handmade-floral-bouquets',
            accentColor: 'olive',
          },
          bannerRight: {
            tagline: 'STUDIO ORIGINALS',
            headline: 'HAND-PAINTED CANVASES',
            buttonLabel: 'BROWSE ARTWORK',
            buttonUrl: '/category/acrylic-canvas-paintings',
            accentColor: 'tan',
          },
        },
        {
          blockType: 'categoryQuadGrid',
          categories: [
            { labelOverride: 'PIPE CLEANER BOUQUETS' },
            { labelOverride: 'CANVAS PAINTINGS' },
            { labelOverride: 'CROCHET FLOWERS' },
            { labelOverride: 'DESK & ROOM DECOR' },
          ],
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
          promptText: "SUBSCRIBE TO DANIA'S PAINT BRUSH NEWSLETTER FOR NEW CRAFT DROPS & STUDIO UPDATES",
          inputPlaceholder: 'ENTER YOUR EMAIL',
          buttonLabel: 'SUBSCRIBE',
        },
      ],
      seo: {
        metaTitle: "Dania's Paint Brush | Handmade Paintings, Crafts & Bouquets",
        metaDescription: "Bespoke handmade paintings, pipe cleaner flower arrangements, crochet creations, and personalized gifts by Dania's Paint Brush.",
      },
    },
    {
      title: 'About Our Studio',
      slug: 'about',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'THE ARTISAN STORY',
          headline: 'BEHIND THE CANVAS & CRAFTS',
          buttonLabel: 'EXPLORE OUR SHOP',
          buttonUrl: '/shop',
          imagePosition: 'left',
        },
        {
          blockType: 'newsletterBar',
          promptText: 'JOIN OUR ARTISANAL CIRCLE FOR BEHIND-THE-SCENES DROPS',
          buttonLabel: 'SUBSCRIBE',
        },
      ],
      seo: {
        metaTitle: "Our Story & Workshop | Dania's Paint Brush",
        metaDescription: "Discover the artisanal passion behind Dania's Paint Brush: hand-painted canvases, delicate crochet, and pipe cleaner flower arrangements.",
      },
    },
    {
      title: 'Contact Us',
      slug: 'contact',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'GET IN TOUCH',
          headline: 'CONTACT OUR ARTISANAL WORKSHOP',
          buttonLabel: 'MESSAGE ON WHATSAPP',
          buttonUrl: 'https://wa.me/923001234567',
          imagePosition: 'right',
        },
        {
          blockType: 'newsletterBar',
          promptText: 'SUBSCRIBE FOR NEW PRODUCT DROPS AND EXCLUSIVE OFFERS',
          buttonLabel: 'SIGN UP',
        },
      ],
      seo: {
        metaTitle: "Contact Us | Dania's Paint Brush",
        metaDescription: "Get in touch with Dania's Paint Brush for custom paintings, personalized crochet gifts, or commission inquiries.",
      },
    },
    {
      title: 'Workshop Story & Blog',
      slug: 'workshop-story',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'STUDIO JOURNAL',
          headline: 'FROM CHENILLE STEMS TO STRETCHED CANVASES',
          buttonLabel: 'VIEW ALL PRODUCTS',
          buttonUrl: '/shop',
          imagePosition: 'left',
        },
        {
          blockType: 'newsletterBar',
          promptText: 'STAY CONNECTED WITH OUR LATEST STUDIO STORIES',
          buttonLabel: 'JOIN NEWSLETTER',
        },
      ],
      seo: {
        metaTitle: "Workshop Story & Blog | Dania's Paint Brush",
        metaDescription: "Read about our craft techniques, studio updates, and behind-the-scenes stories at Dania's Paint Brush.",
      },
    },
    {
      title: 'Shipping & Delivery Policy',
      slug: 'shipping-policy',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'DISPATCH & CARE',
          headline: 'NATIONWIDE DELIVERY ACROSS PAKISTAN',
          buttonLabel: 'CONTINUE SHOPPING',
          buttonUrl: '/shop',
          imagePosition: 'left',
        },
        {
          blockType: 'newsletterBar',
          promptText: 'FREE SHIPPING NATIONWIDE ON ORDERS OVER RS. 3,500',
          buttonLabel: 'SUBSCRIBE',
        },
      ],
      seo: {
        metaTitle: "Shipping & Delivery Policy | Dania's Paint Brush",
        metaDescription: "Information on dispatch timelines, nationwide courier delivery across Pakistan, and transit protection for fragile crafts.",
      },
    },
    {
      title: 'Return & Exchange Policy',
      slug: 'return-policy',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'STUDIO PROMISE',
          headline: 'HANDMADE SATISFACTION GUARANTEE',
          buttonLabel: 'CONTACT SUPPORT',
          buttonUrl: '/contact',
          imagePosition: 'right',
        },
      ],
      seo: {
        metaTitle: "Return & Exchange Policy | Dania's Paint Brush",
        metaDescription: "Our policy regarding handmade creations, transit insurance, and personalized commission orders.",
      },
    },
    {
      title: 'Frequently Asked Questions',
      slug: 'faq',
      layout: [
        {
          blockType: 'imageTextSection',
          subhead: 'QUESTIONS & ANSWERS',
          headline: 'EVERYTHING YOU NEED TO KNOW ABOUT OUR CRAFTS',
          buttonLabel: 'ASK A QUESTION',
          buttonUrl: '/contact',
          imagePosition: 'left',
        },
      ],
      seo: {
        metaTitle: "FAQ | Dania's Paint Brush",
        metaDescription: "Answers to common questions regarding custom order lead times, care guides for crochet and pipe cleaner flowers, and payment methods.",
      },
    },
  ]

  for (const p of pagesToCreate) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: p.slug } },
    })

    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'pages',
        id: existing.docs[0].id,
        data: {
          title: p.title,
          slug: p.slug,
          layout: p.layout as any,
          seo: p.seo,
        },
      })
      console.log(`Updated page: ${p.title} (/${p.slug})`)
    } else {
      await payload.create({
        collection: 'pages',
        data: {
          title: p.title,
          slug: p.slug,
          layout: p.layout as any,
          seo: p.seo,
        },
      })
      console.log(`Created page: ${p.title} (/${p.slug})`)
    }
  }

  console.log('=== All 7 Core Pages Successfully Seeded in Payload CMS! ===')
  process.exit(0)
}

seedPages().catch((err) => {
  console.error('Error seeding pages:', err)
  process.exit(1)
})
