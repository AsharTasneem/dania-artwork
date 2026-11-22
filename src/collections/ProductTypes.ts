import type { CollectionConfig } from 'payload'

export const ProductTypes: CollectionConfig = {
  slug: 'product-types',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'isActive', 'displayOrder'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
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
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'URL segment for this craft type landing page (/types/[slug]).',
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
      required: true,
      admin: {
        description: 'Primary visual representation for navigation mega-menus and category grids.',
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
