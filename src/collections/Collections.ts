import type { CollectionConfig } from 'payload'
import { formatSlug } from '../lib/format-slug'

export const Collections: CollectionConfig = {
  slug: 'collections',
  admin: {
    useAsTitle: 'title',
    group: 'Merchandising',
    defaultColumns: ['title', 'slug', 'collectionMode', 'isActive', 'displayOrder'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Collection name (e.g. Hot Offers, Best Sellers, Summer Collection, Under PKR 2,000).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from title if left empty (like WordPress). URL segment (/collections/[slug]).',
      },
      hooks: {
        beforeValidate: [formatSlug('title')],
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Curatorial statement or campaign description.',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Square image for homepage promotional tiles.',
      },
    },
    {
      name: 'banner',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Wide banner for the collection landing page.',
      },
    },
    {
      name: 'collectionMode',
      type: 'select',
      required: true,
      defaultValue: 'manual',
      options: [
        { label: 'Manual Curation (Select & drag-and-drop order)', value: 'manual' },
        { label: 'Rule-Based Dynamic (Auto-populated by criteria)', value: 'rule_based' },
      ],
      admin: {
        description: 'Governs how products are grouped into this collection.',
      },
    },
    {
      name: 'manualProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      admin: {
        description: 'Manually select and drag products to define exact display order.',
        condition: (data, siblingData) => siblingData?.collectionMode === 'manual',
      },
    },
    {
      name: 'ruleConfig',
      type: 'group',
      admin: {
        condition: (data, siblingData) => siblingData?.collectionMode === 'rule_based',
        description: 'Automated rules for dynamic collection execution.',
      },
      fields: [
        {
          name: 'matchType',
          type: 'select',
          defaultValue: 'all',
          options: [
            { label: 'Match ALL rules (AND)', value: 'all' },
            { label: 'Match ANY rule (OR)', value: 'any' },
          ],
        },
        {
          name: 'rules',
          type: 'array',
          fields: [
            {
              name: 'field',
              type: 'select',
              required: true,
              options: [
                { label: 'Active Sale Price (Discounts)', value: 'salePrice' },
                { label: 'Featured Product Flag', value: 'isFeatured' },
                { label: 'New Arrival Flag', value: 'isNewArrival' },
                { label: 'Total Sales Count (Best Sellers)', value: 'totalSales' },
                { label: 'Regular Price (Price Thresholds)', value: 'price' },
              ],
            },
            {
              name: 'operator',
              type: 'select',
              required: true,
              options: [
                { label: 'Equals', value: 'equals' },
                { label: 'Greater Than', value: 'greater_than' },
                { label: 'Less Than', value: 'less_than' },
              ],
            },
            {
              name: 'value',
              type: 'text',
              admin: {
                description: 'Operand value (e.g. 0 for salePrice, 2000 for price, 1 for totalSales).',
              },
            },
          ],
        },
        {
          name: 'sortBy',
          type: 'select',
          defaultValue: 'createdAt_desc',
          options: [
            { label: 'Total Verified Sales (High to Low)', value: 'totalSales_desc' },
            { label: 'Price (Low to High)', value: 'price_asc' },
            { label: 'Price (High to Low)', value: 'price_desc' },
            { label: 'Date Added (Newest First)', value: 'createdAt_desc' },
          ],
        },
        {
          name: 'limit',
          type: 'number',
          defaultValue: 12,
          admin: {
            description: 'Maximum number of products displayed in this dynamic collection.',
          },
        },
      ],
    },
    {
      name: 'startsAt',
      type: 'date',
      admin: {
        description: 'Optional scheduled release date and time.',
      },
    },
    {
      name: 'expiresAt',
      type: 'date',
      admin: {
        description: 'Optional expiration timestamp for limited-time flash sales.',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Instant visibility toggle for this collection.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Sort order on the /collections directory.',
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
