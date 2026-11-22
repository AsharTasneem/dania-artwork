import type { GlobalConfig } from 'payload'
import { linkFields } from '../fields/link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Header Navigation Menu',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      label: 'Main Navigation Menu',
      admin: {
        description: 'Primary navigation links (e.g. Sale, Shop, Our Story, Customers, Blog).',
      },
      fields: [
        ...linkFields,
        {
          name: 'badgeText',
          type: 'text',
          admin: {
            description: 'Optional pill badge (e.g. "HOT", "NEW").',
          },
        },
        {
          name: 'children',
          type: 'array',
          admin: {
            description: 'Optional nested dropdown links.',
          },
          fields: linkFields,
        },
      ],
    },
  ],
}
