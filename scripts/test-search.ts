import { getPayload } from 'payload'
import configPromise from '../src/payload.config'

async function testSearch() {
  const payload = await getPayload({ config: configPromise })

  const queries = ['sunflower', 'Sunflower', 'rose', 'Rose', 'canvas', 'mini', '']
  for (const q of queries) {
    const res = await payload.find({
      collection: 'products',
      where: q
        ? {
            or: [
              { title: { like: q } },
              { slug: { like: q } },
              { shortDescription: { like: q } },
            ],
          }
        : {},
      limit: 5,
      depth: 1,
    })
    console.log(`Query "${q}": found ${res.totalDocs} products`)
    res.docs.forEach((doc: any) => {
      console.log(`  - [ID ${doc.id}] ${doc.title} (${doc.slug}) - Rs. ${doc.price}`)
    })
  }

  process.exit(0)
}

testSearch().catch(err => {
  console.error(err)
  process.exit(1)
})
