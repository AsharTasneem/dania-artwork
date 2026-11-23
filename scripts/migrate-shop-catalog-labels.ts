import { Client } from 'pg'

const DATABASE_URI = process.env.DATABASE_URI || 'postgresql://postgres:123456@127.0.0.1:5432/dania_artwork'

async function migrate() {
  const client = new Client({ connectionString: DATABASE_URI })
  await client.connect()
  console.log('Connected to PostgreSQL for shop page & catalog labels migration...')

  try {
    // 1. Add catalog label columns to store_settings
    await client.query(`
      ALTER TABLE store_settings
        ADD COLUMN IF NOT EXISTS label_catalog_disciplines character varying DEFAULT 'Craft disciplines',
        ADD COLUMN IF NOT EXISTS label_catalog_categories character varying DEFAULT 'Categories',
        ADD COLUMN IF NOT EXISTS label_catalog_all_creations character varying DEFAULT 'All creations',
        ADD COLUMN IF NOT EXISTS label_catalog_no_products character varying DEFAULT 'No products found',
        ADD COLUMN IF NOT EXISTS label_catalog_clear_filters character varying DEFAULT 'Clear filters';
    `)
    console.log('Added catalog label columns to store_settings table.')

    // 2. Populate default values in store_settings row 1
    await client.query(`
      UPDATE store_settings
      SET 
        label_catalog_disciplines = COALESCE(label_catalog_disciplines, 'Craft disciplines'),
        label_catalog_categories = COALESCE(label_catalog_categories, 'Categories'),
        label_catalog_all_creations = COALESCE(label_catalog_all_creations, 'All creations'),
        label_catalog_no_products = COALESCE(label_catalog_no_products, 'No products found'),
        label_catalog_clear_filters = COALESCE(label_catalog_clear_filters, 'Clear filters')
      WHERE id = 1;
    `)
    console.log('Populated default catalog label values.')

    // 3. Ensure Shop page in pages table has proper title and SEO metadata
    await client.query(`
      UPDATE pages
      SET 
        title = 'All handmade creations',
        seo_meta_title = 'Shop All Creations | Dania''s Paint Brush',
        seo_meta_description = 'Browse our complete catalog of handmade paintings, crochet bouquets, pipe cleaner crafts, and bespoke gifts.'
      WHERE slug = 'shop';
    `)
    console.log('Updated Shop page record in pages table.')

    console.log('Migration completed successfully!')
  } catch (error) {
    console.error('Error during migration:', error)
  } finally {
    await client.end()
  }
}

migrate()
