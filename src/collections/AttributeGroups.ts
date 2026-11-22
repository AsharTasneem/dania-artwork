import type { CollectionConfig } from 'payload'

export const AttributeGroups: CollectionConfig = {
  slug: 'attribute-groups',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'displayOrder'],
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
        description: 'e.g. Canvas & Framing Specifications, Yarn & Material Details',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Internal explanation of this attribute grouping.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Order of display on the Product Details page.',
      },
    },
  ],
}
