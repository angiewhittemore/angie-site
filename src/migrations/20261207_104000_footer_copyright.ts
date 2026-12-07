import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: drop "Formerly Panama inDesign" from the footer.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    const v = String(home?.fCopy || '')
    const next = v.replace(/\s*(Formerly|Antes) Panama inDesign\.?/i, '').trim()
    if (next !== v) await payload.updateGlobal({ slug: 'home', locale: l, req, data: { fCopy: next } as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
