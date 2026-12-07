import { homeTemplate } from './homeTemplate'
import { homeFields } from './homeFields'
import { homeExtraCss } from './homeExtraCss'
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

  // Rotating headline ending, one phrase per line in the admin.
  const words = String(h.h1Rotate || '').split('\n').map((w) => w.trim()).filter(Boolean)
  if (words.length) {
    html = html.replace(
      /(<span data-t="h1b">[\s\S]*?<\/span>)(<\/h1>)/,
      (_m, b, end) =>
        `${b}<span class="rot"><span class="rw" data-words="${esc(JSON.stringify(words))}">${esc(words[0])}</span></span>${end}`,
    )
    html = html.replace(
      '</body>',
      `<script>(function(){var el=document.querySelector('.rw');if(!el)return;var w=JSON.parse(el.dataset.words),i=0;if(w.length<2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;setInterval(function(){el.classList.add('out');setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('out');el.classList.add('in');requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.remove('in')})})},380)},2800)})();</script>\n</body>`,
    )
  }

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

  // Close-up photo beside the headline, only when one is uploaded in Settings.
  const heroUrl = mediaUrl(st.heroPhoto)
  const heroImg = esc(heroUrl || '')
  if (heroUrl) html = html.replace(
    '<section class="hero gut">\n      <div class="in">',
    `<section class="hero gut has-me">\n      <figure class="hero-me"><img src="${heroImg}" alt="Angie Whittemore" fetchpriority="high"></figure>\n      <div class="in">`,
  )

  // About photo: Angie at the Bocas del Toro booth, Expoturismo.
  html = html.replace(
    '<img src="{{ABOUT_IMG}}" alt="Angie Whittemore" width="640" height="804" loading="lazy">',
    `<img src="{{ABOUT_IMG}}" alt="${l === 'es' ? 'Angie Whittemore en el stand de Bocas del Toro en Expoturismo' : 'Angie Whittemore at the Bocas del Toro booth at Expoturismo'}" width="675" height="844" loading="lazy" style="object-position:30% 30%">`,
  )

  // Testimonials and credits, after About.
  const T = site.testimonials
  if (T.length) {
    const quoteMark = '<svg class="qm" viewBox="0 0 32 24" aria-hidden="true"><path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12zm18 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12z" fill="currentColor"/></svg>'
    const cards = T.map((t) => {
      const who = `<figcaption>${mediaUrl(t.photo) ? `<img src="${esc(mediaUrl(t.photo))}" alt="" width="44" height="44" loading="lazy">` : `<span class="ini" aria-hidden="true">${esc(String(t.name || '?').trim().charAt(0))}</span>`}<span><b>${esc(t.name)}</b>${t.role ? `<small>${esc(t.role)}</small>` : ''}</span>${t.kind === 'credit' ? (t.link ? `<a class="src" href="${esc(t.link)}" rel="noopener">${l === 'es' ? 'Ver' : 'View'}</a>` : '') : t.link ? `<a class="src" href="${esc(t.link)}" rel="noopener">${esc(t.source || 'Source')}</a>` : t.source ? `<span class="src">${esc(t.source)}</span>` : ''}</figcaption>`
      return t.kind === 'credit'
        ? `<figure class="tm credit"><p class="tk">${esc(t.source || '')}</p><blockquote>${esc(t.quote)}</blockquote>${who}</figure>`
        : `<figure class="tm">${quoteMark}<blockquote>${esc(t.quote)}</blockquote>${who}</figure>`
    }).join('')
    const section = `<section class="words gut" aria-labelledby="tm-h"><div class="wrap-w"><p class="kicker" data-t="tK">${h.tK ?? ''}</p><h2 id="tm-h" data-t="tH">${h.tH ?? ''}</h2><div class="tms">${cards}</div></div></section>\n\n  `
    html = html.replace('<section class="travel gut">', section + '<section class="travel gut">')
  }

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
    ABOUT_IMG: esc(mediaUrl(st.aboutPhoto) || '/angie-expoturismo.jpg'),
    THEME: themeStyle(st) + '\n' + `<style>${homeExtraCss}</style>` + '\n' + headLinks(enUrl, esUrl, l, noindex),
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
