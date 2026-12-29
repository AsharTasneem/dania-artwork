import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Label shown on product cards (e.g. Featured, New Arrival, Trending, Best Seller).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from name if left empty (like WordPress).',
      },
      hooks: {
        beforeValidate: [formatSlug('name')],
      },
    },
  ],
}
