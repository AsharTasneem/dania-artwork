import { Client } from 'pg'

const DATABASE_URI = process.env.DATABASE_URI || 'postgresql://postgres:123456@127.0.0.1:5432/dania_artwork'

async function migrate() {
  const client = new Client({ connectionString: DATABASE_URI })
  await client.connect()
  console.log('Connected to PostgreSQL for labels and quad grid migration...')

  try {
    // 1. Add title and subtitle to category quad grid block tables
    await client.query(`
      ALTER TABLE pages_blocks_category_quad_grid 
        ADD COLUMN IF NOT EXISTS title character varying,
        ADD COLUMN IF NOT EXISTS subtitle character varying;

      ALTER TABLE homepage_layout_blocks_category_quad_grid 
        ADD COLUMN IF NOT EXISTS title character varying,
        ADD COLUMN IF NOT EXISTS subtitle character varying;
    `)
    console.log('Added title and subtitle columns to category_quad_grid tables.')

    // 2. Set default title and subtitle for existing Category Quad Grid block
    await client.query(`
      UPDATE pages_blocks_category_quad_grid 
      SET title = 'Handmade Collections', subtitle = 'Explore by craft'
      WHERE title IS NULL;

      UPDATE homepage_layout_blocks_category_quad_grid 
      SET title = 'Handmade Collections', subtitle = 'Explore by craft'
      WHERE title IS NULL;
    `)
    console.log('Set title and subtitle on existing quad grid blocks.')

    // 3. Add all label columns to store_settings table
    await client.query(`
      ALTER TABLE store_settings
        ADD COLUMN IF NOT EXISTS label_product_story_heading character varying DEFAULT 'The story behind this piece',
        ADD COLUMN IF NOT EXISTS label_artisanal_specs_heading character varying DEFAULT 'Artisanal specifications',
        ADD COLUMN IF NOT EXISTS label_trust_handmade character varying DEFAULT '100% handmade artisanal craft',
        ADD COLUMN IF NOT EXISTS label_trust_delivery character varying DEFAULT 'Safe nationwide tracked delivery',
        ADD COLUMN IF NOT EXISTS label_trust_guarantee character varying DEFAULT 'Quality satisfaction guarantee',
        ADD COLUMN IF NOT EXISTS label_trust_inquiries character varying DEFAULT 'Custom bridal & gift inquiries',
        ADD COLUMN IF NOT EXISTS label_add_to_cart character varying DEFAULT 'Add to cart',
        ADD COLUMN IF NOT EXISTS label_sold_out character varying DEFAULT 'Sold out',
        ADD COLUMN IF NOT EXISTS label_badge_new character varying DEFAULT 'New',
        ADD COLUMN IF NOT EXISTS label_badge_featured character varying DEFAULT 'Featured',
        ADD COLUMN IF NOT EXISTS label_badge_sale character varying DEFAULT 'Sale',
        ADD COLUMN IF NOT EXISTS label_stock_ready_to_ship character varying DEFAULT 'Ready to ship',
        ADD COLUMN IF NOT EXISTS label_stock_made_to_order character varying DEFAULT 'Made to order',
        ADD COLUMN IF NOT EXISTS label_stock_units_available character varying DEFAULT 'available in studio stock',
        ADD COLUMN IF NOT EXISTS label_search_placeholder character varying DEFAULT 'Search creations...',
        ADD COLUMN IF NOT EXISTS label_search_results_count character varying DEFAULT 'products found',
        ADD COLUMN IF NOT EXISTS label_search_view_all character varying DEFAULT 'View all matching products in shop',
        ADD COLUMN IF NOT EXISTS label_cart_button character varying DEFAULT 'My Cart',
        ADD COLUMN IF NOT EXISTS label_cart_heading character varying DEFAULT 'Shopping Cart',
        ADD COLUMN IF NOT EXISTS label_cart_empty_heading character varying DEFAULT 'Your Cart is Empty',
        ADD COLUMN IF NOT EXISTS label_cart_empty_subtext character varying DEFAULT 'Discover our handmade collections of paintings, crochet plushies, and bouquets.',
        ADD COLUMN IF NOT EXISTS label_cart_subtotal character varying DEFAULT 'Subtotal',
        ADD COLUMN IF NOT EXISTS label_cart_checkout character varying DEFAULT 'Proceed to Checkout';
    `)
    console.log('Added label columns to store_settings table.')

    // 4. Ensure row id 1 has the values populated
    await client.query(`
      UPDATE store_settings
      SET 
        label_product_story_heading = COALESCE(label_product_story_heading, 'The story behind this piece'),
        label_artisanal_specs_heading = COALESCE(label_artisanal_specs_heading, 'Artisanal specifications'),
        label_trust_handmade = COALESCE(label_trust_handmade, '100% handmade artisanal craft'),
        label_trust_delivery = COALESCE(label_trust_delivery, 'Safe nationwide tracked delivery'),
        label_trust_guarantee = COALESCE(label_trust_guarantee, 'Quality satisfaction guarantee'),
        label_trust_inquiries = COALESCE(label_trust_inquiries, 'Custom bridal & gift inquiries'),
        label_add_to_cart = COALESCE(label_add_to_cart, 'Add to cart'),
        label_sold_out = COALESCE(label_sold_out, 'Sold out'),
        label_badge_new = COALESCE(label_badge_new, 'New'),
        label_badge_featured = COALESCE(label_badge_featured, 'Featured'),
        label_badge_sale = COALESCE(label_badge_sale, 'Sale'),
        label_stock_ready_to_ship = COALESCE(label_stock_ready_to_ship, 'Ready to ship'),
        label_stock_made_to_order = COALESCE(label_stock_made_to_order, 'Made to order'),
        label_stock_units_available = COALESCE(label_stock_units_available, 'available in studio stock'),
        label_search_placeholder = COALESCE(label_search_placeholder, 'Search creations...'),
        label_search_results_count = COALESCE(label_search_results_count, 'products found'),
        label_search_view_all = COALESCE(label_search_view_all, 'View all matching products in shop'),
        label_cart_button = COALESCE(label_cart_button, 'My Cart'),
        label_cart_heading = COALESCE(label_cart_heading, 'Shopping Cart'),
        label_cart_empty_heading = COALESCE(label_cart_empty_heading, 'Your Cart is Empty'),
        label_cart_empty_subtext = COALESCE(label_cart_empty_subtext, 'Discover our handmade collections of paintings, crochet plushies, and bouquets.'),
        label_cart_subtotal = COALESCE(label_cart_subtotal, 'Subtotal'),
        label_cart_checkout = COALESCE(label_cart_checkout, 'Proceed to Checkout')
      WHERE id = 1;
    `)
    console.log('Populated default values in store_settings row 1.')

    // 5. Update the 4 category cards with real images and clean sentence-case titles
    // Check if media IDs exist:
    // ID 11: sunflower-bouquet-kraft-wrap.jpg (Pipe cleaner bouquets)
    // ID 30: whirling-dervish-acrylic-canvas.jpg (Canvas paintings)
    // ID 16: potted-sunflower-desk-companion-front.jpg (Crochet flowers)
    // ID 14: pastel-tulip-desk-flowerpot-tabletop.jpg (Desk & room decor)
    await client.query(`
      UPDATE pages_blocks_category_quad_grid_categories
      SET 
        label_override = 'Pipe cleaner bouquets',
        custom_image_id = 11,
        category_id = 6
      WHERE _order = 1;

      UPDATE pages_blocks_category_quad_grid_categories
      SET 
        label_override = 'Canvas paintings',
        custom_image_id = 30,
        category_id = 7
      WHERE _order = 2;

      UPDATE pages_blocks_category_quad_grid_categories
      SET 
        label_override = 'Crochet flowers',
        custom_image_id = 16,
        category_id = 10
      WHERE _order = 3;

      UPDATE pages_blocks_category_quad_grid_categories
      SET 
        label_override = 'Desk & room decor',
        custom_image_id = 14,
        category_id = 12
      WHERE _order = 4;

      -- Do the same for homepage_layout_blocks_category_quad_grid_categories
      UPDATE homepage_layout_blocks_category_quad_grid_categories
      SET 
        label_override = 'Pipe cleaner bouquets',
        custom_image_id = 11,
        category_id = 6
      WHERE _order = 1;

      UPDATE homepage_layout_blocks_category_quad_grid_categories
      SET 
        label_override = 'Canvas paintings',
        custom_image_id = 30,
        category_id = 7
      WHERE _order = 2;

      UPDATE homepage_layout_blocks_category_quad_grid_categories
      SET 
        label_override = 'Crochet flowers',
        custom_image_id = 16,
        category_id = 10
      WHERE _order = 3;

      UPDATE homepage_layout_blocks_category_quad_grid_categories
      SET 
        label_override = 'Desk & room decor',
        custom_image_id = 14,
        category_id = 12
      WHERE _order = 4;
    `)
    console.log('Updated 4 category cards with real images and sentence case labels.')

    console.log('Migration completed successfully!')
  } catch (error) {
    console.error('Error during migration:', error)
  } finally {
    await client.end()
  }
}

migrate()
