import type { CollectionConfig } from 'payload'
import { formatSlug } from '../lib/format-slug'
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
import { ContactSectionBlock } from '../blocks/ContactSection/config'
import { FaqAccordionBlock } from '../blocks/FaqAccordion/config'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    group: 'Content & Editorial',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        description: 'Page title (e.g. About Our Studio, Care Instructions, Returns & Exchanges).',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        description: 'Auto-generated from title if left empty (like WordPress). URL segment (/[slug]).',
      },
      hooks: {
        beforeValidate: [formatSlug('title')],
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      admin: {
        description: 'Dynamic page sections composed using the shared block builder.',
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
        ContactSectionBlock,
        FaqAccordionBlock,
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text' },
        { name: 'metaDescription', type: 'textarea' },
      ],
    },
  ],
}
