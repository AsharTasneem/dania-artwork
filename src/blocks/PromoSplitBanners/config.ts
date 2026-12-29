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
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_left_accent',
          defaultValue: 'olive',
          options: [
            { label: 'Cream (light panel, dark text)', value: 'olive' },
            { label: 'Dark (dark panel, white text)', value: 'neutral' },
            { label: 'Beige (light panel, dark text)', value: 'tan' },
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
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'accentColor',
          type: 'select',
          enumName: 'promo_banner_right_accent',
          defaultValue: 'neutral',
          options: [
            { label: 'Cream (light panel, dark text)', value: 'olive' },
            { label: 'Dark (dark panel, white text)', value: 'neutral' },
            { label: 'Beige (light panel, dark text)', value: 'tan' },
          ],
        },
      ],
    },
  ],
}
