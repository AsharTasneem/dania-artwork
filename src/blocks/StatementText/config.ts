import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

export const StatementTextBlock: Block = {
  slug: 'statementText',
  labels: { singular: 'Statement with Inline Photo', plural: 'Statement with Inline Photos' },
  fields: [
    {
      name: 'parts',
      type: 'array',
      admin: { description: 'The sentence in order. Each part can be followed by a small photo.' },
      fields: [
        { name: 'text', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'mutedText', type: 'text', admin: { description: 'Final words, shown in grey.' } },
    { name: 'button', type: 'group', label: 'Button', fields: linkFields },
  ],
}
