import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'

export const AttributeGroups: CollectionConfig = {
  slug: 'attribute-groups',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'displayOrder'],
  },
  access: {
    read: () => true,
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
        description: 'e.g. Canvas & Framing Specifications, Yarn & Material Details',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from name if left empty (like WordPress).',
      },
      hooks: {
        beforeValidate: [formatSlug('name')],
      },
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
