import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

// Angie, 2026-12-07: stop offering email marketing, video and photography, and AI for small business.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`services\` ADD \`hidden\` integer DEFAULT false;`)
  await payload.update({
    collection: 'services',
    where: { slug: { in: ['email-marketing', 'video-and-photography', 'ai-for-small-business'] } },
    data: { hidden: true } as any,
    req,
  })
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (home?.st2n === '9') await payload.updateGlobal({ slug: 'home', locale: l, req, data: { st2n: '6' } as any })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`services\` DROP COLUMN \`hidden\`;`)
}
