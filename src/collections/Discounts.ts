import type { CollectionConfig } from 'payload'
import { isStaff, isCustomer } from '../lib/auth-utils'

export const Discounts: CollectionConfig = {
  slug: 'discounts',
  admin: {
    useAsTitle: 'code',
    group: 'Merchandising',
    defaultColumns: ['code', 'type', 'value', 'isActive', 'redemptionCount'],
  },
  access: {
    read: ({ req: { user } }) => isStaff(user), // checkout reads coupons on the server
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'code',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      // Customers can type it in any case; the site always compares upper case
      hooks: { beforeValidate: [({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value)] },
      admin: {
        description: 'Uppercase coupon code (e.g. WELCOME10, SUMMERDROP, EID2026).',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'percentage',
      options: [
        { label: 'Percentage Discount (e.g. 15% OFF)', value: 'percentage' },
        { label: 'Fixed Amount Discount (e.g. 500 PKR OFF)', value: 'fixed' },
      ],
    },
    {
      name: 'value',
      type: 'number',
      required: true,
      admin: {
        description: 'Discount percentage or fixed currency amount.',
      },
    },
    {
      name: 'minOrderValue',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Minimum subtotal required to apply this coupon.',
      },
    },
    {
      name: 'maxRedemptions',
      type: 'number',
      admin: {
        description: 'Total allowed uses before coupon expires (leave blank for unlimited).',
      },
    },
    {
      name: 'redemptionCount',
      type: 'number',
      defaultValue: 0,
      access: {
        update: () => false,
      },
    },
    {
      name: 'validFrom',
      type: 'date',
    },
    {
      name: 'validUntil',
      type: 'date',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
