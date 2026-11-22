import type { Block } from 'payload'

export const CategoryQuadGridBlock: Block = {
  slug: 'categoryQuadGrid',
  labels: { singular: 'Category Quad Grid (2x2)', plural: 'Category Quad Grids' },
  fields: [
    {
      name: 'categories',
      type: 'array',
      admin: {
        description: 'Category tiles corresponding to the quad grid in the reference design.',
      },
      fields: [
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'categories',
        },
        {
          name: 'labelOverride',
          type: 'text',
          admin: {
            description: 'Optional pill text override (e.g. "THROWS + PILLOWS", "HOME DECOR").',
          },
        },
        {
          name: 'customImage',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Optional custom lifestyle image override if different from category default thumbnail.',
          },
        },
      ],
    },
  ],
}
