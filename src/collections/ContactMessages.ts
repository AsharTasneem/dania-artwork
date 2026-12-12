import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'

/** Enquiries from the contact form. Holds personal details, so only staff may see them. */
export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: { singular: 'Contact Message', plural: 'Contact Messages' },
  admin: {
    useAsTitle: 'name',
    group: 'Customer Service',
    defaultColumns: ['name', 'topic', 'status', 'createdAt'],
    hidden: ({ user }) => !isStaff(user),
  },
  defaultSort: '-createdAt',
  access: {
    // The public sends messages through /api/contact, which validates them first
    create: ({ req: { user } }) => isStaff(user),
    read: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
    delete: ({ req: { user } }) => isStaff(user),
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Replied', value: 'replied' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', maxLength: 40 },
    { name: 'topic', type: 'text', maxLength: 100 },
    { name: 'message', type: 'textarea', required: true, maxLength: 3000 },
  ],
}
