import { homeTemplate } from './homeTemplate'
import { homeFields } from './homeFields'
import {
  esc,
  footer,
  headLinks,
  iconSvg,
  mediaUrl,
  menuScript,
  servicePath,
  themeStyle,
  waLink,
  type Site,
} from './shared'

const two = (n: number) => String(n).padStart(2, '0')

/** Replace the inner HTML of the element carrying data-t="key". */
function fill(html: string, key: string, value: string) {
  const re = new RegExp(`(<(\\w+)\\b[^>]*\\sdata-t="${key}"[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g')
  return html.replace(re, (_m, open, _tag, _old, close) => open + value + close)
}

export function renderHome(site: Site, noindex: boolean) {
  const { home: h, settings: st, locale: l } = site
  let html = homeTemplate

  for (const f of homeFields) html = fill(html, f.name, h[f.name] ?? '')

  // Services: homepage cards, two per row along the flight axis.
  const cards = site.services.filter((s) => s.onHomepage)
  let rows = ''
  for (let i = 0; i < cards.length; i += 2) {
    rows +=
      '      <div class="row">\n' +
      cards
        .slice(i, i + 2)
        .map(
          (s) =>
            `        <article class="svc">${iconSvg(s.icon)}<h3>${esc(s.title)}</h3><p>${esc(s.homeBlurb || s.menuBlurb)}</p><a href="${servicePath(s, l)}" data-t="more">${h.more ?? ''}</a></article>`,
        )
        .join('\n') +
      '\n      </div>\n'
  }

  // Work: MacBook screenshots, captions and the project list.
  const P = site.projects
  const host = (u: string) => String(u || '').replace(/^https?:\/\//, '').replace(/\/$/, '')
  const imgs = P.map((p, i) => {
    const up = p.screenshot && typeof p.screenshot === 'object' ? p.screenshot : null
    const src = mediaUrl(up) || p.image || ''
    const w = up?.width || 898
    const hh = up?.height || 1300
    return `<img class="wk-img" src="${esc(src)}" alt="Home page of ${esc(host(p.url))}" width="${w}" height="${hh}"${i ? ' loading="lazy"' : ' data-on'}>`
  }).join('')
  const items = P.map(
    (p, i) =>
      `<article class="wk-item"${i ? '' : ' data-on'}><h3>${esc(p.name)}</h3><p class="loc">${esc(p.location)}</p><p>${esc(p.description)}</p><ul class="tags">${(p.tags || []).map((t: { tag: string }) => `<li>${esc(t.tag)}</li>`).join('')}</ul><a class="ghost" href="${esc(p.url)}" data-t="visit">${h.visit ?? ''}</a></article>`,
  ).join('')
  const list = P.map(
    (p, i) => `<li><button type="button" data-i="${i}"${i ? '' : ' aria-current="true"'}><span>${two(i + 1)}</span>${esc(p.name)}<i></i></button></li>`,
  ).join('')

  const title = st.seoTitle || 'Angie Whittemore'
  const desc = st.seoDescription || ''
  const enUrl = '/'
  const esUrl = '/es'

  const rep: Record<string, string> = {
    SERVICES: rows,
    WORK_IMGS: imgs,
    WORK_ITEMS: items,
    WORK_LIST: list,
    WORK_COUNT: two(P.length),
    FOOTER: footer(site),
    TITLE: esc(title),
    DESCRIPTION: esc(desc),
    WA_LINK: esc(waLink(st)),
    EMAIL: esc(st.email),
    ABOUT_IMG: esc(mediaUrl(st.aboutPhoto) || '/angie.jpg'),
    THEME: themeStyle(st) + '\n' + headLinks(enUrl, esUrl, l, noindex),
    SERVICES_JS: menuScript(site),
  }
  html = html.replace('const T = {es: {{ES}}};\nANGIE.lang(T.es, {{TITLES}});', 'ANGIE.lang();')
  html = html.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (k in rep ? rep[k] : m))

  // Head and page details that depend on the language.
  html = html
    .replace('<html lang="en">', `<html lang="${l}">`)
    .replace(/<link rel="canonical" href="[^"]*">\n?/, '')
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="https://angiewhittemore.com${l === 'es' ? esUrl : enUrl}">`)
    .replace(/<meta name="claude:[^>]*>\n?/, '')
    .replace(/ lang="en">/g, ` lang="${l}">`)
  return html
}
