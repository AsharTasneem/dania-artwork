import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

export const ProductVariants: CollectionConfig = {
  slug: 'product-variants',
  admin: {
    useAsTitle: 'title',
    group: 'Catalog Engine',
    defaultColumns: ['title', 'sku', 'priceOverride', 'stockQuantity'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Variant descriptor (e.g. "Lavender / Large Canvas", "Pastel Pink / Small Bouquet").',
      },
    },
    {
      name: 'sku',
      type: 'text',
      unique: true,
      index: true,
    },
    {
      name: 'priceOverride',
      type: 'number',
      admin: {
        description: 'Optional price override if this variant has a different price than the parent product.',
      },
    },
    {
      name: 'stockQuantity',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Physical stock count for this specific variation.',
      },
    },
    {
      name: 'options',
      type: 'json',
      admin: {
        description: 'Array of option key-value pairs e.g. [{"attribute": "color", "value": "Lavender"}].',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Image displayed when customer selects this variant.',
      },
    },
  ],
}
