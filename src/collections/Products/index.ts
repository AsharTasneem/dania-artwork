import type { CollectionConfig } from 'payload'
import { isStaff } from '../../lib/auth-utils'
import { formatSlug } from '../../lib/format-slug'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    group: 'Catalog Engine',
    defaultColumns: ['title', 'thumbnail', 'status', 'categories', 'tags', 'price', 'inventoryType', 'sku'],
  },
  access: {
    // Drafts and archived items stay private; the storefront reads on the server
    read: ({ req: { user } }) => (isStaff(user) ? true : { status: { equals: 'published' } }),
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
        description: 'Inventory code for staff (not shown to customers). Filled in automatically (DPB-023, DPB-024...) when left empty on a new product.',
      },
      validate: async (value: unknown, { req, id }: { req: any; id?: string | number }) => {
        const sku = typeof value === 'string' ? value.trim() : ''
        if (!sku) return true
        const clash = await req.payload.find({
          collection: 'products',
          where: { and: [{ sku: { equals: sku } }, ...(id ? [{ id: { not_equals: id } }] : [])] },
          limit: 1,
          depth: 0,
          pagination: false,
          req,
        })
        return clash.docs.length ? `SKU "${sku}" is already used by "${(clash.docs[0] as any).title}". Pick another code.` : true
      },
      hooks: {
        beforeValidate: [
          async ({ value, operation, req }) => {
            if (operation !== 'create' || (typeof value === 'string' && value.trim())) return value
            const res: any = await (req.payload.db as any).drizzle.execute(
              "select coalesce(max((substring(sku from '^DPB-([0-9]+)$'))::int), 0) as n from products where sku ~ '^DPB-[0-9]+$'",
            )
            const n = Number(res?.rows?.[0]?.n ?? 0) + 1
            return 'DPB-' + String(n).padStart(3, '0')
          },
        ],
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
        description: 'Labels like Featured, New Arrival, Trending or Best Seller. The first tag shows as a badge on the product card, and homepage sections and the shop can list products by tag.',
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
      name: 'maxCustomChars',
      type: 'number',
      defaultValue: 150,
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.allowCustomNotes),
        description: 'Maximum permitted characters for custom inscription notes.',
      },
    },
    {
      name: 'thumbnail',
      type: 'ui',
      label: 'Photo',
      admin: {
        disableBulkEdit: true,
        components: { Cell: '/components/admin/ProductThumbCell#default' },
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
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
      ],
    },
  ],
}
