import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'

export const ProductAttributes: CollectionConfig = {
  slug: 'product-attributes',
  admin: {
    useAsTitle: 'name',
    group: 'Catalog Engine',
    defaultColumns: ['name', 'slug', 'type', 'group', 'isRequired', 'isFilterable'],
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
        description: 'Attribute label, e.g. "Painting Medium", "Yarn Composition", "Stem Count"',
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
      name: 'group',
      type: 'relationship',
      relationTo: 'attribute-groups',
      required: true,
      admin: {
        description: 'The grouping section this specification belongs to.',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'text',
      options: [
        { label: 'Plain Text (e.g. Dimensions string, Care notes)', value: 'text' },
        { label: 'Numeric Value (e.g. Stem Count, Weight, Depth)', value: 'number' },
        { label: 'Single Select Dropdown', value: 'select' },
        { label: 'Multi-Select Checkboxes', value: 'multi_select' },
        { label: 'Boolean Toggle (Yes / No)', value: 'boolean' },
      ],
    },
    {
      name: 'unit',
      type: 'text',
      admin: {
        description: 'Optional unit of measurement (e.g. cm, grams, stems, hours).',
      },
    },
    {
      name: 'options',
      type: 'array',
      admin: {
        description: 'Available choices when type is select or multi_select.',
        condition: (data, siblingData) => ['select', 'multi_select'].includes(siblingData?.type),
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'isRequired',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Enforce that this field must be filled when authoring products of this type.',
      },
    },
    {
      name: 'showOnProductPage',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Display in the specifications table on the product details page.',
      },
    },
    {
      name: 'isFilterable',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Enable as a filter facet on the /shop catalog sidebar.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Sort order inside the specifications table.',
      },
    },
  ],
}
