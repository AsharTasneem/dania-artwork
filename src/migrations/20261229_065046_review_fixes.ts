import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_faq_accordion" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_faq_accordion" CASCADE;
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'artisan_assistant';
  ALTER TABLE "pages_blocks_review_carousel" ALTER COLUMN "pause_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_review_carousel" ALTER COLUMN "play_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_product_spotlight" ALTER COLUMN "view_product_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "tagline" DROP DEFAULT;
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "headline" DROP DEFAULT;
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "instagram_url" DROP DEFAULT;
  ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "title" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "whatsapp_button_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "name_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "name_placeholder" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "email_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "email_placeholder" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "phone_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "phone_placeholder" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "topic_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "message_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "message_placeholder" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "submit_button_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "success_title" DROP DEFAULT;
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "success_message" DROP DEFAULT;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "tagline" DROP DEFAULT;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "headline" DROP DEFAULT;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "headline" DROP NOT NULL;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "instagram_url" DROP DEFAULT;
  ALTER TABLE "homepage_layout_blocks_testimonials" ALTER COLUMN "title" DROP DEFAULT;
  ALTER TABLE "homepage_layout_blocks_testimonials" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "orders" ADD COLUMN "whatsapp_updates" boolean DEFAULT true;
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_choose_option" varchar DEFAULT 'Please choose an option for {title} on its product page.';
  ALTER TABLE "store_settings" ADD COLUMN "label_main_navigation" varchar DEFAULT 'Main menu';
  ALTER TABLE "store_settings" ADD COLUMN "label_skip_to_content" varchar DEFAULT 'Skip to content';
  ALTER TABLE "store_settings" ADD COLUMN "label_breadcrumb" varchar DEFAULT 'Breadcrumb';
  ALTER TABLE "store_settings" ADD COLUMN "label_previous_page" varchar DEFAULT 'Previous';
  ALTER TABLE "store_settings" ADD COLUMN "label_next_page" varchar DEFAULT 'Next';
  ALTER TABLE "store_settings" ADD COLUMN "label_page_of" varchar DEFAULT 'Page {page} of {total}';
  ALTER TABLE "store_settings" ADD COLUMN "label_previous_slide" varchar DEFAULT 'Previous slide';
  ALTER TABLE "store_settings" ADD COLUMN "label_next_slide" varchar DEFAULT 'Next slide';
  ALTER TABLE "store_settings" ADD COLUMN "label_go_to_slide" varchar DEFAULT 'Go to slide {n}';
  ALTER TABLE "store_settings" ADD COLUMN "label_pause_slides" varchar DEFAULT 'Pause slideshow';
  ALTER TABLE "store_settings" ADD COLUMN "label_play_slides" varchar DEFAULT 'Play slideshow';
  ALTER TABLE "store_settings" ADD COLUMN "order_status_labels" varchar DEFAULT 'pending_payment: Waiting for payment
  in_crafting_queue: In the crafting queue
  artisan_crafting: Being made in the studio
  ready_to_ship: Ready to ship
  dispatched: On its way
  delivered: Delivered
  cancelled: Cancelled
  refunded: Refunded';
  ALTER TABLE "store_settings" ADD COLUMN "payment_status_labels" varchar DEFAULT 'unpaid: Unpaid
  paid: Paid
  refunded: Refunded
  failed: Failed';
  ALTER TABLE "store_settings" ADD COLUMN "payment_method_labels" varchar DEFAULT 'cod: Cash on delivery
  bank_transfer: Bank transfer
  safepay: Card or wallet
  stripe: International card';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  
  ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'admin';
  ALTER TABLE "pages_blocks_review_carousel" ALTER COLUMN "pause_label" SET DEFAULT 'Pause reviews';
  ALTER TABLE "pages_blocks_review_carousel" ALTER COLUMN "play_label" SET DEFAULT 'Play reviews';
  ALTER TABLE "pages_blocks_product_spotlight" ALTER COLUMN "view_product_label" SET DEFAULT 'View product';
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "tagline" SET DEFAULT 'COMMUNITY';
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "headline" SET DEFAULT 'SHOP OUR INSTAGRAM @DANIAARTWORK';
  ALTER TABLE "pages_blocks_instagram_community" ALTER COLUMN "instagram_url" SET DEFAULT 'https://instagram.com/daniaartwork';
  ALTER TABLE "pages_blocks_testimonials" ALTER COLUMN "title" SET DEFAULT 'WHAT OUR COLLECTORS SAY';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "whatsapp_button_label" SET DEFAULT 'Start WhatsApp Conversation';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "name_label" SET DEFAULT 'Your Name';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "name_placeholder" SET DEFAULT 'Full Name';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "email_label" SET DEFAULT 'Email Address';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "email_placeholder" SET DEFAULT 'name@example.com';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "phone_label" SET DEFAULT 'Contact Phone / WhatsApp';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "phone_placeholder" SET DEFAULT '+92 300 1234567';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "topic_label" SET DEFAULT 'Topic of Inquiry';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "message_label" SET DEFAULT 'Message & Dimensions';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "message_placeholder" SET DEFAULT 'Tell us about the craft, desired color tones, canvas size, or delivery target date...';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "submit_button_label" SET DEFAULT 'Send Studio Message';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "success_title" SET DEFAULT 'Message Received';
  ALTER TABLE "pages_blocks_contact_section" ALTER COLUMN "success_message" SET DEFAULT 'Thank you for reaching out! Our studio team will review your inquiry and respond promptly.';
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "tagline" SET DEFAULT 'COMMUNITY';
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "headline" SET DEFAULT 'SHOP OUR INSTAGRAM @DANIAARTWORK';
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "headline" SET NOT NULL;
  ALTER TABLE "homepage_layout_blocks_instagram_community" ALTER COLUMN "instagram_url" SET DEFAULT 'https://instagram.com/daniaartwork';
  ALTER TABLE "homepage_layout_blocks_testimonials" ALTER COLUMN "title" SET DEFAULT 'WHAT OUR COLLECTORS SAY';
  ALTER TABLE "homepage_layout_blocks_testimonials" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_faq_accordion" ADD CONSTRAINT "pages_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_faq_accordion_order_idx" ON "pages_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_accordion_parent_id_idx" ON "pages_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_path_idx" ON "pages_blocks_faq_accordion" USING btree ("_path");
  ALTER TABLE "orders" DROP COLUMN "whatsapp_updates";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_choose_option";
  ALTER TABLE "store_settings" DROP COLUMN "label_main_navigation";
  ALTER TABLE "store_settings" DROP COLUMN "label_skip_to_content";
  ALTER TABLE "store_settings" DROP COLUMN "label_breadcrumb";
  ALTER TABLE "store_settings" DROP COLUMN "label_previous_page";
  ALTER TABLE "store_settings" DROP COLUMN "label_next_page";
  ALTER TABLE "store_settings" DROP COLUMN "label_page_of";
  ALTER TABLE "store_settings" DROP COLUMN "label_previous_slide";
  ALTER TABLE "store_settings" DROP COLUMN "label_next_slide";
  ALTER TABLE "store_settings" DROP COLUMN "label_go_to_slide";
  ALTER TABLE "store_settings" DROP COLUMN "label_pause_slides";
  ALTER TABLE "store_settings" DROP COLUMN "label_play_slides";
  ALTER TABLE "store_settings" DROP COLUMN "order_status_labels";
  ALTER TABLE "store_settings" DROP COLUMN "payment_status_labels";
  ALTER TABLE "store_settings" DROP COLUMN "payment_method_labels";`)
}
