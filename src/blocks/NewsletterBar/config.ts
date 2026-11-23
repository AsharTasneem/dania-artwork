import type { Block } from 'payload'

export const NewsletterBarBlock: Block = {
  slug: 'newsletterBar',
  labels: { singular: 'Newsletter Strip', plural: 'Newsletter Strips' },
  fields: [
    {
      name: 'promptText',
      type: 'text',
      required: true,
      admin: {
        description: 'Centered prompt label (e.g. "Subscribe for studio updates & exclusive craft drops").',
      },
    },
    {
      name: 'inputPlaceholder',
      type: 'text',
      admin: {
        description: 'Placeholder inside email input (e.g. "Enter your email address").',
      },
    },
    {
      name: 'buttonLabel',
      type: 'text',
      admin: {
        description: 'Action button text (e.g. "Sign up").',
      },
    },
  ],
}
