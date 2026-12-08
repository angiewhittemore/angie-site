import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'
/* eslint-disable @typescript-eslint/no-explicit-any */

// Angie's Instagram for the new brand (2026-12-08).
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const st: any = await payload.findGlobal({ slug: 'site-settings', depth: 0, req } as any)
  if (!st.instagram || /panamaindesign/i.test(st.instagram))
    await payload.updateGlobal({ slug: 'site-settings', data: { instagram: 'https://www.instagram.com/angiewhittemore.pa/' } as any, req, depth: 0 } as any)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
