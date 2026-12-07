import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: more reviews she found on Facebook.
const ITEMS = [
  {
    name: 'Doug Marcy',
    source: 'Facebook review',
    link: 'https://www.facebook.com/MarketingPanama/reviews',
    order: 2,
    en: { quote: 'I’ve had help with websites and internet marketing before and have never found the creative talent and professional proficiency demonstrated by this lady. Highly recommended!', role: '' },
    es: { quote: 'Ya había tenido ayuda con sitios web y marketing en internet, pero nunca había encontrado el talento creativo y la profesionalidad que demuestra esta mujer. ¡Muy recomendada!', role: '' },
  },
  {
    name: 'Sharon Reeves',
    source: 'Facebook',
    link: '',
    order: 3,
    en: { quote: 'Angie always responds quickly and gets things done.', role: '' },
    es: { quote: 'Angie siempre responde rápido y resuelve.', role: '' },
  },
  {
    name: 'The Bocas Breeze',
    source: 'Facebook post',
    link: '',
    order: 4,
    en: { quote: 'I’m grateful to the talented Angie Whittemore Correa of Panama inDesign for bringing this vision to life.', role: 'Bocas del Toro Business Directory' },
    es: { quote: 'Le agradezco a la talentosa Angie Whittemore Correa de Panama inDesign por hacer realidad esta visión.', role: 'Directorio de negocios de Bocas del Toro' },
  },
]
const MOVE: Record<string, number> = { 'Visit Bocas del Toro': 5, 'bocasdeltoro.travel': 6 }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const t of ITEMS) {
    const found = await payload.find({ collection: 'testimonials', where: { name: { equals: t.name } }, limit: 1, depth: 0, req })
    if (found.totalDocs) continue
    const doc = await payload.create({
      collection: 'testimonials',
      locale: 'en',
      req,
      data: { kind: 'quote', name: t.name, source: t.source, link: t.link, order: t.order, show: true, ...t.en } as any,
    })
    await payload.update({ collection: 'testimonials', id: doc.id, locale: 'es', req, data: t.es as any })
  }
  for (const [name, order] of Object.entries(MOVE)) {
    const found: any = await payload.find({ collection: 'testimonials', where: { name: { equals: name } }, limit: 1, depth: 0, req })
    const d = found.docs[0]
    if (d && (d.order === 2 || d.order === 3)) await payload.update({ collection: 'testimonials', id: d.id, req, data: { order } as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
