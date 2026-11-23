import type { Block } from 'payload'
import { createLinkFields } from '../../fields/link'

export const CollectionShowcaseBlock: Block = {
  slug: 'collectionShowcase',
  labels: { singular: 'Collection Showcase', plural: 'Collection Showcases' },
  fields: [
    {
      name: 'collection',
      type: 'relationship',
      relationTo: 'collections',
      required: true,
      admin: {
        description: 'The dynamic or manual collection to showcase (e.g. Hot Offers, Best Sellers).',
      },
    },
    {
      name: 'titleOverride',
      type: 'text',
      admin: {
        description: 'Optional custom section title (defaults to collection title).',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Optional campaign narrative or discount callout.',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 8,
      admin: {
        description: 'Maximum items to display in this showcase.',
      },
    },
    ...createLinkFields({ enumName: 'enum_coll_showcase_link_type' }),
  ],
}
