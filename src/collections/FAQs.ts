import type { CollectionConfig } from 'payload'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  admin: {
    useAsTitle: 'question',
    group: 'Content & Editorial',
    defaultColumns: ['question', 'category', 'displayOrder'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'question',
      type: 'text',
      required: true,
      admin: {
        description: 'Customer inquiry question.',
      },
    },
    {
      name: 'answer',
      type: 'richText',
      required: true,
      admin: {
        description: 'Detailed answer, including care tips or shipping instructions.',
      },
    },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'General',
      options: [
        { label: 'General Questions', value: 'General' },
        { label: 'Custom Orders & Commissions', value: 'Custom Orders' },
        { label: 'Shipping & Delivery', value: 'Shipping' },
        { label: 'Craft Care & Preservation', value: 'Care' },
      ],
    },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
