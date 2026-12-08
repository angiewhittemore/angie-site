import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'

/* eslint-disable @typescript-eslint/no-explicit-any */
// Angie, 2026-12-07: any platform the client wants; most experience in WordPress and AI-built sites;
// every site always comes with a CMS so clients can update it.
const ADD = {
  en: {
    get: {
      itemTitle: 'Any platform, with a CMS',
      itemText:
        'WordPress, Wix, Webflow or a fast AI-built site, you choose. Most of my work is in WordPress and AI-built sites, and every site comes with a CMS so you can change text, photos and prices yourself.',
    },
    faq: {
      q: 'Which platform will you build my site on?',
      a: 'The one you prefer. I can build on any platform, and most of my experience is with WordPress and fast AI-built sites. Whichever we choose, your site always comes with a CMS so you can change text, photos and prices yourself.',
    },
  },
  es: {
    get: {
      itemTitle: 'Cualquier plataforma, con CMS',
      itemText:
        'WordPress, Wix, Webflow o un sitio rápido hecho con IA, tú eliges. La mayor parte de mi trabajo es en WordPress y sitios hechos con IA, y cada sitio incluye un CMS para que cambies textos, fotos y precios tú.',
    },
    faq: {
      q: '¿En qué plataforma construyes mi sitio?',
      a: 'En la que prefieras. Puedo construir en cualquier plataforma, y la mayor parte de mi experiencia es con WordPress y sitios rápidos hechos con IA. Elijamos la que elijamos, tu sitio siempre incluye un CMS para que cambies textos, fotos y precios tú.',
    },
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const l of ['en', 'es'] as const) {
    const r = await payload.find({ collection: 'services', where: { slug: { equals: 'websites' } }, locale: l, fallbackLocale: false, depth: 0, req, limit: 1 })
    const doc: any = r.docs[0]
    if (!doc) continue
    const get = (doc.get || []).map(({ id, ...x }: any) => ({ id, ...x }))
    const faq = (doc.faq || []).map(({ id, ...x }: any) => ({ id, ...x }))
    const data: any = {}
    // Replaces the 4th card ("Edit it yourself"), which this one now covers, so the grid stays at 4.
    const kept = get.filter((x: any) => !['Any platform you choose', 'La plataforma que elijas'].includes(x.itemTitle))
    if (!kept.some((x: any) => x.itemTitle === ADD[l].get.itemTitle)) {
      if (kept.length >= 4) kept[3] = { id: kept[3].id, ...ADD[l].get }
      else kept.push(ADD[l].get)
      data.get = kept
    }
    if (!faq.some((x: any) => x.q === ADD[l].faq.q)) data.faq = [ADD[l].faq, ...faq]
    if (Object.keys(data).length) await payload.update({ collection: 'services', id: doc.id, locale: l, data, req })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
