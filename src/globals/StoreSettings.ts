import type { GlobalConfig } from 'payload'

export const StoreSettings: GlobalConfig = {
  slug: 'store-settings',
  label: 'Store Settings & Support',
  admin: {
    group: 'System',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'storeName',
      type: 'text',
      required: true,
      defaultValue: 'Dania Artwork & Handmade Crafts',
    },
    {
      name: 'baseCurrency',
      type: 'select',
      required: true,
      defaultValue: 'PKR',
      options: [
        { label: 'Pakistani Rupee (PKR)', value: 'PKR' },
        { label: 'US Dollar (USD)', value: 'USD' },
      ],
    },
    {
      name: 'currencySymbol',
      type: 'text',
      required: true,
      defaultValue: 'Rs.',
    },
    {
      name: 'supportEmail',
      type: 'email',
      required: true,
      defaultValue: 'support@daniaartwork.com',
    },
    {
      name: 'supportPhone',
      type: 'text',
      defaultValue: '+92 300 1234567',
    },
    {
      name: 'enableWhatsAppSupport',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Enable floating WhatsApp support widget on storefront.',
      },
    },
    {
      name: 'whatsAppNumber',
      type: 'text',
      defaultValue: '+923001234567',
      admin: {
        condition: (data, siblingData) => Boolean(siblingData?.enableWhatsAppSupport),
      },
    },
  ],
}
