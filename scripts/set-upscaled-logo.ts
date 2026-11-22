import { getPayload } from 'payload'
import configPromise from '../src/payload.config'

async function setUpscaledLogo() {
  const payload = await getPayload({ config: configPromise })
  
  // Find the media record with Edited_1795361810250.png or create it
  const mediaList = await payload.find({
    collection: 'media',
    where: {
      filename: { contains: 'Edited_1795361810250' }
    }
  })

  let mediaId: number | string | null = null
  if (mediaList.totalDocs > 0) {
    mediaId = mediaList.docs[0].id
    console.log('Found upscaled logo Media ID:', mediaId)
  } else {
    const uploaded = await payload.create({
      collection: 'media',
      data: {
        alt: "Dania's Paintbrush Artisanal Studio Logo",
      },
      filePath: 'C:/Users/hp/Downloads/dania logo/Edited_1795361810250.png'
    })
    mediaId = uploaded.id
    console.log('Created new upscaled logo Media ID:', mediaId)
  }

  await payload.updateGlobal({
    slug: 'header',
    data: {
      brandName: "DANIA'S PAINT BRUSH",
      tagline: 'ARTISANAL STUDIO',
      logo: mediaId,
    }
  })

  console.log('Successfully set upscaled logo in Header global!')
  process.exit(0)
}

setUpscaledLogo().catch(err => {
  console.error(err)
  process.exit(1)
})
