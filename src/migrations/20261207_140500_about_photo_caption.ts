import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: About shows her at the Bocas del Toro booth at Expoturismo.
const OLD = { en: 'Bocas del Toro, Panama', es: 'Bocas del Toro, Panamá' }
const NEXT = { en: 'Representing Bocas del Toro at Expoturismo', es: 'Representando a Bocas del Toro en Expoturismo' }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (home?.meC === OLD[l]) await payload.updateGlobal({ slug: 'home', locale: l, req, data: { meC: NEXT[l] } as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
