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
    { name: 'personImage', type: 'upload', relationTo: 'media' },
    { name: 'personName', type: 'text' },
    { name: 'personRole', type: 'text' },
    { name: 'replyNote', type: 'text' },
    { name: 'studioHeading', type: 'text' },
    { name: 'quickHeading', type: 'text' },
    {
      name: 'whatsappButtonLabel',
      type: 'text',
      label: 'Start WhatsApp Button Label',
    },
    {
      name: 'nameLabel',
      type: 'text',
      label: 'Name Field Label',
    },
    {
      name: 'namePlaceholder',
      type: 'text',
      label: 'Name Field Placeholder',
    },
    {
      name: 'emailLabel',
      type: 'text',
      label: 'Email Field Label',
    },
    {
      name: 'emailPlaceholder',
      type: 'text',
      label: 'Email Field Placeholder',
    },
    {
      name: 'phoneLabel',
      type: 'text',
      label: 'Phone Field Label',
    },
    {
      name: 'phonePlaceholder',
      type: 'text',
      label: 'Phone Field Placeholder',
    },
    {
      name: 'topicLabel',
      type: 'text',
      label: 'Topic Field Label',
    },
    {
      name: 'topics',
      type: 'array',
      label: 'Inquiry Topic Options',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'messageLabel',
      type: 'text',
      label: 'Message Field Label',
    },
    {
      name: 'messagePlaceholder',
      type: 'textarea',
      label: 'Message Field Placeholder',
    },
    {
      name: 'submitButtonLabel',
      type: 'text',
      label: 'Submit Button Label',
    },
    {
      name: 'successTitle',
      type: 'text',
      label: 'Submission Success Title',
    },
    {
      name: 'successMessage',
      type: 'textarea',
      label: 'Submission Success Message',
    },
  ],
}
