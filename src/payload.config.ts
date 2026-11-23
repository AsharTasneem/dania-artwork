import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { fileURLToPath } from 'url'

// Collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { ProductTypes } from './collections/ProductTypes'
import { AttributeGroups } from './collections/AttributeGroups'
import { ProductAttributes } from './collections/ProductAttributes'
import { Categories } from './collections/Categories'
import { Collections } from './collections/Collections'
import { ProductVariants } from './collections/ProductVariants'
import { Makers } from './collections/Makers'
import { Tags } from './collections/Tags'
import { Products } from './collections/Products'
import { Customers } from './collections/Customers'
import { Orders } from './collections/Orders'
import { Discounts } from './collections/Discounts'
import { Reviews } from './collections/Reviews'
import { ShippingMethods } from './collections/ShippingMethods'
import { Pages } from './collections/Pages'
import { FAQs } from './collections/FAQs'
import { Testimonials } from './collections/Testimonials'

// Globals
import { HomepageLayout } from './globals/HomepageLayout'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { Navigation } from './globals/Navigation'
import { StoreSettings } from './globals/StoreSettings'
import { SEOSettings } from './globals/SEOSettings'
import { AnnouncementBar } from './globals/AnnouncementBar'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    ProductTypes,
    AttributeGroups,
    ProductAttributes,
    Categories,
    Collections,
    ProductVariants,
    Makers,
    Tags,
    Products,
    Customers,
    Orders,
    Discounts,
    Reviews,
    ShippingMethods,
    Pages,
    FAQs,
    Testimonials,
  ],
  globals: [
    HomepageLayout,
    Header,
    Footer,
    Navigation,
    StoreSettings,
    SEOSettings,
    AnnouncementBar,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dania-artwork-secure-secret-placeholder-for-dev-f9a8b7c6d5e4',
  typescript: {
    outputFile: path.resolve(dirname, 'types/payload-types.ts'),
  },
  db: postgresAdapter({
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URI || 'postgresql://postgres:postgres@127.0.0.1:5432/dania_artwork',
    },
  }),
  plugins: [
    ...(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID
      ? [
          s3Storage({
            collections: {
              media: true,
            },
            bucket: process.env.S3_BUCKET,
            config: {
              credentials: {
                accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
              },
              region: process.env.S3_REGION || 'auto',
              endpoint: process.env.S3_ENDPOINT,
              forcePathStyle: true,
            },
          }),
        ]
      : []),
  ],
})
