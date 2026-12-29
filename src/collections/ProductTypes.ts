import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'

export const ProductTypes: CollectionConfig = {
  slug: 'product-types',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'isActive', 'displayOrder'],
  },
  access: {
    read: ({ req: { user } }) => (isStaff(user) ? true : { isActive: { equals: true } }),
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
        description: 'Craft discipline name (e.g. Canvas Paintings, Crochet Items, Pipe Cleaner Crafts, Resin Art).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from name if left empty (like WordPress). URL path segment (/types/[slug]).',
      },
      hooks: {
        beforeValidate: [formatSlug('name')],
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Artisanal overview and craft technique background story.',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional visual representation for navigation mega-menus and category grids.',
      },
    },
    {
      name: 'bannerImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Header hero banner for the craft type landing page.',
      },
    },
    {
      name: 'attributeGroups',
      type: 'relationship',
      relationTo: 'attribute-groups',
      hasMany: true,
      admin: {
        description: 'Which attribute groups apply to this craft type (e.g. Framing Specs for Paintings).',
      },
    },
    {
      name: 'associatedCategories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        description: 'Recommended categories for products created under this craft type.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Sorting priority in navigation bars and filter dropdowns.',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Toggle to publish or temporarily hide this craft type across the storefront.',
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
