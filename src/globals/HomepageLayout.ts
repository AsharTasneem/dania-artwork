import type { GlobalConfig } from 'payload'
import { HeroSliderBlock } from '../blocks/HeroSlider/config'
import { PromoSplitBannersBlock } from '../blocks/PromoSplitBanners/config'
import { CategoryQuadGridBlock } from '../blocks/CategoryQuadGrid/config'
import { ProductShowcaseBlock } from '../blocks/ProductShowcase/config'
import { CollectionShowcaseBlock } from '../blocks/CollectionShowcase/config'
import { InstagramCommunityBlock } from '../blocks/InstagramCommunity/config'
import { NewsletterBarBlock } from '../blocks/NewsletterBar/config'
import { ImageTextSectionBlock } from '../blocks/ImageTextSection/config'
import { RichTextSectionBlock } from '../blocks/RichTextSection/config'
import { TestimonialsBlock } from '../blocks/Testimonials/config'

export const HomepageLayout: GlobalConfig = {
  slug: 'homepage-layout',
  label: 'Homepage Sections & Order',
  admin: {
    group: 'Site Layout',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'sections',
      type: 'blocks',
      required: true,
      minRows: 1,
      admin: {
        description: 'Drag and drop blocks to rearrange the homepage flow. The order here is strictly rendered by the storefront.',
      },
      blocks: [
        HeroSliderBlock,
        PromoSplitBannersBlock,
        CategoryQuadGridBlock,
        ProductShowcaseBlock,
        CollectionShowcaseBlock,
        InstagramCommunityBlock,
        NewsletterBarBlock,
        ImageTextSectionBlock,
        RichTextSectionBlock,
        TestimonialsBlock,
      ],
    },
  ],
}
