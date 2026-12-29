import type { CollectionConfig } from 'payload'
import { isStaff, isCustomer } from '../../lib/auth-utils'
import { updateProductSalesTotals } from './hooks/updateProductSalesTotals'
import { restockOnCancel } from './hooks/restockOnCancel'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'orderNumber',
    group: 'E-Commerce',
    defaultColumns: ['orderNumber', 'status', 'paymentStatus', 'totalAmount', 'createdAt'],
  },
  access: {
    // Staff see every order; a signed-in customer sees only their own
    read: ({ req: { user } }) => (isStaff(user) ? true : isCustomer(user) ? { customer: { equals: user!.id } } : false),
    create: ({ req: { user } }) => isStaff(user), // checkout creates orders on the server (/api/checkout/create-order)
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  hooks: {
    afterChange: [updateProductSalesTotals, restockOnCancel],
  },
  fields: [
    {
      name: 'orderNumber',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description: 'Formatted tracking order identifier (e.g. DAN-2026-1042).',
      },
    },
    {
      name: 'accessToken',
      type: 'text',
      unique: true,
      index: true,
      access: { read: ({ req: { user } }) => isStaff(user), update: () => false },
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Random key in the confirmation page link. Whoever has the link can view this order.',
      },
    },
    {
      name: 'customer',
      type: 'relationship',
      relationTo: 'customers',
      admin: {
        description: 'Linked customer account if logged in.',
      },
    },
    {
      name: 'guestInfo',
      type: 'group',
      admin: {
        description: 'Contact details if placed as guest checkout.',
      },
      fields: [
        { name: 'fullName', type: 'text' },
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
      ],
    },
    {
      name: 'shippingAddress',
      type: 'group',
      required: true,
      fields: [
        { name: 'street', type: 'text', required: true },
        { name: 'apartment', type: 'text' },
        { name: 'city', type: 'text', required: true },
        { name: 'province', type: 'text', required: true },
        { name: 'postalCode', type: 'text', required: true },
        { name: 'country', type: 'text', required: true, defaultValue: 'Pakistan' },
      ],
    },
    {
      name: 'shippingMethod',
      type: 'select',
      defaultValue: 'standard',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Express', value: 'express' },
      ],
      admin: { description: 'Delivery speed chosen at checkout.' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending_payment',
      options: [
        { label: 'Pending Payment', value: 'pending_payment' },
        { label: 'In Crafting Queue (Paid, Queued)', value: 'in_crafting_queue' },
        { label: 'Artisan Crafting (In Workshop)', value: 'artisan_crafting' },
        { label: 'Ready to Ship (Crafted & Packaged)', value: 'ready_to_ship' },
        { label: 'Dispatched (With Courier)', value: 'dispatched' },
        { label: 'Delivered (Received by Customer)', value: 'delivered' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Refunded', value: 'refunded' },
      ],
    },
    {
      name: 'paymentStatus',
      type: 'select',
      required: true,
      defaultValue: 'unpaid',
      options: [
        { label: 'Unpaid', value: 'unpaid' },
        { label: 'Paid', value: 'paid' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Failed', value: 'failed' },
      ],
    },
    {
      name: 'paymentMethod',
      type: 'select',
      required: true,
      options: [
        { label: 'Safepay (Debit / Credit Cards & Wallets)', value: 'safepay' },
        { label: 'Cash on Delivery (COD)', value: 'cod' },
        { label: 'Direct Bank Transfer (Raast / IBFT)', value: 'bank_transfer' },
        { label: 'Stripe / International Card', value: 'stripe' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'subtotal', type: 'number', required: true },
        { name: 'shippingFee', type: 'number', required: true, defaultValue: 0 },
        { name: 'discountTotal', type: 'number', defaultValue: 0 },
        { name: 'totalAmount', type: 'number', required: true },
      ],
    },
    {
      name: 'appliedDiscountCode',
      type: 'text',
      admin: {
        description: 'Coupon code used on this order.',
      },
    },
    {
      name: 'trackingNumber',
      type: 'text',
      admin: {
        description: 'Courier tracking barcode/reference code.',
      },
    },
    {
      name: 'courierName',
      type: 'text',
      admin: {
        description: 'e.g. TCS, Trax, Leopards, DHL.',
      },
    },
    {
      name: 'customerNotes',
      type: 'textarea',
      admin: {
        description: 'Special instructions provided by customer at checkout.',
      },
    },
    {
      name: 'whatsappUpdates',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'The customer asked for progress updates and courier tracking on WhatsApp.' },
    },
    {
      name: 'internalWorkshopNotes',
      type: 'textarea',
      access: { read: ({ req: { user } }) => isStaff(user) },
      admin: {
        description: 'Private studio/workshop notes (e.g. frame varnish choice, yarn batch).',
      },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      admin: {
        description: 'Snapshot of purchased line items preserved at moment of sale.',
      },
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
        },
        {
          name: 'variant',
          type: 'relationship',
          relationTo: 'product-variants',
          admin: { description: 'Option the customer picked, if the product has variants.' },
        },
        {
          name: 'variantTitleSnapshot',
          type: 'text',
        },
        {
          name: 'productTitleSnapshot',
          type: 'text',
          required: true,
        },
        {
          name: 'unitPriceSnapshot',
          type: 'number',
          required: true,
        },
        {
          name: 'quantity',
          type: 'number',
          required: true,
          defaultValue: 1,
        },
        {
          name: 'inventoryTypeSnapshot',
          type: 'select',
          options: [
            { label: 'Ready to Ship', value: 'ready_to_ship' },
            { label: 'Made to Order', value: 'made_to_order' },
          ],
        },
        {
          name: 'customNotes',
          type: 'textarea',
          admin: {
            description: 'Personal inscription or custom instructions.',
          },
        },
        {
          name: 'referenceImages',
          type: 'array',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },
  ],
}
