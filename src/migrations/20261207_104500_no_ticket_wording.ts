import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: drop "not a ticket system" wording; she plans her own client ticket area.
const R1P = {
  en: ['WhatsApp or email, and you hear back from me, not a ticket system.', 'WhatsApp or email, and you hear back from me.'],
  es: ['Por WhatsApp o correo, y te respondo yo, no un sistema de tickets.', 'Por WhatsApp o correo, y te respondo yo.'],
}
const CARD = { en: ['A person, not a ticket', 'Real help, from me'], es: ['Una persona, no un ticket', 'Ayuda real, conmigo'] }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (home?.r1p === R1P[l][0]) await payload.updateGlobal({ slug: 'home', locale: l, req, data: { r1p: R1P[l][1] } as any })

    const found = await payload.find({ collection: 'services', locale: l, fallbackLocale: false, depth: 0, limit: 100, pagination: false, req })
    for (const s of found.docs as any[]) {
      if (!(s.get || []).some((g: any) => g.itemTitle === CARD[l][0])) continue
      const get = s.get.map((g: any) => (g.itemTitle === CARD[l][0] ? { ...g, itemTitle: CARD[l][1] } : g))
      await payload.update({ collection: 'services', id: s.id, locale: l, req, data: { get } as any })
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
