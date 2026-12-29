import type { CollectionConfig } from 'payload'
import { isAdmin, isStaff } from '../lib/auth-utils'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    // The login cookie is only sent over https in production and never on cross-site requests
    cookies: { secure: process.env.NODE_ENV === 'production', sameSite: 'Lax' },
  },
  admin: {
    useAsTitle: 'email',
    group: 'System',
    defaultColumns: ['name', 'email', 'role'],
  },
  access: {
    read: ({ req: { user } }) => isStaff(user),
    create: ({ req: { user } }) => isAdmin(user),
    update: ({ req: { user } }) => isAdmin(user),
    delete: ({ req: { user } }) => isAdmin(user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'artisan_assistant', // a new account gets the lower role unless an admin picks otherwise
      options: [
        { label: 'Administrator (Full Access)', value: 'admin' },
        { label: 'Artisan Workshop Assistant', value: 'artisan_assistant' },
      ],
      access: {
        update: ({ req: { user } }) => isAdmin(user),
      },
    },
  ],
}
