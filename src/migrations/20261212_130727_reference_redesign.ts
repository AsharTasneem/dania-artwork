import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_editorial_hero_button_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_statement_text_button_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_featured_products_source" AS ENUM('latest', 'featured', 'manual', 'category');
  CREATE TYPE "public"."enum_pages_blocks_benefit_cards_items_icon" AS ENUM('gift', 'truck', 'lock', 'chat', 'box', 'sparkle', 'shield');
  CREATE TYPE "public"."enum_pages_blocks_category_mosaic_tiles_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faq_panel_person_link_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faq_panel_button_link_type" AS ENUM('internal', 'custom');
  CREATE TABLE "pages_blocks_editorial_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"headline" varchar,
  	"text" varchar,
  	"button_label" varchar DEFAULT '',
  	"button_link_type" "enum_pages_blocks_editorial_hero_button_link_type" DEFAULT 'internal',
  	"button_url" varchar,
  	"button_new_tab" boolean DEFAULT false,
  	"footnote" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statement_text_parts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_statement_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"muted_text" varchar,
  	"button_label" varchar DEFAULT '',
  	"button_link_type" "enum_pages_blocks_statement_text_button_link_type" DEFAULT 'internal',
  	"button_url" varchar,
  	"button_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"source" "enum_pages_blocks_featured_products_source" DEFAULT 'latest',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_benefit_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_benefit_cards_items_icon" DEFAULT 'gift',
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_benefit_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_category_mosaic_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_pages_blocks_category_mosaic_tiles_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_category_mosaic" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_review_carousel_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"author" varchar,
  	"rating" numeric DEFAULT 5
  );
  
  CREATE TABLE "pages_blocks_review_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"rating_text" varchar,
  	"pause_label" varchar DEFAULT 'Pause reviews',
  	"play_label" varchar DEFAULT 'Play reviews',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_spotlight" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"product_id" integer,
  	"tag" varchar,
  	"description" varchar,
  	"view_product_label" varchar DEFAULT 'View product',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_panel_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"person_image_id" integer,
  	"person_note" varchar,
  	"signature" varchar,
  	"person_link_label" varchar DEFAULT '',
  	"person_link_link_type" "enum_pages_blocks_faq_panel_person_link_link_type" DEFAULT 'internal',
  	"person_link_url" varchar,
  	"person_link_new_tab" boolean DEFAULT false,
  	"eyebrow" varchar,
  	"title" varchar,
  	"button_label" varchar DEFAULT '',
  	"button_link_type" "enum_pages_blocks_faq_panel_button_link_type" DEFAULT 'internal',
  	"button_url" varchar,
  	"button_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "header" ADD COLUMN "overlay_on_home" boolean DEFAULT true;
  ALTER TABLE "footer" ADD COLUMN "column_one_description" varchar;
  ALTER TABLE "footer" ADD COLUMN "watermark_text" varchar;
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_cart_subtotal" varchar DEFAULT 'Subtotal';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_cart_checkout" varchar DEFAULT 'Checkout';
  ALTER TABLE "store_settings" ADD COLUMN "label_searching" varchar DEFAULT 'Searching...';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_results_title" varchar DEFAULT 'Search results';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_no_results" varchar DEFAULT 'No products found for';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_open" varchar DEFAULT 'Search all products';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_clear" varchar DEFAULT 'Clear search text';
  ALTER TABLE "store_settings" ADD COLUMN "label_menu_toggle" varchar DEFAULT 'Toggle navigation menu';
  ALTER TABLE "store_settings" ADD COLUMN "label_cart_open" varchar DEFAULT 'View shopping cart';
  ALTER TABLE "store_settings" ADD COLUMN "label_cart_close" varchar DEFAULT 'Close shopping cart';
  ALTER TABLE "store_settings" ADD COLUMN "label_remove_item" varchar DEFAULT 'Remove item';
  ALTER TABLE "store_settings" ADD COLUMN "label_decrease_qty" varchar DEFAULT 'Decrease quantity';
  ALTER TABLE "store_settings" ADD COLUMN "label_increase_qty" varchar DEFAULT 'Increase quantity';
  ALTER TABLE "store_settings" ADD COLUMN "label_dismiss" varchar DEFAULT 'Dismiss announcement';
  ALTER TABLE "store_settings" ADD COLUMN "label_image_placeholder" varchar DEFAULT 'Handmade artwork';
  ALTER TABLE "store_settings" ADD COLUMN "label_business_days" varchar DEFAULT 'business days';
  ALTER TABLE "store_settings" ADD COLUMN "label_days" varchar DEFAULT 'days';
  ALTER TABLE "store_settings" ADD COLUMN "label_sku" varchar DEFAULT 'SKU';
  ALTER TABLE "store_settings" ADD COLUMN "label_badge_new_arrival" varchar DEFAULT 'New arrival';
  ALTER TABLE "store_settings" ADD COLUMN "label_bank" varchar DEFAULT 'Bank';
  ALTER TABLE "store_settings" ADD COLUMN "label_account_title" varchar DEFAULT 'Account Title';
  ALTER TABLE "store_settings" ADD COLUMN "label_account_number" varchar DEFAULT 'Account Number';
  ALTER TABLE "store_settings" ADD COLUMN "label_raast_id" varchar DEFAULT 'Raast ID';
  ALTER TABLE "store_settings" ADD COLUMN "label_reference" varchar DEFAULT 'Reference';
  ALTER TABLE "store_settings" ADD COLUMN "label_status" varchar DEFAULT 'Status';
  ALTER TABLE "store_settings" ADD COLUMN "label_payment" varchar DEFAULT 'Payment';
  ALTER TABLE "store_settings" ADD COLUMN "label_error_heading" varchar DEFAULT 'Unable to load content';
  ALTER TABLE "store_settings" ADD COLUMN "label_error_description" varchar DEFAULT 'We experienced an issue loading this section. Please try again or refresh the page.';
  ALTER TABLE "store_settings" ADD COLUMN "label_try_again" varchar DEFAULT 'Try again';
  ALTER TABLE "store_settings" ADD COLUMN "default_country" varchar DEFAULT 'Pakistan';
  ALTER TABLE "store_settings" ADD COLUMN "message_required_fields" varchar DEFAULT 'Please complete required fields.';
  ALTER TABLE "store_settings" ADD COLUMN "message_required_address" varchar DEFAULT 'Please complete required delivery address fields.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_missing" varchar DEFAULT 'Please provide a valid coupon code.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_not_found" varchar DEFAULT 'Coupon code not found or has expired.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_not_active" varchar DEFAULT 'This coupon is not active yet.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_expired" varchar DEFAULT 'This coupon has expired.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_limit" varchar DEFAULT 'Coupon redemption limit has been reached.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_minimum" varchar DEFAULT 'Minimum order value of {amount} required for this coupon.';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_applied" varchar DEFAULT '{discount} discount applied!';
  ALTER TABLE "store_settings" ADD COLUMN "message_coupon_error" varchar DEFAULT 'Error validating coupon code.';
  ALTER TABLE "store_settings" ADD COLUMN "message_cart_empty" varchar DEFAULT 'Your cart is empty.';
  ALTER TABLE "store_settings" ADD COLUMN "message_shipping_required" varchar DEFAULT 'Complete shipping address is required.';
  ALTER TABLE "store_settings" ADD COLUMN "message_contact_required" varchar DEFAULT 'Full name and contact phone number are required.';
  ALTER TABLE "store_settings" ADD COLUMN "message_order_error" varchar DEFAULT 'An unexpected error occurred while processing your order. Please try again.';
  ALTER TABLE "store_settings" ADD COLUMN "province_options" varchar DEFAULT 'Punjab
  Sindh
  Khyber Pakhtunkhwa
  Balochistan
  Islamabad Capital Territory
  Azad Jammu & Kashmir
  Gilgit-Baltistan';
  ALTER TABLE "pages_blocks_editorial_hero" ADD CONSTRAINT "pages_blocks_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_hero" ADD CONSTRAINT "pages_blocks_editorial_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement_text_parts" ADD CONSTRAINT "pages_blocks_statement_text_parts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement_text_parts" ADD CONSTRAINT "pages_blocks_statement_text_parts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_statement_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement_text" ADD CONSTRAINT "pages_blocks_statement_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products" ADD CONSTRAINT "pages_blocks_featured_products_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products" ADD CONSTRAINT "pages_blocks_featured_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefit_cards_items" ADD CONSTRAINT "pages_blocks_benefit_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_benefit_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_benefit_cards" ADD CONSTRAINT "pages_blocks_benefit_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_mosaic_tiles" ADD CONSTRAINT "pages_blocks_category_mosaic_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_mosaic_tiles" ADD CONSTRAINT "pages_blocks_category_mosaic_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_mosaic"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_mosaic" ADD CONSTRAINT "pages_blocks_category_mosaic_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_review_carousel_reviews" ADD CONSTRAINT "pages_blocks_review_carousel_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_review_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_review_carousel" ADD CONSTRAINT "pages_blocks_review_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_spotlight" ADD CONSTRAINT "pages_blocks_product_spotlight_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_spotlight" ADD CONSTRAINT "pages_blocks_product_spotlight_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_panel_faqs" ADD CONSTRAINT "pages_blocks_faq_panel_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_panel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_panel" ADD CONSTRAINT "pages_blocks_faq_panel_person_image_id_media_id_fk" FOREIGN KEY ("person_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_panel" ADD CONSTRAINT "pages_blocks_faq_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_editorial_hero_order_idx" ON "pages_blocks_editorial_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_hero_parent_id_idx" ON "pages_blocks_editorial_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_hero_path_idx" ON "pages_blocks_editorial_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_editorial_hero_image_idx" ON "pages_blocks_editorial_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_statement_text_parts_order_idx" ON "pages_blocks_statement_text_parts" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_text_parts_parent_id_idx" ON "pages_blocks_statement_text_parts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_text_parts_image_idx" ON "pages_blocks_statement_text_parts" USING btree ("image_id");
  CREATE INDEX "pages_blocks_statement_text_order_idx" ON "pages_blocks_statement_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_text_parent_id_idx" ON "pages_blocks_statement_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_text_path_idx" ON "pages_blocks_statement_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_products_order_idx" ON "pages_blocks_featured_products" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_products_parent_id_idx" ON "pages_blocks_featured_products" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_products_path_idx" ON "pages_blocks_featured_products" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_products_category_idx" ON "pages_blocks_featured_products" USING btree ("category_id");
  CREATE INDEX "pages_blocks_benefit_cards_items_order_idx" ON "pages_blocks_benefit_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefit_cards_items_parent_id_idx" ON "pages_blocks_benefit_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefit_cards_order_idx" ON "pages_blocks_benefit_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_benefit_cards_parent_id_idx" ON "pages_blocks_benefit_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_benefit_cards_path_idx" ON "pages_blocks_benefit_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_category_mosaic_tiles_order_idx" ON "pages_blocks_category_mosaic_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_mosaic_tiles_parent_id_idx" ON "pages_blocks_category_mosaic_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_mosaic_tiles_image_idx" ON "pages_blocks_category_mosaic_tiles" USING btree ("image_id");
  CREATE INDEX "pages_blocks_category_mosaic_order_idx" ON "pages_blocks_category_mosaic" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_mosaic_parent_id_idx" ON "pages_blocks_category_mosaic" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_mosaic_path_idx" ON "pages_blocks_category_mosaic" USING btree ("_path");
  CREATE INDEX "pages_blocks_review_carousel_reviews_order_idx" ON "pages_blocks_review_carousel_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_review_carousel_reviews_parent_id_idx" ON "pages_blocks_review_carousel_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_review_carousel_order_idx" ON "pages_blocks_review_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_review_carousel_parent_id_idx" ON "pages_blocks_review_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_review_carousel_path_idx" ON "pages_blocks_review_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_spotlight_order_idx" ON "pages_blocks_product_spotlight" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_spotlight_parent_id_idx" ON "pages_blocks_product_spotlight" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_spotlight_path_idx" ON "pages_blocks_product_spotlight" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_spotlight_product_idx" ON "pages_blocks_product_spotlight" USING btree ("product_id");
  CREATE INDEX "pages_blocks_faq_panel_faqs_order_idx" ON "pages_blocks_faq_panel_faqs" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_panel_faqs_parent_id_idx" ON "pages_blocks_faq_panel_faqs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_panel_order_idx" ON "pages_blocks_faq_panel" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_panel_parent_id_idx" ON "pages_blocks_faq_panel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_panel_path_idx" ON "pages_blocks_faq_panel" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_panel_person_image_idx" ON "pages_blocks_faq_panel" USING btree ("person_image_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_editorial_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement_text_parts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_featured_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_benefit_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_benefit_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_category_mosaic_tiles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_category_mosaic" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_review_carousel_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_review_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_product_spotlight" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_panel_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_panel" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_editorial_hero" CASCADE;
  DROP TABLE "pages_blocks_statement_text_parts" CASCADE;
  DROP TABLE "pages_blocks_statement_text" CASCADE;
  DROP TABLE "pages_blocks_featured_products" CASCADE;
  DROP TABLE "pages_blocks_benefit_cards_items" CASCADE;
  DROP TABLE "pages_blocks_benefit_cards" CASCADE;
  DROP TABLE "pages_blocks_category_mosaic_tiles" CASCADE;
  DROP TABLE "pages_blocks_category_mosaic" CASCADE;
  DROP TABLE "pages_blocks_review_carousel_reviews" CASCADE;
  DROP TABLE "pages_blocks_review_carousel" CASCADE;
  DROP TABLE "pages_blocks_product_spotlight" CASCADE;
  DROP TABLE "pages_blocks_faq_panel_faqs" CASCADE;
  DROP TABLE "pages_blocks_faq_panel" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_media_fk";
  
  DROP INDEX "pages_rels_media_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "media_id";
  ALTER TABLE "header" DROP COLUMN "overlay_on_home";
  ALTER TABLE "footer" DROP COLUMN "column_one_description";
  ALTER TABLE "footer" DROP COLUMN "watermark_text";


  ALTER TABLE "store_settings" DROP COLUMN "label_searching";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_results_title";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_no_results";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_open";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_clear";
  ALTER TABLE "store_settings" DROP COLUMN "label_menu_toggle";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_open";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_close";
  ALTER TABLE "store_settings" DROP COLUMN "label_remove_item";
  ALTER TABLE "store_settings" DROP COLUMN "label_decrease_qty";
  ALTER TABLE "store_settings" DROP COLUMN "label_increase_qty";
  ALTER TABLE "store_settings" DROP COLUMN "label_dismiss";
  ALTER TABLE "store_settings" DROP COLUMN "label_image_placeholder";
  ALTER TABLE "store_settings" DROP COLUMN "label_business_days";
  ALTER TABLE "store_settings" DROP COLUMN "label_days";
  ALTER TABLE "store_settings" DROP COLUMN "label_sku";
  ALTER TABLE "store_settings" DROP COLUMN "label_badge_new_arrival";
  ALTER TABLE "store_settings" DROP COLUMN "label_bank";
  ALTER TABLE "store_settings" DROP COLUMN "label_account_title";
  ALTER TABLE "store_settings" DROP COLUMN "label_account_number";
  ALTER TABLE "store_settings" DROP COLUMN "label_raast_id";
  ALTER TABLE "store_settings" DROP COLUMN "label_reference";
  ALTER TABLE "store_settings" DROP COLUMN "label_status";
  ALTER TABLE "store_settings" DROP COLUMN "label_payment";
  ALTER TABLE "store_settings" DROP COLUMN "label_error_heading";
  ALTER TABLE "store_settings" DROP COLUMN "label_error_description";
  ALTER TABLE "store_settings" DROP COLUMN "label_try_again";
  ALTER TABLE "store_settings" DROP COLUMN "default_country";
  ALTER TABLE "store_settings" DROP COLUMN "message_required_fields";
  ALTER TABLE "store_settings" DROP COLUMN "message_required_address";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_missing";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_not_found";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_not_active";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_expired";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_limit";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_minimum";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_applied";
  ALTER TABLE "store_settings" DROP COLUMN "message_coupon_error";
  ALTER TABLE "store_settings" DROP COLUMN "message_cart_empty";
  ALTER TABLE "store_settings" DROP COLUMN "message_shipping_required";
  ALTER TABLE "store_settings" DROP COLUMN "message_contact_required";
  ALTER TABLE "store_settings" DROP COLUMN "message_order_error";
  ALTER TABLE "store_settings" DROP COLUMN "province_options";
  DROP TYPE "public"."enum_pages_blocks_editorial_hero_button_link_type";
  DROP TYPE "public"."enum_pages_blocks_statement_text_button_link_type";
  DROP TYPE "public"."enum_pages_blocks_featured_products_source";
  DROP TYPE "public"."enum_pages_blocks_benefit_cards_items_icon";
  DROP TYPE "public"."enum_pages_blocks_category_mosaic_tiles_link_type";
  DROP TYPE "public"."enum_pages_blocks_faq_panel_person_link_link_type";
  DROP TYPE "public"."enum_pages_blocks_faq_panel_button_link_type";`)
}
