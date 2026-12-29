import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_variants" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "product_variants" CASCADE;
  ALTER TABLE "products_rels" DROP CONSTRAINT IF EXISTS "products_rels_product_variants_fk";
  
  ALTER TABLE "orders_items" DROP CONSTRAINT IF EXISTS "orders_items_variant_id_product_variants_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_product_variants_fk";
  
  DROP INDEX IF EXISTS "products_rels_product_variants_id_idx";
  DROP INDEX IF EXISTS "orders_items_variant_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_product_variants_id_idx";
  ALTER TABLE "products" DROP COLUMN "has_variants";
  ALTER TABLE "products_rels" DROP COLUMN "product_variants_id";
  ALTER TABLE "orders_items" DROP COLUMN "variant_id";
  ALTER TABLE "orders_items" DROP COLUMN "variant_title_snapshot";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "product_variants_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  
  ALTER TABLE "products" ADD COLUMN "has_variants" boolean DEFAULT false;
  ALTER TABLE "products_rels" ADD COLUMN "product_variants_id" integer;
  ALTER TABLE "orders_items" ADD COLUMN "variant_id" integer;
  ALTER TABLE "orders_items" ADD COLUMN "variant_title_snapshot" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "product_variants_id" integer;
  ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "product_variants_sku_idx" ON "product_variants" USING btree ("sku");
  CREATE INDEX "product_variants_image_idx" ON "product_variants" USING btree ("image_id");
  CREATE INDEX "product_variants_updated_at_idx" ON "product_variants" USING btree ("updated_at");
  CREATE INDEX "product_variants_created_at_idx" ON "product_variants" USING btree ("created_at");
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_variants_fk" FOREIGN KEY ("product_variants_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_rels_product_variants_id_idx" ON "products_rels" USING btree ("product_variants_id");
  CREATE INDEX "orders_items_variant_idx" ON "orders_items" USING btree ("variant_id");
  CREATE INDEX "payload_locked_documents_rels_product_variants_id_idx" ON "payload_locked_documents_rels" USING btree ("product_variants_id");`)
}
