import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-d1-sqlite'
import { content } from '../seed/content'

/* eslint-disable @typescript-eslint/no-explicit-any */
type L = 'en' | 'es'
const pick = (v: any, l: L) => (v && typeof v === 'object' && 'en' in v ? v[l] : v)

// Loads the starting content from the static design, in English then Spanish.
// Skips anything that already exists, so it never overwrites edits made in the admin.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const ids: Record<string, number | string> = {}

  const existing = await payload.find({ collection: 'services', limit: 100, depth: 0, pagination: false, req })
  for (const d of existing.docs) ids[d.slug] = d.id
  const fresh = new Set<string>()

  for (const s of content.services as any[]) {
    if (ids[s.slug]) continue
    const data = (l: L) => ({
      title: pick(s.title, l),
      menuBlurb: pick(s.menuBlurb, l),
      homeBlurb: s.homeBlurb ? pick(s.homeBlurb, l) : undefined,
      h1: pick(s.h1, l),
      lede: pick(s.lede, l),
      get: s.get.map((g: any) => ({ itemTitle: pick(g.title, l), itemText: pick(g.text, l) })),
      steps: s.steps.map((g: any) => ({ stepTitle: pick(g.title, l), stepText: pick(g.text, l) })),
      priceLabel: pick(s.priceLabel, l),
      priceNote: pick(s.priceNote, l),
      faq: s.faq.map((f: any) => ({ q: pick(f.q, l), a: pick(f.a, l) })),
    })
    const doc = await payload.create({
      collection: 'services',
      locale: 'en',
      req,
      data: { ...data('en'), slug: s.slug, slugEs: s.slugEs, icon: s.icon, order: s.order, onHomepage: s.onHomepage, showWork: s.showWork } as any,
    })
    await payload.update({ collection: 'services', id: doc.id, locale: 'es', req, data: data('es') as any })
    ids[s.slug] = doc.id
    fresh.add(s.slug)
  }
  for (const s of content.services as any[]) {
    if (!fresh.has(s.slug)) continue
    await payload.update({
      collection: 'services',
      id: ids[s.slug],
      req,
      data: { related: s.related.map((r: string) => ids[r]).filter(Boolean) } as any,
    })
  }

  const projects = await payload.find({ collection: 'projects', limit: 1, depth: 0, req })
  if (projects.totalDocs === 0) {
    for (const p of content.projects as any[]) {
      const data = (l: L) => ({
        location: pick(p.location, l),
        description: pick(p.description, l),
        tags: p.tags.map((t: any) => ({ tag: pick(t, l) })),
      })
      const doc = await payload.create({
        collection: 'projects',
        locale: 'en',
        req,
        data: { ...data('en'), name: p.name, url: p.url, order: p.order, image: p.image } as any,
      })
      await payload.update({ collection: 'projects', id: doc.id, locale: 'es', req, data: data('es') as any })
    }
  }

  const home: any = await payload.findGlobal({ slug: 'home', locale: 'en', depth: 0, req })
  if (!home?.h1a) {
    for (const l of ['en', 'es'] as L[]) {
      await payload.updateGlobal({ slug: 'home', locale: l, req, data: (content.home as any)[l] })
    }
  }

  const st: any = await payload.findGlobal({ slug: 'site-settings', locale: 'en', depth: 0, req })
  if (!st?.email) {
    const s: any = content.settings
    const base = Object.fromEntries(Object.entries(s).filter(([k]) => !k.startsWith('seo')))
    await payload.updateGlobal({
      slug: 'site-settings',
      locale: 'en',
      req,
      data: { ...base, allowIndexing: false, seoTitle: s.seoTitle.en, seoDescription: s.seoDescription.en } as any,
    })
    await payload.updateGlobal({
      slug: 'site-settings',
      locale: 'es',
      req,
      data: { seoTitle: s.seoTitle.es, seoDescription: s.seoDescription.es } as any,
    })
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content is kept on rollback.
}
