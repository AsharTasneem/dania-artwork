import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "store_settings" DROP COLUMN "label_sort_featured";
  ALTER TABLE "store_settings" DROP COLUMN "label_sort_price_asc";
  ALTER TABLE "store_settings" DROP COLUMN "label_sort_price_desc";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "store_settings" ADD COLUMN "label_sort_featured" varchar DEFAULT 'Featured';
  ALTER TABLE "store_settings" ADD COLUMN "label_sort_price_asc" varchar DEFAULT 'Price: low to high';
  ALTER TABLE "store_settings" ADD COLUMN "label_sort_price_desc" varchar DEFAULT 'Price: high to low';`)
}
