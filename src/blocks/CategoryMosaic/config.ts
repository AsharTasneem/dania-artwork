import type { Block } from 'payload'
import { linkFields } from '../../fields/link'

export const CategoryMosaicBlock: Block = {
  slug: 'categoryMosaic',
  labels: { singular: 'Category Mosaic', plural: 'Category Mosaics' },
  fields: [
    {
      name: 'tiles',
      type: 'array',
      maxRows: 3,
      admin: { description: 'First tile is large, the next two are stacked beside it.' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media' }, { name: 'note', type: 'text' }, ...linkFields],
    },
  ],
}
