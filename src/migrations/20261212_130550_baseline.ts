import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'artisan_assistant');
  CREATE TYPE "public"."enum_product_attributes_type" AS ENUM('text', 'number', 'select', 'multi_select', 'boolean');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published', 'archived');
  CREATE TYPE "public"."enum_products_inventory_type" AS ENUM('ready_to_ship', 'made_to_order');
  CREATE TYPE "public"."enum_orders_items_inventory_type_snapshot" AS ENUM('ready_to_ship', 'made_to_order');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('pending_payment', 'in_crafting_queue', 'artisan_crafting', 'ready_to_ship', 'dispatched', 'delivered', 'cancelled', 'refunded');
  CREATE TYPE "public"."enum_orders_payment_status" AS ENUM('unpaid', 'paid', 'refunded', 'failed');
  CREATE TYPE "public"."enum_orders_payment_method" AS ENUM('safepay', 'cod', 'bank_transfer', 'stripe');
  CREATE TYPE "public"."enum_discounts_type" AS ENUM('percentage', 'fixed');
  CREATE TYPE "public"."enum_reviews_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TYPE "public"."enum_pages_blocks_hero_slider_slides_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."promo_left_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."promo_banner_left_accent" AS ENUM('olive', 'neutral', 'tan');
  CREATE TYPE "public"."promo_right_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."promo_banner_right_accent" AS ENUM('olive', 'neutral', 'tan');
  CREATE TYPE "public"."enum_cat_quad_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."prod_showcase_query_mode" AS ENUM('featured', 'new_arrivals', 'by_category', 'manual');
  CREATE TYPE "public"."enum_prod_showcase_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."img_text_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_image_text_section_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."rich_text_container_width" AS ENUM('narrow', 'standard', 'wide');
  CREATE TYPE "public"."enum_homepage_layout_blocks_hero_slider_slides_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_homepage_layout_blocks_image_text_section_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_footer_column_two_links_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_footer_column_three_links_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_footer_legal_links_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_navigation_items_children_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_navigation_items_link_type" AS ENUM('internal', 'custom');
  CREATE TYPE "public"."enum_store_settings_base_currency" AS ENUM('PKR', 'USD');
  CREATE TYPE "public"."enum_announcement_bar_link_type" AS ENUM('internal', 'custom');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'admin' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "product_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"description" varchar,
  	"featured_image_id" integer,
  	"banner_image_id" integer,
  	"display_order" numeric DEFAULT 0,
  	"is_active" boolean DEFAULT true,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "product_types_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"attribute_groups_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "attribute_groups" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"description" varchar,
  	"display_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "product_attributes_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "product_attributes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"group_id" integer NOT NULL,
  	"type" "enum_product_attributes_type" DEFAULT 'text' NOT NULL,
  	"unit" varchar,
  	"is_required" boolean DEFAULT false,
  	"show_on_product_page" boolean DEFAULT true,
  	"is_filterable" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"parent_id" integer,
  	"description" varchar,
  	"thumbnail_id" integer,
  	"cover_image_id" integer,
  	"display_order" numeric DEFAULT 0,
  	"is_visible" boolean DEFAULT true,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "product_variants" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"sku" varchar,
  	"price_override" numeric,
  	"stock_quantity" numeric DEFAULT 0,
  	"options" jsonb,
  	"image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"sku" varchar,
  	"status" "enum_products_status" DEFAULT 'draft' NOT NULL,
  	"product_type_id" integer,
  	"price" numeric DEFAULT 0,
  	"sale_price" numeric,
  	"cost_price" numeric,
  	"inventory_type" "enum_products_inventory_type" DEFAULT 'ready_to_ship' NOT NULL,
  	"stock_quantity" numeric DEFAULT 1,
  	"prep_time_min_days" numeric DEFAULT 3,
  	"prep_time_max_days" numeric DEFAULT 7,
  	"allow_custom_notes" boolean DEFAULT false,
  	"custom_notes_prompt" varchar,
  	"allow_ref_upload" boolean DEFAULT false,
  	"max_custom_chars" numeric DEFAULT 150,
  	"short_description" varchar,
  	"description" jsonb,
  	"dynamic_attributes" jsonb,
  	"has_variants" boolean DEFAULT false,
  	"is_featured" boolean DEFAULT false,
  	"is_new_arrival" boolean DEFAULT true,
  	"total_sales" numeric DEFAULT 0,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer,
  	"tags_id" integer,
  	"product_variants_id" integer
  );
  
  CREATE TABLE "customers_addresses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"street" varchar NOT NULL,
  	"apartment" varchar,
  	"city" varchar NOT NULL,
  	"province" varchar NOT NULL,
  	"postal_code" varchar NOT NULL,
  	"country" varchar DEFAULT 'Pakistan' NOT NULL,
  	"is_default" boolean DEFAULT false
  );
  
  CREATE TABLE "customers_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "customers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"phone" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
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
  
  CREATE TABLE "orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"product_title_snapshot" varchar NOT NULL,
  	"unit_price_snapshot" numeric NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"inventory_type_snapshot" "enum_orders_items_inventory_type_snapshot",
  	"custom_notes" varchar
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_number" varchar NOT NULL,
  	"customer_id" integer,
  	"guest_info_full_name" varchar,
  	"guest_info_email" varchar,
  	"guest_info_phone" varchar,
  	"shipping_address_street" varchar NOT NULL,
  	"shipping_address_apartment" varchar,
  	"shipping_address_city" varchar NOT NULL,
  	"shipping_address_province" varchar NOT NULL,
  	"shipping_address_postal_code" varchar NOT NULL,
  	"shipping_address_country" varchar DEFAULT 'Pakistan' NOT NULL,
  	"status" "enum_orders_status" DEFAULT 'pending_payment' NOT NULL,
  	"payment_status" "enum_orders_payment_status" DEFAULT 'unpaid' NOT NULL,
  	"payment_method" "enum_orders_payment_method" NOT NULL,
  	"subtotal" numeric NOT NULL,
  	"shipping_fee" numeric DEFAULT 0 NOT NULL,
  	"discount_total" numeric DEFAULT 0,
  	"total_amount" numeric NOT NULL,
  	"applied_discount_code" varchar,
  	"tracking_number" varchar,
  	"courier_name" varchar,
  	"customer_notes" varchar,
  	"internal_workshop_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "discounts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar NOT NULL,
  	"type" "enum_discounts_type" DEFAULT 'percentage' NOT NULL,
  	"value" numeric NOT NULL,
  	"min_order_value" numeric DEFAULT 0,
  	"max_redemptions" numeric,
  	"redemption_count" numeric DEFAULT 0,
  	"valid_from" timestamp(3) with time zone,
  	"valid_until" timestamp(3) with time zone,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"customer_name" varchar NOT NULL,
  	"rating" numeric NOT NULL,
  	"title" varchar NOT NULL,
  	"comment" varchar NOT NULL,
  	"is_verified_purchase" boolean DEFAULT false,
  	"status" "enum_reviews_status" DEFAULT 'pending',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "shipping_methods" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"base_fee" numeric DEFAULT 250 NOT NULL,
  	"free_shipping_threshold" numeric,
  	"estimated_days" varchar DEFAULT '3 - 5 business days',
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"subhead" varchar,
  	"image_id" integer,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_pages_blocks_hero_slider_slides_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_promo_split_banners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"banner_left_tagline" varchar,
  	"banner_left_headline" varchar,
  	"banner_left_label" varchar DEFAULT '',
  	"banner_left_link_type" "promo_left_link_type" DEFAULT 'internal',
  	"banner_left_url" varchar,
  	"banner_left_new_tab" boolean DEFAULT false,
  	"banner_left_image_id" integer,
  	"banner_left_accent_color" "promo_banner_left_accent" DEFAULT 'olive',
  	"banner_right_tagline" varchar,
  	"banner_right_headline" varchar,
  	"banner_right_label" varchar DEFAULT '',
  	"banner_right_link_type" "promo_right_link_type" DEFAULT 'internal',
  	"banner_right_url" varchar,
  	"banner_right_new_tab" boolean DEFAULT false,
  	"banner_right_image_id" integer,
  	"banner_right_accent_color" "promo_banner_right_accent" DEFAULT 'neutral',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_category_quad_grid_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"label_override" varchar,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_cat_quad_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"custom_image_id" integer
  );
  
  CREATE TABLE "pages_blocks_category_quad_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"query_mode" "prod_showcase_query_mode" DEFAULT 'featured',
  	"selected_category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_prod_showcase_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_instagram_community_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"post_url" varchar
  );
  
  CREATE TABLE "pages_blocks_instagram_community" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tagline" varchar DEFAULT 'COMMUNITY',
  	"headline" varchar DEFAULT 'SHOP OUR INSTAGRAM @DANIAARTWORK',
  	"instagram_url" varchar DEFAULT 'https://instagram.com/daniaartwork',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"subhead" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "img_text_position" DEFAULT 'left',
  	"label" varchar DEFAULT '',
  	"link_type" "enum_pages_blocks_image_text_section_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"container_width" "rich_text_container_width" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'WHAT OUR COLLECTORS SAY',
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_section_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"subhead" varchar,
  	"description" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"whatsapp_number" varchar,
  	"hours" varchar,
  	"location" varchar,
  	"whatsapp_button_label" varchar DEFAULT 'Start WhatsApp Conversation',
  	"name_label" varchar DEFAULT 'Your Name',
  	"name_placeholder" varchar DEFAULT 'Full Name',
  	"email_label" varchar DEFAULT 'Email Address',
  	"email_placeholder" varchar DEFAULT 'name@example.com',
  	"phone_label" varchar DEFAULT 'Contact Phone / WhatsApp',
  	"phone_placeholder" varchar DEFAULT '+92 300 1234567',
  	"topic_label" varchar DEFAULT 'Topic of Inquiry',
  	"message_label" varchar DEFAULT 'Message & Dimensions',
  	"message_placeholder" varchar DEFAULT 'Tell us about the craft, desired color tones, canvas size, or delivery target date...',
  	"submit_button_label" varchar DEFAULT 'Send Studio Message',
  	"success_title" varchar DEFAULT 'Message Received',
  	"success_message" varchar DEFAULT 'Thank you for reaching out! Our studio team will review your inquiry and respond promptly.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"support_whatsapp" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"content" jsonb,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"categories_id" integer,
  	"product_types_id" integer,
  	"products_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"author" varchar NOT NULL,
  	"author_title" varchar DEFAULT 'Verified Collector',
  	"rating" numeric DEFAULT 5,
  	"avatar_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"product_types_id" integer,
  	"attribute_groups_id" integer,
  	"product_attributes_id" integer,
  	"categories_id" integer,
  	"product_variants_id" integer,
  	"tags_id" integer,
  	"products_id" integer,
  	"customers_id" integer,
  	"orders_id" integer,
  	"discounts_id" integer,
  	"reviews_id" integer,
  	"shipping_methods_id" integer,
  	"pages_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"customers_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "homepage_layout_blocks_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar NOT NULL,
  	"subhead" varchar,
  	"image_id" integer,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_homepage_layout_blocks_hero_slider_slides_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "homepage_layout_blocks_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_promo_split_banners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"banner_left_tagline" varchar,
  	"banner_left_headline" varchar NOT NULL,
  	"banner_left_label" varchar DEFAULT '',
  	"banner_left_link_type" "promo_left_link_type" DEFAULT 'internal',
  	"banner_left_url" varchar,
  	"banner_left_new_tab" boolean DEFAULT false,
  	"banner_left_image_id" integer,
  	"banner_left_accent_color" "promo_banner_left_accent" DEFAULT 'olive',
  	"banner_right_tagline" varchar,
  	"banner_right_headline" varchar NOT NULL,
  	"banner_right_label" varchar DEFAULT '',
  	"banner_right_link_type" "promo_right_link_type" DEFAULT 'internal',
  	"banner_right_url" varchar,
  	"banner_right_new_tab" boolean DEFAULT false,
  	"banner_right_image_id" integer,
  	"banner_right_accent_color" "promo_banner_right_accent" DEFAULT 'neutral',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_category_quad_grid_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"label_override" varchar,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_cat_quad_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"custom_image_id" integer
  );
  
  CREATE TABLE "homepage_layout_blocks_category_quad_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_product_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"query_mode" "prod_showcase_query_mode" DEFAULT 'featured',
  	"selected_category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_prod_showcase_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_instagram_community_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"post_url" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_instagram_community" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tagline" varchar DEFAULT 'COMMUNITY',
  	"headline" varchar DEFAULT 'SHOP OUR INSTAGRAM @DANIAARTWORK' NOT NULL,
  	"instagram_url" varchar DEFAULT 'https://instagram.com/daniaartwork',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_image_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar NOT NULL,
  	"subhead" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "img_text_position" DEFAULT 'left',
  	"label" varchar DEFAULT '',
  	"link_type" "enum_homepage_layout_blocks_image_text_section_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb NOT NULL,
  	"container_width" "rich_text_container_width" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'WHAT OUR COLLECTORS SAY' NOT NULL,
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_layout" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_layout_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"categories_id" integer,
  	"product_types_id" integer,
  	"products_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand_name" varchar,
  	"tagline" varchar,
  	"logo_id" integer,
  	"show_announcement" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_column_two_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_footer_column_two_links_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "footer_column_three_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_footer_column_three_links_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_footer_legal_links_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"column_one_studio_name" varchar DEFAULT 'soul & lane / Dania Artwork',
  	"column_one_support_phone" varchar DEFAULT '+92 300 1234567',
  	"column_one_support_email" varchar DEFAULT 'support@daniaartwork.com',
  	"column_two_column_title" varchar DEFAULT 'COLLECTIONS',
  	"column_three_column_title" varchar DEFAULT 'CUSTOMER SERVICE',
  	"column_four_column_title" varchar DEFAULT 'SOCIAL',
  	"column_four_instagram_url" varchar DEFAULT 'https://instagram.com/daniaartwork',
  	"column_four_pinterest_url" varchar DEFAULT 'https://pinterest.com/daniaartwork',
  	"column_four_facebook_url" varchar DEFAULT 'https://facebook.com/daniaartwork',
  	"column_four_youtube_url" varchar DEFAULT 'https://youtube.com/@daniaartwork',
  	"column_four_social_description" varchar DEFAULT 'Connect with our workshop community to see behind-the-scenes painting and crochet drops.',
  	"copyright_text" varchar DEFAULT '© 2026 Dania Artwork & Handmade Crafts. All rights reserved.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"categories_id" integer,
  	"product_types_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "navigation_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_navigation_items_children_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_navigation_items_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"badge_text" varchar
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "navigation_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"categories_id" integer,
  	"product_types_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "store_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"store_name" varchar DEFAULT 'Dania Artwork & Handmade Crafts' NOT NULL,
  	"base_currency" "enum_store_settings_base_currency" DEFAULT 'PKR' NOT NULL,
  	"currency_symbol" varchar DEFAULT 'Rs.' NOT NULL,
  	"support_email" varchar DEFAULT 'support@daniaartwork.com' NOT NULL,
  	"support_phone" varchar DEFAULT '+92 300 1234567',
  	"enable_whats_app_support" boolean DEFAULT true,
  	"whats_app_number" varchar DEFAULT '+923001234567',
  	"whatsapp_order_template" varchar DEFAULT 'Hello Dania Artwork studio! I have placed Order {orderNumber}. Could you please confirm my order?',
  	"bank_name" varchar DEFAULT 'Meezan Bank Limited',
  	"account_title" varchar DEFAULT 'Dania Artwork Studio',
  	"account_number" varchar DEFAULT '0284-0103948291',
  	"raast_id" varchar DEFAULT '03001234567',
  	"bank_transfer_instructions" varchar DEFAULT 'To confirm and queue your handmade order, please transfer the total amount to our official studio account:',
  	"bank_transfer_receipt_notice" varchar DEFAULT 'Once transferred, kindly WhatsApp a screenshot of your receipt along with your order number.',
  	"cod_notice" varchar DEFAULT 'Our team will verify your phone number via WhatsApp or call before dispatching with courier.',
  	"label_product_story_heading" varchar DEFAULT 'The story behind this piece',
  	"label_artisanal_specs_heading" varchar DEFAULT 'Artisanal specifications',
  	"label_trust_handmade" varchar DEFAULT '100% handmade artisanal craft',
  	"label_trust_delivery" varchar DEFAULT 'Safe nationwide tracked delivery',
  	"label_trust_guarantee" varchar DEFAULT 'Quality satisfaction guarantee',
  	"label_trust_inquiries" varchar DEFAULT 'Custom bridal & gift inquiries',
  	"label_add_to_cart" varchar DEFAULT 'Add to cart',
  	"label_select_option" varchar DEFAULT 'Select option',
  	"label_sold_out" varchar DEFAULT 'Sold out',
  	"label_custom_notes_prompt" varchar DEFAULT 'Personalization / custom notes',
  	"placeholder_custom_notes" varchar DEFAULT 'e.g. Inscribe ''With love, Dania'' or specify custom bouquet wrap color.',
  	"label_badge_new" varchar DEFAULT 'New',
  	"label_badge_featured" varchar DEFAULT 'Featured',
  	"label_badge_sale" varchar DEFAULT 'Sale',
  	"label_stock_ready_to_ship" varchar DEFAULT 'Ready to ship',
  	"label_stock_made_to_order" varchar DEFAULT 'Made to order',
  	"label_stock_units_available" varchar DEFAULT 'available in studio stock',
  	"label_full_name" varchar DEFAULT 'Full Name',
  	"placeholder_full_name" varchar DEFAULT 'e.g. Ayesha Khan',
  	"label_email" varchar DEFAULT 'Email Address (Optional)',
  	"placeholder_email" varchar DEFAULT 'ayesha@example.com',
  	"label_phone" varchar DEFAULT 'Mobile / WhatsApp Phone',
  	"placeholder_phone" varchar DEFAULT '+92 300 1234567',
  	"label_street_address" varchar DEFAULT 'Street Address & House No.',
  	"placeholder_street_address" varchar DEFAULT 'House 12, Street 4, Sector F-7/2',
  	"label_apartment" varchar DEFAULT 'Apartment, Suite, Unit, Landmark (Optional)',
  	"placeholder_apartment" varchar DEFAULT 'Near City School / 2nd Floor',
  	"label_city" varchar DEFAULT 'City',
  	"placeholder_city" varchar DEFAULT 'e.g. Lahore, Islamabad, Karachi',
  	"label_province" varchar DEFAULT 'Province',
  	"label_postal_code" varchar DEFAULT 'Postal Code',
  	"placeholder_postal_code" varchar DEFAULT '44000',
  	"label_country" varchar DEFAULT 'Country',
  	"label_whatsapp_updates" varchar DEFAULT 'Send crafting progress updates and courier tracking via WhatsApp',
  	"label_order_notes" varchar DEFAULT 'Order Notes & Customization Details (Optional)',
  	"placeholder_order_notes" varchar DEFAULT 'e.g. Please wrap with gift packaging ribbon, or note on preferred delivery timing...',
  	"label_coupon_code" varchar DEFAULT 'Promo / Coupon Code',
  	"placeholder_coupon_code" varchar DEFAULT 'e.g. WELCOME10',
  	"label_apply_coupon" varchar DEFAULT 'Apply',
  	"label_order_summary" varchar DEFAULT 'Order Summary',
  	"label_items_subtotal" varchar DEFAULT 'Items Subtotal',
  	"label_estimated_shipping" varchar DEFAULT 'Estimated Shipping',
  	"label_calculated_at_checkout" varchar DEFAULT 'Calculated at Checkout',
  	"label_courier_shipping" varchar DEFAULT 'Courier Shipping',
  	"label_discount" varchar DEFAULT 'Discount',
  	"label_total_payable" varchar DEFAULT 'Total Payable',
  	"label_total_estimated" varchar DEFAULT 'Total Estimated',
  	"label_free_shipping" varchar DEFAULT 'FREE',
  	"label_proceed_to_checkout" varchar DEFAULT 'Proceed to Checkout',
  	"label_place_order" varchar DEFAULT 'Place Order Now',
  	"label_processing_order" varchar DEFAULT 'Processing Order...',
  	"label_back_to_cart" varchar DEFAULT 'Back to Cart',
  	"label_clear_entire_cart" varchar DEFAULT 'Clear Entire Cart',
  	"label_continue_browsing" varchar DEFAULT 'Continue Browsing',
  	"label_explore_products" varchar DEFAULT 'Explore All Products',
  	"label_view_full_cart" varchar DEFAULT 'View Full Cart',
  	"label_authentic_badge" varchar DEFAULT '100% Authentic Handcrafted Creations',
  	"label_cart_made_to_order_notice" varchar DEFAULT 'Your order contains bespoke made-to-order items. Entire order will dispatch together once crafting is completed.',
  	"label_cod_title" varchar DEFAULT 'Cash on Delivery (COD)',
  	"label_cod_description" varchar DEFAULT 'Pay cash in hand to courier upon package delivery.',
  	"label_bank_transfer_title" varchar DEFAULT 'Direct Bank Transfer / Raast Instant Payment',
  	"label_bank_transfer_description" varchar DEFAULT 'Transfer directly via Raast ID or Bank Account. Verification via WhatsApp receipt.',
  	"label_safepay_title" varchar DEFAULT 'Safepay (Debit / Credit Cards & Digital Wallets)',
  	"label_safepay_description" varchar DEFAULT 'Instant secure checkout via Pakistani debit cards, credit cards, or mobile wallets.',
  	"label_stripe_title" varchar DEFAULT 'International Cards (Stripe)',
  	"label_stripe_description" varchar DEFAULT 'Pay securely with Visa, Mastercard, American Express.',
  	"label_standard_shipping_title" varchar DEFAULT 'Standard Courier Delivery (TCS / Trax / Leopards)',
  	"label_standard_shipping_subtitle" varchar DEFAULT '3–5 business days across Pakistan',
  	"label_express_shipping_title" varchar DEFAULT 'Express Courier Delivery (Air Priority)',
  	"label_express_shipping_subtitle" varchar DEFAULT '1–2 business days (Major cities)',
  	"label_order_success_badge" varchar DEFAULT 'Order Successfully Received',
  	"label_order_success_title" varchar DEFAULT 'Thank You For Supporting Handcrafted Art',
  	"label_order_success_notice" varchar DEFAULT 'A confirmation notice has been prepared for our studio workshop.',
  	"label_delivery_details" varchar DEFAULT 'Delivery Details',
  	"label_items_in_order" varchar DEFAULT 'Items in This Order',
  	"label_whats_app_support" varchar DEFAULT 'WhatsApp Studio Support',
  	"label_continue_shopping" varchar DEFAULT 'Continue Shopping',
  	"label_cart_heading" varchar DEFAULT 'Shopping Cart',
  	"label_cart_empty_heading" varchar DEFAULT 'Your Cart is Empty',
  	"label_cart_empty_subtext" varchar DEFAULT 'Discover our handmade collections of paintings, crochet plushies, and bouquets.',
  	"label_not_found_badge" varchar DEFAULT '404 — Page Not Found',
  	"label_not_found_heading" varchar DEFAULT 'Creation Not Located',
  	"label_not_found_description" varchar DEFAULT 'The studio page or artisanal creation you are searching for does not exist or has been relocated within our catalog.',
  	"label_not_found_home_button" varchar DEFAULT 'Return Home',
  	"label_not_found_shop_button" varchar DEFAULT 'Explore All Products',
  	"label_catalog_disciplines" varchar DEFAULT 'Craft disciplines',
  	"label_catalog_categories" varchar DEFAULT 'Categories',
  	"label_catalog_all_creations" varchar DEFAULT 'All creations',
  	"label_catalog_no_products" varchar DEFAULT 'No products found',
  	"label_catalog_clear_filters" varchar DEFAULT 'Clear filters',
  	"label_catalog_no_creations_description" varchar DEFAULT 'No creations currently match the selected criteria.',
  	"label_search_placeholder" varchar DEFAULT 'Search creations...',
  	"label_search_results_count" varchar DEFAULT 'products found',
  	"label_search_view_all" varchar DEFAULT 'View all matching products in shop',
  	"label_cart_button" varchar DEFAULT 'My Cart',
  	"label_breadcrumb_home" varchar DEFAULT 'Home',
  	"label_breadcrumb_shop" varchar DEFAULT 'Shop',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"default_meta_title" varchar DEFAULT 'Dania Artwork | Handmade Paintings, Crochet & Artisanal Crafts' NOT NULL,
  	"default_meta_description" varchar DEFAULT 'Discover bespoke handmade paintings, delicate crochet wearables, pipe cleaner floral bouquets, and personalized artisanal gifts handcrafted by Dania.' NOT NULL,
  	"default_o_g_image_id" integer,
  	"site_favicon_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "announcement_bar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"message_text" varchar DEFAULT 'Free shipping nationwide on orders over Rs. 3,500 | Handcrafted with love' NOT NULL,
  	"label" varchar DEFAULT '',
  	"link_type" "enum_announcement_bar_link_type" DEFAULT 'internal',
  	"url" varchar,
  	"new_tab" boolean DEFAULT false,
  	"background_color" varchar DEFAULT 'var(--color-primary)',
  	"text_color" varchar DEFAULT '#FFFFFF',
  	"starts_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone,
  	"is_active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "announcement_bar_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"categories_id" integer,
  	"product_types_id" integer,
  	"products_id" integer
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_types" ADD CONSTRAINT "product_types_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_types" ADD CONSTRAINT "product_types_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_attribute_groups_fk" FOREIGN KEY ("attribute_groups_id") REFERENCES "public"."attribute_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_attributes_options" ADD CONSTRAINT "product_attributes_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_attributes" ADD CONSTRAINT "product_attributes_group_id_attribute_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."attribute_groups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_product_type_id_product_types_id_fk" FOREIGN KEY ("product_type_id") REFERENCES "public"."product_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_addresses" ADD CONSTRAINT "customers_addresses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_sessions" ADD CONSTRAINT "customers_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "customers_rels" ADD CONSTRAINT "customers_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items_reference_images" ADD CONSTRAINT "orders_items_reference_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items_reference_images" ADD CONSTRAINT "orders_items_reference_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reviews" ADD CONSTRAINT "reviews_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_faqs" ADD CONSTRAINT "pages_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider_slides" ADD CONSTRAINT "pages_blocks_hero_slider_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider_slides" ADD CONSTRAINT "pages_blocks_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider" ADD CONSTRAINT "pages_blocks_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_promo_split_banners" ADD CONSTRAINT "pages_blocks_promo_split_banners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_promo_split_banners" ADD CONSTRAINT "pages_blocks_promo_split_banners_banner_left_image__f5340f93_fk" FOREIGN KEY ("banner_left_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_promo_split_banners" ADD CONSTRAINT "pages_blocks_promo_split_banners_banner_right_image_3fdd71f0_fk" FOREIGN KEY ("banner_right_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_quad_grid_categories" ADD CONSTRAINT "pages_blocks_category_quad_grid_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_category_quad_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_quad_grid_categories" ADD CONSTRAINT "pages_blocks_category_quad_grid_categories_category_b55bf0c1_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_quad_grid_categories" ADD CONSTRAINT "pages_blocks_category_quad_grid_categories_custom_i_9c1e9018_fk" FOREIGN KEY ("custom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_category_quad_grid" ADD CONSTRAINT "pages_blocks_category_quad_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_showcase" ADD CONSTRAINT "pages_blocks_product_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_showcase" ADD CONSTRAINT "pages_blocks_product_showcase_selected_category_id__4041b598_fk" FOREIGN KEY ("selected_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_instagram_community_photos" ADD CONSTRAINT "pages_blocks_instagram_community_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_instagram_community_photos" ADD CONSTRAINT "pages_blocks_instagram_community_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_instagram_community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_instagram_community" ADD CONSTRAINT "pages_blocks_instagram_community_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_section" ADD CONSTRAINT "pages_blocks_image_text_section_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_section" ADD CONSTRAINT "pages_blocks_image_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section_topics" ADD CONSTRAINT "pages_blocks_contact_section_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_accordion" ADD CONSTRAINT "pages_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_attribute_groups_fk" FOREIGN KEY ("attribute_groups_id") REFERENCES "public"."attribute_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_attributes_fk" FOREIGN KEY ("product_attributes_id") REFERENCES "public"."product_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_customers_fk" FOREIGN KEY ("customers_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_discounts_fk" FOREIGN KEY ("discounts_id") REFERENCES "public"."discounts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_shipping_methods_fk" FOREIGN KEY ("shipping_methods_id") REFERENCES "public"."shipping_methods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_customers_fk" FOREIGN KEY ("customers_id") REFERENCES "public"."customers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_hero_slider_slides" ADD CONSTRAINT "homepage_layout_blocks_hero_slider_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_hero_slider_slides" ADD CONSTRAINT "homepage_layout_blocks_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout_blocks_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_hero_slider" ADD CONSTRAINT "homepage_layout_blocks_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_promo_split_banners" ADD CONSTRAINT "homepage_layout_blocks_promo_split_banners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_promo_split_banners" ADD CONSTRAINT "homepage_layout_blocks_promo_split_banners_banner_l_e289188c_fk" FOREIGN KEY ("banner_left_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_promo_split_banners" ADD CONSTRAINT "homepage_layout_blocks_promo_split_banners_banner_r_682e9ce1_fk" FOREIGN KEY ("banner_right_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_category_quad_grid_categories" ADD CONSTRAINT "homepage_layout_blocks_category_quad_grid_categorie_03b25557_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout_blocks_category_quad_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_category_quad_grid_categories" ADD CONSTRAINT "homepage_layout_blocks_category_quad_grid_categorie_9f0c4212_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_category_quad_grid_categories" ADD CONSTRAINT "homepage_layout_blocks_category_quad_grid_categorie_ba3eed95_fk" FOREIGN KEY ("custom_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_category_quad_grid" ADD CONSTRAINT "homepage_layout_blocks_category_quad_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ADD CONSTRAINT "homepage_layout_blocks_product_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ADD CONSTRAINT "homepage_layout_blocks_product_showcase_selected_ca_0dfbfffb_fk" FOREIGN KEY ("selected_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_instagram_community_photos" ADD CONSTRAINT "homepage_layout_blocks_instagram_community_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout_blocks_instagram_community"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_instagram_community_photos" ADD CONSTRAINT "homepage_layout_blocks_instagram_community_photos_i_d1bcf649_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ADD CONSTRAINT "homepage_layout_blocks_instagram_community_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_image_text_section" ADD CONSTRAINT "homepage_layout_blocks_image_text_section_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_image_text_section" ADD CONSTRAINT "homepage_layout_blocks_image_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_rich_text" ADD CONSTRAINT "homepage_layout_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_testimonials" ADD CONSTRAINT "homepage_layout_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_layout_rels" ADD CONSTRAINT "homepage_layout_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_column_two_links" ADD CONSTRAINT "footer_column_two_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_column_three_links" ADD CONSTRAINT "footer_column_three_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_rels" ADD CONSTRAINT "navigation_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_default_o_g_image_id_media_id_fk" FOREIGN KEY ("default_o_g_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_site_favicon_id_media_id_fk" FOREIGN KEY ("site_favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "announcement_bar_rels" ADD CONSTRAINT "announcement_bar_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."announcement_bar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "announcement_bar_rels" ADD CONSTRAINT "announcement_bar_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "announcement_bar_rels" ADD CONSTRAINT "announcement_bar_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "announcement_bar_rels" ADD CONSTRAINT "announcement_bar_rels_product_types_fk" FOREIGN KEY ("product_types_id") REFERENCES "public"."product_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "announcement_bar_rels" ADD CONSTRAINT "announcement_bar_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE UNIQUE INDEX "product_types_slug_idx" ON "product_types" USING btree ("slug");
  CREATE INDEX "product_types_featured_image_idx" ON "product_types" USING btree ("featured_image_id");
  CREATE INDEX "product_types_banner_image_idx" ON "product_types" USING btree ("banner_image_id");
  CREATE INDEX "product_types_updated_at_idx" ON "product_types" USING btree ("updated_at");
  CREATE INDEX "product_types_created_at_idx" ON "product_types" USING btree ("created_at");
  CREATE INDEX "product_types_rels_order_idx" ON "product_types_rels" USING btree ("order");
  CREATE INDEX "product_types_rels_parent_idx" ON "product_types_rels" USING btree ("parent_id");
  CREATE INDEX "product_types_rels_path_idx" ON "product_types_rels" USING btree ("path");
  CREATE INDEX "product_types_rels_attribute_groups_id_idx" ON "product_types_rels" USING btree ("attribute_groups_id");
  CREATE INDEX "product_types_rels_categories_id_idx" ON "product_types_rels" USING btree ("categories_id");
  CREATE UNIQUE INDEX "attribute_groups_slug_idx" ON "attribute_groups" USING btree ("slug");
  CREATE INDEX "attribute_groups_updated_at_idx" ON "attribute_groups" USING btree ("updated_at");
  CREATE INDEX "attribute_groups_created_at_idx" ON "attribute_groups" USING btree ("created_at");
  CREATE INDEX "product_attributes_options_order_idx" ON "product_attributes_options" USING btree ("_order");
  CREATE INDEX "product_attributes_options_parent_id_idx" ON "product_attributes_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "product_attributes_slug_idx" ON "product_attributes" USING btree ("slug");
  CREATE INDEX "product_attributes_group_idx" ON "product_attributes" USING btree ("group_id");
  CREATE INDEX "product_attributes_updated_at_idx" ON "product_attributes" USING btree ("updated_at");
  CREATE INDEX "product_attributes_created_at_idx" ON "product_attributes" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "categories_thumbnail_idx" ON "categories" USING btree ("thumbnail_id");
  CREATE INDEX "categories_cover_image_idx" ON "categories" USING btree ("cover_image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "product_variants_sku_idx" ON "product_variants" USING btree ("sku");
  CREATE INDEX "product_variants_image_idx" ON "product_variants" USING btree ("image_id");
  CREATE INDEX "product_variants_updated_at_idx" ON "product_variants" USING btree ("updated_at");
  CREATE INDEX "product_variants_created_at_idx" ON "product_variants" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "products_images_order_idx" ON "products_images" USING btree ("_order");
  CREATE INDEX "products_images_parent_id_idx" ON "products_images" USING btree ("_parent_id");
  CREATE INDEX "products_images_image_idx" ON "products_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_sku_idx" ON "products" USING btree ("sku");
  CREATE INDEX "products_product_type_idx" ON "products" USING btree ("product_type_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_categories_id_idx" ON "products_rels" USING btree ("categories_id");
  CREATE INDEX "products_rels_tags_id_idx" ON "products_rels" USING btree ("tags_id");
  CREATE INDEX "products_rels_product_variants_id_idx" ON "products_rels" USING btree ("product_variants_id");
  CREATE INDEX "customers_addresses_order_idx" ON "customers_addresses" USING btree ("_order");
  CREATE INDEX "customers_addresses_parent_id_idx" ON "customers_addresses" USING btree ("_parent_id");
  CREATE INDEX "customers_sessions_order_idx" ON "customers_sessions" USING btree ("_order");
  CREATE INDEX "customers_sessions_parent_id_idx" ON "customers_sessions" USING btree ("_parent_id");
  CREATE INDEX "customers_updated_at_idx" ON "customers" USING btree ("updated_at");
  CREATE INDEX "customers_created_at_idx" ON "customers" USING btree ("created_at");
  CREATE UNIQUE INDEX "customers_email_idx" ON "customers" USING btree ("email");
  CREATE INDEX "customers_rels_order_idx" ON "customers_rels" USING btree ("order");
  CREATE INDEX "customers_rels_parent_idx" ON "customers_rels" USING btree ("parent_id");
  CREATE INDEX "customers_rels_path_idx" ON "customers_rels" USING btree ("path");
  CREATE INDEX "customers_rels_products_id_idx" ON "customers_rels" USING btree ("products_id");
  CREATE INDEX "orders_items_reference_images_order_idx" ON "orders_items_reference_images" USING btree ("_order");
  CREATE INDEX "orders_items_reference_images_parent_id_idx" ON "orders_items_reference_images" USING btree ("_parent_id");
  CREATE INDEX "orders_items_reference_images_image_idx" ON "orders_items_reference_images" USING btree ("image_id");
  CREATE INDEX "orders_items_order_idx" ON "orders_items" USING btree ("_order");
  CREATE INDEX "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
  CREATE INDEX "orders_items_product_idx" ON "orders_items" USING btree ("product_id");
  CREATE UNIQUE INDEX "orders_order_number_idx" ON "orders" USING btree ("order_number");
  CREATE INDEX "orders_customer_idx" ON "orders" USING btree ("customer_id");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE UNIQUE INDEX "discounts_code_idx" ON "discounts" USING btree ("code");
  CREATE INDEX "discounts_updated_at_idx" ON "discounts" USING btree ("updated_at");
  CREATE INDEX "discounts_created_at_idx" ON "discounts" USING btree ("created_at");
  CREATE INDEX "reviews_product_idx" ON "reviews" USING btree ("product_id");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "shipping_methods_updated_at_idx" ON "shipping_methods" USING btree ("updated_at");
  CREATE INDEX "shipping_methods_created_at_idx" ON "shipping_methods" USING btree ("created_at");
  CREATE INDEX "pages_faqs_order_idx" ON "pages_faqs" USING btree ("_order");
  CREATE INDEX "pages_faqs_parent_id_idx" ON "pages_faqs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slider_slides_order_idx" ON "pages_blocks_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slider_slides_parent_id_idx" ON "pages_blocks_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slider_slides_image_idx" ON "pages_blocks_hero_slider_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hero_slider_order_idx" ON "pages_blocks_hero_slider" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slider_parent_id_idx" ON "pages_blocks_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slider_path_idx" ON "pages_blocks_hero_slider" USING btree ("_path");
  CREATE INDEX "pages_blocks_promo_split_banners_order_idx" ON "pages_blocks_promo_split_banners" USING btree ("_order");
  CREATE INDEX "pages_blocks_promo_split_banners_parent_id_idx" ON "pages_blocks_promo_split_banners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_promo_split_banners_path_idx" ON "pages_blocks_promo_split_banners" USING btree ("_path");
  CREATE INDEX "pages_blocks_promo_split_banners_banner_left_banner_left_idx" ON "pages_blocks_promo_split_banners" USING btree ("banner_left_image_id");
  CREATE INDEX "pages_blocks_promo_split_banners_banner_right_banner_rig_idx" ON "pages_blocks_promo_split_banners" USING btree ("banner_right_image_id");
  CREATE INDEX "pages_blocks_category_quad_grid_categories_order_idx" ON "pages_blocks_category_quad_grid_categories" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_quad_grid_categories_parent_id_idx" ON "pages_blocks_category_quad_grid_categories" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_quad_grid_categories_category_idx" ON "pages_blocks_category_quad_grid_categories" USING btree ("category_id");
  CREATE INDEX "pages_blocks_category_quad_grid_categories_custom_image_idx" ON "pages_blocks_category_quad_grid_categories" USING btree ("custom_image_id");
  CREATE INDEX "pages_blocks_category_quad_grid_order_idx" ON "pages_blocks_category_quad_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_category_quad_grid_parent_id_idx" ON "pages_blocks_category_quad_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_category_quad_grid_path_idx" ON "pages_blocks_category_quad_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_showcase_order_idx" ON "pages_blocks_product_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_showcase_parent_id_idx" ON "pages_blocks_product_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_showcase_path_idx" ON "pages_blocks_product_showcase" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_showcase_selected_category_idx" ON "pages_blocks_product_showcase" USING btree ("selected_category_id");
  CREATE INDEX "pages_blocks_instagram_community_photos_order_idx" ON "pages_blocks_instagram_community_photos" USING btree ("_order");
  CREATE INDEX "pages_blocks_instagram_community_photos_parent_id_idx" ON "pages_blocks_instagram_community_photos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_instagram_community_photos_image_idx" ON "pages_blocks_instagram_community_photos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_instagram_community_order_idx" ON "pages_blocks_instagram_community" USING btree ("_order");
  CREATE INDEX "pages_blocks_instagram_community_parent_id_idx" ON "pages_blocks_instagram_community" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_instagram_community_path_idx" ON "pages_blocks_instagram_community" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_text_section_order_idx" ON "pages_blocks_image_text_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_text_section_parent_id_idx" ON "pages_blocks_image_text_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_section_path_idx" ON "pages_blocks_image_text_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_text_section_image_idx" ON "pages_blocks_image_text_section" USING btree ("image_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_topics_order_idx" ON "pages_blocks_contact_section_topics" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_section_topics_parent_id_idx" ON "pages_blocks_contact_section_topics" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_section_order_idx" ON "pages_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_section_parent_id_idx" ON "pages_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_section_path_idx" ON "pages_blocks_contact_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_accordion_order_idx" ON "pages_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_accordion_parent_id_idx" ON "pages_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_path_idx" ON "pages_blocks_faq_accordion" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_categories_id_idx" ON "pages_rels" USING btree ("categories_id");
  CREATE INDEX "pages_rels_product_types_id_idx" ON "pages_rels" USING btree ("product_types_id");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id");
  CREATE INDEX "testimonials_avatar_idx" ON "testimonials" USING btree ("avatar_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_product_types_id_idx" ON "payload_locked_documents_rels" USING btree ("product_types_id");
  CREATE INDEX "payload_locked_documents_rels_attribute_groups_id_idx" ON "payload_locked_documents_rels" USING btree ("attribute_groups_id");
  CREATE INDEX "payload_locked_documents_rels_product_attributes_id_idx" ON "payload_locked_documents_rels" USING btree ("product_attributes_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_product_variants_id_idx" ON "payload_locked_documents_rels" USING btree ("product_variants_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_customers_id_idx" ON "payload_locked_documents_rels" USING btree ("customers_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_discounts_id_idx" ON "payload_locked_documents_rels" USING btree ("discounts_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_shipping_methods_id_idx" ON "payload_locked_documents_rels" USING btree ("shipping_methods_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_rels_customers_id_idx" ON "payload_preferences_rels" USING btree ("customers_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_layout_blocks_hero_slider_slides_order_idx" ON "homepage_layout_blocks_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_hero_slider_slides_parent_id_idx" ON "homepage_layout_blocks_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_hero_slider_slides_image_idx" ON "homepage_layout_blocks_hero_slider_slides" USING btree ("image_id");
  CREATE INDEX "homepage_layout_blocks_hero_slider_order_idx" ON "homepage_layout_blocks_hero_slider" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_hero_slider_parent_id_idx" ON "homepage_layout_blocks_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_hero_slider_path_idx" ON "homepage_layout_blocks_hero_slider" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_promo_split_banners_order_idx" ON "homepage_layout_blocks_promo_split_banners" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_promo_split_banners_parent_id_idx" ON "homepage_layout_blocks_promo_split_banners" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_promo_split_banners_path_idx" ON "homepage_layout_blocks_promo_split_banners" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_promo_split_banners_banner_left_b_idx" ON "homepage_layout_blocks_promo_split_banners" USING btree ("banner_left_image_id");
  CREATE INDEX "homepage_layout_blocks_promo_split_banners_banner_right__idx" ON "homepage_layout_blocks_promo_split_banners" USING btree ("banner_right_image_id");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_categories_order_idx" ON "homepage_layout_blocks_category_quad_grid_categories" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_categori_a3c8a1e3_idx" ON "homepage_layout_blocks_category_quad_grid_categories" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_categories_cat_idx" ON "homepage_layout_blocks_category_quad_grid_categories" USING btree ("category_id");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_categories_cus_idx" ON "homepage_layout_blocks_category_quad_grid_categories" USING btree ("custom_image_id");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_order_idx" ON "homepage_layout_blocks_category_quad_grid" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_parent_id_idx" ON "homepage_layout_blocks_category_quad_grid" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_category_quad_grid_path_idx" ON "homepage_layout_blocks_category_quad_grid" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_product_showcase_order_idx" ON "homepage_layout_blocks_product_showcase" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_product_showcase_parent_id_idx" ON "homepage_layout_blocks_product_showcase" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_product_showcase_path_idx" ON "homepage_layout_blocks_product_showcase" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_product_showcase_selected_categor_idx" ON "homepage_layout_blocks_product_showcase" USING btree ("selected_category_id");
  CREATE INDEX "homepage_layout_blocks_instagram_community_photos_order_idx" ON "homepage_layout_blocks_instagram_community_photos" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_instagram_community_photos_parent_id_idx" ON "homepage_layout_blocks_instagram_community_photos" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_instagram_community_photos_image_idx" ON "homepage_layout_blocks_instagram_community_photos" USING btree ("image_id");
  CREATE INDEX "homepage_layout_blocks_instagram_community_order_idx" ON "homepage_layout_blocks_instagram_community" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_instagram_community_parent_id_idx" ON "homepage_layout_blocks_instagram_community" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_instagram_community_path_idx" ON "homepage_layout_blocks_instagram_community" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_image_text_section_order_idx" ON "homepage_layout_blocks_image_text_section" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_image_text_section_parent_id_idx" ON "homepage_layout_blocks_image_text_section" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_image_text_section_path_idx" ON "homepage_layout_blocks_image_text_section" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_image_text_section_image_idx" ON "homepage_layout_blocks_image_text_section" USING btree ("image_id");
  CREATE INDEX "homepage_layout_blocks_rich_text_order_idx" ON "homepage_layout_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_rich_text_parent_id_idx" ON "homepage_layout_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_rich_text_path_idx" ON "homepage_layout_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "homepage_layout_blocks_testimonials_order_idx" ON "homepage_layout_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "homepage_layout_blocks_testimonials_parent_id_idx" ON "homepage_layout_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "homepage_layout_blocks_testimonials_path_idx" ON "homepage_layout_blocks_testimonials" USING btree ("_path");
  CREATE INDEX "homepage_layout_rels_order_idx" ON "homepage_layout_rels" USING btree ("order");
  CREATE INDEX "homepage_layout_rels_parent_idx" ON "homepage_layout_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_layout_rels_path_idx" ON "homepage_layout_rels" USING btree ("path");
  CREATE INDEX "homepage_layout_rels_pages_id_idx" ON "homepage_layout_rels" USING btree ("pages_id");
  CREATE INDEX "homepage_layout_rels_categories_id_idx" ON "homepage_layout_rels" USING btree ("categories_id");
  CREATE INDEX "homepage_layout_rels_product_types_id_idx" ON "homepage_layout_rels" USING btree ("product_types_id");
  CREATE INDEX "homepage_layout_rels_products_id_idx" ON "homepage_layout_rels" USING btree ("products_id");
  CREATE INDEX "homepage_layout_rels_testimonials_id_idx" ON "homepage_layout_rels" USING btree ("testimonials_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE INDEX "footer_column_two_links_order_idx" ON "footer_column_two_links" USING btree ("_order");
  CREATE INDEX "footer_column_two_links_parent_id_idx" ON "footer_column_two_links" USING btree ("_parent_id");
  CREATE INDEX "footer_column_three_links_order_idx" ON "footer_column_three_links" USING btree ("_order");
  CREATE INDEX "footer_column_three_links_parent_id_idx" ON "footer_column_three_links" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_categories_id_idx" ON "footer_rels" USING btree ("categories_id");
  CREATE INDEX "footer_rels_product_types_id_idx" ON "footer_rels" USING btree ("product_types_id");
  CREATE INDEX "footer_rels_products_id_idx" ON "footer_rels" USING btree ("products_id");
  CREATE INDEX "navigation_items_children_order_idx" ON "navigation_items_children" USING btree ("_order");
  CREATE INDEX "navigation_items_children_parent_id_idx" ON "navigation_items_children" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_rels_order_idx" ON "navigation_rels" USING btree ("order");
  CREATE INDEX "navigation_rels_parent_idx" ON "navigation_rels" USING btree ("parent_id");
  CREATE INDEX "navigation_rels_path_idx" ON "navigation_rels" USING btree ("path");
  CREATE INDEX "navigation_rels_pages_id_idx" ON "navigation_rels" USING btree ("pages_id");
  CREATE INDEX "navigation_rels_categories_id_idx" ON "navigation_rels" USING btree ("categories_id");
  CREATE INDEX "navigation_rels_product_types_id_idx" ON "navigation_rels" USING btree ("product_types_id");
  CREATE INDEX "navigation_rels_products_id_idx" ON "navigation_rels" USING btree ("products_id");
  CREATE INDEX "seo_settings_default_o_g_image_idx" ON "seo_settings" USING btree ("default_o_g_image_id");
  CREATE INDEX "seo_settings_site_favicon_idx" ON "seo_settings" USING btree ("site_favicon_id");
  CREATE INDEX "announcement_bar_rels_order_idx" ON "announcement_bar_rels" USING btree ("order");
  CREATE INDEX "announcement_bar_rels_parent_idx" ON "announcement_bar_rels" USING btree ("parent_id");
  CREATE INDEX "announcement_bar_rels_path_idx" ON "announcement_bar_rels" USING btree ("path");
  CREATE INDEX "announcement_bar_rels_pages_id_idx" ON "announcement_bar_rels" USING btree ("pages_id");
  CREATE INDEX "announcement_bar_rels_categories_id_idx" ON "announcement_bar_rels" USING btree ("categories_id");
  CREATE INDEX "announcement_bar_rels_product_types_id_idx" ON "announcement_bar_rels" USING btree ("product_types_id");
  CREATE INDEX "announcement_bar_rels_products_id_idx" ON "announcement_bar_rels" USING btree ("products_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "product_types" CASCADE;
  DROP TABLE "product_types_rels" CASCADE;
  DROP TABLE "attribute_groups" CASCADE;
  DROP TABLE "product_attributes_options" CASCADE;
  DROP TABLE "product_attributes" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "product_variants" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "products_images" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "customers_addresses" CASCADE;
  DROP TABLE "customers_sessions" CASCADE;
  DROP TABLE "customers" CASCADE;
  DROP TABLE "customers_rels" CASCADE;
  DROP TABLE "orders_items_reference_images" CASCADE;
  DROP TABLE "orders_items" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "discounts" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "shipping_methods" CASCADE;
  DROP TABLE "pages_faqs" CASCADE;
  DROP TABLE "pages_blocks_hero_slider_slides" CASCADE;
  DROP TABLE "pages_blocks_hero_slider" CASCADE;
  DROP TABLE "pages_blocks_promo_split_banners" CASCADE;
  DROP TABLE "pages_blocks_category_quad_grid_categories" CASCADE;
  DROP TABLE "pages_blocks_category_quad_grid" CASCADE;
  DROP TABLE "pages_blocks_product_showcase" CASCADE;
  DROP TABLE "pages_blocks_instagram_community_photos" CASCADE;
  DROP TABLE "pages_blocks_instagram_community" CASCADE;
  DROP TABLE "pages_blocks_image_text_section" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_contact_section_topics" CASCADE;
  DROP TABLE "pages_blocks_contact_section" CASCADE;
  DROP TABLE "pages_blocks_faq_accordion" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "homepage_layout_blocks_hero_slider_slides" CASCADE;
  DROP TABLE "homepage_layout_blocks_hero_slider" CASCADE;
  DROP TABLE "homepage_layout_blocks_promo_split_banners" CASCADE;
  DROP TABLE "homepage_layout_blocks_category_quad_grid_categories" CASCADE;
  DROP TABLE "homepage_layout_blocks_category_quad_grid" CASCADE;
  DROP TABLE "homepage_layout_blocks_product_showcase" CASCADE;
  DROP TABLE "homepage_layout_blocks_instagram_community_photos" CASCADE;
  DROP TABLE "homepage_layout_blocks_instagram_community" CASCADE;
  DROP TABLE "homepage_layout_blocks_image_text_section" CASCADE;
  DROP TABLE "homepage_layout_blocks_rich_text" CASCADE;
  DROP TABLE "homepage_layout_blocks_testimonials" CASCADE;
  DROP TABLE "homepage_layout" CASCADE;
  DROP TABLE "homepage_layout_rels" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_column_two_links" CASCADE;
  DROP TABLE "footer_column_three_links" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "navigation_items_children" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "navigation_rels" CASCADE;
  DROP TABLE "store_settings" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "announcement_bar" CASCADE;
  DROP TABLE "announcement_bar_rels" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_product_attributes_type";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum_products_inventory_type";
  DROP TYPE "public"."enum_orders_items_inventory_type_snapshot";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_orders_payment_status";
  DROP TYPE "public"."enum_orders_payment_method";
  DROP TYPE "public"."enum_discounts_type";
  DROP TYPE "public"."enum_reviews_status";
  DROP TYPE "public"."enum_pages_blocks_hero_slider_slides_link_type";
  DROP TYPE "public"."promo_left_link_type";
  DROP TYPE "public"."promo_banner_left_accent";
  DROP TYPE "public"."promo_right_link_type";
  DROP TYPE "public"."promo_banner_right_accent";
  DROP TYPE "public"."enum_cat_quad_link_type";
  DROP TYPE "public"."prod_showcase_query_mode";
  DROP TYPE "public"."enum_prod_showcase_link_type";
  DROP TYPE "public"."img_text_position";
  DROP TYPE "public"."enum_pages_blocks_image_text_section_link_type";
  DROP TYPE "public"."rich_text_container_width";
  DROP TYPE "public"."enum_homepage_layout_blocks_hero_slider_slides_link_type";
  DROP TYPE "public"."enum_homepage_layout_blocks_image_text_section_link_type";
  DROP TYPE "public"."enum_footer_column_two_links_link_type";
  DROP TYPE "public"."enum_footer_column_three_links_link_type";
  DROP TYPE "public"."enum_footer_legal_links_link_type";
  DROP TYPE "public"."enum_navigation_items_children_link_type";
  DROP TYPE "public"."enum_navigation_items_link_type";
  DROP TYPE "public"."enum_store_settings_base_currency";
  DROP TYPE "public"."enum_announcement_bar_link_type";`)
}
