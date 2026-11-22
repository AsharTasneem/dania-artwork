import type { Block } from 'payload'

export const RichTextSectionBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Rich Text Section', plural: 'Rich Text Sections' },
  fields: [
    {
      name: 'content',
      type: 'richText',
      required: true,
      admin: {
        description: 'Formatted editorial text, policy details, or care instructions.',
      },
    },
    {
      name: 'containerWidth',
      type: 'select',
      enumName: 'rich_text_container_width',
      defaultValue: 'standard',
      options: [
        { label: 'Narrow Editorial (max-w-2xl)', value: 'narrow' },
        { label: 'Standard Readable (max-w-4xl)', value: 'standard' },
        { label: 'Wide Editorial (max-w-6xl)', value: 'wide' },
      ],
    },
  ],
}
