import type { CollectionConfig } from 'payload'
import { isStaff } from '../../lib/auth-utils'
import { revalidateProduct } from './hooks/revalidateProduct'
import { formatSlug } from '../../lib/format-slug'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    group: 'Catalog Engine',
    defaultColumns: ['title', 'sku', 'productType', 'price', 'inventoryType', 'status'],
  },
  access: {
    // Drafts and archived items stay private; the storefront reads on the server
    read: ({ req: { user } }) => (isStaff(user) ? true : { status: { equals: 'published' } }),
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  hooks: {
    afterChange: [revalidateProduct],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Product name (e.g. Pastel Meadow Crochet Cardigan, Sunset Canvas Painting).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from title if left empty (like WordPress). Path segment (/products/[slug]).',
      },
      hooks: {
        beforeValidate: [formatSlug('title')],
      },
    },
    {
      name: 'sku',
      type: 'text',
      index: true,
      admin: {
        description: 'Optional unique inventory code (e.g. ART-PNT-001). Leave blank if not using SKUs.',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft (Hidden from Storefront)', value: 'draft' },
        { label: 'Published (Live on Storefront)', value: 'published' },
        { label: 'Archived (Retired, preserves order integrity)', value: 'archived' },
      ],
    },
    {
      name: 'productType',
      type: 'relationship',
      relationTo: 'product-types',
      admin: {
        description: 'Craft discipline. Governs applicable specifications and landing page routing.',
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        description: 'Assigned categories for catalog browsing and navigation.',
      },
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      admin: {
        description: 'Keywords for search discovery.',
      },
    },
    {
      name: 'price',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Regular selling price in store currency.',
      },
    },
    {
      name: 'salePrice',
      type: 'number',
      admin: {
        description: 'Discounted promotional price. Must be lower than regular price.',
      },
    },
    {
      name: 'costPrice',
      type: 'number',
      access: {
        read: ({ req: { user } }) => isStaff(user),
      },
      admin: {
        description: 'Internal craft materials cost for studio accounting (hidden from public).',
      },
    },
    {
      name: 'inventoryType',
      type: 'radio',
      required: true,
      defaultValue: 'ready_to_ship',
      options: [
        { label: 'Ready to Ship (Physical in-stock item; strictly decrements stock)', value: 'ready_to_ship' },
        { label: 'Made to Order (Crafted upon payment; lead time communicated)', value: 'made_to_order' },
      ],
    },
    {
      name: 'stockQuantity',
      type: 'number',
      defaultValue: 1,
      admin: {
        condition: (data, siblingData) => siblingData?.inventoryType === 'ready_to_ship',
        description: 'Number of units physically available for immediate dispatch.',
      },
    },
    {
      type: 'row',
      admin: {
        condition: (data, siblingData) => siblingData?.inventoryType === 'made_to_order',
      },
      fields: [
        {
          name: 'prepTimeMinDays',
          type: 'number',
          defaultValue: 3,
          admin: {
            description: 'Minimum crafting business days.',
          },
        },
        {
          name: 'prepTimeMaxDays',
          type: 'number',
          defaultValue: 7,
          admin: {
            description: 'Maximum crafting business days.',
          },
        },
      ],
    },
    {
      name: 'allowCustomNotes',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Allow customers to provide personal text inscriptions or color preferences.',
      },
    },
    {
      name: 'customNotesPrompt',
      type: 'text',
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.allowCustomNotes),
        description: 'Prompt placeholder displayed to the customer on the product page.',
      },
    },
    {
      name: 'allowRefUpload',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Allow customer to upload a reference photograph during custom order.',
      },
    },
    {
      name: 'maxCustomChars',
      type: 'number',
      defaultValue: 150,
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.allowCustomNotes),
        description: 'Maximum permitted characters for custom inscription notes.',
      },
    },
    {
      name: 'images',
      type: 'array',
      admin: {
        description: 'Product photography gallery. First image serves as primary card thumbnail.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    { name: 'cardSubtitle', type: 'text', admin: { description: 'Small line under the name on product cards (e.g. size).' } },
    { name: 'details', type: 'textarea', admin: { description: 'Product page "Details" panel. One point per line.' } },
    { name: 'care', type: 'textarea', admin: { description: 'Product page "Care" panel. One point per line.' } },
    {
      name: 'shortDescription',
      type: 'textarea',
      admin: {
        description: 'Brief artisanal summary displayed on product cards and quick-view modals.',
      },
    },
    {
      name: 'description',
      type: 'richText',
      admin: {
        description: 'Full product storytelling, materials, care guides, and artisanal dimensions.',
      },
    },
    {
      name: 'dynamicAttributes',
      type: 'json',
      admin: {
        description: 'Structured JSONB array of craft specifications matching the assigned Product Type.',
      },
    },
    {
      name: 'hasVariants',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Enable if this item has multiple options (e.g. Colors, Sizes, Frames).',
      },
    },
    {
      name: 'variants',
      type: 'relationship',
      relationTo: 'product-variants',
      hasMany: true,
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.hasVariants),
        description: 'Assigned variations for this item.',
      },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Highlight this item in featured showcases on the homepage.',
      },
    },
    {
      name: 'isNewArrival',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Displays the "New" badge on product cards.',
      },
    },
    {
      name: 'totalSales',
      type: 'number',
      defaultValue: 0,
      access: {
        update: () => false, // Read-only; updated via order webhook hook
      },
      admin: {
        description: 'Total verified units sold (used for automated Best Sellers collection).',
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
