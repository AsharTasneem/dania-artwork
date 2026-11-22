import type { GlobalConfig } from 'payload'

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
      admin: {
        description: 'Top-level navigation items matching reference asset (Sale, Shop, Our Story, Customers, Blog, etc.).',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description: 'Menu link text (e.g. "SALE", "SHOP", "OUR STORY").',
          },
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          admin: {
            description: 'Link destination URL (e.g. "/shop", "/collections/sale", "/about").',
          },
        },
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
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
