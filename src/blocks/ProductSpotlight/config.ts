import type { Block } from 'payload'

export const ProductSpotlightBlock: Block = {
  slug: 'productSpotlight',
  labels: { singular: 'Product Spotlight', plural: 'Product Spotlights' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text' },
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, admin: { description: 'Up to three. Leave empty to use the product photos.' } },
    { name: 'tag', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'viewProductLabel', type: 'text', defaultValue: 'View product' },
  ],
}
