import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_orders_shipping_method" AS ENUM('standard', 'express');
  CREATE TYPE "public"."enum_shipping_methods_speed" AS ENUM('standard', 'express');
  ALTER TABLE "orders_items" ADD COLUMN "variant_id" integer;
  ALTER TABLE "orders_items" ADD COLUMN "variant_title_snapshot" varchar;
  ALTER TABLE "orders" ADD COLUMN "access_token" varchar;
  ALTER TABLE "orders" ADD COLUMN "shipping_method" "enum_orders_shipping_method" DEFAULT 'standard';
  ALTER TABLE "shipping_methods" ADD COLUMN "speed" "enum_shipping_methods_speed" DEFAULT 'standard' NOT NULL;
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_prices_changed" varchar DEFAULT 'Some prices changed since you added them. We updated your bag, please review the total and place your order again.';
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_unavailable" varchar DEFAULT '{title} is no longer available. Please remove it from your bag.';
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_out_of_stock" varchar DEFAULT 'Only {count} of {title} left. Please lower the quantity.';
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_too_many" varchar DEFAULT 'Too many attempts. Please wait a few minutes and try again.';
  ALTER TABLE "store_settings" ADD COLUMN "message_checkout_shipping_unavailable" varchar DEFAULT 'That delivery option is not available. Please choose another.';
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "orders_items_variant_idx" ON "orders_items" USING btree ("variant_id");
  CREATE UNIQUE INDEX "orders_access_token_idx" ON "orders" USING btree ("access_token");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders_items" DROP CONSTRAINT "orders_items_variant_id_product_variants_id_fk";
  
  DROP INDEX "orders_items_variant_idx";
  DROP INDEX "orders_access_token_idx";
  ALTER TABLE "orders_items" DROP COLUMN "variant_id";
  ALTER TABLE "orders_items" DROP COLUMN "variant_title_snapshot";
  ALTER TABLE "orders" DROP COLUMN "access_token";
  ALTER TABLE "orders" DROP COLUMN "shipping_method";
  ALTER TABLE "shipping_methods" DROP COLUMN "speed";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_prices_changed";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_unavailable";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_out_of_stock";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_too_many";
  ALTER TABLE "store_settings" DROP COLUMN "message_checkout_shipping_unavailable";
  DROP TYPE "public"."enum_orders_shipping_method";
  DROP TYPE "public"."enum_shipping_methods_speed";`)
}
