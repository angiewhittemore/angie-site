import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: the end button opens the contact pop-up, and social media is sold as
// two options from findable.travel (no more month-to-month packages).
const SOCIAL = {
  en: {
    priceLabel: 'From $400',
    priceNote: 'Set up your accounts once and post yourself, or hand me the posting so your feed never goes quiet.',
    plans: [
      {
        name: 'Profile and automation setup',
        price: '$400',
        unit: 'one-time',
        blurb: 'Turn your Facebook and Instagram into booking tools, then post yourself.',
        features: 'Facebook and Instagram profile optimization\nManyChat automated replies to common questions\nLink-in-bio page that sends followers to your booking engine',
        note: 'Included free with Done-for-you social',
        recommended: false,
      },
      {
        name: 'Done-for-you social',
        price: '$600',
        unit: 'per month',
        blurb: 'I run your Facebook and Instagram, so your feed stays active all year.',
        features: 'Everything in Profile and automation setup\n3 posts a week, created for your business\nCaptions, hashtags and scheduling\nReplies to comments and messages\nMonthly planning, review and report',
        note: '3-month minimum, setup included. Prepay 3 months for $1,620 or 6 months for $3,000.',
        recommended: true,
      },
    ],
  },
  es: {
    priceLabel: 'Desde $400',
    priceNote: 'Configura tus cuentas una vez y publica tú, o déjame las publicaciones para que tu perfil nunca se quede callado.',
    plans: [
      {
        name: 'Configuración de perfiles y automatización',
        price: '$400',
        unit: 'pago único',
        blurb: 'Convierte tu Facebook e Instagram en herramientas de reserva, y luego publica tú.',
        features: 'Optimización de perfiles de Facebook e Instagram\nRespuestas automáticas con ManyChat a las preguntas frecuentes\nPágina de link en bio que lleva a tus seguidores a reservar',
        note: 'Incluida gratis con Redes hechas por mí',
        recommended: false,
      },
      {
        name: 'Redes hechas por mí',
        price: '$600',
        unit: 'al mes',
        blurb: 'Manejo tu Facebook e Instagram para que tu perfil esté activo todo el año.',
        features: 'Todo lo de Configuración de perfiles y automatización\n3 publicaciones por semana, creadas para tu negocio\nTextos, hashtags y programación\nRespuestas a comentarios y mensajes\nPlan mensual, revisión y reporte',
        note: 'Mínimo 3 meses, configuración incluida. Prepaga 3 meses por $1,620 o 6 meses por $3,000.',
        recommended: true,
      },
    ],
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const found = await payload.find({ collection: 'services', where: { slug: { equals: 'social-media' } }, limit: 1, depth: 0, req })
  const doc: any = found.docs[0]
  if (doc) {
    for (const l of ['en', 'es'] as const) {
      await payload.update({ collection: 'services', id: doc.id, locale: l, req, data: SOCIAL[l] as any })
    }
  }
  const old = { en: 'Message me on WhatsApp', es: 'Escríbeme por WhatsApp' }
  const next = { en: 'Contact me', es: 'Contáctame' }
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    if (home?.eB === old[l]) await payload.updateGlobal({ slug: 'home', locale: l, req, data: { eB: next[l] } as any })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
