import { getPayload } from 'payload'
import config from '@payload-config'
import { renderHomeF } from './renderHomeF'
import { renderService } from './renderService'
import { htmlResponse, isPreviewHost, loadSite, servicePath, SITE, type Locale } from './shared'

const noindexFor = (req: Request, settings: Record<string, unknown>) => isPreviewHost(req) || !settings.allowIndexing

export async function homeRoute(req: Request, locale: Locale) {
  const payload = await getPayload({ config })
  const site = await loadSite(payload, locale)
  const noindex = noindexFor(req, site.settings)
  return htmlResponse(renderHomeF(site, noindex), noindex)
}

export async function serviceRoute(req: Request, locale: Locale, slug: string) {
  const payload = await getPayload({ config })
  const site = await loadSite(payload, locale)
  const s = site.services.find((x) => (locale === 'es' ? (x.slugEs || x.slug) === slug : x.slug === slug))
  if (!s) {
    // An English slug on the Spanish path (or the reverse): send to the right address.
    const other = site.services.find((x) => x.slug === slug || x.slugEs === slug)
    if (other) return Response.redirect(new URL(servicePath(other, locale), req.url), 301)
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } })
  }
  const noindex = noindexFor(req, site.settings)
  return htmlResponse(renderService(site, s, noindex), noindex)
}

export async function sitemapRoute() {
  const payload = await getPayload({ config })
  const services = await payload.find({ collection: 'services', depth: 0, limit: 100, pagination: false, where: { hidden: { not_equals: true } } })
  const lm = (d?: string) => (d ? `<lastmod>${String(d).slice(0, 10)}</lastmod>` : '')
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  const pair = (en: string, es: string, mod = '') =>
    [en, es]
      .map(
        (loc) =>
          `<url><loc>${SITE}${loc}</loc>${mod}<xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/><xhtml:link rel="alternate" hreflang="es" href="${SITE}${es}"/><xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${en}"/></url>`,
      )
      .join('')
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    pair('/', '/es', lm(home.updatedAt as string)) +
    services.docs.map((s) => pair(servicePath(s, 'en'), servicePath(s, 'es'), lm(s.updatedAt as string))).join('') +
    '</urlset>\n'
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } })
}

export async function robotsRoute(req: Request) {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const open = !noindexFor(req, settings as unknown as Record<string, unknown>)
  const body = open
    ? `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${SITE}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n'
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
