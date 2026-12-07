import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: testimonials found online, plus credits for past work.
const ITEMS = [
  {
    kind: 'quote',
    name: 'Ray Quintana',
    source: 'Facebook review',
    link: 'https://www.facebook.com/MarketingPanama/reviews',
    order: 1,
    en: { quote: 'Panama inDesign does excellent work. They have assisted on many projects and every job has exceeded my expectations. Very happy with their service.', role: '' },
    es: { quote: 'Panama inDesign hace un trabajo excelente. Han asistido en muchos proyectos conmigo, y cada trabajo ha superado mis expectativas. Muy contentos con el servicio. Todo perfecto.', role: '' },
  },
  {
    kind: 'credit',
    name: 'Visit Bocas del Toro',
    source: 'Official tourism website',
    link: 'https://go.bocasdeltoro.travel/attributions/',
    order: 2,
    en: { quote: 'Credited for website development, copywriting and SEO on the official tourism website of Bocas del Toro.', role: 'go.bocasdeltoro.travel' },
    es: { quote: 'Reconocida por el desarrollo web, la redacción y el SEO del sitio oficial de turismo de Bocas del Toro.', role: 'go.bocasdeltoro.travel' },
  },
  {
    kind: 'credit',
    name: 'bocasdeltoro.travel',
    source: 'Founder',
    link: '',
    order: 3,
    en: { quote: 'Started the island travel guide around 2010 and grew it to almost 20,000 visits a month before selling it.', role: 'Travel guide, Bocas del Toro' },
    es: { quote: 'Creé la guía de viajes de la isla alrededor de 2010 y la llevé a casi 20.000 visitas al mes antes de venderla.', role: 'Guía de viajes, Bocas del Toro' },
  },
]
const HEAD = {
  en: { tK: 'Kind words', tH: 'What clients and partners say.' },
  es: { tK: 'Lo que dicen', tH: 'Lo que dicen mis clientes y colegas.' },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const existing = await payload.find({ collection: 'testimonials', limit: 1, depth: 0, req })
  if (existing.totalDocs === 0) {
    for (const t of ITEMS) {
      const doc = await payload.create({
        collection: 'testimonials',
        locale: 'en',
        req,
        data: { kind: t.kind, name: t.name, source: t.source, link: t.link, order: t.order, show: true, ...t.en } as any,
      })
      await payload.update({ collection: 'testimonials', id: doc.id, locale: 'es', req, data: t.es as any })
    }
  }
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (!home?.tH) await payload.updateGlobal({ slug: 'home', locale: l, req, data: HEAD[l] as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
