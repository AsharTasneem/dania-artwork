import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_types_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "customers_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "orders_items_reference_images" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "product_types_rels" CASCADE;
  DROP TABLE "customers_rels" CASCADE;
  DROP TABLE "orders_items_reference_images" CASCADE;
  ALTER TABLE "product_types" DROP CONSTRAINT "product_types_featured_image_id_media_id_fk";
  
  ALTER TABLE "product_types" DROP CONSTRAINT "product_types_banner_image_id_media_id_fk";
  
  ALTER TABLE "categories" DROP CONSTRAINT "categories_parent_id_categories_id_fk";
  
  ALTER TABLE "seo_settings" DROP CONSTRAINT "seo_settings_default_o_g_image_id_media_id_fk";
  
  ALTER TABLE "seo_settings" DROP CONSTRAINT "seo_settings_site_favicon_id_media_id_fk";
  
  DROP INDEX "product_types_featured_image_idx";
  DROP INDEX "product_types_banner_image_idx";
  DROP INDEX "categories_parent_idx";
  DROP INDEX "seo_settings_default_o_g_image_idx";
  DROP INDEX "seo_settings_site_favicon_idx";
  ALTER TABLE "media" DROP COLUMN "caption";
  ALTER TABLE "product_types" DROP COLUMN "featured_image_id";
  ALTER TABLE "product_types" DROP COLUMN "banner_image_id";
  ALTER TABLE "product_types" DROP COLUMN "display_order";
  ALTER TABLE "categories" DROP COLUMN "parent_id";
  ALTER TABLE "categories" DROP COLUMN "display_order";
  ALTER TABLE "products" DROP COLUMN "allow_ref_upload";
  ALTER TABLE "products" DROP COLUMN "total_sales";
  ALTER TABLE "customers_addresses" DROP COLUMN "is_default";
  ALTER TABLE "reviews" DROP COLUMN "customer_name";
  ALTER TABLE "reviews" DROP COLUMN "comment";
  ALTER TABLE "reviews" DROP COLUMN "is_verified_purchase";
  ALTER TABLE "shipping_methods" DROP COLUMN "estimated_days";
  ALTER TABLE "header" DROP COLUMN "show_announcement";
  ALTER TABLE "footer" DROP COLUMN "column_four_pinterest_url";
  ALTER TABLE "store_settings" DROP COLUMN "enable_whats_app_support";
  ALTER TABLE "store_settings" DROP COLUMN "label_product_story_heading";
  ALTER TABLE "store_settings" DROP COLUMN "label_artisanal_specs_heading";
  ALTER TABLE "store_settings" DROP COLUMN "label_trust_handmade";
  ALTER TABLE "store_settings" DROP COLUMN "label_trust_delivery";
  ALTER TABLE "store_settings" DROP COLUMN "label_trust_guarantee";
  ALTER TABLE "store_settings" DROP COLUMN "label_trust_inquiries";
  ALTER TABLE "store_settings" DROP COLUMN "label_badge_new";
  ALTER TABLE "store_settings" DROP COLUMN "label_badge_featured";
  ALTER TABLE "store_settings" DROP COLUMN "label_view_full_cart";
  ALTER TABLE "store_settings" DROP COLUMN "label_stripe_title";
  ALTER TABLE "store_settings" DROP COLUMN "label_stripe_description";
  ALTER TABLE "store_settings" DROP COLUMN "label_catalog_disciplines";
  ALTER TABLE "store_settings" DROP COLUMN "label_catalog_all_creations";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_results_count";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_view_all";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_button";
  ALTER TABLE "store_settings" DROP COLUMN "label_searching";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_results_title";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_no_results";
  ALTER TABLE "store_settings" DROP COLUMN "label_search_clear";
  ALTER TABLE "store_settings" DROP COLUMN "label_sku";
  ALTER TABLE "store_settings" DROP COLUMN "label_badge_new_arrival";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_choose_option";
  ALTER TABLE "seo_settings" DROP COLUMN "default_o_g_image_id";
  ALTER TABLE "seo_settings" DROP COLUMN "site_favicon_id";
  ALTER TABLE "announcement_bar" DROP COLUMN "starts_at";
  ALTER TABLE "announcement_bar" DROP COLUMN "expires_at";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "product_types_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "customers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "orders_items_reference_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  ALTER TABLE "media" ADD COLUMN "caption" varchar;
  ALTER TABLE "product_types" ADD COLUMN "featured_image_id" integer;
  ALTER TABLE "product_types" ADD COLUMN "banner_image_id" integer;
  ALTER TABLE "product_types" ADD COLUMN "display_order" numeric DEFAULT 0;
  ALTER TABLE "categories" ADD COLUMN "parent_id" integer;
  ALTER TABLE "categories" ADD COLUMN "display_order" numeric DEFAULT 0;
  ALTER TABLE "products" ADD COLUMN "allow_ref_upload" boolean DEFAULT false;
  ALTER TABLE "products" ADD COLUMN "total_sales" numeric DEFAULT 0;
  ALTER TABLE "customers_addresses" ADD COLUMN "is_default" boolean DEFAULT false;
  ALTER TABLE "reviews" ADD COLUMN "customer_name" varchar NOT NULL;
  ALTER TABLE "reviews" ADD COLUMN "comment" varchar NOT NULL;
  ALTER TABLE "reviews" ADD COLUMN "is_verified_purchase" boolean DEFAULT false;
  ALTER TABLE "shipping_methods" ADD COLUMN "estimated_days" varchar DEFAULT '3 - 5 business days';
  ALTER TABLE "header" ADD COLUMN "show_announcement" boolean DEFAULT true;
  ALTER TABLE "footer" ADD COLUMN "column_four_pinterest_url" varchar DEFAULT 'https://pinterest.com/daniaartwork';
  ALTER TABLE "store_settings" ADD COLUMN "enable_whats_app_support" boolean DEFAULT true;
  ALTER TABLE "store_settings" ADD COLUMN "label_product_story_heading" varchar DEFAULT 'The story behind this piece';
  ALTER TABLE "store_settings" ADD COLUMN "label_artisanal_specs_heading" varchar DEFAULT 'Artisanal specifications';
  ALTER TABLE "store_settings" ADD COLUMN "label_trust_handmade" varchar DEFAULT '100% handmade artisanal craft';
  ALTER TABLE "store_settings" ADD COLUMN "label_trust_delivery" varchar DEFAULT 'Safe nationwide tracked delivery';
  ALTER TABLE "store_settings" ADD COLUMN "label_trust_guarantee" varchar DEFAULT 'Quality satisfaction guarantee';
  ALTER TABLE "store_settings" ADD COLUMN "label_trust_inquiries" varchar DEFAULT 'Custom bridal & gift inquiries';
  ALTER TABLE "store_settings" ADD COLUMN "label_badge_new" varchar DEFAULT 'New';
  ALTER TABLE "store_settings" ADD COLUMN "label_badge_featured" varchar DEFAULT 'Featured';
  ALTER TABLE "store_settings" ADD COLUMN "label_view_full_cart" varchar DEFAULT 'View Full Cart';
  ALTER TABLE "store_settings" ADD COLUMN "label_stripe_title" varchar DEFAULT 'International Cards (Stripe)';
  ALTER TABLE "store_settings" ADD COLUMN "label_stripe_description" varchar DEFAULT 'Pay securely with Visa, Mastercard, American Express.';
  ALTER TABLE "store_settings" ADD COLUMN "label_catalog_disciplines" varchar DEFAULT 'Craft disciplines';
  ALTER TABLE "store_settings" ADD COLUMN "label_catalog_all_creations" varchar DEFAULT 'All creations';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_results_count" varchar DEFAULT 'products found';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_view_all" varchar DEFAULT 'View all matching products in shop';
  ALTER TABLE "store_settings" ADD COLUMN "label_cart_button" varchar DEFAULT 'My Cart';
  ALTER TABLE "store_settings" ADD COLUMN "label_searching" varchar DEFAULT 'Searching...';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_results_title" varchar DEFAULT 'Search results';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_no_results" varchar DEFAULT 'No products found for';
  ALTER TABLE "store_settings" ADD COLUMN "label_search_clear" varchar DEFAULT 'Clear search text';
  ALTER TABLE "store_settings" ADD COLUMN "label_sku" varchar DEFAULT 'SKU';
  ALTER TABLE "store_settings" ADD COLUMN "label_badge_new_arrival" varchar DEFAULT 'New arrival';
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_choose_option" varchar DEFAULT 'Please choose an option for {title} on its product page.';
  ALTER TABLE "seo_settings" ADD COLUMN "default_o_g_image_id" integer;
  ALTER TABLE "seo_settings" ADD COLUMN "site_favicon_id" integer;
  ALTER TABLE "announcement_bar" ADD COLUMN "starts_at" timestamp(3) with time zone;
  ALTER TABLE "announcement_bar" ADD COLUMN "expires_at" timestamp(3) with time zone;
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items_reference_images" ADD CONSTRAINT "orders_items_reference_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items_reference_images" ADD CONSTRAINT "orders_items_reference_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "product_types_rels_order_idx" ON "product_types_rels" USING btree ("order");
  CREATE INDEX "product_types_rels_parent_idx" ON "product_types_rels" USING btree ("parent_id");
  CREATE INDEX "product_types_rels_path_idx" ON "product_types_rels" USING btree ("path");
  CREATE INDEX "product_types_rels_categories_id_idx" ON "product_types_rels" USING btree ("categories_id");
  CREATE INDEX "customers_rels_order_idx" ON "customers_rels" USING btree ("order");
  CREATE INDEX "customers_rels_parent_idx" ON "customers_rels" USING btree ("parent_id");
  CREATE INDEX "customers_rels_path_idx" ON "customers_rels" USING btree ("path");
  CREATE INDEX "customers_rels_products_id_idx" ON "customers_rels" USING btree ("products_id");
  CREATE INDEX "orders_items_reference_images_order_idx" ON "orders_items_reference_images" USING btree ("_order");
  CREATE INDEX "orders_items_reference_images_parent_id_idx" ON "orders_items_reference_images" USING btree ("_parent_id");
  CREATE INDEX "orders_items_reference_images_image_idx" ON "orders_items_reference_images" USING btree ("image_id");
  ALTER TABLE "product_types" ADD CONSTRAINT "product_types_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_types" ADD CONSTRAINT "product_types_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_default_o_g_image_id_media_id_fk" FOREIGN KEY ("default_o_g_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_site_favicon_id_media_id_fk" FOREIGN KEY ("site_favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "product_types_featured_image_idx" ON "product_types" USING btree ("featured_image_id");
  CREATE INDEX "product_types_banner_image_idx" ON "product_types" USING btree ("banner_image_id");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "seo_settings_default_o_g_image_idx" ON "seo_settings" USING btree ("default_o_g_image_id");
  CREATE INDEX "seo_settings_site_favicon_idx" ON "seo_settings" USING btree ("site_favicon_id");`)
}
