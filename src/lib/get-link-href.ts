export function getLinkHref(item: {
  linkType?: 'internal' | 'custom' | null
  internalDoc?: {
    relationTo?: string
    value?: string | number | { slug?: string; id?: string | number }
  } | null
  url?: string | null
}): string {
  if (item?.linkType === 'internal' && item?.internalDoc) {
    const rel = item.internalDoc.relationTo
    const val = item.internalDoc.value
    const slug = typeof val === 'object' && val !== null ? val?.slug : ''

    if (slug) {
      switch (rel) {
        case 'pages':
          return `/${slug}`
        case 'categories':
          return `/category/${slug}`
        case 'collections':
          return `/collections/${slug}`
        case 'product-types':
          return `/types/${slug}`
        case 'products':
          return `/products/${slug}`
        default:
          return `/${slug}`
      }
    }
  }

  // Fallback to url if custom or if internalDoc has not been populated
  return item?.url || '#'
}
