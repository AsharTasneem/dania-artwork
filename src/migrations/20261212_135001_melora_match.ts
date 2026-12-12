import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "navigation_items_featured" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"url" varchar
  );
  
  ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "card_subtitle" varchar;
  ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "details" varchar;
  ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "care" varchar;
  ALTER TABLE "pages_blocks_category_mosaic_tiles" ADD COLUMN IF NOT EXISTS "note" varchar;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "person_image_id" integer;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "person_name" varchar;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "person_role" varchar;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "reply_note" varchar;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "studio_heading" varchar;
  ALTER TABLE "pages_blocks_contact_section" ADD COLUMN IF NOT EXISTS "quick_heading" varchar;
  ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "kicker" varchar;
  ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "cover_image_id" integer;
  ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "cover_button_label" varchar;
  ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "cover_button_url" varchar;
  ALTER TABLE "header" ADD COLUMN IF NOT EXISTS "show_logo_image" boolean DEFAULT false;
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_view_bag" varchar DEFAULT 'View bag';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_cart_item" varchar DEFAULT 'item';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_cart_items" varchar DEFAULT 'items';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "message_free_shipping_away" varchar DEFAULT 'You are {amount} away from free shipping.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "message_free_shipping_done" varchar DEFAULT 'Your order ships free.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_cart_note" varchar DEFAULT 'Discount codes and shipping come next.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_details" varchar DEFAULT 'Details';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_care" varchar DEFAULT 'Care';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_shipping_returns" varchar DEFAULT 'Shipping and returns';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_pairs_well" varchar DEFAULT 'Pairs well with';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_most_loved" varchar DEFAULT 'Most loved right now';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_all" varchar DEFAULT 'All';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_all_categories" varchar DEFAULT 'All categories';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_any_price" varchar DEFAULT 'Any price';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_up_to" varchar DEFAULT 'Up to';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_sort_featured" varchar DEFAULT 'Featured';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_sort_price_asc" varchar DEFAULT 'Price: low to high';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_sort_price_desc" varchar DEFAULT 'Price: high to low';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_piece" varchar DEFAULT 'piece';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_pieces" varchar DEFAULT 'pieces';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_catalog_kicker" varchar DEFAULT 'Collection';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_checkout_title" varchar DEFAULT 'Checkout';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_section_contact" varchar DEFAULT 'Contact';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_section_delivery" varchar DEFAULT 'Delivery';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_section_shipping" varchar DEFAULT 'Shipping';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "label_section_payment" varchar DEFAULT 'Payment';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "text_shipping_returns" varchar DEFAULT 'Placeholder: add your shipping and returns summary here.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "text_ship_note" varchar DEFAULT 'Placeholder: add your dispatch time here.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "text_catalog_intro" varchar DEFAULT 'Handmade pieces for everyday moments.';
  ALTER TABLE "store_settings" ADD COLUMN IF NOT EXISTS "price_options" varchar DEFAULT '1000
  2000
  5000';
  ALTER TABLE "navigation_items_featured" ADD CONSTRAINT "navigation_items_featured_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items_featured" ADD CONSTRAINT "navigation_items_featured_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "navigation_items_featured_order_idx" ON "navigation_items_featured" USING btree ("_order");
  CREATE INDEX "navigation_items_featured_parent_id_idx" ON "navigation_items_featured" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_featured_image_idx" ON "navigation_items_featured" USING btree ("image_id");
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_person_image_id_media_id_fk" FOREIGN KEY ("person_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_contact_section_person_image_idx" ON "pages_blocks_contact_section" USING btree ("person_image_id");
  CREATE INDEX "pages_cover_image_idx" ON "pages" USING btree ("cover_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "navigation_items_featured" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "navigation_items_featured" CASCADE;
  ALTER TABLE "pages_blocks_contact_section" DROP CONSTRAINT "pages_blocks_contact_section_person_image_id_media_id_fk";
  
  ALTER TABLE "pages" DROP CONSTRAINT "pages_cover_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_contact_section_person_image_idx";
  DROP INDEX "pages_cover_image_idx";
  ALTER TABLE "products" DROP COLUMN "card_subtitle";
  ALTER TABLE "products" DROP COLUMN "details";
  ALTER TABLE "products" DROP COLUMN "care";
  ALTER TABLE "pages_blocks_category_mosaic_tiles" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "person_image_id";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "person_name";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "person_role";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "reply_note";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "studio_heading";
  ALTER TABLE "pages_blocks_contact_section" DROP COLUMN "quick_heading";
  ALTER TABLE "pages" DROP COLUMN "kicker";
  ALTER TABLE "pages" DROP COLUMN "cover_image_id";
  ALTER TABLE "pages" DROP COLUMN "cover_button_label";
  ALTER TABLE "pages" DROP COLUMN "cover_button_url";
  ALTER TABLE "header" DROP COLUMN "show_logo_image";
  ALTER TABLE "store_settings" DROP COLUMN "label_view_bag";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_item";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_items";
  ALTER TABLE "store_settings" DROP COLUMN "message_free_shipping_away";
  ALTER TABLE "store_settings" DROP COLUMN "message_free_shipping_done";
  ALTER TABLE "store_settings" DROP COLUMN "label_cart_note";
  ALTER TABLE "store_settings" DROP COLUMN "label_details";
  ALTER TABLE "store_settings" DROP COLUMN "label_care";
  ALTER TABLE "store_settings" DROP COLUMN "label_shipping_returns";
  ALTER TABLE "store_settings" DROP COLUMN "label_pairs_well";
  ALTER TABLE "store_settings" DROP COLUMN "label_most_loved";
  ALTER TABLE "store_settings" DROP COLUMN "label_all";
  ALTER TABLE "store_settings" DROP COLUMN "label_all_categories";
  ALTER TABLE "store_settings" DROP COLUMN "label_any_price";
  ALTER TABLE "store_settings" DROP COLUMN "label_up_to";
  ALTER TABLE "store_settings" DROP COLUMN "label_sort_featured";
  ALTER TABLE "store_settings" DROP COLUMN "label_sort_price_asc";
  ALTER TABLE "store_settings" DROP COLUMN "label_sort_price_desc";
  ALTER TABLE "store_settings" DROP COLUMN "label_piece";
  ALTER TABLE "store_settings" DROP COLUMN "label_pieces";
  ALTER TABLE "store_settings" DROP COLUMN "label_catalog_kicker";
  ALTER TABLE "store_settings" DROP COLUMN "label_checkout_title";
  ALTER TABLE "store_settings" DROP COLUMN "label_section_contact";
  ALTER TABLE "store_settings" DROP COLUMN "label_section_delivery";
  ALTER TABLE "store_settings" DROP COLUMN "label_section_shipping";
  ALTER TABLE "store_settings" DROP COLUMN "label_section_payment";
  ALTER TABLE "store_settings" DROP COLUMN "text_shipping_returns";
  ALTER TABLE "store_settings" DROP COLUMN "text_ship_note";
  ALTER TABLE "store_settings" DROP COLUMN "text_catalog_intro";
  ALTER TABLE "store_settings" DROP COLUMN "price_options";`)
}
