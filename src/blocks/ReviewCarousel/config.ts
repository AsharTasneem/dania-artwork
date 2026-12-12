import type { Block } from 'payload'

export const ReviewCarouselBlock: Block = {
  slug: 'reviewCarousel',
  labels: { singular: 'Review Carousel', plural: 'Review Carousels' },
  fields: [
    { name: 'title', type: 'text' },
    { name: 'description', type: 'textarea' },
    { name: 'ratingText', type: 'text' },
    { name: 'pauseLabel', type: 'text', defaultValue: 'Pause reviews' },
    { name: 'playLabel', type: 'text', defaultValue: 'Play reviews' },
    { name: 'avatars', type: 'upload', relationTo: 'media', hasMany: true },
    {
      name: 'reviews',
      type: 'array',
      fields: [
        { name: 'quote', type: 'textarea', required: true },
        { name: 'author', type: 'text' },
        { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
      ],
    },
  ],
}
