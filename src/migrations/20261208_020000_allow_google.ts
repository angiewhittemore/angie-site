import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'
/* eslint-disable @typescript-eslint/no-explicit-any */

// Angie chose "Launch tonight" (2026-12-07): the site is live on angiewhittemore.com, so let Google index it.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'site-settings', data: { allowIndexing: true } as any, req, depth: 0 } as any)
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.updateGlobal({ slug: 'site-settings', data: { allowIndexing: false } as any, req, depth: 0 } as any)
}
