import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

export const FaqPanelBlock: Block = {
  slug: 'faqPanel',
  labels: { singular: 'FAQ with Personal Note', plural: 'FAQ with Personal Notes' },
  fields: [
    { name: 'personImage', type: 'upload', relationTo: 'media' },
    { name: 'personNote', type: 'textarea' },
    { name: 'signature', type: 'text' },
    { name: 'personLink', type: 'group', label: 'Note link', fields: linkFields },
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text' },
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
    { name: 'button', type: 'group', label: 'Button', fields: linkFields },
  ],
}
