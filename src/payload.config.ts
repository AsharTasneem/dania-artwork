import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

// Collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { ProductTypes } from './collections/ProductTypes'
import { AttributeGroups } from './collections/AttributeGroups'
import { ProductAttributes } from './collections/ProductAttributes'
import { Categories } from './collections/Categories'
import { ProductVariants } from './collections/ProductVariants'
import { Tags } from './collections/Tags'
import { Products } from './collections/Products'
import { Customers } from './collections/Customers'
import { Orders } from './collections/Orders'
import { Discounts } from './collections/Discounts'
import { Reviews } from './collections/Reviews'
import { ShippingMethods } from './collections/ShippingMethods'
import { Pages } from './collections/Pages'
import { Testimonials } from './collections/Testimonials'
import { ContactMessages } from './collections/ContactMessages'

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

// In production the secret and database address must be set; a built-in fallback would be a public secret.
const isProduction = process.env.NODE_ENV === 'production'
const secret = process.env.PAYLOAD_SECRET
const databaseUri = process.env.DATABASE_URI
if (isProduction && (!secret || !databaseUri)) {
  throw new Error('PAYLOAD_SECRET and DATABASE_URI must both be set in production.')
}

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
    ProductVariants,
    Tags,
    Products,
    Customers,
    Orders,
    Discounts,
    Reviews,
    ShippingMethods,
    Pages,
    Testimonials,
    ContactMessages,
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
  secret: secret || 'development-only-secret-do-not-use-in-production',
  sharp, // resizes uploaded images (thumbnail, card, hero sizes)
  // Stops one query from asking the API for an enormous amount of linked data
  graphQL: { maxComplexity: 1000 },
  typescript: {
    outputFile: path.resolve(dirname, 'types/payload-types.ts'),
  },
  db: postgresAdapter({
    push: false,
    pool: {
      // Development fallback is the Docker database from docker-compose.yml
      connectionString: databaseUri || 'postgresql://postgres:postgres@127.0.0.1:5435/dania_artwork',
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
