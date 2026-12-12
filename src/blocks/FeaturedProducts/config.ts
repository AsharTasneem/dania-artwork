import type { Block } from 'payload'

export const FeaturedProductsBlock: Block = {
  slug: 'featuredProducts',
  labels: { singular: 'Product Grid', plural: 'Product Grids' },
  fields: [
    { name: 'title', type: 'text' },
    { name: 'description', type: 'textarea' },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'latest',
      options: [
        { label: 'Latest products', value: 'latest' },
        { label: 'Products marked as featured', value: 'featured' },
        { label: 'Hand-picked products', value: 'manual' },
        { label: 'One category', value: 'category' },
      ],
    },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, admin: { condition: (_, s) => s?.source === 'manual' } },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { condition: (_, s) => s?.source === 'category' } },
    { name: 'limit', type: 'number', defaultValue: 8, min: 1, max: 24 },
  ],
}
