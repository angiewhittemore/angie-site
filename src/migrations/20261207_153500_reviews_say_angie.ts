import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: reviews say Angie, not Panama inDesign.
const FIX: { name: string; en: [string, string]; es: [string, string] }[] = [
  {
    name: 'Ray Quintana',
    en: ['Panama inDesign does excellent work. They have assisted on many projects and every job has exceeded my expectations. Very happy with their service.', 'Angie does excellent work. She has helped me on many projects and every job has exceeded my expectations. Very happy with her service.'],
    es: ['Panama inDesign hace un trabajo excelente. Han asistido en muchos proyectos conmigo, y cada trabajo ha superado mis expectativas. Muy contentos con el servicio. Todo perfecto.', 'Angie hace un trabajo excelente. Me ha ayudado en muchos proyectos, y cada trabajo ha superado mis expectativas. Muy contentos con su servicio. Todo perfecto.'],
  },
  {
    name: 'The Bocas Breeze',
    en: ['I’m grateful to the talented Angie Whittemore Correa of Panama inDesign for bringing this vision to life.', 'I’m grateful to the talented Angie Whittemore Correa for bringing this vision to life.'],
    es: ['Le agradezco a la talentosa Angie Whittemore Correa de Panama inDesign por hacer realidad esta visión.', 'Le agradezco a la talentosa Angie Whittemore Correa por hacer realidad esta visión.'],
  },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const f of FIX) {
    for (const l of ['en', 'es'] as const) {
      const found: any = await payload.find({ collection: 'testimonials', where: { name: { equals: f.name } }, locale: l, fallbackLocale: false, limit: 1, depth: 0, req })
      const d = found.docs[0]
      if (d && d.quote === f[l][0]) await payload.update({ collection: 'testimonials', id: d.id, locale: l, req, data: { quote: f[l][1] } as any })
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
