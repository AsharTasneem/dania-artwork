import type { Block } from 'payload'

export const NewsletterBarBlock: Block = {
  slug: 'newsletterBar',
  labels: { singular: 'Newsletter Strip', plural: 'Newsletter Strips' },
  fields: [
    {
      name: 'promptText',
      type: 'text',
      required: true,
      defaultValue: 'SUBSCRIBE TO GET NEWS AND UPDATES TO YOUR INBOX EVERY WEEK',
      admin: {
        description: 'Centered uppercase prompt label.',
      },
    },
    {
      name: 'inputPlaceholder',
      type: 'text',
      defaultValue: 'EMAIL ADDRESS',
    },
    {
      name: 'buttonLabel',
      type: 'text',
      defaultValue: 'SIGN UP',
    },
  ],
}
