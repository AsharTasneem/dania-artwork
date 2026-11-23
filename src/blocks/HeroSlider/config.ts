import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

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
        description: 'Full-width editorial hero slides.',
      },
      fields: [
        {
          name: 'headline',
          type: 'text',
          required: true,
          admin: {
            description: 'Editorial display title (e.g. "In tune with the arts").',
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
          admin: {
            description: 'Hero lifestyle photography (recommended 1920x840).',
          },
        },
        ...linkFields,
        { name: 'buttonLabel', type: 'text', admin: { hidden: true } },
        { name: 'buttonUrl', type: 'text', admin: { hidden: true } },
      ],
    },
  ],
}
