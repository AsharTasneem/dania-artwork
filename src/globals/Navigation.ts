import type { GlobalConfig } from 'payload'
import { linkFields } from '../fields/link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Header Navigation Menu',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      label: 'Main Navigation Menu (Center)',
      admin: {
        description: 'Center navigation items (Sale, Shop, Our Story, Customers, Blog, etc.).',
      },
      fields: [
        ...linkFields,
        {
          name: 'badgeText',
          type: 'text',
          admin: {
            description: 'Optional pill badge (e.g. "HOT", "NEW").',
          },
        },
        {
          name: 'children',
          type: 'array',
          admin: {
            description: 'Optional nested dropdown links.',
          },
          fields: linkFields,
        },
      ],
    },
    {
      name: 'headerActions',
      type: 'array',
      label: 'Header Actions & Utilities (Right)',
      admin: {
        description: 'Manage right-side header elements: FAQ, Contact, Search button, and My Cart button. Reorderable, togglable, and fully CMS controlled.',
      },
      fields: [
        {
          name: 'actionType',
          type: 'select',
          required: true,
          defaultValue: 'link',
          options: [
            { label: 'Navigation Link (FAQ, Contact, Custom)', value: 'link' },
            { label: 'Search Action (Catalog Search Trigger)', value: 'search' },
            { label: 'Cart Action (Interactive Shopping Cart Trigger)', value: 'cart' },
          ],
          admin: {
            description: 'Action type determines whether this is a link or an interactive header tool.',
          },
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          admin: {
            description: 'Display label for the action (e.g. "FAQ", "CONTACT", "Search", "MY CART").',
          },
        },
        {
          name: 'linkType',
          type: 'radio',
          defaultValue: 'internal',
          options: [
            { label: 'Internal Page (Select from CMS)', value: 'internal' },
            { label: 'Custom / External URL', value: 'custom' },
          ],
          admin: {
            condition: (data, siblingData) => siblingData?.actionType === 'link' || siblingData?.actionType === 'search',
            layout: 'horizontal',
          },
        },
        {
          name: 'internalDoc',
          type: 'relationship',
          relationTo: ['pages', 'categories', 'collections', 'product-types', 'products'],
          admin: {
            condition: (data, siblingData) => (siblingData?.actionType === 'link' || siblingData?.actionType === 'search') && siblingData?.linkType === 'internal',
            description: 'Select an internal page or catalog item.',
          },
        },
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (data, siblingData) => (siblingData?.actionType === 'link' || siblingData?.actionType === 'search') && siblingData?.linkType === 'custom',
            description: 'Destination URL (e.g. /faq, /contact, /shop).',
          },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            condition: (data, siblingData) => siblingData?.actionType === 'link',
            description: 'Open in a new browser tab',
          },
        },
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            description: 'Toggle visibility in the header. If unchecked or removed, item will not render.',
          },
        },
      ],
    },
  ],
}
