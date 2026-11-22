import type { CollectionConfig } from 'payload'

export const ShippingMethods: CollectionConfig = {
  slug: 'shipping-methods',
  admin: {
    useAsTitle: 'name',
    group: 'E-Commerce',
    defaultColumns: ['name', 'baseFee', 'freeShippingThreshold', 'isActive'],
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
        description: 'e.g. Standard Courier (Pakistan), Express Courier (Major Cities), International DHL.',
      },
    },
    {
      name: 'baseFee',
      type: 'number',
      required: true,
      defaultValue: 250,
      admin: {
        description: 'Fixed shipping fee charged at checkout.',
      },
    },
    {
      name: 'freeShippingThreshold',
      type: 'number',
      admin: {
        description: 'Order subtotal required for free shipping (leave blank if not offered).',
      },
    },
    {
      name: 'estimatedDays',
      type: 'text',
      defaultValue: '3 - 5 business days',
      admin: {
        description: 'Delivery timeframe communicated to customers.',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
