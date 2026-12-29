import type { Block } from 'payload'
import { createLinkFields } from '../../fields/link'

export const ProductShowcaseBlock: Block = {
  slug: 'productShowcase',
  labels: { singular: 'Product Showcase Grid', plural: 'Product Showcases' },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Section title in sentence case (e.g. "Most popular products").',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Optional artisanal tagline above or below title.',
      },
    },
    {
      name: 'queryMode',
      type: 'select',
      enumName: 'prod_showcase_query_mode',
      defaultValue: 'latest',
      options: [
        { label: 'Products with a tag', value: 'tag' },
        { label: 'Latest products', value: 'latest' },
        { label: 'Specific Category Products', value: 'by_category' },
        { label: 'Manual Selection (Specific Products)', value: 'manual' },
      ],
    },
    {
      name: 'selectedTag',
      type: 'relationship',
      relationTo: 'tags',
      admin: {
        condition: (data, siblingData) => siblingData?.queryMode === 'tag',
      },
    },
    {
      name: 'selectedCategory',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        condition: (data, siblingData) => siblingData?.queryMode === 'by_category',
      },
    },
    {
      name: 'manualProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      admin: {
        condition: (data, siblingData) => siblingData?.queryMode === 'manual',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 8,
      admin: {
        description: 'Items displayed (8 items creates the 4-column x 2-row layout of reference asset).',
      },
    },
    ...createLinkFields({ enumName: 'enum_prod_showcase_link_type' }),
  ],
}
