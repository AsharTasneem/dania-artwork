import type { CollectionConfig } from 'payload'
import { isAdmin, isStaff } from '../lib/auth-utils'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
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
      defaultValue: 'admin',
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
