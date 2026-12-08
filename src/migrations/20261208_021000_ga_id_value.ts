import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'
/* eslint-disable @typescript-eslint/no-explicit-any */

// GA4 property "angiewhittemore.com" (account internetmarketinginpanama.com), web stream measurement ID.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const st: any = await payload.findGlobal({ slug: 'site-settings', depth: 0, req } as any)
  if (!st.gaId) await payload.updateGlobal({ slug: 'site-settings', data: { gaId: 'G-Q0K72TVNKX' } as any, req, depth: 0 } as any)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
