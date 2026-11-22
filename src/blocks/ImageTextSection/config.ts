import type { Block } from 'payload'

export const ImageTextSectionBlock: Block = {
  slug: 'imageTextSection',
  labels: { singular: 'Image & Text Editorial', plural: 'Image & Text Editorials' },
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
      admin: {
        description: 'Serif editorial heading.',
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
      required: true,
      admin: {
        description: 'Editorial lifestyle or artisan in-studio portrait.',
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
    {
      name: 'buttonLabel',
      type: 'text',
    },
    {
      name: 'buttonUrl',
      type: 'text',
    },
  ],
}
