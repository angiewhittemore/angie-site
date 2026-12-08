import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Launch SEO pass (2026-12-08): keyword titles and descriptions for Google, EN and ES.
// Only fills empty fields, or replaces the homepage text if it is still the original seed text.
const SVC: Record<string, { en: [string, string]; es: [string, string] }> = {
  websites: {
    en: ['Website Design in Panama, Bilingual Sites | Angie Whittemore', 'Bilingual websites for small businesses in Panama, built on the platform you choose and always with a CMS you can update yourself. Since 2009.'],
    es: ['Diseño de páginas web en Panamá, bilingües | Angie Whittemore', 'Sitios web bilingües para pequeños negocios en Panamá, en la plataforma que elijas y siempre con un CMS que puedes actualizar tú. Desde 2009.'],
  },
  'social-media': {
    en: ['Social Media Management in Panama | Angie Whittemore', 'Instagram and Facebook managed for hotels, restaurants and real estate in Panama. Reels, galleries and graphics, done for you.'],
    es: ['Manejo de redes sociales en Panamá | Angie Whittemore', 'Instagram y Facebook para hoteles, restaurantes y bienes raíces en Panamá. Reels, galerías y gráficos hechos para ti.'],
  },
  'seo-aeo-geo': {
    en: ['SEO, AEO and GEO in Panama | Angie Whittemore', 'Show up on Google and in AI answers. SEO, AEO and GEO for small businesses in Panama, in English and Spanish.'],
    es: ['SEO, AEO y GEO en Panamá | Angie Whittemore', 'Aparece en Google y en las respuestas de la IA. SEO, AEO y GEO para pequeños negocios en Panamá, en inglés y español.'],
  },
  hosting: {
    en: ['Website Hosting and Care in Panama | Angie Whittemore', 'Fast, secure hosting with updates, backups and fixes handled for you. Website hosting and care for small businesses in Panama.'],
    es: ['Hosting y mantenimiento web en Panamá | Angie Whittemore', 'Hosting rápido y seguro con actualizaciones, respaldos y arreglos incluidos. Hosting y mantenimiento web para negocios en Panamá.'],
  },
  'real-estate-marketing': {
    en: ['Real Estate Marketing in Panama | Angie Whittemore', 'Websites, property listings and social media for real estate agencies in Panama, in English and Spanish, so buyers see your properties.'],
    es: ['Marketing inmobiliario en Panamá | Angie Whittemore', 'Sitios web, fichas de propiedades y redes sociales para inmobiliarias en Panamá, en inglés y español, para que los compradores vean tus propiedades.'],
  },
  'travel-marketing': {
    en: ['Hotel and Tour Marketing in Panama | Angie Whittemore', 'More direct bookings and fewer commissions for hotels, B&Bs, rentals and tours in Panama: website, Google and booking engine setup.'],
    es: ['Marketing para hoteles y tours en Panamá | Angie Whittemore', 'Más reservas directas y menos comisiones para hoteles, B&B, alquileres y tours en Panamá: sitio web, Google y motor de reservas.'],
  },
}
const HOME = {
  en: {
    old: ['Angie Whittemore | Websites, SEO and AI for small businesses in Panama', 'Bilingual websites, SEO and AI for small businesses in Panama. Just ask me.'],
    new: ['Web Design, SEO and Social Media in Panama | Angie Whittemore', 'Bilingual websites, SEO and social media for hotels, tours, restaurants and real estate in Panama. Angie Whittemore, in Bocas del Toro since 2009.'],
  },
  es: {
    old: ['Angie Whittemore | Sitios web, SEO e IA para pequeños negocios en Panamá', 'Sitios web bilingües, SEO e IA para pequeños negocios en Panamá. Pregúntame.'],
    new: ['Diseño web, SEO y redes sociales en Panamá | Angie Whittemore', 'Sitios web bilingües, SEO y redes sociales para hoteles, tours, restaurantes y bienes raíces en Panamá. Angie Whittemore, en Bocas del Toro desde 2009.'],
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    for (const [slug, v] of Object.entries(SVC)) {
      const r = await payload.find({ collection: 'services', where: { slug: { equals: slug } }, locale: l, fallbackLocale: false, depth: 0, req, limit: 1 })
      const doc: any = r.docs[0]
      if (!doc) continue
      const data: any = {}
      if (!doc.seoTitle) data.seoTitle = v[l][0]
      if (!doc.seoDescription) data.seoDescription = v[l][1]
      if (Object.keys(data).length) await payload.update({ collection: 'services', id: doc.id, locale: l, data, req, depth: 0 })
    }
    const st: any = await payload.findGlobal({ slug: 'site-settings', locale: l, fallbackLocale: false, depth: 0, req } as any)
    const h = HOME[l]
    const data: any = {}
    if (!st.seoTitle || st.seoTitle === h.old[0]) data.seoTitle = h.new[0]
    if (!st.seoDescription || st.seoDescription === h.old[1]) data.seoDescription = h.new[1]
    if (Object.keys(data).length) await payload.updateGlobal({ slug: 'site-settings', locale: l, data, req, depth: 0 } as any)
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {}
