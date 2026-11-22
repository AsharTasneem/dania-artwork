import { getPayload } from 'payload'
import configPromise from '../payload.config'

async function seedDaniaBrandAndCatalog() {
  console.log("=== Initializing Dania's Paint Brush Catalog Seed ===")
  const payload = await getPayload({ config: configPromise })

  // 1. Create or Update Artisan Maker
  console.log("Setting up artisan maker: Dania's Paint Brush...")
  const existingMakers = await payload.find({
    collection: 'makers',
    where: { slug: { equals: 'danias-paint-brush' } },
  })

  let makerId: string | number
  if (existingMakers.docs.length > 0) {
    makerId = existingMakers.docs[0].id
  } else {
    const newMaker = await payload.create({
      collection: 'makers',
      data: {
        name: "Dania's Paint Brush",
        slug: 'danias-paint-brush',
        bio: "Artisan studio specializing in hand-painted acrylic canvases, handcrafted chenille pipe cleaner floral bouquets, and delicate crochet creations.",
        socialLinks: {
          instagram: 'https://www.instagram.com/daniaspaintbrush',
        },
      },
    })
    makerId = newMaker.id
  }

  // 2. Define Product Types
  console.log('Setting up Product Types...')
  const productTypesData = [
    {
      name: 'Pipe Cleaner Crafts',
      slug: 'pipe-cleaner-crafts',
      description: 'Plush chenille wire flower arrangements, forever bouquets, and whimsical handcrafted wire sculptures.',
    },
    {
      name: 'Canvas & Miniature Paintings',
      slug: 'paintings',
      description: 'Original acrylic paintings on stretched canvas, mini easel art, seascapes, and botanical studies.',
    },
    {
      name: 'Crochet Creations',
      slug: 'crochet',
      description: 'Hand-crocheted floral stems, miniature potted desk companions, and wearable fiber art.',
    },
    {
      name: 'Handmade Gifts & Decor',
      slug: 'handmade-gifts',
      description: 'Personalized keepsakes, hand-painted wooden boxes, and bespoke artisanal decorative pieces.',
    },
  ]

  const productTypeMap: Record<string, string | number> = {}
  for (const pt of productTypesData) {
    const existing = await payload.find({
      collection: 'product-types',
      where: { slug: { equals: pt.slug } },
    })
    if (existing.docs.length > 0) {
      productTypeMap[pt.slug] = existing.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'product-types',
        data: pt,
      })
      productTypeMap[pt.slug] = created.id
    }
  }

  // 3. Define Categories
  console.log('Setting up Categories...')
  const categoriesData = [
    { name: 'Pipe Cleaner Flowers', slug: 'pipe-cleaner-flowers', parentType: 'pipe-cleaner-crafts' },
    { name: 'Handmade Floral Bouquets', slug: 'handmade-floral-bouquets', parentType: 'pipe-cleaner-crafts' },
    { name: 'Acrylic Canvas Paintings', slug: 'acrylic-canvas-paintings', parentType: 'paintings' },
    { name: 'Miniature Easel Paintings', slug: 'miniature-easel-paintings', parentType: 'paintings' },
    { name: 'Crochet Accessories', slug: 'crochet-accessories', parentType: 'crochet' },
    { name: 'Crochet Bouquets & Plants', slug: 'crochet-bouquets-and-plants', parentType: 'crochet' },
    { name: 'Personalized Keepsakes', slug: 'personalized-keepsakes', parentType: 'handmade-gifts' },
    { name: 'Desk & Room Decor', slug: 'desk-and-room-decor', parentType: 'handmade-gifts' },
  ]

  const categoryMap: Record<string, string | number> = {}
  for (const cat of categoriesData) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: cat.slug } },
    })
    if (existing.docs.length > 0) {
      categoryMap[cat.slug] = existing.docs[0].id
    } else {
      const created = await payload.create({
        collection: 'categories',
        data: {
          name: cat.name,
          slug: cat.slug,
          description: `Handcrafted ${cat.name.toLowerCase()} by Dania's Paint Brush.`,
        },
      })
      categoryMap[cat.slug] = created.id
    }
  }

  // 4. Remove previous temporary test products
  console.log('Cleaning up temporary test products...')
  const testProducts = await payload.find({
    collection: 'products',
    where: { slug: { equals: 'hello' } },
  })
  for (const doc of testProducts.docs) {
    await payload.delete({
      collection: 'products',
      id: doc.id,
    })
  }

  // 5. Create 16 Real Products (All priced at strictly PKR 2,000)
  console.log('Seeding 16 handcrafted products for Dania’s Paint Brush...')
  const productsList = [
    {
      title: 'Pastel Lavender & Lily Pipe Cleaner Bouquet',
      slug: 'pastel-lavender-lily-pipe-cleaner-bouquet',
      typeSlug: 'pipe-cleaner-crafts',
      catSlug: 'handmade-floral-bouquets',
      price: 2000,
      isFeatured: true,
      isNewArrival: true,
      shortDescription: 'Hand-twisted with velvety chenille stems in soft lilac, blush, and ivory tones, wrapped in kraft paper with a satin ribbon.',
      descriptionText: 'Each petal and slender lavender stalk is sculpted individually by hand using premium dense chenille stems. These forever flowers never wither or drop pollen, making them a thoughtful, everlasting gift for birthdays, room decor, or studio desks.',
      seoTitle: "Pastel Lavender & Lily Pipe Cleaner Bouquet | Dania's Paint Brush",
      seoDesc: "Handcrafted pipe cleaner flower bouquet in soft lilac and ivory tones. Forever blooms crafted by Dania's Paint Brush.",
    },
    {
      title: 'Sunflower & Daisy Chenille Stem Arrangement',
      slug: 'sunflower-daisy-chenille-stem-arrangement',
      typeSlug: 'pipe-cleaner-crafts',
      catSlug: 'handmade-floral-bouquets',
      price: 2000,
      isFeatured: true,
      isNewArrival: false,
      shortDescription: 'A cheerful everlasting arrangement featuring bright yellow chenille sunflowers, crisp white mini daisies, and rich green leaves.',
      descriptionText: 'Wound with high-density gold and amber chenille stems, this radiant sunflower bunch brings endless sunshine to any living room or workspace. Wrapped securely in artisanal wrapping.',
      seoTitle: "Sunflower & Daisy Pipe Cleaner Arrangement | Dania's Paint Brush",
      seoDesc: "Bright handmade sunflower and daisy pipe cleaner bouquet created by Dania's Paint Brush.",
    },
    {
      title: 'Blush Pink Tulip Pipe Cleaner Bunch',
      slug: 'blush-pink-tulip-pipe-cleaner-bunch',
      typeSlug: 'pipe-cleaner-crafts',
      catSlug: 'pipe-cleaner-flowers',
      price: 2000,
      isFeatured: false,
      isNewArrival: true,
      shortDescription: 'Tightly shaped bell petals made from plush pink chenille stems with bendable wire cores for effortless vase styling.',
      descriptionText: 'A graceful set of sculpted Dutch-style tulips crafted from velvety soft pink and sage green chenille. The flexible stems can be trimmed or posed in glass bottles or ceramic jars.',
      seoTitle: "Blush Pink Tulip Pipe Cleaner Bunch | Dania's Paint Brush",
      seoDesc: "Delicate pink tulip flower stems crafted from pipe cleaners. Long-lasting handmade floral art.",
    },
    {
      title: 'Deep Crimson Rose Pipe Cleaner Stems',
      slug: 'deep-crimson-rose-pipe-cleaner-stems',
      typeSlug: 'pipe-cleaner-crafts',
      catSlug: 'pipe-cleaner-flowers',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'Intricately layered crimson petals wound into full-bodied romantic roses that never wilt or lose their vibrant color.',
      descriptionText: 'Rich crimson chenille velvet roses crafted with layered petals and textured calyx detailing. Ideal for anniversaries, keepsake gifts, or desktop decor.',
      seoTitle: "Crimson Rose Pipe Cleaner Stems | Dania's Paint Brush",
      seoDesc: "Romantic handmade crimson rose stems sculpted from chenille by Dania's Paint Brush.",
    },
    {
      title: 'Golden Sunset Ocean Miniature Canvas',
      slug: 'golden-sunset-ocean-miniature-canvas',
      typeSlug: 'paintings',
      catSlug: 'miniature-easel-paintings',
      price: 2000,
      isFeatured: true,
      isNewArrival: true,
      shortDescription: 'Hand-painted acrylic seascape on a 4x4 inch stretched canvas with warm orange gradients and gentle waves. Includes wood easel.',
      descriptionText: 'A miniature acrylic masterpiece capturing golden hour coastal light with textured brushwork. Comes paired with a natural pine tabletop display easel.',
      seoTitle: "Golden Sunset Ocean Mini Canvas with Easel | Dania's Paint Brush",
      seoDesc: "Original miniature acrylic seascape painting on stretched canvas with wood display easel by Dania.",
    },
    {
      title: 'Wildflower Meadow Acrylic Stretched Canvas',
      slug: 'wildflower-meadow-acrylic-canvas',
      typeSlug: 'paintings',
      catSlug: 'acrylic-canvas-paintings',
      price: 2000,
      isFeatured: true,
      isNewArrival: false,
      shortDescription: 'Textured palette knife wildflowers blooming across a warm pastel background, sealed with protective matte artist varnish.',
      descriptionText: 'Original floral composition painted with high-pigment acrylics. Vibrant impasto peaks give this floral study rich tactile depth.',
      seoTitle: "Wildflower Meadow Acrylic Canvas | Dania's Paint Brush",
      seoDesc: "Hand-painted acrylic wildflower meadow painting on stretched cotton canvas by Dania's Paint Brush.",
    },
    {
      title: 'Starry Twilight Whimsical Mini Canvas',
      slug: 'starry-twilight-whimsical-mini-canvas',
      typeSlug: 'paintings',
      catSlug: 'miniature-easel-paintings',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'A dreamy twilight night sky with textured swirling acrylic clouds, luminous crescent moon, and mini wood easel.',
      descriptionText: 'Layered shades of indigo, cobalt, and starlight white create a calming miniature nightscape for your study desk or bedside table.',
      seoTitle: "Starry Twilight Mini Canvas Painting | Dania's Paint Brush",
      seoDesc: "Whimsical starry night miniature painting on canvas with tabletop easel handcrafted by Dania.",
    },
    {
      title: 'Botanical Eucalyptus & Olive Canvas Study',
      slug: 'botanical-eucalyptus-olive-canvas-study',
      typeSlug: 'paintings',
      catSlug: 'acrylic-canvas-paintings',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'Calming earthy greens and delicate branch details painted by hand on archival textured canvas.',
      descriptionText: 'Minimalist botanical foliage artwork inspired by Mediterranean olive groves. Painted with artist acrylics and protected with a satin seal.',
      seoTitle: "Botanical Olive Canvas Study | Dania's Paint Brush",
      seoDesc: "Botanical leaf acrylic canvas study hand-painted in calming earthy greens by Dania's Paint Brush.",
    },
    {
      title: 'Potted Sunflower Crochet Desk Companion',
      slug: 'potted-sunflower-crochet-desk-companion',
      typeSlug: 'crochet',
      catSlug: 'crochet-bouquets-and-plants',
      price: 2000,
      isFeatured: true,
      isNewArrival: true,
      shortDescription: 'A cheerful miniature sunflower crocheted with cotton yarn and set inside a textured terracotta crochet pot with posable leaves.',
      descriptionText: 'Crocheted with fine mercerized cotton yarn, this desk plant requires zero watering and stays blooming year-round. Weighted base keeps it upright.',
      seoTitle: "Potted Sunflower Crochet Desk Plant | Dania's Paint Brush",
      seoDesc: "Adorable hand-crocheted potted sunflower plant with adjustable leaves by Dania's Paint Brush.",
    },
    {
      title: 'Pastel Rose Stems Crochet Bouquet',
      slug: 'pastel-rose-stems-crochet-bouquet',
      typeSlug: 'crochet',
      catSlug: 'crochet-bouquets-and-plants',
      price: 2000,
      isFeatured: true,
      isNewArrival: false,
      shortDescription: 'Three hand-crocheted blooming roses with soft petal edging, sturdy wrapped stem armatures, and kraft gift wrapping.',
      descriptionText: 'Intricate shell stitches form delicate rose heads in vintage cream, peach, and blush yarn, held by floral wire stems and crochet leaves.',
      seoTitle: "Pastel Rose Crochet Bouquet | Dania's Paint Brush",
      seoDesc: "Handmade crochet rose bouquet in vintage pastel colors. Artisanal crochet floral gift.",
    },
    {
      title: 'Daisy Chain Hand-Crocheted Headband',
      slug: 'daisy-chain-crochet-headband',
      typeSlug: 'crochet',
      catSlug: 'crochet-accessories',
      price: 2000,
      isFeatured: false,
      isNewArrival: true,
      shortDescription: 'Comfortable and lightweight hair accessory woven from soft cream and yellow cotton yarn with adjustable ties.',
      descriptionText: 'Boho-inspired floral headband featuring connected crochet daisy motifs with soft strap ties that fit all hair types comfortably.',
      seoTitle: "Daisy Chain Crochet Headband | Dania's Paint Brush",
      seoDesc: "Hand-crocheted daisy headband made with 100% breathable cotton yarn by Dania's Paint Brush.",
    },
    {
      title: 'Handmade Strawberry Crochet Charm Pair',
      slug: 'strawberry-crochet-charm-pair',
      typeSlug: 'crochet',
      catSlug: 'crochet-accessories',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'Two plump red and pink strawberries with tiny hand-embroidered seed accents and sturdy gold-tone keyrings.',
      descriptionText: 'Compact and sturdy amigurumi berries stuffed with firm fiberfill. Perfect for accessorizing tote bags, backpacks, or keyrings.',
      seoTitle: "Handmade Strawberry Crochet Charms | Dania's Paint Brush",
      seoDesc: "Cute twin strawberry crochet bag charms with gold-tone hardware by Dania's Paint Brush.",
    },
    {
      title: 'Mini Pastel Tulip Chenille Desk Flowerpot',
      slug: 'mini-pastel-tulip-chenille-flowerpot',
      typeSlug: 'handmade-gifts',
      catSlug: 'desk-and-room-decor',
      price: 2000,
      isFeatured: true,
      isNewArrival: false,
      shortDescription: 'Everlasting miniature desktop decoration featuring three pastel chenille tulips blooming from a wrapped weighted base.',
      descriptionText: 'A compact table floral sculpture combining velvety pastel chenille tulips with moss detailing, designed to brighten any work corner.',
      seoTitle: "Mini Pastel Tulip Chenille Flowerpot | Dania's Paint Brush",
      seoDesc: "Handmade mini chenille tulip flowerpot decor created by Dania's Paint Brush.",
    },
    {
      title: 'Custom Name Calligraphy Keepsake Canvas',
      slug: 'custom-name-calligraphy-keepsake-canvas',
      typeSlug: 'handmade-gifts',
      catSlug: 'personalized-keepsakes',
      price: 2000,
      isFeatured: false,
      isNewArrival: true,
      shortDescription: 'A personalized mini canvas featuring hand-lettered names or meaningful dates over a delicate pastel acrylic watercolor wash.',
      descriptionText: 'Personalized to order with custom lettering and floral corner flourishes. Includes tabletop display easel for gifting.',
      seoTitle: "Custom Name Calligraphy Keepsake Canvas | Dania's Paint Brush",
      seoDesc: "Bespoke personalized calligraphy mini canvas on wood easel crafted by Dania's Paint Brush.",
    },
    {
      title: 'Hand-Painted Floral Wood Keepsake Box',
      slug: 'hand-painted-floral-wood-keepsake-box',
      typeSlug: 'handmade-gifts',
      catSlug: 'desk-and-room-decor',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'Solid pine trinket box with a delicate hand-painted botanical lid, brass clasp, and smooth varnished finish.',
      descriptionText: 'Each wooden keepsake box features a one-of-a-kind hand-painted floral meadow motif on the lid, ideal for jewelry or craft treasures.',
      seoTitle: "Hand-Painted Floral Wood Keepsake Box | Dania's Paint Brush",
      seoDesc: "Hand-painted botanical wooden jewelry and trinket box by Dania's Paint Brush.",
    },
    {
      title: 'Whimsical Woodland Animal Pipe Cleaner Figurine',
      slug: 'whimsical-woodland-animal-pipe-cleaner-figurine',
      typeSlug: 'handmade-gifts',
      catSlug: 'personalized-keepsakes',
      price: 2000,
      isFeatured: false,
      isNewArrival: false,
      shortDescription: 'Playful handmade collectible figurine crafted with fuzzy chenille wire stems, perfect for gifts or desk companionship.',
      descriptionText: 'A whimsical decorative craft piece shaped entirely from bendable velvet chenille stems with expressive bead eyes and charming character.',
      seoTitle: "Whimsical Woodland Pipe Cleaner Figurine | Dania's Paint Brush",
      seoDesc: "Handmade fuzzy chenille animal figurine collectible by Dania's Paint Brush.",
    },
  ]

  for (const item of productsList) {
    const existing = await payload.find({
      collection: 'products',
      where: { slug: { equals: item.slug } },
    })

    const payloadData = {
      title: item.title,
      slug: item.slug,
      productType: productTypeMap[item.typeSlug],
      categories: [categoryMap[item.catSlug]],
      price: item.price,
      status: 'published' as const,
      isFeatured: item.isFeatured,
      isNewArrival: item.isNewArrival,
      shortDescription: item.shortDescription,
      maker: makerId,
      seo: {
        metaTitle: item.seoTitle,
        metaDescription: item.seoDesc,
      },
      inventoryType: 'ready_to_ship' as const,
      stockQuantity: 5,
    }

    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'products',
        id: existing.docs[0].id,
        data: payloadData as any,
      })
      console.log(`Updated: ${item.title}`)
    } else {
      await payload.create({
        collection: 'products',
        data: payloadData as any,
      })
      console.log(`Created: ${item.title}`)
    }
  }

  // 6. Update CMS Globals for "Dania's Paint Brush"
  console.log('Updating Store Settings Global...')
  await payload.updateGlobal({
    slug: 'store-settings',
    data: {
      storeName: "Dania's Paint Brush",
      baseCurrency: 'PKR',
      currencySymbol: 'Rs.',
      supportEmail: 'contact@daniaspaintbrush.com',
      supportPhone: '+92 300 1234567',
      enableWhatsAppSupport: true,
      whatsAppNumber: '+923001234567',
    },
  })

  console.log('Updating Header Global...')
  await payload.updateGlobal({
    slug: 'header',
    data: {
      brandName: "Dania's Paint Brush",
      showAnnouncement: true,
    },
  })

  console.log('Updating Global SEO Defaults...')
  await payload.updateGlobal({
    slug: 'seo-settings',
    data: {
      defaultMetaTitle: "Dania's Paint Brush | Handmade Paintings, Crafts & Bouquets",
      defaultMetaDescription: "Discover bespoke handmade paintings, pipe cleaner flower arrangements, crochet creations, and personalized artisanal gifts by Dania's Paint Brush.",
    },
  })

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
        columnTitle: 'COLLECTIONS',
        links: [
          { label: 'ALL PRODUCTS', url: '/shop' },
          { label: 'PIPE CLEANER CRAFTS', url: '/category/handmade-floral-bouquets' },
          { label: 'CANVAS PAINTINGS', url: '/category/acrylic-canvas-paintings' },
          { label: 'CROCHET CREATIONS', url: '/category/crochet-bouquets-and-plants' },
          { label: 'HANDMADE GIFTS', url: '/category/desk-and-room-decor' },
        ],
      },
      columnThree: {
        columnTitle: 'CUSTOMER CARE',
        links: [
          { label: 'MY CART', url: '/cart' },
          { label: 'SHIPPING & DELIVERY', url: '/shipping-policy' },
          { label: 'RETURNS & EXCHANGES', url: '/return-policy' },
          { label: 'FAQ', url: '/faq' },
          { label: 'CONTACT US', url: '/contact' },
        ],
      },
      columnFour: {
        columnTitle: 'CONNECT',
        instagramUrl: 'https://www.instagram.com/daniaspaintbrush',
      },
      copyrightText: "© 2026 Dania's Paint Brush. All rights reserved.",
    },
  })

  console.log('Updating Homepage Layout Global...')
  const topCategories = [
    categoryMap['handmade-floral-bouquets'],
    categoryMap['acrylic-canvas-paintings'],
    categoryMap['crochet-bouquets-and-plants'],
    categoryMap['desk-and-room-decor'],
  ].filter(Boolean)

  await payload.updateGlobal({
    slug: 'homepage-layout',
    data: {
      sections: [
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
            { category: categoryMap['handmade-floral-bouquets'], labelOverride: 'PIPE CLEANER BOUQUETS' },
            { category: categoryMap['acrylic-canvas-paintings'], labelOverride: 'CANVAS PAINTINGS' },
            { category: categoryMap['crochet-bouquets-and-plants'], labelOverride: 'CROCHET FLOWERS' },
            { category: categoryMap['desk-and-room-decor'], labelOverride: 'DESK & ROOM DECOR' },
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
      ] as any,
    },
  })

  console.log("=== Successfully populated Dania's Paint Brush in Payload CMS! ===")
  process.exit(0)
}

seedDaniaBrandAndCatalog().catch((err) => {
  console.error('Error seeding Dania catalog:', err)
  process.exit(1)
})
