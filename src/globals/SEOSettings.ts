import type { GlobalConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

export const SEOSettings: GlobalConfig = {
  slug: 'seo-settings',
  label: 'Global SEO Defaults',
  admin: {
    group: 'System',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => isStaff(user),
  },
  fields: [
    {
      name: 'defaultMetaTitle',
      type: 'text',
      required: true,
      defaultValue: 'Dania Artwork | Handmade Paintings, Crochet & Artisanal Crafts',
    },
    {
      name: 'defaultMetaDescription',
      type: 'textarea',
      required: true,
      defaultValue: 'Discover bespoke handmade paintings, delicate crochet wearables, pipe cleaner floral bouquets, and personalized artisanal gifts handcrafted by Dania.',
    },
    {
      name: 'defaultOGImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Fallback image used when sharing store links on WhatsApp, Facebook, or Pinterest.',
      },
    },
    {
      name: 'siteFavicon',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
