import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

export const ImageTextSectionBlock: Block = {
  slug: 'imageTextSection',
  labels: { singular: 'Image & Text Editorial', plural: 'Image & Text Editorials' },
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
      admin: {
        description: 'Editorial heading in sentence case.',
      },
    },
    {
      name: 'subhead',
      type: 'text',
      admin: {
        description: 'Optional artisanal badge or tagline.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      admin: {
        description: 'Editorial storytelling paragraphs.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional editorial lifestyle or artisan in-studio portrait.',
      },
    },
    {
      name: 'imagePosition',
      type: 'select',
      enumName: 'img_text_position',
      defaultValue: 'left',
      options: [
        { label: 'Image on Left, Content on Right', value: 'left' },
        { label: 'Content on Left, Image on Right', value: 'right' },
      ],
    },
    ...linkFields,
    { name: 'buttonLabel', type: 'text', admin: { hidden: true } },
    { name: 'buttonUrl', type: 'text', admin: { hidden: true } },
  ],
}
