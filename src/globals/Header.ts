import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & Brand Assets',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'brandName',
      type: 'text',
      required: true,
      defaultValue: 'Dania Artwork & Handmade Crafts',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Botanical vector or high-resolution store logo.',
      },
    },
    {
      name: 'showAnnouncement',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Toggle display of the top announcement bar.',
      },
    },
  ],
}
