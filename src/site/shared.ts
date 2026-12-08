// Shared helpers for the public site (homepage and service pages).
import type { Payload } from 'payload'

export type Locale = 'en' | 'es'
export const SITE = 'https://angiewhittemore.com'

export const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/** JSON that is safe inside <script>. */
export const jsonScript = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c')

export const ICON: Record<string, string> = {
  web: '<rect x="4" y="8" width="36" height="24" rx="3"/><path d="M15 38h14M22 32v6M4 14h36"/>',
  seo: '<circle cx="19" cy="19" r="12"/><path d="M28 28l11 11M14 19h10M19 14v10"/>',
  re: '<path d="M6 20L22 7l16 13M10 17v20h24V17"/><path d="M18 37V26h8v11"/>',
  social: '<rect x="12" y="4" width="20" height="36" rx="4"/><path d="M19 9h6"/><path d="M19 20l7 4-7 4z" fill="currentColor"/>',
  ai: '<path d="M8 10h28v18H20l-8 7v-7H8z"/><path d="M15 19h2M21 19h2M27 19h2"/>',
  host: '<rect x="7" y="7" width="30" height="12" rx="3"/><rect x="7" y="25" width="30" height="12" rx="3"/><path d="M13 13h2M13 31h2"/>',
  mail: '<rect x="5" y="10" width="34" height="24" rx="3"/><path d="M6 12l16 12 16-12"/>',
  cam: '<path d="M5 15h8l3-5h12l3 5h8v19H5z"/><circle cx="22" cy="24" r="6"/>',
  travel: '<path d="M22 38V18"/><path d="M22 18c-3-6-10-7-15-4 5 0 9 2 11 5M22 18c3-6 10-7 15-4-5 0-9 2-11 5M22 18c-1-6 2-11 7-13-3 3-4 8-4 12"/><path d="M10 38h24"/>',
}
export const iconSvg = (k: string) =>
  `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ICON.web}</svg>`

export const homePath = (l: Locale) => (l === 'es' ? '/es' : '/')
export const servicePath = (s: { slug?: string | null; slugEs?: string | null }, l: Locale) =>
  l === 'es' ? `/es/servicios/${s.slugEs || s.slug}` : `/services/${s.slug}`
export const hashLink = (l: Locale, hash: string) => (l === 'es' ? `/es#${hash}` : `/#${hash}`)

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Doc = Record<string, any>

export async function loadSite(payload: Payload, locale: Locale) {
  const [home, settings, services, projects, testimonials] = await Promise.all([
    payload.findGlobal({ slug: 'home', locale, depth: 0 }),
    payload.findGlobal({ slug: 'site-settings', locale, depth: 1 }),
    payload.find({ collection: 'services', locale, depth: 0, limit: 100, sort: 'order', pagination: false, where: { hidden: { not_equals: true } } }),
    payload.find({ collection: 'projects', locale, depth: 1, limit: 50, sort: 'order', pagination: false }),
    payload.find({ collection: 'testimonials', locale, depth: 1, limit: 50, sort: 'order', pagination: false, where: { show: { equals: true } } }),
  ])
  return {
    locale,
    home: home as Doc,
    settings: settings as Doc,
    services: services.docs as Doc[],
    projects: projects.docs as Doc[],
    testimonials: testimonials.docs as Doc[],
  }
}
export type Site = Awaited<ReturnType<typeof loadSite>>

export const mediaUrl = (m: unknown): string | undefined =>
  m && typeof m === 'object' && 'url' in m && (m as Doc).url ? String((m as Doc).url) : undefined

export function waLink(st: Doc) {
  const n = String(st.whatsapp || '').replace(/\D/g, '')
  return `https://wa.me/${n}${st.whatsappMessage ? '?text=' + encodeURIComponent(st.whatsappMessage) : ''}`
}

export function themeStyle(st: Doc) {
  const ok = (v: unknown, d: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v) ? v : d)
  return `<style>:root{--h:${ok(st.colorAccent, '#b84a72')};--hd:${ok(st.colorAccentDark, '#9c3a60')};--plum:${ok(st.colorInk, '#3a0d22')};--blush:${ok(st.colorBlush, '#f6e4ea')}}</style>`
}

/** Data the shared site.js needs to build the Services menu in this language. */
export function menuScript(site: Site) {
  const S = site.services.map((s) => ({ href: servicePath(s, site.locale), slug: s.slug, i: s.icon, t: s.title, d: s.menuBlurb || '' }))
  return `<script>window.ANGIE_S=${jsonScript(S)};window.ANGIE_HOME=${jsonScript(homePath(site.locale))};window.ANGIE_WA=${jsonScript(site.settings.whatsapp ? waLink(site.settings) : '')};</script>`
}

const SOC: [string, string, string][] = [
  ['facebook', 'Facebook', '<path d="M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V8.8c0-.5.3-.8.5-.8z"/>'],
  ['instagram', 'Instagram', '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2"/>'],
  ['linkedin', 'LinkedIn', '<rect x="4" y="9" width="3.4" height="11"/><circle cx="5.7" cy="5.6" r="2"/><path d="M10 9h3.3v1.6c.5-.9 1.7-1.9 3.6-1.9 3.4 0 4.1 2.2 4.1 5.1V20h-3.4v-5.4c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z"/>'],
  ['x', 'X', '<path d="M4 4h4.6l3.8 5.3L17 4h2.6l-6 6.9L20.5 20h-4.6l-4.1-5.7L6.8 20H4.2l6.4-7.3z"/>'],
]

export function footer(site: Site) {
  const { home: h, settings: st, locale: l } = site
  const t = (k: string, tag = 'span', attrs = '') => `<${tag} data-t="${k}"${attrs}>${h[k] ?? ''}</${tag}>`
  const svc = site.services.map((s) => `<li><a href="${servicePath(s, l)}">${esc(s.title)}</a></li>`).join('')
  const soc = SOC.filter(([k]) => st[k])
    .map(([k, n, p]) => `<a class="so" href="${esc(st[k])}" aria-label="${n}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg></a>`)
    .join('')
  const email = esc(st.email)
  return `<footer class="foot gut">
  <div class="in">
    <div class="ft-top">
      <div class="ft-brand">
        <a class="logo" href="${homePath(l)}" aria-label="angie, home">angie</a>
        ${t('fSc', 'p', ` class="ft-sc" lang="${l}"`)}
        ${t('fBlurb', 'p')}
        <div class="socs">${soc}</div>
      </div>
      <nav class="ft-col" aria-label="Services">${t('fH1', 'h3')}<ul>${svc}</ul></nav>
      <nav class="ft-col" aria-label="Explore">${t('fH2', 'h3')}<ul>
        <li><a href="${hashLink(l, 'work')}">${t('fL1')}</a></li>
        <li><a href="${hashLink(l, 'about')}">${t('fL2')}</a></li>
        <li><a href="${hashLink(l, 'ask')}">${t('fL3')}</a></li>
        <li><a href="https://findable.travel">findable.travel</a></li>
      </ul></nav>
      <div class="ft-col ft-contact">${t('fH3', 'h3')}
        <ul>
          <li>${t('fMail', 'span', ' class="lbl"')}<a href="mailto:${email}">${email}</a></li>
          <li>${t('fWa', 'span', ' class="lbl"')}<a href="${esc(waLink({ whatsapp: st.whatsapp }))}">${esc(st.whatsappDisplay)}</a></li>
          <li>${t('fBase', 'span', ' class="lbl"')}${t('fBv')}</li>
          <li>${t('fPay', 'span', ' class="lbl"')}${t('fPv')}
            <span class="paycards"><svg viewBox="0 0 48 30" role="img" aria-label="Visa"><rect width="48" height="30" rx="5" fill="#fff"/><text x="24" y="20" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" font-style="italic" fill="#1A1F71" letter-spacing=".5">VISA</text></svg><svg viewBox="0 0 48 30" role="img" aria-label="Mastercard"><rect width="48" height="30" rx="5" fill="#fff"/><circle cx="19.5" cy="15" r="8.5" fill="#EB001B"/><circle cx="28.5" cy="15" r="8.5" fill="#F79E1B"/><path d="M24 7.8a8.5 8.5 0 0 1 0 14.4a8.5 8.5 0 0 1 0-14.4z" fill="#FF5F00"/></svg><svg viewBox="0 0 48 30" role="img" aria-label="American Express"><rect width="48" height="30" rx="5" fill="#016FD0"/><text x="24" y="19.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#fff" letter-spacing=".4">AMEX</text></svg></span></li>
        </ul>
      </div>
    </div>
    <div class="ft-bot">
      ${t('fCopy')}
      <span>${esc(st.ruc)}</span>
    </div>
  </div>
</footer>`
}

export function headLinks(enUrl: string, esUrl: string, l: Locale, noindex: boolean, gaId?: unknown) {
  const ga = !noindex && typeof gaId === 'string' && /^G-[A-Z0-9]+$/.test(gaId.trim()) ? gaId.trim() : ''
  return [
    `<link rel="canonical" href="${SITE}${l === 'es' ? esUrl : enUrl}">`,
    `<link rel="alternate" hreflang="en" href="${SITE}${enUrl}">`,
    `<link rel="alternate" hreflang="es" href="${SITE}${esUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${enUrl}">`,
    noindex ? '<meta name="robots" content="noindex, nofollow">' : '',
    ga ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')</script>` : '',
  ].join('\n')
}

export function htmlResponse(body: string, noindex: boolean) {
  const headers: Record<string, string> = {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'public, max-age=0, s-maxage=60',
  }
  if (noindex) headers['x-robots-tag'] = 'noindex, nofollow'
  return new Response(body, { headers })
}

export const isPreviewHost = (req: Request) => {
  const host = new URL(req.url).hostname
  return !(host === 'angiewhittemore.com' || host === 'www.angiewhittemore.com')
}
