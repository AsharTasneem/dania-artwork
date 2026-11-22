import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer Layout (4 Columns)',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'columnOne',
      type: 'group',
      label: 'Column 1: Brand & Contact',
      fields: [
        { name: 'studioName', type: 'text', defaultValue: 'soul & lane / Dania Artwork' },
        { name: 'supportPhone', type: 'text', defaultValue: '+92 300 1234567' },
        { name: 'supportEmail', type: 'email', defaultValue: 'support@daniaartwork.com' },
      ],
    },
    {
      name: 'columnTwo',
      type: 'group',
      label: 'Column 2: Store Links',
      fields: [
        { name: 'columnTitle', type: 'text', defaultValue: 'SOUL & LANE' },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'columnThree',
      type: 'group',
      label: 'Column 3: Customer Service',
      fields: [
        { name: 'columnTitle', type: 'text', defaultValue: 'CUSTOMER SERVICE' },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'columnFour',
      type: 'group',
      label: 'Column 4: Social Community',
      fields: [
        { name: 'columnTitle', type: 'text', defaultValue: 'SOCIAL' },
        { name: 'instagramUrl', type: 'text', defaultValue: 'https://instagram.com/daniaartwork' },
        { name: 'pinterestUrl', type: 'text', defaultValue: 'https://pinterest.com/daniaartwork' },
        { name: 'facebookUrl', type: 'text', defaultValue: 'https://facebook.com/daniaartwork' },
        { name: 'youtubeUrl', type: 'text', defaultValue: 'https://youtube.com/@daniaartwork' },
      ],
    },
    {
      name: 'copyrightText',
      type: 'text',
      defaultValue: '© 2026 Dania Artwork & Handmade Crafts. All rights reserved.',
    },
  ],
}
