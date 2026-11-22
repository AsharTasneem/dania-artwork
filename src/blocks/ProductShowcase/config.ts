import type { Block } from 'payload'

export const ProductShowcaseBlock: Block = {
  slug: 'productShowcase',
  labels: { singular: 'Product Showcase Grid', plural: 'Product Showcases' },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'MOST POPULAR PRODUCTS',
      admin: {
        description: 'Tracked uppercase section title.',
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
      defaultValue: 'featured',
      options: [
        { label: 'Featured Products (Flagged in Admin)', value: 'featured' },
        { label: 'New Arrivals (Recently Added)', value: 'new_arrivals' },
        { label: 'Specific Category Products', value: 'by_category' },
        { label: 'Manual Selection (Specific Products)', value: 'manual' },
      ],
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
    {
      name: 'actionButtonLabel',
      type: 'text',
      defaultValue: 'DISCOVER ALL',
    },
    {
      name: 'actionButtonUrl',
      type: 'text',
      defaultValue: '/shop',
    },
  ],
}
