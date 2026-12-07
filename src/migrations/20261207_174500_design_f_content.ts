import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: new design F (Linen Cream, Deep Black, Psychedelic Blue).
const NEW: Record<'en' | 'es', Record<string, string>> = {
  en: {
    trustK: 'Trusted by',
    trustL: 'Visit Bocas del Toro\nThe Bocas Breeze\nBocas Stoked Monkeys\nSaigon Bay B&B\nNushuz Key West\nPanama City Travel',
    qP: 'Two quick steps. I reply within one business day.',
    qL: 'What can I help with?',
    qPh: 'For example: more direct bookings for my B&B',
    qGo: 'Continue',
    qOther: 'Something else',
    sK: 'How a project goes',
    sH: 'Scroll and watch a site',
    sHa: 'come to life.',
    sP: 'From a blank page to booked. This is how every project goes.',
    s1t: 'Blank page',
    s1p: 'We talk, and I map what your guests need to see and read.',
    s2t: 'Designed',
    s2p: 'Your photos and your voice, built fast and in two languages.',
    s3t: 'On Google',
    s3p: 'SEO and AI search, so travelers find you before the big booking sites.',
    s4t: 'Booked',
    s4p: 'Direct bookings and messages land in your inbox, with no commission.',
    rK: 'Results',
    rH: 'Real numbers,',
    rHa: 'not promises.',
    rN: '20,000',
    rU: 'visits a month',
    rP: 'bocasdeltoro.travel, the island travel guide I started in 2010 and grew until I sold it.',
    st1n: '17',
    st1l: 'years building websites',
    st2n: '9',
    st2l: 'services under one roof',
    st3n: '2',
    st3l: 'languages on every page',
    st4n: '1 day',
    st4l: 'usual reply time',
    svcK: 'Services',
    svcHa: 'one person.',
    wHa: 'for places people love.',
    pK: 'Social media pricing',
    pH: 'Clear prices,',
    pHa: 'no surprises.',
    pService: 'social-media',
  },
  es: {
    trustK: 'Confían en mí',
    trustL: 'Visit Bocas del Toro\nThe Bocas Breeze\nBocas Stoked Monkeys\nSaigon Bay B&B\nNushuz Key West\nPanama City Travel',
    qP: 'Dos pasos rápidos. Respondo en un día hábil.',
    qL: '¿En qué te ayudo?',
    qPh: 'Por ejemplo: más reservas directas para mi B&B',
    qGo: 'Continuar',
    qOther: 'Otra cosa',
    sK: 'Cómo va un proyecto',
    sH: 'Desliza y mira un sitio',
    sHa: 'cobrar vida.',
    sP: 'De una página en blanco a las reservas. Así va cada proyecto.',
    s1t: 'Página en blanco',
    s1p: 'Hablamos y defino lo que tus huéspedes necesitan ver y leer.',
    s2t: 'Diseño',
    s2p: 'Tus fotos y tu voz, en un sitio rápido y en dos idiomas.',
    s3t: 'En Google',
    s3p: 'SEO y búsqueda con IA, para que los viajeros te encuentren antes que a los grandes portales.',
    s4t: 'Reservas',
    s4p: 'Las reservas directas y los mensajes llegan a tu correo, sin comisiones.',
    rK: 'Resultados',
    rH: 'Números reales,',
    rHa: 'no promesas.',
    rN: '20.000',
    rU: 'visitas al mes',
    rP: 'bocasdeltoro.travel, la guía de viajes de la isla que creé en 2010 y crecí hasta venderla.',
    st1n: '17',
    st1l: 'años creando sitios web',
    st2n: '9',
    st2l: 'servicios en un solo lugar',
    st3n: '2',
    st3l: 'idiomas en cada página',
    st4n: '1 día',
    st4l: 'tiempo normal de respuesta',
    svcK: 'Servicios',
    svcHa: 'con una sola persona.',
    wHa: 'para lugares que la gente ama.',
    pK: 'Precios de redes sociales',
    pH: 'Precios claros,',
    pHa: 'sin sorpresas.',
    pService: 'social-media',
  },
}
// Old seeded text -> new text, only replaced if unchanged.
const SWAP: Record<'en' | 'es', Record<string, [string, string]>> = {
  en: {
    svcH: ['Everything your business needs online, in one place.', 'Everything web,'],
    wH: ['Recent sites for places people love.', 'Sites I’ve built'],
  },
  es: {
    svcH: ['Todo lo que tu negocio necesita en línea, en un solo lugar.', 'Todo para tu web,'],
    wH: ['Sitios recientes para lugares que la gente ama.', 'Sitios que he creado'],
  },
}
const COLORS: [string, string, string][] = [
  ['colorAccent', '#B84A72', '#002CFE'],
  ['colorAccentDark', '#9C3A60', '#0021C2'],
  ['colorInk', '#3A0D22', '#040203'],
  ['colorBlush', '#F6E4EA', '#FBF1E7'],
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const home: any = await payload.findGlobal({ slug: 'home', locale: l, fallbackLocale: false, depth: 0, req })
    const data: Record<string, string> = {}
    for (const [k, v] of Object.entries(NEW[l])) if (!home?.[k]) data[k] = v
    for (const [k, [o, n]] of Object.entries(SWAP[l])) if (!home?.[k] || home[k] === o) data[k] = n
    if (Object.keys(data).length) await payload.updateGlobal({ slug: 'home', locale: l, req, data: data as any })
  }
  const st: any = await payload.findGlobal({ slug: 'site-settings' as any, depth: 0, req })
  const data: Record<string, string> = {}
  for (const [k, o, n] of COLORS) if (!st?.[k] || String(st[k]).toUpperCase() === o) data[k] = n
  if (Object.keys(data).length) await payload.updateGlobal({ slug: 'site-settings' as any, req, data: data as any })
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
