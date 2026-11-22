import type { Block } from 'payload'

export const PromoSplitBannersBlock: Block = {
  slug: 'promoSplitBanners',
  labels: { singular: 'Promo Split Banners', plural: 'Promo Split Banners' },
  fields: [
    {
      name: 'bannerLeft',
      type: 'group',
      fields: [
        { name: 'tagline', type: 'text', admin: { description: 'e.g. "- NEW ARRIVALS -"' } },
        { name: 'headline', type: 'text', required: true, admin: { description: 'e.g. "SUMMER 18 COLLECTIONS"' } },
        { name: 'buttonLabel', type: 'text', required: true, defaultValue: 'Shop Now' },
        { name: 'buttonUrl', type: 'text', required: true, defaultValue: '/collections/new-arrivals' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_left_accent',
          defaultValue: 'olive',
          options: [
            { label: 'Olive Green (Matches Reference Asset)', value: 'olive' },
            { label: 'Warm Neutral Slate', value: 'neutral' },
            { label: 'Warm Tan Ochre', value: 'tan' },
          ],
        },
      ],
    },
    {
      name: 'bannerRight',
      type: 'group',
      fields: [
        { name: 'tagline', type: 'text', admin: { description: 'e.g. "- SALE -"' } },
        { name: 'headline', type: 'text', required: true, admin: { description: 'e.g. "UP TO 70% OFF"' } },
        { name: 'buttonLabel', type: 'text', required: true, defaultValue: 'Shop Now' },
        { name: 'buttonUrl', type: 'text', required: true, defaultValue: '/collections/sale' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_right_accent',
          defaultValue: 'neutral',
          options: [
            { label: 'Olive Green', value: 'olive' },
            { label: 'Warm Neutral Slate (Matches Reference Asset)', value: 'neutral' },
            { label: 'Warm Tan Ochre', value: 'tan' },
          ],
        },
      ],
    },
  ],
}
