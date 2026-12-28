import type { CollectionConfig } from 'payload'
import { isStaff } from '../lib/auth-utils'
import { formatSlug } from '../lib/format-slug'
import { HeroSliderBlock } from '../blocks/HeroSlider/config'
import { PromoSplitBannersBlock } from '../blocks/PromoSplitBanners/config'
import { CategoryQuadGridBlock } from '../blocks/CategoryQuadGrid/config'
import { ProductShowcaseBlock } from '../blocks/ProductShowcase/config'
import { InstagramCommunityBlock } from '../blocks/InstagramCommunity/config'
import { ImageTextSectionBlock } from '../blocks/ImageTextSection/config'
import { RichTextSectionBlock } from '../blocks/RichTextSection/config'
import { TestimonialsBlock } from '../blocks/Testimonials/config'
import { ContactSectionBlock } from '../blocks/ContactSection/config'
import { FaqAccordionBlock } from '../blocks/FaqAccordion/config'
import { EditorialHeroBlock } from '../blocks/EditorialHero/config'
import { StatementTextBlock } from '../blocks/StatementText/config'
import { FeaturedProductsBlock } from '../blocks/FeaturedProducts/config'
import { BenefitCardsBlock } from '../blocks/BenefitCards/config'
import { CategoryMosaicBlock } from '../blocks/CategoryMosaic/config'
import { ReviewCarouselBlock } from '../blocks/ReviewCarousel/config'
import { ProductSpotlightBlock } from '../blocks/ProductSpotlight/config'
import { FaqPanelBlock } from '../blocks/FaqPanel/config'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    group: 'Content & Editorial',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => isStaff(user),
    update: ({ req: { user } }) => isStaff(user),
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
    { name: 'kicker', type: 'text', admin: { description: 'Small capitals line above the page title.' } },
    { name: 'coverImage', type: 'upload', relationTo: 'media', admin: { description: 'If set, the text and this photo sit side by side.' } },
    { name: 'coverButtonLabel', type: 'text' },
    { name: 'coverButtonUrl', type: 'text' },
    {
      name: 'content',
      type: 'richText',
      admin: {
        condition: (data) => data?.slug !== 'faq',
        description: 'Main page content (WordPress-style rich text editor with headings, paragraphs, bullet lists, links, etc.).',
      },
    },
    {
      name: 'faqs',
      type: 'array',
      label: 'Frequently Asked Questions',
      labels: {
        singular: 'FAQ',
        plural: 'FAQs',
      },
      admin: {
        condition: (data) => data?.slug === 'faq',
        description: 'Add and manage FAQs directly on this page with Title and Description.',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Title',
          admin: {
            description: 'FAQ question or title.',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          label: 'Description',
          admin: {
            description: 'FAQ answer or description.',
          },
        },
      ],
    },
    {
      name: 'layout',
      type: 'blocks',
      admin: {
        condition: (data) => data?.slug !== 'faq',
        description: 'Optional supplementary page blocks (such as hero sliders or product showcases).',
      },
      blocks: [
        EditorialHeroBlock,
        StatementTextBlock,
        FeaturedProductsBlock,
        BenefitCardsBlock,
        CategoryMosaicBlock,
        ReviewCarouselBlock,
        ProductSpotlightBlock,
        FaqPanelBlock,
        HeroSliderBlock,
        PromoSplitBannersBlock,
        CategoryQuadGridBlock,
        ProductShowcaseBlock,
        InstagramCommunityBlock,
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
