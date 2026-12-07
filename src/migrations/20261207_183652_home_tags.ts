import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

// Industry pills next to the hero greeting. (Generated SQL also rebuilt site_settings
// only to change column defaults; dropped as unnecessary.)
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`home_locales\` ADD \`h1_tags\` text;`)
  for (const [l, v] of [
    ['en', 'Hospitality\nTourism\nReal estate'],
    ['es', 'Hotelería\nTurismo\nBienes raíces'],
  ] as const) {
    await payload.updateGlobal({ slug: 'home', locale: l, req, data: { h1Tags: v } as any })
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`home_locales\` DROP COLUMN \`h1_tags\`;`)
}
