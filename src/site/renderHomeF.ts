import { homeFCss } from './homeFCss'
import {
  SITE,
  esc,
  footer,
  headLinks,
  jsonScript,
  mediaUrl,
  menuScript,
  servicePath,
  themeStyle,
  waLink,
  type Site,
} from './shared'

/* Design F (Angie, 2026-12-07): Linen Cream 60%, Deep Black 30%, Psychedelic Blue 10%.
   Order: hero (cream), story (black), work (cream), services (black), about (cream), reviews + findable (black), closing (cream). */

// Keyword markup Angie can type in the admin: [word] blue box, *word* italic serif,
// **word** bold, __word__ underline. Runs on already-escaped text.
export const rich = (x: string) =>
  x
    .replace(/\[([^\]\n]+)\]/g, '<mark>$1</mark>')
    .replace(/(<mark>[^<]*<\/mark>)([,.;:!?]+)/g, '<span class="nw">$1$2</span>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b class="kb">$1</b>')
    .replace(/\*([^*\n]+)\*/g, '<em class="ke">$1</em>')
    .replace(/__([^_\n]+)__/g, '<u class="ku">$1</u>')
const two = (n: number) => String(n).padStart(2, '0')
const ARROW = '<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const UI = {
  en: {
    skip: 'Skip to content',
    stage: ['Your site', 'Jungle cabins', 'by the sea', 'Book now', 'cabins bocas del toro', 'Jungle cabins by the sea | Bocas del Toro', 'Direct rates, breakfast included', 'Hotels in Bocas del Toro', 'Compare prices', 'New booking', 'Sara M. · 3 nights · Dec 18', 'WhatsApp', '“Do you have the ocean cabin in March?”', 'Luis R. · 5 nights · Jan 4', 'Your platform, your call', 'AI-built + CMS', 'Something else', 'Booking engine', 'Channel manager', 'In sync'],
    visit: 'Visit site',
    from: 'one time',
    rec: 'Most chosen',
    start: 'Start now',
    details: 'See what’s included',
    shotAlt: 'Home page of',
  },
  es: {
    skip: 'Ir al contenido',
    stage: ['Tu sitio', 'Cabañas en la selva', 'frente al mar', 'Reservar', 'cabañas bocas del toro', 'Cabañas en la selva frente al mar | Bocas del Toro', 'Tarifas directas, desayuno incluido', 'Hoteles en Bocas del Toro', 'Comparar precios', 'Nueva reserva', 'Sara M. · 3 noches · 18 dic', 'WhatsApp', '“¿Tienes la cabaña frente al mar en marzo?”', 'Luis R. · 5 noches · 4 ene', 'Tu plataforma, tú decides', 'Con IA + CMS', 'Otra', 'Motor de reservas', 'Channel manager', 'Sincronizado'],
    visit: 'Ver sitio',
    from: 'pago único',
    rec: 'La más elegida',
    start: 'Empezar',
    details: 'Ver qué incluye',
    shotAlt: 'Página de inicio de',
  },
}

export function renderHomeF(site: Site, noindex: boolean) {
  const { home: h, settings: st, locale: l } = site
  const u = UI[l]
  const t = (k: string) => esc(h[k] ?? '')
  const r = (k: string) => rich(t(k))
  const T = (k: string, tag = 'span', attrs = '') => `<${tag} data-t="${k}"${attrs}>${r(k)}</${tag}>`
  const head2 = (kick: string, a: string, b: string, id: string, extra = '') =>
    `<header class="sh">${T(kick, 'p', ' class="kick"')}<h2 id="${id}">${r(a)} <em>${r(b).replace(/<\/?em>/g, '')}</em></h2>${extra}</header>`

  const title = st.seoTitle || 'Angie Whittemore'
  const desc = st.seoDescription || ''
  const enUrl = '/'
  const esUrl = '/es'

  // Hero: rotating endings, one per line in the admin.
  const words = String(h.h1Rotate || '').split('\n').map((w: string) => w.trim()).filter(Boolean)
  const rot = words.length
    ? `<span class="rot"><span class="rw" data-words="${esc(JSON.stringify(words.map((w: string) => rich(esc(w)))))}">${rich(esc(words[0]))}</span></span>`
    : ''
  const chipSvc = site.services.filter((s) => s.onHomepage).slice(0, 5)
  const chips =
    chipSvc.map((s, i) => `<button type="button" class="chip" aria-pressed="${i ? 'false' : 'true'}" data-v="${esc(s.title)}">${esc(s.title)}</button>`).join('') +
    `<button type="button" class="chip" aria-pressed="false" data-v="${t('qOther')}" data-other>${t('qOther')}</button>`
  const tags = String(h.h1Tags || '').split('\n').map((x: string) => x.trim()).filter(Boolean).map((x: string) => `<li class="tag2">${esc(x)}</li>`).join('')

  // Scroll story: four steps beside one browser that builds itself.
  const sx = u.stage
  const screens = [
    `<div class="scr s0"><i class="bl w8"></i><i class="bl w6 sm"></i><i class="bl hero"></i><i class="bl w4 sm"></i><i class="bl w7 sm"></i><div class="row3"><i></i><i></i><i></i></div></div>`,
    `<div class="scr s1"><div class="mh"><b>${sx[1]}</b><em>${sx[2]}</em><span class="mb">${sx[3]}</span></div><div class="row3 ph"><i></i><i></i><i></i></div></div>`,
    `<div class="scr s2"><p class="pq">${sx[14]}</p><div class="pf"><span class="on">${sx[15]}</span><span>WordPress</span><span>Wix</span><span>Webflow</span><span>${sx[16]}</span></div><div class="cd"><i class="bl w7 sm"></i><i class="bl w4 sm"></i><i class="bl w6 sm"></i><i class="bl w8 sm"></i></div></div>`,
    `<div class="scr s3"><p class="q">${sx[4]}</p><div class="res me"><small>${l === 'es' ? 'tuhotel.com' : 'yourhotel.com'}</small><b>${sx[5]}</b><small>4.9 · ${sx[6]}</small></div><div class="res"><small>booking.com</small><b>${sx[7]}</b><small>${sx[8]}</small></div></div>`,
    `<div class="scr s4"><div class="nt on"><b>${sx[9]}</b><span>${sx[10]}</span></div><div class="nt"><b>${sx[11]}</b><span>${sx[12]}</span></div><div class="nt"><b>${sx[9]}</b><span>${sx[13]}</span></div><p class="sync"><i></i>${sx[17]} · ${sx[18]} · Airbnb · Booking.com <b>${sx[19]}</b></p></div>`,
  ].join('')
  const steps = [1, 2, 3, 4, 5]
    .map((n) => `<li class="step" data-s="${n - 1}"${n === 1 ? ' data-on' : ''}><span class="n">${two(n)}</span><div>${T(`s${n}t`, 'h3')}${T(`s${n}p`, 'p')}</div></li>`)
    .join('')

  // Results.
  const stats = [1, 2, 3, 4].map((n) => `<div class="stat">${T(`st${n}n`, 'b')}${T(`st${n}l`, 'span')}</div>`).join('')

  // Services grid.
  const svcCards = site.services
    .map(
      (s, i) =>
        `<a class="svc" href="${servicePath(s, l)}"><span class="n">${two(i + 1)}</span>${ARROW}<h3>${esc(s.title)}</h3><p>${esc(s.homeBlurb || s.menuBlurb || '')}</p></a>`,
    )
    .join('')

  // Work: list plus one framed screenshot that scrolls.
  const P = site.projects
  const un = (x: unknown) => String(x ?? '').replace(/&amp;/g, '&')
  const host = (x: string) => String(x || '').replace(/^https?:\/\//, '').replace(/\/$/, '')
  const shots = P.map((p, i) => {
    const up = p.screenshot && typeof p.screenshot === 'object' ? p.screenshot : null
    const src = mediaUrl(up) || p.image || ''
    return `<img src="${esc(src)}" alt="${u.shotAlt} ${esc(host(p.url))}" width="${up?.width || 898}" height="${up?.height || 1300}"${i ? ' loading="lazy"' : ' data-on'}>`
  }).join('')
  const wlist = P.map(
    (p, i) =>
      `<li><button type="button" data-i="${i}"${i ? '' : ' aria-current="true"'}><span><b>${esc(un(p.name))}</b><small>${esc(un(p.location))}</small></span>${ARROW}</button></li>`,
  ).join('')
  const wlinks = P.map((p, i) => `<a class="visit" href="${esc(p.url)}" rel="noopener"${i ? ' hidden' : ''} data-i="${i}">${u.visit} · ${esc(host(p.url))}</a>`).join('')

  // About.
  const reasons = [1, 2, 3, 4].map((n) => `<li>${T(`r${n}`, 'b')}${T(`r${n}p`, 'span')}</li>`).join('')
  const aboutImg = esc(mediaUrl(st.aboutPhoto) || '/angie-expoturismo.jpg')
  const aboutAlt = l === 'es' ? 'Angie Whittemore en el stand de Bocas del Toro en Expoturismo' : 'Angie Whittemore at the Bocas del Toro booth at Expoturismo'

  // Reviews: the shortest quote is featured, the rest are cards.
  const quotes = site.testimonials.filter((x) => x.kind !== 'credit')
  const credits = site.testimonials.filter((x) => x.kind === 'credit')
  const feat = [...quotes].sort((a, b) => String(a.quote).length - String(b.quote).length)[0]
  const rest = quotes.filter((x) => x !== feat)
  const card = (x: (typeof quotes)[number]) =>
    `<figure class="rv"><blockquote>${esc(x.quote)}</blockquote><figcaption><b>${esc(x.name)}</b>${x.role ? `<small>${esc(x.role)}</small>` : ''}</figcaption></figure>`
  const credit = (x: (typeof quotes)[number]) =>
    `<figure class="rv cr"><p class="kick">${esc(x.source || '')}</p><blockquote>${esc(x.quote)}</blockquote><figcaption><b>${esc(x.name)}</b>${x.role ? `<small>${esc(x.role)}</small>` : ''}${x.link ? `<a href="${esc(x.link)}" rel="noopener">${l === 'es' ? 'Ver' : 'View'}</a>` : ''}</figcaption></figure>`
  const reviews = quotes.length
    ? `<section class="sec dark rvs" aria-labelledby="rv-h">
  <div class="wrap">
    <div class="rv-top">
      <div>${T('tK', 'p', ' class="kick"')}<h2 id="rv-h" class="sr">${t('tH')}</h2>${feat ? `<blockquote class="feat">“${esc(feat.quote)}”</blockquote><p class="who">${esc(feat.name)}</p>` : ''}</div>
      <div class="rv-col">${rest.map(card).join('')}</div>
    </div>
    ${credits.length ? `<div class="rv-cr">${credits.map(credit).join('')}</div>` : ''}
  </div>
</section>`
    : ''

  // Pricing from one service's price options (Social media by default).
  const ps = site.services.find((s) => s.slug === (h.pService || 'social-media'))
  const plans = (ps?.plans || []) as Record<string, any>[]
  const plan = (p: Record<string, any>) => {
    const feats = String(p.features || '').split('\n').map((x: string) => x.trim()).filter(Boolean)
    return `<article class="plan${p.recommended ? ' rec' : ''}">${p.recommended ? `<p class="tag">${u.rec}</p>` : ''}<h3>${esc(p.name)}</h3><p class="pr"><b>${esc(p.price)}</b><span>${esc(p.unit || '')}</span></p>${p.blurb ? `<p class="pb">${esc(p.blurb)}</p>` : ''}${feats.length ? `<ul>${feats.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${p.note ? `<p class="pn">${esc(p.note)}</p>` : ''}<div class="pa"><a class="btn${p.recommended ? '' : ' line'}" href="#ask" data-contact>${u.start}</a><a class="more" href="${servicePath(ps!, l)}">${u.details}</a></div></article>`
  }
  const pricing = plans.length
    ? `<section class="sec cream prc" aria-labelledby="pr-h"><div class="wrap">${head2('pK', 'pH', 'pHa', 'pr-h')}<div class="plans">${plans.map(plan).join('')}</div></div></section>`
    : ''

  // Structured data for search engines and AI answers.
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Angie Whittemore',
    url: SITE + (l === 'es' ? esUrl : enUrl),
    image: SITE + '/og-image.png?v=2',
    email: st.email || undefined,
    telephone: st.whatsapp ? '+' + String(st.whatsapp).replace(/\D/g, '') : undefined,
    description: desc || undefined,
    foundingDate: '2009',
    areaServed: ['Panama', 'Bocas del Toro'],
    address: { '@type': 'PostalAddress', addressLocality: 'Bocas del Toro', addressCountry: 'PA' },
    founder: { '@type': 'Person', name: 'Angie Whittemore', jobTitle: l === 'es' ? 'Diseñadora web y especialista en marketing' : 'Web designer and marketer' },
    sameAs: ['facebook', 'instagram', 'linkedin', 'x'].map((k) => st[k]).filter(Boolean),
    makesOffer: site.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, url: SITE + servicePath(s, l) } })),
  }

  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="manifest" href="/site.webmanifest?v=2">
<meta name="theme-color" content="#FBF1E7">
<meta property="og:site_name" content="Angie Whittemore">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${l === 'es' ? esUrl : enUrl}">
<meta property="og:image" content="${SITE}/og-image.png?v=2">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${l === 'es' ? 'es_PA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/Helvena-Black.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..900&family=Instrument+Serif:ital@0;1&display=swap">
<link rel="stylesheet" href="/site.css?v=15">
${themeStyle(st)}
<style>${homeFCss}</style>
${headLinks(enUrl, esUrl, l, noindex, site.settings.gaId)}
<script type="application/ld+json">${jsonScript(ld)}</script>
</head>
<body class="f" data-base="/">
<a class="skip" href="#main">${u.skip}</a>
<header class="nav">
  <a class="logo" href="#top" aria-label="angie, home">angie</a>
  <nav class="links" aria-label="Main">
    <a href="#work" data-t="nWork">${t('nWork')}</a>
    <button type="button" class="mtrig" aria-expanded="false" aria-controls="mega"><span data-t="nServices">${t('nServices')}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
    <a href="#about" data-t="nAbout">${t('nAbout')}</a>
  </nav>
  <div class="lang" role="group" aria-label="Language">
    <button type="button" data-lang="en" aria-pressed="${l === 'en'}">EN</button><button type="button" data-lang="es" aria-pressed="${l === 'es'}">ES</button>
  </div>
  <a class="btn sm" href="#ask" data-t="ask">${t('ask')}</a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="mega" aria-label="Services menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button>
  <div class="mega" id="mega"></div>
</header>

<main id="top">
<section class="sec cream hero" id="main">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <ul class="pills"><li class="pill"><i></i>${T('h1a')}</li>${tags}</ul>
      <h1>${T('h1b')} ${rot}</h1>
      ${T('lede', 'p', ' class="lede"')}
      <div class="ctas"><a class="btn lg" href="#ask" data-contact data-t="start">${t('start')}</a><a class="btn line lg" href="#work" data-t="see">${t('see')}</a></div>
    </div>
    <form class="qf" aria-labelledby="qf-h" novalidate>
      <p class="sc" id="qf-h" data-t="script" lang="${l}">${t('script')}</p>
      ${T('qP', 'p', ' class="qp"')}
      <fieldset><legend data-t="qL">${t('qL')}</legend><div class="chips">${chips}</div></fieldset>
      <label class="sr" for="qf-m">${t('qPh')}</label>
      <textarea id="qf-m" rows="3" maxlength="2000" placeholder="${t('qPh')}"></textarea>
      <button type="submit" class="btn lg wide" data-t="qGo">${t('qGo')}</button>
    </form>
  </div>
</section>

<section class="sec dark story" id="how" aria-labelledby="st-h">
  <div class="wrap">
    ${head2('sK', 'sH', 'sHa', 'st-h', T('sP', 'p', ' class="sp"'))}
    <div class="st" data-s="0">
      <ol class="steps">${steps}</ol>
      <div class="stage" aria-hidden="true"><div class="br"><div class="bt"><i></i><i></i><i></i><span>${sx[0]}</span></div><div class="screens">${screens}</div></div><div class="prog"><i></i><i></i><i></i><i></i><i></i></div></div>
    </div>
  </div>
</section>

<section class="sec cream work" id="work" aria-labelledby="wk-h">
  <div class="wrap">
    ${head2('wK', 'wH', 'wHa', 'wk-h', T('wP', 'p', ' class="sp"'))}
    <div class="wk">
      <div class="wk-l"><ul class="wl">${wlist}</ul>${wlinks}</div>
      <figure class="wk-f"><div class="bt"><i></i><i></i><i></i></div><div class="shot">${shots}</div></figure>
    </div>
  </div>
</section>

<section class="sec dark svcs" id="services" aria-labelledby="sv-h">
  <div class="wrap">
    ${head2('svcK', 'svcH', 'svcHa', 'sv-h')}
    <div class="grid">${svcCards}</div>
  </div>
</section>

<section class="sec cream about" id="about" aria-labelledby="ab-h">
  <div class="wrap ab">
    <figure class="me"><img src="${aboutImg}" alt="${aboutAlt}" width="675" height="844" loading="lazy"><figcaption><b>Angie Whittemore</b>${T('meC')}</figcaption></figure>
    <div class="ab-t">
      <h2 id="ab-h" data-t="aH">${r('aH')}</h2>
      ${T('aP', 'p', ' class="sp"')}
      <ul class="rs">${reasons}</ul>
    </div>
  </div>
</section>

${reviews}

<section class="sec dark ft-band" aria-labelledby="fd-h">
  <div class="wrap fb"><div><h2 id="fd-h" data-t="fH">${r('fH')}</h2>${T('fP', 'p')}</div><a class="btn line light" href="https://findable.travel" rel="noopener" data-t="fB">${t('fB')}</a></div>
</section>

<section class="sec cream end" id="ask" aria-labelledby="end-h">
  <div class="wrap">
    <h2 class="sc big" id="end-h" data-t="script" lang="${l}">${t('script')}</h2>
    ${T('eP', 'p', ' class="sp"')}
    <a class="btn lg" href="#ask" data-contact data-t="eB">${t('eB')}</a>
    <p class="alt">${T('eOr')} <a href="mailto:${esc(st.email)}">${esc(st.email)}</a></p>
  </div>
</section>
</main>

${footer(site)}

${menuScript(site)}<script src="/site.js?v=12"></script><script>ANGIE.lang()</script>
<script>${HOME_JS}</script>
</body>
</html>`
}

// Small page script: rotating headline, hero form, scroll story, work switcher.
const HOME_JS = `(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var el=document.querySelector('.rw');
if(el&&!rm){var w=JSON.parse(el.dataset.words),i=0;if(w.length>1)setInterval(function(){el.classList.add('out');setTimeout(function(){i=(i+1)%w.length;el.innerHTML=w[i];el.classList.remove('out');el.classList.add('in');requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.remove('in')})})},380)},2800)}
var qf=document.querySelector('.qf');
if(qf){qf.addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c)return;c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')==='true'?'false':'true')});
qf.addEventListener('submit',function(e){e.preventDefault();var s=[].slice.call(qf.querySelectorAll('.chip[aria-pressed=true]')).map(function(c){return c.dataset.v});if(window.ANGIE)ANGIE.openContact({services:s,other:!!qf.querySelector('.chip[data-other][aria-pressed=true]'),message:qf.querySelector('textarea').value})})}
var st=document.querySelector('.st');
if(st&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){st.dataset.s=x.target.dataset.s;[].forEach.call(st.querySelectorAll('.step'),function(s){s.toggleAttribute('data-on',s===x.target)})}})},{rootMargin:'-45% 0px -45% 0px'});[].forEach.call(st.querySelectorAll('.step'),function(s){io.observe(s)})}
var wk=document.querySelector('.wk');
if(wk){var b=wk.querySelectorAll('.wl button'),im=wk.querySelectorAll('.shot img'),v=wk.querySelectorAll('.visit');
function go(n){[].forEach.call(b,function(x,k){x.toggleAttribute('aria-current',k===n)});[].forEach.call(im,function(x,k){x.toggleAttribute('data-on',k===n);if(k===n)x.loading='eager'});[].forEach.call(v,function(x,k){x.hidden=k!==n})}
[].forEach.call(b,function(x,k){x.addEventListener('click',function(){go(k)});x.addEventListener('pointerenter',function(){if(matchMedia('(hover:hover)').matches)go(k)})})}
})();`
