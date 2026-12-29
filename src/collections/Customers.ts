import type { CollectionConfig } from 'payload'
import { isStaff, isCustomer } from '../lib/auth-utils'

export const Customers: CollectionConfig = {
  slug: 'customers',
  auth: {
    // The login cookie is only sent over https in production and never on cross-site requests
    cookies: { secure: process.env.NODE_ENV === 'production', sameSite: 'Lax' },
  },
  admin: {
    useAsTitle: 'email',
    group: 'E-Commerce',
    defaultColumns: ['fullName', 'email', 'phone', 'createdAt'],
  },
  access: {
    // Staff see everyone; a customer sees only their own account
    read: ({ req: { user } }) => (isStaff(user) ? true : isCustomer(user) ? { id: { equals: user!.id } } : false),
    create: ({ req: { user } }) => isStaff(user), // no sign-up page exists yet; open registration would only collect spam accounts
    update: ({ req: { user } }) => (isStaff(user) ? true : isCustomer(user) ? { id: { equals: user!.id } } : false),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'addresses',
      type: 'array',
      fields: [
        { name: 'street', type: 'text', required: true },
        { name: 'apartment', type: 'text' },
        { name: 'city', type: 'text', required: true },
        { name: 'province', type: 'text', required: true },
        { name: 'postalCode', type: 'text', required: true },
        { name: 'country', type: 'text', required: true, defaultValue: 'Pakistan' },
        { name: 'isDefault', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'wishlist',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
  ],
}
