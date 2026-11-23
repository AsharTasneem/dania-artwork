import type { GlobalConfig } from 'payload'
import { linkFields } from '../fields/link'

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
      defaultValue: 'Free shipping nationwide on orders over Rs. 3,500 | Handcrafted with love',
    },
    ...linkFields,
    {
      name: 'linkUrl',
      type: 'text',
      admin: {
        hidden: true,
      },
    },
    {
      name: 'backgroundColor',
      type: 'text',
      defaultValue: 'var(--color-primary)',
      admin: {
        description: 'CSS color or variable (e.g. var(--color-primary) or #164E74).',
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
