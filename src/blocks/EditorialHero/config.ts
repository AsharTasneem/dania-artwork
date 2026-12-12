import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

export const EditorialHeroBlock: Block = {
  slug: 'editorialHero',
  labels: { singular: 'Full-screen Hero', plural: 'Full-screen Heros' },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'headline', type: 'textarea', required: true, admin: { description: 'Press Enter to control line breaks.' } },
    { name: 'text', type: 'textarea' },
    { name: 'button', type: 'group', label: 'Button', fields: linkFields },
    { name: 'footnote', type: 'text' },
  ],
}
