import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

// The card "url" field left the schema. Its column is deliberately kept so no data is lost;
// the previous migration copies the values into the CTA.
export async function up(_args: MigrateUpArgs): Promise<void> {}

export async function down(_args: MigrateDownArgs): Promise<void> {}
