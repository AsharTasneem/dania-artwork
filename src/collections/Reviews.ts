import type { CollectionConfig } from 'payload'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
    group: 'Merchandising',
    defaultColumns: ['product', 'customerName', 'rating', 'status', 'createdAt'],
  },
  access: {
    read: () => true,
    create: () => true, // Submitted by customer
    update: ({ req: { user } }) => Boolean(user), // Moderated by admin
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
    },
    {
      name: 'comment',
      type: 'textarea',
      required: true,
    },
    {
      name: 'isVerifiedPurchase',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pending Moderation', value: 'pending' },
        { label: 'Approved & Visible', value: 'approved' },
        { label: 'Rejected', value: 'rejected' },
      ],
    },
  ],
}
