import React from 'react'
import { GsapReveal } from '@/components/animation/GsapReveal'
import { HeroSlider } from '@/components/cms/blocks/hero-slider'
import { PromoSplitBanners } from '@/components/cms/blocks/promo-split-banner'
import { CategoryQuadGrid, CategoryGrid } from '@/components/cms/blocks/category-grid'
import { ProductShowcase } from '@/components/cms/blocks/product-showcase'
import { InstagramCommunity } from '@/components/cms/blocks/instagram-section'
import { ImageTextSection } from '@/components/cms/blocks/image-text-section'
import { RichTextSection } from '@/components/cms/blocks/rich-text-section'
import { TestimonialsSection } from '@/components/cms/blocks/testimonials'
import { ContactSection } from '@/components/cms/blocks/contact-section'
import { EditorialHero } from '@/components/cms/blocks/editorial-hero'
import { StatementText } from '@/components/cms/blocks/statement-text'
import { FeaturedProducts } from '@/components/cms/blocks/featured-products'
import { BenefitCards } from '@/components/cms/blocks/benefit-cards'
import { CategoryMosaic } from '@/components/cms/blocks/category-mosaic'
import { ReviewCarousel } from '@/components/cms/blocks/review-carousel'
import { ProductSpotlight } from '@/components/cms/blocks/product-spotlight'
import { FaqPanel } from '@/components/cms/blocks/faq-panel'

// SINGLE SOURCE OF TRUTH: MAPPING PAYLOAD BLOCK SLUGS TO REACT COMPONENTS
export const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  heroSlider: HeroSlider,
  promoSplitBanners: PromoSplitBanners,
  categoryQuadGrid: CategoryQuadGrid,
  productShowcase: ProductShowcase,
  instagramCommunity: InstagramCommunity,
  imageTextSection: ImageTextSection,
  richText: RichTextSection,
  testimonials: TestimonialsSection,
  contactSection: ContactSection,
  editorialHero: EditorialHero,
  statementText: StatementText,
  featuredProducts: FeaturedProducts,
  benefitCards: BenefitCards,
  categoryMosaic: CategoryMosaic,
  reviewCarousel: ReviewCarousel,
  productSpotlight: ProductSpotlight,
  faqPanel: FaqPanel,
}

const SELF_ANIMATED = new Set([
  'editorialHero',
  'statementText',
  'heroSlider',
  'promoSplitBanners',
  'categoryQuadGrid',
  'featuredProducts',
  'productShowcase',
])

export interface BlockData {
  blockType: string
  id?: string
  [key: string]: any
}

interface ComponentGeneratorProps {
  blocks?: BlockData[] | null
}

export function ComponentGenerator({ blocks }: ComponentGeneratorProps) {
  // STRICT NO-FALLBACK: If blocks array is empty or undefined, render nothing
  // Skip empty or malformed entries so one bad row cannot take the whole page down
  const valid = Array.isArray(blocks) ? blocks.filter((b) => b && typeof b === 'object' && typeof b.blockType === 'string') : []
  if (valid.length === 0) {
    return null
  }

  return (
    <>
      {valid.map((block, index) => {
        const Component = Object.hasOwn(COMPONENT_REGISTRY, block.blockType) ? COMPONENT_REGISTRY[block.blockType] : undefined

        if (!Component) {
          // Development warning; gracefully omitted in production
          if (process.env.NODE_ENV === 'development') {
            return (
              <div
                key={block.id || index}
                className="p-4 my-2 border border-amber-300 bg-amber-50 text-amber-800 text-xs rounded"
              >
                Unregistered block type: <strong>{block.blockType}</strong>
              </div>
            )
          }
          return null
        }

        // Render component in the exact order received from Payload
        // Editorial sections slide up as they enter; the hero and statement animate themselves
        // Blocks that reveal their own items (promoSplitBanners, categoryQuadGrid, featuredProducts, productShowcase) are not wrapped twice
        if (SELF_ANIMATED.has(block.blockType)) {
          return <Component key={block.id || index} data={block} />
        }
        return (
          <GsapReveal key={block.id || index} y={48} duration={1}>
            <Component data={block} />
          </GsapReveal>
        )
      })}
    </>
  )
}
