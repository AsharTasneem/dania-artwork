import { getPayload } from 'payload'
import configPromise from '../src/payload.config'

async function cleanNavInCms() {
  console.log('=== Cleaning navigation global in Payload CMS ===')
  const payload = await getPayload({ config: configPromise })

  const items = [
    { label: 'SALE', url: '/collections/sale', badgeText: 'HOT', linkType: 'custom' as const },
    { label: 'SHOP', url: '/shop', linkType: 'custom' as const },
    { label: 'OUR STORY', url: '/about', linkType: 'custom' as const },
    { label: 'CUSTOMERS', url: '/collections/trending', linkType: 'custom' as const },
    { label: 'BLOG', url: '/workshop-story', linkType: 'custom' as const },
  ]

  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items,
    },
  })

  console.log('Successfully updated navigation global in CMS with clean items!')
  process.exit(0)
}

cleanNavInCms().catch(err => {
  console.error(err)
  process.exit(1)
})
