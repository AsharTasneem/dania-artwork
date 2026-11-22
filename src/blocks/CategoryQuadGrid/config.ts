import type { Block } from 'payload'

export const CategoryQuadGridBlock: Block = {
  slug: 'categoryQuadGrid',
  labels: { singular: 'Category Quad Grid (2x2)', plural: 'Category Quad Grids' },
  fields: [
    {
      name: 'categories',
      type: 'array',
      required: true,
      minRows: 4,
      maxRows: 4,
      admin: {
        description: 'Exact 4 category tiles corresponding to the 2x2 quad grid in the reference design.',
      },
      fields: [
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'categories',
          required: true,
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
