import { getPayload } from 'payload'
import configPromise from '../src/payload.config'

function toSentenceCase(str: string | null | undefined): string {
  if (!str) return ''
  const trimmed = str.trim()
  if (!trimmed) return ''

  // Known proper nouns / acronyms
  const specialWords: Record<string, string> = {
    dania: 'Dania',
    "dania's": "Dania's",
    paintbrush: 'Paintbrush',
    faq: 'FAQ',
    faqs: 'FAQs',
    rs: 'Rs.',
    pkr: 'PKR',
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
    youtube: 'YouTube',
    facebook: 'Facebook',
    pakistan: 'Pakistan',
  }

  // Handle sentences separated by pipe '|' or period
  if (trimmed.includes('|')) {
    return trimmed
      .split('|')
      .map(part => toSentenceCase(part.trim()))
      .join(' | ')
  }

  const words = trimmed.split(/\s+/)
  return words
    .map((word, index) => {
      const lower = word.toLowerCase().replace(/[^\w']/g, '')
      if (specialWords[lower]) {
        // preserve punctuation around the word
        return word.replace(new RegExp(lower, 'i'), specialWords[lower])
      }
      if (index === 0) {
        // Capitalize first word
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      }
      return word.toLowerCase()
    })
    .join(' ')
}

async function convertAllToSentenceCase() {
  console.log('=== Converting all CMS content to Sentence Case ===')
  const payload = await getPayload({ config: configPromise })

  // 1. Header Global
  console.log('Updating Header Global...')
  await payload.updateGlobal({
    slug: 'header',
    data: {
      brandName: "Dania's Paint Brush",
      tagline: 'Artisanal Studio',
    },
  })

  // 2. Announcement Bar Global
  console.log('Updating Announcement Bar Global...')
  await payload.updateGlobal({
    slug: 'announcement-bar',
    data: {
      messageText: 'Free shipping nationwide on orders over Rs. 3,500 | Handcrafted with love',
      backgroundColor: 'var(--color-primary)',
      textColor: '#FFFFFF',
    },
  })

  // 3. Navigation Global
  console.log('Updating Navigation Global...')
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'Sale', url: '/collections/sale', badgeText: 'Hot', linkType: 'custom' as const },
        { label: 'Shop', url: '/shop', linkType: 'custom' as const },
        { label: 'Our story', url: '/about', linkType: 'custom' as const },
        { label: 'Customers', url: '/collections/trending', linkType: 'custom' as const },
        { label: 'Blog', url: '/workshop-story', linkType: 'custom' as const },
      ],
    },
  })

  // 4. Footer Global
  console.log('Updating Footer Global...')
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      columnOne: {
        studioName: "Dania's Paint Brush",
        supportPhone: '+92 300 1234567',
        supportEmail: 'contact@daniaspaintbrush.com',
      },
      columnTwo: {
        columnTitle: 'Collections',
        links: [
          { label: 'Home', url: '/', linkType: 'custom' as const },
          { label: 'Shop all', url: '/shop', linkType: 'custom' as const },
          { label: 'Our story', url: '/about', linkType: 'custom' as const },
          { label: 'Customers', url: '/collections/trending', linkType: 'custom' as const },
          { label: 'Workshop blog', url: '/workshop-story', linkType: 'custom' as const },
        ],
      },
      columnThree: {
        columnTitle: 'Customer care',
        links: [
          { label: 'My cart', url: '/cart', linkType: 'custom' as const },
          { label: 'Shipping & delivery', url: '/shipping-policy', linkType: 'custom' as const },
          { label: 'Return policy', url: '/return-policy', linkType: 'custom' as const },
          { label: 'FAQs', url: '/faq', linkType: 'custom' as const },
          { label: 'Contact us', url: '/contact', linkType: 'custom' as const },
        ],
      },
      columnFour: {
        columnTitle: 'Studio social',
        instagramUrl: 'https://www.instagram.com/daniaspaintbrush',
      },
      copyrightText: "© 2026 Dania's Paint Brush. All rights reserved.",
    },
  })

  // 5. Pages & Block Layouts
  console.log('Updating Pages and Blocks to Sentence Case...')
  const pages = await payload.find({
    collection: 'pages',
    limit: 100,
    depth: 0,
  })

  for (const page of pages.docs) {
    const layout = (page.layout || []).map((block: any) => {
      if (block.blockType === 'heroSlider' && Array.isArray(block.slides)) {
        return {
          ...block,
          slides: block.slides.map((slide: any) => ({
            ...slide,
            headline: toSentenceCase(slide.headline) || 'In tune with the arts',
            subhead: toSentenceCase(slide.subhead) || 'Handmade crafts',
            buttonLabel: toSentenceCase(slide.buttonLabel) || 'Shop now',
          })),
        }
      }

      if (block.blockType === 'imageTextSection') {
        return {
          ...block,
          headline: toSentenceCase(block.headline) || 'Handmade satisfaction guarantee',
          subhead: toSentenceCase(block.subhead) || 'Studio promise',
          buttonLabel: toSentenceCase(block.buttonLabel) || 'Contact support',
        }
      }

      if (block.blockType === 'productShowcase') {
        return {
          ...block,
          title: toSentenceCase(block.title) || 'Featured creations',
          subtitle: toSentenceCase(block.subtitle) || 'Curated by Dania',
          actionButtonLabel: toSentenceCase(block.actionButtonLabel) || 'Discover all products',
        }
      }

      if (block.blockType === 'categoryQuadGrid' && Array.isArray(block.items)) {
        return {
          ...block,
          items: block.items.map((item: any) => ({
            ...item,
            customLabel: toSentenceCase(item.customLabel),
          })),
        }
      }

      if (block.blockType === 'promoSplitBanners') {
        return {
          ...block,
          bannerLeft: block.bannerLeft
            ? {
                ...block.bannerLeft,
                tagline: toSentenceCase(block.bannerLeft.tagline) || 'New arrivals',
                headline: toSentenceCase(block.bannerLeft.headline) || 'Summer collections',
                buttonLabel: toSentenceCase(block.bannerLeft.buttonLabel) || 'Shop now',
              }
            : undefined,
          bannerRight: block.bannerRight
            ? {
                ...block.bannerRight,
                tagline: toSentenceCase(block.bannerRight.tagline) || 'Special craft drops',
                headline: toSentenceCase(block.bannerRight.headline) || 'Handcrafted specials',
                buttonLabel: toSentenceCase(block.bannerRight.buttonLabel) || 'Explore sale',
              }
            : undefined,
        }
      }

      if (block.blockType === 'newsletterBar') {
        return {
          ...block,
          promptText: 'Subscribe for studio updates & exclusive craft drops',
          inputPlaceholder: 'Enter your email address',
          buttonLabel: 'Sign up',
        }
      }

      if (block.blockType === 'contactSection') {
        return {
          ...block,
          headline: toSentenceCase(block.headline) || "Get in touch with Dania's studio",
          subhead: toSentenceCase(block.subhead) || 'Direct artisan contact',
          description: 'Custom art orders, bridal arrangements, and personalized craft inquiries.',
        }
      }

      if (block.blockType === 'faqAccordion') {
        return {
          ...block,
          title: toSentenceCase(block.title) || 'Frequently asked questions',
          subtitle: toSentenceCase(block.subtitle) || 'Studio answers',
        }
      }

      return block
    })

    const newTitle = toSentenceCase(page.title)

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: {
        title: newTitle,
        layout,
      },
    })
    console.log(`Updated page ID ${page.id}: "${newTitle}"`)
  }

  // 6. Product Types
  console.log('Updating Product Types...')
  const productTypes = await payload.find({ collection: 'product-types', limit: 100 })
  for (const pt of productTypes.docs) {
    const newName = toSentenceCase(pt.name)
    await payload.update({
      collection: 'product-types',
      id: pt.id,
      data: { name: newName },
    })
    console.log(`Updated Product Type ID ${pt.id}: "${newName}"`)
  }

  // 7. Categories
  console.log('Updating Categories...')
  const categories = await payload.find({ collection: 'categories', limit: 100 })
  for (const cat of categories.docs) {
    const newName = toSentenceCase(cat.name)
    await payload.update({
      collection: 'categories',
      id: cat.id,
      data: { name: newName },
    })
    console.log(`Updated Category ID ${cat.id}: "${newName}"`)
  }

  console.log('=== All content successfully converted to Sentence Case! ===')
  process.exit(0)
}

convertAllToSentenceCase().catch(err => {
  console.error('Error during conversion:', err)
  process.exit(1)
})

