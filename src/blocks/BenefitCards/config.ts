import type { Block } from 'payload'

export const BenefitCardsBlock: Block = {
  slug: 'benefitCards',
  labels: { singular: 'Benefit Card Row', plural: 'Benefit Card Rows' },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'gift',
          options: ['gift', 'truck', 'lock', 'chat', 'box', 'sparkle', 'shield'].map((v) => ({ label: v, value: v })),
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
}
