import type { Block } from 'payload'
import { createLinkFields } from '../../fields/link'

export const CategoryQuadGridBlock: Block = {
  slug: 'categoryQuadGrid',
  labels: { singular: 'Category Quad Grid (2x2)', plural: 'Category Quad Grids' },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Section Heading',
      admin: {
        description: 'Main editorial heading for the section (e.g. "Handmade Collections").',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Section Subtitle / Kicker',
      admin: {
        description: 'Artisanal kicker above the heading (e.g. "Explore by craft").',
      },
    },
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
            description: 'Optional pill text override (e.g. "Pipe cleaner bouquets", "Canvas paintings").',
          },
        },
        ...createLinkFields({ enumName: 'enum_cat_quad_link_type' }),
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
