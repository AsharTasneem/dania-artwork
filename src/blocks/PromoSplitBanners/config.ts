import type { Block } from 'payload'
import { createLinkFields } from '../../fields/link'

export const PromoSplitBannersBlock: Block = {
  slug: 'promoSplitBanners',
  labels: { singular: 'Promo Split Banners', plural: 'Promo Split Banners' },
  fields: [
    {
      name: 'bannerLeft',
      type: 'group',
      label: 'Left Promo Banner',
      fields: [
        { name: 'tagline', type: 'text', admin: { description: 'e.g. "- New arrivals -"' } },
        { name: 'headline', type: 'text', required: true, admin: { description: 'e.g. "Summer collections"' } },
        ...createLinkFields({ enumName: 'promo_left_link_type' }),
        { name: 'buttonLabel', type: 'text', admin: { hidden: true } },
        { name: 'buttonUrl', type: 'text', admin: { hidden: true } },
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_left_accent',
          defaultValue: 'olive',
          options: [
            { label: 'Olive Green', value: 'olive' },
            { label: 'Warm Cerulean Blue', value: 'neutral' },
            { label: 'Warm Terracotta Coral', value: 'tan' },
          ],
        },
      ],
    },
    {
      name: 'bannerRight',
      type: 'group',
      label: 'Right Promo Banner',
      fields: [
        { name: 'tagline', type: 'text', admin: { description: 'e.g. "- Special drops -"' } },
        { name: 'headline', type: 'text', required: true, admin: { description: 'e.g. "Handcrafted specials"' } },
        ...createLinkFields({ enumName: 'promo_right_link_type' }),
        { name: 'buttonLabel', type: 'text', admin: { hidden: true } },
        { name: 'buttonUrl', type: 'text', admin: { hidden: true } },
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_right_accent',
          defaultValue: 'neutral',
          options: [
            { label: 'Olive Green', value: 'olive' },
            { label: 'Warm Cerulean Blue', value: 'neutral' },
            { label: 'Warm Terracotta Coral', value: 'tan' },
          ],
        },
      ],
    },
  ],
}
