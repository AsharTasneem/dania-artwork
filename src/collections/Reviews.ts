import type { CollectionConfig } from 'payload'
import { isStaff, isCustomer } from '../lib/auth-utils'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
    group: 'Merchandising',
    defaultColumns: ['product', 'customerName', 'rating', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => (isStaff(user) ? true : { status: { equals: 'approved' } }),
    create: ({ req: { user } }) => isStaff(user), // no review form exists yet; open posting would be unlimited spam
    update: ({ req: { user } }) => isStaff(user), // Moderated by staff
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'product',
      type: 'relationship',
      relationTo: 'products',
      required: true,
    },
    {
      name: 'customerName',
      type: 'text',
      required: true,
    },
    {
      name: 'rating',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'comment',
      type: 'textarea',
      required: true,
      maxLength: 2000,
    },
    {
      name: 'isVerifiedPurchase',
      type: 'checkbox',
      defaultValue: false,
      // Public submissions cannot mark themselves verified or approved
      access: { create: ({ req: { user } }) => isStaff(user), update: ({ req: { user } }) => isStaff(user) },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      access: { create: ({ req: { user } }) => isStaff(user), update: ({ req: { user } }) => isStaff(user) },
      options: [
        { label: 'Pending Moderation', value: 'pending' },
        { label: 'Approved & Visible', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
    },
  ],
}
