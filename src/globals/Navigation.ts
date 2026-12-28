import type { GlobalConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { linkFields } from '../fields/link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Header Navigation Menu',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => isStaff(user),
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
          name: 'featured',
          type: 'array',
          maxRows: 2,
          admin: { description: 'Picture cards shown inside the dropdown.' },
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'title', type: 'text', required: true },
            { name: 'subtitle', type: 'text' },
            { name: 'cta', type: 'group', label: 'CTA', fields: linkFields },
          ],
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
