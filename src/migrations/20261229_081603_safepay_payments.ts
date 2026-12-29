import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "orders" ADD COLUMN "payment_reference" varchar;
  ALTER TABLE "store_settings" ADD COLUMN "label_pay_now" varchar DEFAULT 'Pay now';
  ALTER TABLE "store_settings" ADD COLUMN "message_payment_pending" varchar DEFAULT 'We have not received your payment yet. You can pay now to confirm your order.';
  ALTER TABLE "store_settings" ADD COLUMN "message_payment_cancelled" varchar DEFAULT 'The payment was cancelled. Your order is saved; you can pay now whenever you are ready.';
  ALTER TABLE "store_settings" ADD COLUMN "message_payment_unavailable" varchar DEFAULT 'Online payment is not available right now. Please try again, or choose another payment method.';
  CREATE INDEX "orders_payment_reference_idx" ON "orders" USING btree ("payment_reference");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "orders_payment_reference_idx";
  ALTER TABLE "orders" DROP COLUMN "payment_reference";
  ALTER TABLE "store_settings" DROP COLUMN "label_pay_now";
  ALTER TABLE "store_settings" DROP COLUMN "message_payment_pending";
  ALTER TABLE "store_settings" DROP COLUMN "message_payment_cancelled";
  ALTER TABLE "store_settings" DROP COLUMN "message_payment_unavailable";`)
}
