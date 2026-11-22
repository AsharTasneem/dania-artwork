import type { Block } from 'payload'

export const HeroSliderBlock: Block = {
  slug: 'heroSlider',
  labels: { singular: 'Hero Slider', plural: 'Hero Sliders' },
  fields: [
    {
      name: 'slides',
      type: 'array',
      required: true,
      minRows: 1,
      admin: {
        description: 'Full-width editorial hero slides matching reference design.',
      },
      fields: [
        {
          name: 'headline',
          type: 'text',
          required: true,
          admin: {
            description: 'Serif uppercase display title (e.g. "IN TUNE WITH THE ARTS").',
          },
        },
        {
          name: 'subhead',
          type: 'text',
          admin: {
            description: 'Optional subhead or artisanal tagline.',
          },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          admin: {
            description: 'Hero lifestyle photography (recommended 1920x840).',
          },
        },
        {
          name: 'buttonLabel',
          type: 'text',
          defaultValue: 'Shop Now',
          admin: {
            description: 'Call to action button text.',
          },
        },
        {
          name: 'buttonUrl',
          type: 'text',
          defaultValue: '/shop',
          admin: {
            description: 'Target route for button click.',
          },
        },
      ],
    },
  ],
}
