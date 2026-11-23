import type { Field } from 'payload'

export const createLinkFields = (options?: { enumName?: string; defaultLabel?: string }): Field[] => [
  {
    name: 'label',
    type: 'text',
    defaultValue: options?.defaultLabel ?? '',
    admin: {
      description: 'Display label for the link or CTA button.',
    },
  },
  {
    name: 'linkType',
    type: 'radio',
    defaultValue: 'internal',
    ...(options?.enumName ? { enumName: options.enumName } : {}),
    options: [
      { label: 'Internal Page / Catalog (Select from CMS)', value: 'internal' },
      { label: 'Custom / External URL (Complete URL)', value: 'custom' },
    ],
    admin: {
      layout: 'horizontal',
      description: 'Choose whether this links to an internal store item or an external web address.',
    },
  },
  {
    name: 'internalDoc',
    type: 'relationship',
    relationTo: ['pages', 'categories', 'collections', 'product-types', 'products'],
    admin: {
      condition: (data, siblingData) => siblingData?.linkType === 'internal',
      description: 'Select any internal page, category, collection, product type, or product.',
    },
  },
  {
    name: 'url',
    type: 'text',
    admin: {
      condition: (data, siblingData) => siblingData?.linkType === 'custom',
      description: 'Enter complete URL (e.g. https://www.instagram.com/daniaspaintbrush or https://...)',
    },
  },
  {
    name: 'newTab',
    type: 'checkbox',
    defaultValue: false,
    admin: {
      description: 'Open link in a new browser tab',
    },
  },
]

export const linkFields: Field[] = createLinkFields()

