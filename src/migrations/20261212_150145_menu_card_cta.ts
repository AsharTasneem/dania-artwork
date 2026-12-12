import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_navigation_items_featured_cta_link_type" AS ENUM('internal', 'custom');
  ALTER TABLE "navigation_items_featured" ADD COLUMN "cta_label" varchar DEFAULT '';
  ALTER TABLE "navigation_items_featured" ADD COLUMN "cta_link_type" "enum_navigation_items_featured_cta_link_type" DEFAULT 'internal';
  ALTER TABLE "navigation_items_featured" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "navigation_items_featured" ADD COLUMN "cta_new_tab" boolean DEFAULT false;
  -- carry existing card addresses over to the new CTA
  UPDATE "navigation_items_featured" SET "cta_url" = "url", "cta_link_type" = 'custom' WHERE "url" IS NOT NULL AND "url" <> '';
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "navigation_items_featured" DROP COLUMN "cta_label";
  ALTER TABLE "navigation_items_featured" DROP COLUMN "cta_link_type";
  ALTER TABLE "navigation_items_featured" DROP COLUMN "cta_url";
  ALTER TABLE "navigation_items_featured" DROP COLUMN "cta_new_tab";
  DROP TYPE "public"."enum_navigation_items_featured_cta_link_type";`)
}
