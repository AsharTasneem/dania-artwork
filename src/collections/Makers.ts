import type { CollectionConfig } from 'payload'

export const Makers: CollectionConfig = {
  slug: 'makers',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug'],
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
        description: 'Artisan name (e.g. Dania or collaborating artist).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Portrait photo of the artisan in the studio.',
      },
    },
    {
      name: 'bio',
      type: 'textarea',
      admin: {
        description: 'Artisan philosophy, craft history, and background.',
      },
    },
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'pinterest', type: 'text' },
        { name: 'youtube', type: 'text' },
      ],
    },
  ],
}
