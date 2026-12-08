import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`seo_title\` text;`)
  await db.run(sql`ALTER TABLE \`services_locales\` ADD \`seo_description\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`services_locales\` DROP COLUMN \`seo_title\`;`)
  await db.run(sql`ALTER TABLE \`services_locales\` DROP COLUMN \`seo_description\`;`)
}
