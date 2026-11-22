import type { Block } from 'payload'

export const InstagramCommunityBlock: Block = {
  slug: 'instagramCommunity',
  labels: { singular: 'Instagram Community Grid', plural: 'Instagram Community Grids' },
  fields: [
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'COMMUNITY',
      admin: {
        description: 'Tracked subhead label.',
      },
    },
    {
      name: 'headline',
      type: 'text',
      defaultValue: 'SHOP OUR INSTAGRAM @DANIAARTWORK',
      required: true,
      admin: {
        description: 'Primary uppercase community callout.',
      },
    },
    {
      name: 'instagramUrl',
      type: 'text',
      defaultValue: 'https://instagram.com/daniaartwork',
    },
    {
      name: 'photos',
      type: 'array',
      required: true,
      minRows: 5,
      maxRows: 10,
      admin: {
        description: 'Array of lifestyle customer photos (5 columns x 2 rows in reference asset).',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'postUrl',
          type: 'text',
          admin: {
            description: 'Optional link to specific Instagram post or product.',
          },
        },
      ],
    },
  ],
}
