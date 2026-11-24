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
    {
      name: 'directInquiriesHeading',
      type: 'text',
      label: 'Direct Inquiries Card Heading',
      defaultValue: 'Direct inquiries & WhatsApp',
    },
    {
      name: 'callHeading',
      type: 'text',
      label: 'Call / WhatsApp Item Heading',
      defaultValue: 'Direct Call & WhatsApp',
    },
    {
      name: 'callSubtext',
      type: 'text',
      label: 'Call / WhatsApp Item Subtext',
      defaultValue: 'Fastest response for custom orders',
    },
    {
      name: 'emailHeading',
      type: 'text',
      label: 'Email Item Heading',
      defaultValue: 'Studio Email',
    },
    {
      name: 'emailSubtext',
      type: 'text',
      label: 'Email Item Subtext',
      defaultValue: 'For corporate gifts and wholesale inquiries',
    },
    {
      name: 'hoursHeading',
      type: 'text',
      label: 'Hours Item Heading',
      defaultValue: 'Studio Hours',
    },
    {
      name: 'hoursSubtext',
      type: 'text',
      label: 'Hours Item Subtext',
      defaultValue: 'Online orders accepted 24/7',
    },
    {
      name: 'locationHeading',
      type: 'text',
      label: 'Location Item Heading',
      defaultValue: 'Artisan Workshop',
    },
    {
      name: 'locationSubtext',
      type: 'text',
      label: 'Location Item Subtext',
      defaultValue: 'Nationwide and international shipping',
    },
    {
      name: 'whatsappButtonLabel',
      type: 'text',
      label: 'Start WhatsApp Button Label',
      defaultValue: 'Start WhatsApp Conversation',
    },
    {
      name: 'formHeading',
      type: 'text',
      label: 'Form Card Heading',
      defaultValue: 'Send an inquiry',
    },
    {
      name: 'nameLabel',
      type: 'text',
      label: 'Name Field Label',
      defaultValue: 'Your Name',
    },
    {
      name: 'namePlaceholder',
      type: 'text',
      label: 'Name Field Placeholder',
      defaultValue: 'Full Name',
    },
    {
      name: 'emailLabel',
      type: 'text',
      label: 'Email Field Label',
      defaultValue: 'Email Address',
    },
    {
      name: 'emailPlaceholder',
      type: 'text',
      label: 'Email Field Placeholder',
      defaultValue: 'name@example.com',
    },
    {
      name: 'phoneLabel',
      type: 'text',
      label: 'Phone Field Label',
      defaultValue: 'Contact Phone / WhatsApp',
    },
    {
      name: 'phonePlaceholder',
      type: 'text',
      label: 'Phone Field Placeholder',
      defaultValue: '+92 300 1234567',
    },
    {
      name: 'topicLabel',
      type: 'text',
      label: 'Topic Field Label',
      defaultValue: 'Topic of Inquiry',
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
      defaultValue: [
        { label: 'Custom Painting or Commission', value: 'custom' },
        { label: 'Crochet or Fiber Art Order', value: 'crochet' },
        { label: 'Pipe Cleaner Flowers', value: 'pipe_cleaner' },
        { label: 'Question About an Existing Order', value: 'existing' },
        { label: 'Bulk / Corporate Gifting', value: 'bulk' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'messageLabel',
      type: 'text',
      label: 'Message Field Label',
      defaultValue: 'Message & Dimensions',
    },
    {
      name: 'messagePlaceholder',
      type: 'textarea',
      label: 'Message Field Placeholder',
      defaultValue: 'Tell us about the craft, desired color tones, canvas size, or delivery target date...',
    },
    {
      name: 'submitButtonLabel',
      type: 'text',
      label: 'Submit Button Label',
      defaultValue: 'Send Studio Message',
    },
    {
      name: 'successTitle',
      type: 'text',
      label: 'Submission Success Title',
      defaultValue: 'Message Received',
    },
    {
      name: 'successMessage',
      type: 'textarea',
      label: 'Submission Success Message',
      defaultValue: 'Thank you for reaching out! Our studio team will review your inquiry and respond promptly.',
    },
  ],
}
