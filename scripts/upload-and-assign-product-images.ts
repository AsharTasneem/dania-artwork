import { getPayload } from 'payload'
import configPromise from '../src/payload.config'
import fs from 'fs'
import path from 'path'

// Mapping of photos to upload and their clean names
const PHOTO_DEFINITIONS = [
  {
    key: 'photo_01',
    cleanName: 'daisy-chain-floral-accessories.jpg',
    source: 'photo_01.jpg',
    alt: 'Handcrafted pastel daisy flower charms with soft pink and sky blue petals',
  },
  {
    key: 'photo_02',
    cleanName: 'yellow-lily-starflower-charms.jpg',
    source: 'photo_02.jpg',
    alt: 'Handcrafted yellow starflower and lily charms with purple accents',
  },
  {
    key: 'photo_03',
    cleanName: 'pastel-chenille-bow-charms.jpg',
    source: 'photo_03.jpg',
    alt: 'Handmade pastel pink and sky blue chenille bow charms with pearl centers',
  },
  {
    key: 'photo_04',
    cleanName: 'sunflower-chenille-charms.jpg',
    source: 'photo_04.jpg',
    alt: 'Pair of handcrafted sunflower chenille charms with bright yellow petals',
  },
  {
    key: 'photo_05',
    cleanName: 'rainbow-cloud-chenille-charm.jpg',
    source: 'photo_05.jpg',
    alt: 'Handmade vibrant rainbow chenille figurine charm with fluffy white clouds',
  },
  {
    key: 'photo_06',
    cleanName: 'red-cherry-chenille-charms.jpg',
    source: 'photo_06.jpg',
    alt: 'Pair of handcrafted plush red cherry charms with green leaf stems',
  },
  {
    key: 'photo_07',
    cleanName: 'sunflower-bouquet-kraft-wrap.jpg',
    source: 'photo_07.jpg',
    alt: 'Sunflower and daisy chenille stem bouquet wrapped in rustic brown kraft paper',
  },
  {
    key: 'photo_08',
    cleanName: 'sunflower-bouquet-detail-view.jpg',
    source: 'photo_08.jpg',
    alt: 'Detailed close-up angle of handcrafted sunflower chenille bouquet',
  },
  {
    key: 'photo_09',
    cleanName: 'crimson-rose-artisanal-bouquet.jpg',
    source: 'photo_09.jpg',
    alt: 'Handcrafted crimson rose chenille bouquet wrapped in artisan packaging',
  },
  {
    key: 'photo_10',
    cleanName: 'pastel-tulip-desk-flowerpot-tabletop.jpg',
    source: 'photo_10.jpg',
    alt: 'Mini pastel pink tulip chenille desk flowerpot on tabletop',
  },
  {
    key: 'photo_11',
    cleanName: 'pastel-tulip-desk-flowerpot-handheld.jpg',
    source: 'photo_11.jpg',
    alt: 'Mini pastel pink tulip chenille flowerpot held in hand top-down view',
  },
  {
    key: 'photo_12',
    cleanName: 'potted-sunflower-desk-companion-front.jpg',
    source: 'photo_12.jpg',
    alt: 'Potted sunflower crochet desk companion in ribbed brown pot front view',
  },
  {
    key: 'photo_13',
    cleanName: 'potted-sunflower-desk-companion-angle.jpg',
    source: 'photo_13.jpg',
    alt: 'Potted sunflower crochet desk companion side view showing stems and ribbed pot',
  },
  {
    key: 'photo_14',
    cleanName: 'pastel-lavender-lily-flowerpot-top.jpg',
    source: 'photo_14.jpg',
    alt: 'Pastel lilac and purple lily chenille flowers top-down view',
  },
  {
    key: 'photo_15',
    cleanName: 'pastel-lavender-lily-flowerpot-angle.jpg',
    source: 'photo_15.jpg',
    alt: 'Pastel lilac and purple lily chenille stems angle view in artisanal pot',
  },
  {
    key: 'photo_16',
    cleanName: 'classical-statue-fine-art-sketch.jpg',
    source: 'photo_16.jpg',
    alt: 'Pen and ink fine art illustration of classical statue with botanical accents',
  },
  {
    key: 'photo_18',
    cleanName: 'cosmic-starry-twilight-art.jpg',
    source: 'photo_18.jpg',
    alt: 'Surrealist cosmic art illustration featuring planets, moon, and galaxy vortex',
  },
  {
    key: 'photo_19',
    cleanName: 'ocean-voyage-galleon-illustration.jpg',
    source: 'photo_19.jpg',
    alt: 'Intricate pen and ink ocean seascape study of historic sailing galleon ship',
  },
  {
    key: 'photo_20',
    cleanName: 'ocean-seascape-sketchbook-open.jpg',
    source: 'photo_20.jpg',
    alt: 'Open artist sketchbook showing ocean sailing ship and coastal lighthouse studies',
  },
  {
    key: 'photo_24',
    cleanName: 'historic-archway-watercolor-study.jpg',
    source: 'photo_24.jpg',
    alt: 'Architectural watercolor and ink painting of historic stone archway signed Dania',
  },
  {
    key: 'photo_25',
    cleanName: 'arched-door-framed-watercolor.jpg',
    source: 'photo_25.jpg',
    alt: 'Framed watercolor painting of green arched wooden doorway in nature signed Dania',
  },
  {
    key: 'photo_26',
    cleanName: 'rustic-cottage-sepia-watercolor.jpg',
    source: 'photo_26.jpg',
    alt: 'Framed monochrome sepia watercolor painting of rustic countryside cottage signed Dania',
  },
  {
    key: 'photo_27',
    cleanName: 'botanical-ceramic-still-life-watercolor.jpg',
    source: 'photo_27.jpg',
    alt: 'Framed watercolor still life study of glazed green ceramic urn and pepper signed Dania',
  },
  {
    key: 'photo_28',
    cleanName: 'golden-sunrise-river-framed-watercolor.jpg',
    source: 'photo_28.jpg',
    alt: 'Framed watercolor landscape of stream reflecting golden sunrise through trees signed Dania',
  },
  {
    key: 'photo_29',
    cleanName: 'mountain-village-cottages-watercolor.jpg',
    source: 'photo_29.jpg',
    alt: 'Framed watercolor painting of hillside cottages and mountain stairway signed Dania',
  },
  {
    key: 'photo_30',
    cleanName: 'whirling-dervish-acrylic-canvas.jpg',
    source: 'photo_30.jpg',
    alt: 'Original hand-painted acrylic canvas of Whirling Dervish in fluid motion on vivid blue',
  },
]

// Product-to-photo mapping
// Note: Each product receives multiple photographs: primary image first, followed by gallery images
const PRODUCT_PHOTO_MAP: Record<number, string[]> = {
  // [2] Pastel Lavender & Lily Pipe Cleaner Bouquet
  2: ['photo_14', 'photo_15', 'photo_02'],

  // [3] Sunflower & Daisy Chenille Stem Arrangement
  3: ['photo_07', 'photo_08', 'photo_04'],

  // [4] Blush Pink Tulip Pipe Cleaner Bunch
  4: ['photo_11', 'photo_10', 'photo_03'],

  // [5] Deep Crimson Rose Pipe Cleaner Stems
  5: ['photo_09', 'photo_06'],

  // [6] Golden Sunset Ocean Miniature Canvas
  6: ['photo_28', 'photo_19', 'photo_20'],

  // [7] Wildflower Meadow Acrylic Stretched Canvas
  7: ['photo_25', 'photo_24'],

  // [8] Starry Twilight Whimsical Mini Canvas
  8: ['photo_18', 'photo_16'],

  // [9] Botanical Eucalyptus & Olive Canvas Study
  9: ['photo_27', 'photo_26'],

  // [10] Potted Sunflower Crochet Desk Companion
  10: ['photo_12', 'photo_13', 'photo_04'],

  // [11] Pastel Rose Stems Crochet Bouquet
  11: ['photo_09', 'photo_07'],

  // [12] Daisy Chain Hand-Crocheted Headband
  12: ['photo_01', 'photo_04'],

  // [13] Handmade Strawberry Crochet Charm Pair
  13: ['photo_06', 'photo_03'],

  // [14] Mini Pastel Tulip Chenille Desk Flowerpot
  14: ['photo_10', 'photo_11', 'photo_14'],

  // [15] Custom Name Calligraphy Keepsake Canvas
  15: ['photo_30', 'photo_24'],

  // [16] Hand-Painted Floral Wood Keepsake Box
  16: ['photo_26', 'photo_29', 'photo_27'],

  // [17] Whimsical Woodland Animal Pipe Cleaner Figurine
  17: ['photo_05', 'photo_06', 'photo_03'],
}

async function main() {
  console.log('--- Starting Media Upload & Product Gallery Assignment ---')
  const payload = await getPayload({ config: configPromise })

  const stagingDir = path.resolve(process.cwd(), 'scripts/staged_media')
  if (!fs.existsSync(stagingDir)) {
    fs.mkdirSync(stagingDir, { recursive: true })
  }

  const tempPhotosDir = path.resolve(process.cwd(), 'scripts/temp_photos')

  // Map to store uploaded media IDs: key -> mediaId
  const mediaMap: Record<string, number> = {}

  for (const def of PHOTO_DEFINITIONS) {
    const srcPath = path.join(tempPhotosDir, def.source)
    if (!fs.existsSync(srcPath)) {
      console.error(`Source file not found: ${srcPath}`)
      continue
    }

    const stagedFilePath = path.join(stagingDir, def.cleanName)
    fs.copyFileSync(srcPath, stagedFilePath)

    console.log(`Uploading ${def.cleanName} to Media collection...`)
    try {
      const mediaDoc = await payload.create({
        collection: 'media',
        filePath: stagedFilePath,
        data: {
          alt: def.alt,
          caption: def.alt,
        },
      })
      mediaMap[def.key] = mediaDoc.id as number
      console.log(`  ✓ Created media ID ${mediaDoc.id}: ${def.cleanName}`)
    } catch (err: any) {
      console.error(`  ✗ Error uploading ${def.cleanName}:`, err.message || err)
    }
  }

  console.log('\n--- Assigning Galleries to 16 Products ---')

  for (const [prodIdStr, photoKeys] of Object.entries(PRODUCT_PHOTO_MAP)) {
    const productId = parseInt(prodIdStr, 10)
    const imagesToAssign = photoKeys
      .map((k) => mediaMap[k])
      .filter(Boolean)
      .map((mediaId) => ({
        image: mediaId,
      }))

    if (imagesToAssign.length === 0) {
      console.warn(`No valid images found for product ID ${productId}`)
      continue
    }

    try {
      const updatedProduct = await payload.update({
        collection: 'products',
        id: productId,
        data: {
          images: imagesToAssign as any,
        },
      })

      console.log(
        `✓ Product [${productId}] "${updatedProduct.title}": assigned ${imagesToAssign.length} images: ${photoKeys.join(', ')}`
      )
    } catch (err: any) {
      console.error(`✗ Error updating product [${productId}]:`, err.message || err)
    }
  }

  console.log('\n--- Gallery Assignment Completed Successfully ---')
  process.exit(0)
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
