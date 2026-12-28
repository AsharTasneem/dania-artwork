import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'author',
    group: 'Content & Editorial',
    defaultColumns: ['author', 'authorTitle', 'rating'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Customer review or press endorsement quote.',
      },
    },
    {
      name: 'author',
      type: 'text',
      required: true,
      admin: {
        description: 'Customer or collector name (e.g. "Ayesha K.").',
      },
    },
    {
      name: 'authorTitle',
      type: 'text',
      defaultValue: 'Verified Collector',
      admin: {
        description: 'Sub-label (e.g. "Verified Collector", "Custom Commission Client").',
      },
    },
    {
      name: 'rating',
      type: 'number',
      defaultValue: 5,
      min: 1,
      max: 5,
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
