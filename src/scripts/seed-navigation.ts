import { getPayload } from 'payload'
import configPromise from '../payload.config'

async function seedNav() {
  const payload = await getPayload({ config: configPromise })
  console.log('Updating navigation global in Payload CMS...')
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'SALE', url: '/collections/sale', badgeText: 'HOT' },
        { label: 'SHOP', url: '/shop' },
        { label: 'OUR STORY', url: '/about' },
        { label: 'CUSTOMERS', url: '/collections/trending' },
        { label: 'BLOG', url: '/workshop-story' },
      ],
    },
  })
  console.log('Navigation successfully saved to CMS database!')
  process.exit(0)
}

seedNav().catch((err) => {
  console.error('Error seeding nav:', err)
  process.exit(1)
})
