import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'public/media',
    adminThumbnail: 'thumbnail',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 600,
        height: 600,
        position: 'centre',
      },
      {
        name: 'hero',
        width: 1920,
        height: 840,
        position: 'centre',
      },
    ],
    mimeTypes: ['image/*'],
  },
  admin: {
    useAsTitle: 'alt',
    group: 'Catalog',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => isStaff(user),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Descriptive alternative text for screen readers and search engines.',
      },
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Optional editorial caption displayed beneath the image.',
      },
    },
  ],
}
