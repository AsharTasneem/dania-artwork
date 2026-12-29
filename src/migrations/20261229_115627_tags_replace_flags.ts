import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DEFAULT 'latest'::text;
  DROP TYPE "public"."enum_pages_blocks_featured_products_source";
  CREATE TYPE "public"."enum_pages_blocks_featured_products_source" AS ENUM('latest', 'tag', 'manual', 'category');
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DEFAULT 'latest'::"public"."enum_pages_blocks_featured_products_source";
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DATA TYPE "public"."enum_pages_blocks_featured_products_source" USING "source"::"public"."enum_pages_blocks_featured_products_source";
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'latest'::text;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE text;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'latest'::text;
  UPDATE "pages_blocks_product_showcase" SET "query_mode" = CASE "query_mode" WHEN 'featured' THEN 'tag' WHEN 'new_arrivals' THEN 'latest' ELSE "query_mode" END;
  UPDATE "homepage_layout_blocks_product_showcase" SET "query_mode" = CASE "query_mode" WHEN 'featured' THEN 'tag' WHEN 'new_arrivals' THEN 'latest' ELSE "query_mode" END;
  DROP TYPE "public"."prod_showcase_query_mode";
  CREATE TYPE "public"."prod_showcase_query_mode" AS ENUM('tag', 'latest', 'by_category', 'manual');
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'latest'::"public"."prod_showcase_query_mode";
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE "public"."prod_showcase_query_mode" USING "query_mode"::"public"."prod_showcase_query_mode";
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'latest'::"public"."prod_showcase_query_mode";
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE "public"."prod_showcase_query_mode" USING "query_mode"::"public"."prod_showcase_query_mode";
  ALTER TABLE "pages_blocks_featured_products" ADD COLUMN "tag_id" integer;
  ALTER TABLE "pages_blocks_product_showcase" ADD COLUMN "selected_tag_id" integer;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ADD COLUMN "selected_tag_id" integer;
  UPDATE "pages_blocks_product_showcase" SET "selected_tag_id" = (SELECT "id" FROM "tags" WHERE "name" = 'Featured' LIMIT 1) WHERE "query_mode" = 'tag';
  UPDATE "homepage_layout_blocks_product_showcase" SET "selected_tag_id" = (SELECT "id" FROM "tags" WHERE "name" = 'Featured' LIMIT 1) WHERE "query_mode" = 'tag';
  ALTER TABLE "store_settings" ADD COLUMN "label_all_tags" varchar DEFAULT 'All tags';
  ALTER TABLE "pages_blocks_featured_products" ADD CONSTRAINT "pages_blocks_featured_products_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_showcase" ADD CONSTRAINT "pages_blocks_product_showcase_selected_tag_id_tags_id_fk" FOREIGN KEY ("selected_tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ADD CONSTRAINT "homepage_layout_blocks_product_showcase_selected_ta_e2cbca9a_fk" FOREIGN KEY ("selected_tag_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_featured_products_tag_idx" ON "pages_blocks_featured_products" USING btree ("tag_id");
  CREATE INDEX "pages_blocks_product_showcase_selected_tag_idx" ON "pages_blocks_product_showcase" USING btree ("selected_tag_id");
  CREATE INDEX "homepage_layout_blocks_product_showcase_selected_tag_idx" ON "homepage_layout_blocks_product_showcase" USING btree ("selected_tag_id");
  ALTER TABLE "products" DROP COLUMN "is_featured";
  ALTER TABLE "products" DROP COLUMN "is_new_arrival";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_featured_products" DROP CONSTRAINT "pages_blocks_featured_products_tag_id_tags_id_fk";
  
  ALTER TABLE "pages_blocks_product_showcase" DROP CONSTRAINT "pages_blocks_product_showcase_selected_tag_id_tags_id_fk";
  
  ALTER TABLE "homepage_layout_blocks_product_showcase" DROP CONSTRAINT "homepage_layout_blocks_product_showcase_selected_ta_e2cbca9a_fk";
  
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DEFAULT 'latest'::text;
  DROP TYPE "public"."enum_pages_blocks_featured_products_source";
  CREATE TYPE "public"."enum_pages_blocks_featured_products_source" AS ENUM('latest', 'featured', 'manual', 'category');
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DEFAULT 'latest'::"public"."enum_pages_blocks_featured_products_source";
  ALTER TABLE "pages_blocks_featured_products" ALTER COLUMN "source" SET DATA TYPE "public"."enum_pages_blocks_featured_products_source" USING "source"::"public"."enum_pages_blocks_featured_products_source";
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'featured'::text;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE text;
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'featured'::text;
  DROP TYPE "public"."prod_showcase_query_mode";
  CREATE TYPE "public"."prod_showcase_query_mode" AS ENUM('featured', 'new_arrivals', 'by_category', 'manual');
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'featured'::"public"."prod_showcase_query_mode";
  ALTER TABLE "pages_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE "public"."prod_showcase_query_mode" USING "query_mode"::"public"."prod_showcase_query_mode";
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DEFAULT 'featured'::"public"."prod_showcase_query_mode";
  ALTER TABLE "homepage_layout_blocks_product_showcase" ALTER COLUMN "query_mode" SET DATA TYPE "public"."prod_showcase_query_mode" USING "query_mode"::"public"."prod_showcase_query_mode";
  DROP INDEX "pages_blocks_featured_products_tag_idx";
  DROP INDEX "pages_blocks_product_showcase_selected_tag_idx";
  DROP INDEX "homepage_layout_blocks_product_showcase_selected_tag_idx";
  ALTER TABLE "products" ADD COLUMN "is_featured" boolean DEFAULT false;
  ALTER TABLE "products" ADD COLUMN "is_new_arrival" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_featured_products" DROP COLUMN "tag_id";
  ALTER TABLE "pages_blocks_product_showcase" DROP COLUMN "selected_tag_id";
  ALTER TABLE "homepage_layout_blocks_product_showcase" DROP COLUMN "selected_tag_id";
  ALTER TABLE "store_settings" DROP COLUMN "label_all_tags";`)
}
