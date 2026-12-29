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
        { label: 'Products with a tag', value: 'tag' },
        { label: 'Hand-picked products', value: 'manual' },
        { label: 'One category', value: 'category' },
      ],
    },
    { name: 'tag', type: 'relationship', relationTo: 'tags', admin: { condition: (_, s) => s?.source === 'tag' } },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, admin: { condition: (_, s) => s?.source === 'manual' } },
    { name: 'category', type: 'relationship', relationTo: 'categories', admin: { condition: (_, s) => s?.source === 'category' } },
    { name: 'limit', type: 'number', defaultValue: 8, min: 1, max: 24 },
  ],
}
