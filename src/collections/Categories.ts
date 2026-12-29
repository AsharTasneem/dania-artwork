import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'parent', 'isVisible', 'displayOrder'],
  },
  access: {
    // Hidden categories stay private; the storefront reads on the server
    read: ({ req: { user } }) => (isStaff(user) ? true : { isVisible: { equals: true } }),
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        description: 'Category label (e.g. Home Decor, Wearables, Floral Bouquets, Gifts).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from name if left empty (like WordPress). URL segment (/category/[slug]).',
      },
      hooks: {
        beforeValidate: [formatSlug('name')],
      },
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        description: 'Optional parent category to build hierarchical nested trees.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Category overview copy for the category catalog page.',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional square image for the 2x2 Category Quad Grid block.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Wide banner for the category header.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Sort order in menus and listing grids.',
      },
    },
    {
      name: 'isVisible',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Toggle visibility without deleting category records.',
      },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
      ],
    },
  ],
}
