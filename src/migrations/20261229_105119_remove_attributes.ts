import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "attribute_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "product_attributes_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "product_attributes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "attribute_groups" CASCADE;
  DROP TABLE "product_attributes_options" CASCADE;
  DROP TABLE "product_attributes" CASCADE;
  ALTER TABLE "product_types_rels" DROP CONSTRAINT IF EXISTS "product_types_rels_attribute_groups_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_attribute_groups_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_product_attributes_fk";
  
  DROP INDEX IF EXISTS "product_types_rels_attribute_groups_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_attribute_groups_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_product_attributes_id_idx";
  ALTER TABLE "product_types_rels" DROP COLUMN "attribute_groups_id";
  ALTER TABLE "products" DROP COLUMN "dynamic_attributes";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "attribute_groups_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "product_attributes_id";
  DROP TYPE "public"."enum_product_attributes_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_product_attributes_type" AS ENUM('text', 'number', 'select', 'multi_select', 'boolean');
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
  
  ALTER TABLE "product_types_rels" ADD COLUMN "attribute_groups_id" integer;
  ALTER TABLE "products" ADD COLUMN "dynamic_attributes" jsonb;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "attribute_groups_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "product_attributes_id" integer;
  ALTER TABLE "product_attributes_options" ADD CONSTRAINT "product_attributes_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_attributes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_attributes" ADD CONSTRAINT "product_attributes_group_id_attribute_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."attribute_groups"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "attribute_groups_slug_idx" ON "attribute_groups" USING btree ("slug");
  CREATE INDEX "attribute_groups_updated_at_idx" ON "attribute_groups" USING btree ("updated_at");
  CREATE INDEX "attribute_groups_created_at_idx" ON "attribute_groups" USING btree ("created_at");
  CREATE INDEX "product_attributes_options_order_idx" ON "product_attributes_options" USING btree ("_order");
  CREATE INDEX "product_attributes_options_parent_id_idx" ON "product_attributes_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "product_attributes_slug_idx" ON "product_attributes" USING btree ("slug");
  CREATE INDEX "product_attributes_group_idx" ON "product_attributes" USING btree ("group_id");
  CREATE INDEX "product_attributes_updated_at_idx" ON "product_attributes" USING btree ("updated_at");
  CREATE INDEX "product_attributes_created_at_idx" ON "product_attributes" USING btree ("created_at");
  ALTER TABLE "product_types_rels" ADD CONSTRAINT "product_types_rels_attribute_groups_fk" FOREIGN KEY ("attribute_groups_id") REFERENCES "public"."attribute_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_attribute_groups_fk" FOREIGN KEY ("attribute_groups_id") REFERENCES "public"."attribute_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_attributes_fk" FOREIGN KEY ("product_attributes_id") REFERENCES "public"."product_attributes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "product_types_rels_attribute_groups_id_idx" ON "product_types_rels" USING btree ("attribute_groups_id");
  CREATE INDEX "payload_locked_documents_rels_attribute_groups_id_idx" ON "payload_locked_documents_rels" USING btree ("attribute_groups_id");
  CREATE INDEX "payload_locked_documents_rels_product_attributes_id_idx" ON "payload_locked_documents_rels" USING btree ("product_attributes_id");`)
}
