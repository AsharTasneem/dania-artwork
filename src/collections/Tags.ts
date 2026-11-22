import type { CollectionConfig } from 'payload'
import { formatSlug } from '../lib/format-slug'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Tag keyword (e.g. Pastel, Floral, Gift for Mom, Miniature).',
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
