import type { Block } from 'payload'

export const FaqAccordionBlock: Block = {
  slug: 'faqAccordion',
  labels: { singular: 'FAQ Accordion Section', plural: 'FAQ Accordion Sections' },
  fields: [
    {
      name: 'title',
      type: 'text',
      admin: {
        description: 'Section title (e.g. Frequently Asked Questions).',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Section subtitle (e.g. Studio Knowledge Base).',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Short intro text explaining the FAQ.',
      },
    },
    {
      name: 'supportWhatsapp',
      type: 'text',
      admin: {
        description: 'WhatsApp number for custom inquiries (e.g. +92 300 1234567).',
      },
    },
  ],
}
