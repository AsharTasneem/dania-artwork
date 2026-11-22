import type { Block } from 'payload'

export const ContactSectionBlock: Block = {
  slug: 'contactSection',
  labels: { singular: 'Contact Inquiries & Studio Info', plural: 'Contact Inquiries & Studio Info' },
  fields: [
    {
      name: 'headline',
      type: 'text',
      admin: {
        description: 'Section headline (e.g. Contact Our Studio).',
      },
    },
    {
      name: 'subhead',
      type: 'text',
      admin: {
        description: 'Section subhead (e.g. Get in Touch).',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Short intro description.',
      },
    },
    {
      name: 'phone',
      type: 'text',
      admin: {
        description: 'Support phone or WhatsApp number.',
      },
    },
    {
      name: 'email',
      type: 'email',
      admin: {
        description: 'Studio email address.',
      },
    },
    {
      name: 'whatsappNumber',
      type: 'text',
      admin: {
        description: 'WhatsApp number for click-to-chat (e.g. +923001234567).',
      },
    },
    {
      name: 'hours',
      type: 'text',
      admin: {
        description: 'Studio operating hours.',
      },
    },
    {
      name: 'location',
      type: 'text',
      admin: {
        description: 'Studio workshop location (e.g. Lahore, Punjab, Pakistan).',
      },
    },
  ],
}
