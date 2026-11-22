import type { GlobalConfig } from 'payload'

export const AnnouncementBar: GlobalConfig = {
  slug: 'announcement-bar',
  label: 'Top Announcement Bar',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'messageText',
      type: 'text',
      required: true,
      defaultValue: 'Free Shipping Nationwide on Orders Over Rs. 3,500 | Handcrafted with Love',
    },
    {
      name: 'linkUrl',
      type: 'text',
      admin: {
        description: 'Optional click destination (e.g. /collections/sale).',
      },
    },
    {
      name: 'backgroundColor',
      type: 'text',
      defaultValue: '#B89658',
      admin: {
        description: 'Hex background color (default is warm ochre gold #B89658).',
      },
    },
    {
      name: 'textColor',
      type: 'text',
      defaultValue: '#FFFFFF',
    },
    {
      name: 'startsAt',
      type: 'date',
    },
    {
      name: 'expiresAt',
      type: 'date',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
