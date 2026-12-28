import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const q = (searchParams.get('q') || '').trim().slice(0, 100)

    if (!q) {
      return NextResponse.json({ query: '', total: 0, products: [] })
    }

    const payload = await getPayload({ config: configPromise })

    const res = await payload.find({
      collection: 'products',
      where: {
        status: { equals: 'published' },
        or: [
          { title: { like: q } },
          { slug: { like: q } },
          { shortDescription: { like: q } },
          { sku: { like: q } },
        ],
      },
      limit: 10,
      depth: 1,
    })

    const products = res.docs.map((doc: any) => {
      let imageUrl: string | null = null
      let imageAlt: string = doc.title

      if (Array.isArray(doc.images) && doc.images.length > 0) {
        const firstImg = doc.images[0]?.image
        if (typeof firstImg === 'object' && firstImg !== null) {
          imageUrl = firstImg.url || null
          imageAlt = firstImg.alt || doc.title
        }
      }

      let categoryTitle: string | null = null
      if (Array.isArray(doc.categories) && doc.categories.length > 0) {
        const cat = doc.categories[0]
        if (typeof cat === 'object' && cat !== null) {
          categoryTitle = cat.title || null
        }
      }

      let productTypeTitle: string | null = null
      if (typeof doc.productType === 'object' && doc.productType !== null) {
        productTypeTitle = doc.productType.title || null
      }

      return {
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        price: doc.price,
        salePrice: doc.salePrice,
        category: categoryTitle,
        productType: productTypeTitle,
        image: imageUrl ? { url: imageUrl, alt: imageAlt } : null,
      }
    })

    return NextResponse.json({
      query: q,
      total: res.totalDocs,
      products,
    })
  } catch (error: any) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { error: 'Failed to search products', products: [] },
      { status: 500 }
    )
  }
}
