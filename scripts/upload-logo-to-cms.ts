import { getPayload } from 'payload'
import configPromise from '../src/payload.config'
import path from 'path'
import fs from 'fs'

async function uploadLogoToCms() {
  console.log('=== Uploading Dania Logo to Payload CMS ===')
  const payload = await getPayload({ config: configPromise })

  const filePath = path.resolve('public/images/dania-logo.svg')
  if (!fs.existsSync(filePath)) {
    throw new Error('SVG logo file not found at: ' + filePath)
  }

  // Create media document
  const mediaDoc = await payload.create({
    collection: 'media',
    data: {
      alt: "Dania's Paint Brush Logo",
      caption: 'Official brand watercolor palette and paintbrushes logo',
    },
    filePath,
  })

  console.log('Created media doc id:', mediaDoc.id, 'url:', mediaDoc.url)

  // Update header global
  await payload.updateGlobal({
    slug: 'header',
    data: {
      brandName: "Dania's Paint Brush",
      logo: mediaDoc.id,
      showAnnouncement: true,
    },
  })

  console.log('Updated Header Global with logo relation!')
  process.exit(0)
}

uploadLogoToCms().catch((err) => {
  console.error('Error uploading logo:', err)
  process.exit(1)
})
