import { serviceCss } from './serviceCss'
import {
  esc,
  footer,
  hashLink,
  headLinks,
  homePath,
  iconSvg,
  jsonScript,
  mediaUrl,
  menuScript,
  servicePath,
  SITE,
  themeStyle,
  type Doc,
  type Site,
} from './shared'

const L = {
  en: {
    skip: 'Skip to content', work: 'Work', services: 'Services', about: 'About', home: 'Home', ask: 'Just ask me', seeP: 'See pricing',
    glance: 'At a glance', price: 'Price', langs: 'Languages', langsV: 'English and Spanish', who: 'Who you talk to', whoV: 'Me, on WhatsApp or email',
    based: 'Based in', basedV: 'Bocas del Toro, Panama', getK: 'What you get', getH: 'Everything included, nothing to chase.', howK: 'How it works',
    howH: 'Three steps, one person.', prK: 'Recent sites', prH: 'A few places I have built for', prcK: 'Pricing', quote: 'Ask for a quote',
    findable: 'Visit findable.travel', rec: 'Recommended', quote2: 'Get started', fqK: 'Questions', fqH: 'Asked often', rlK: 'Goes well with', script: 'Just ask me.', eH: 'Tell me what you need.',
    eP: 'A new site, a fix, a question about Google or AI. Send a message and I will answer myself.', eB: 'Contact me', homeOf: 'Home page of',
  },
  es: {
    skip: 'Saltar al contenido', work: 'Trabajo', services: 'Servicios', about: 'Sobre mí', home: 'Inicio', ask: 'Pregúntame', seeP: 'Ver precios',
    glance: 'De un vistazo', price: 'Precio', langs: 'Idiomas', langsV: 'Español e inglés', who: 'Con quién hablas', whoV: 'Conmigo, por WhatsApp o correo',
    based: 'Desde', basedV: 'Bocas del Toro, Panamá', getK: 'Lo que recibes', getH: 'Todo incluido, nada que perseguir.', howK: 'Cómo funciona',
    howH: 'Tres pasos, una sola persona.', prK: 'Sitios recientes', prH: 'Algunos lugares para los que he trabajado', prcK: 'Precio', quote: 'Pide un presupuesto',
    findable: 'Visitar findable.travel', rec: 'Recomendado', quote2: 'Empezar', fqK: 'Preguntas', fqH: 'Lo que más me preguntan', rlK: 'Combina bien con', script: 'Pregúntame.', eH: 'Cuéntame qué necesitas.',
    eP: 'Un sitio nuevo, un arreglo, una pregunta sobre Google o la IA. Escríbeme y te respondo yo.', eB: 'Contáctame', homeOf: 'Página de inicio de',
  },
}

const chevron = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'


// Instagram accounts Angie manages (Angie, 2026-12-07). Images in public/social/<handle>/.
const IG = [
  { h: 'visit_bocasdeltoro', n: 'Visit Bocas del Toro', en: 'Official tourism account', es: 'Cuenta oficial de turismo' },
  { h: 'palmaroyale', n: 'Palma Royale', en: 'Boutique hotel', es: 'Hotel boutique' },
  { h: 'vibebocasdeltoro', n: 'Vibe Bocas del Toro', en: 'Restaurant and live music', es: 'Restaurante y música en vivo' },
  { h: 'buenavistabocas', n: 'Buena Vista', en: 'Restaurant on the water', es: 'Restaurante frente al mar' },
  { h: 'bocasbestpropertyinter', n: 'Bocas Best Property', en: 'Real estate agency', es: 'Agencia de bienes raíces' },
]
const igSection = (l: 'en' | 'es') => {
  const img = (h: string, n: number, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="/social/${h}/${n}.webp" alt="" width="238" height="318" loading="lazy">`
  const head = (h: string) => `<span class="hd"><img src="/social/${h}/avatar.webp" alt="" width="160" height="160" loading="lazy"><b>${h}</b></span>`
  const ICO = '<span class="act" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3.2-6.4L20 4v5h-5"/></svg><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-6z"/></svg></span>'
  const t =
    l === 'es'
      ? { k: 'Cuentas que manejo', h: 'Las redes que manejo <em>ahora mismo.</em>', p: 'Reels, galerías y gráficos para hoteles, restaurantes, bienes raíces y la cuenta oficial de turismo de Bocas del Toro.', reel: 'Reel', gal: 'Galería', gfx: 'Gráfico' }
      : { k: 'Accounts I run', h: 'Feeds I manage <em>right now.</em>', p: 'Reels, galleries and graphics for hotels, restaurants, real estate and the official tourism account of Bocas del Toro.', reel: 'Reel', gal: 'Gallery', gfx: 'Graphic' }
  const reel = `<a class="ph p1" href="https://www.instagram.com/vibebocasdeltoro/" rel="noopener" data-d="1.4"><span class="scr reel" data-cycle="4200">${[1, 2, 3].map((n, k) => img('vibebocasdeltoro', n, k ? '' : 'on')).join('')}<span class="bar"><i></i></span><span class="ov">${head('vibebocasdeltoro')}<small>${l === 'es' ? 'Música en vivo cada fin de semana' : 'Live music every weekend'}</small></span>${ICO}</span></a>`
  const gal = `<a class="ph p2" href="https://www.instagram.com/visit_bocasdeltoro/" rel="noopener" data-d="0.8"><span class="scr post">${head('visit_bocasdeltoro')}<span class="car" data-car="3000"><span class="trk">${[2, 3, 9, 10].map((n) => img('visit_bocasdeltoro', n)).join('')}</span></span><span class="dots"><i class="on"></i><i></i><i></i><i></i></span><span class="cap"><i></i><i></i></span></span></a>`
  const gfx = `<a class="ph p3" href="https://www.instagram.com/bocasbestpropertyinter/" rel="noopener" data-d="2"><span class="scr post">${head('bocasbestpropertyinter')}<span class="gx" data-cycle="4800">${[1, 4, 7].map((n, k) => img('bocasbestpropertyinter', n, k ? '' : 'on')).join('')}<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><span class="cap"><i></i><i></i></span></span></a>`
  const list = IG.map((a) => `<li><a href="https://www.instagram.com/${a.h}/" rel="noopener"><img src="/social/${a.h}/avatar.webp" alt="" width="160" height="160" loading="lazy"><span><b>${esc(a.n)}</b><small>${esc(a[l])}</small></span></a></li>`).join('')
  return `<section class="ig gut"><div class="wrap ig-in"><div class="ig-t"><p class="kicker">${t.k}</p><h2>${t.h}</h2><p class="lead">${t.p}</p><ul class="accts">${list}</ul></div><div class="stage3" aria-hidden="true">${gal}${gfx}${reel}</div></div></section>
<script>(function(){var s=document.querySelector('.stage3');if(!s)return;var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var sec=s.closest('.ig');if(!rm&&matchMedia('(hover:hover)').matches){sec.addEventListener('pointermove',function(e){var r=sec.getBoundingClientRect();s.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));s.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});sec.addEventListener('pointerleave',function(){s.style.setProperty('--mx',0);s.style.setProperty('--my',0)})}
if(rm)return;
[].forEach.call(s.querySelectorAll('[data-cycle]'),function(b){var im=b.querySelectorAll('img'),i=0;setInterval(function(){im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on');b.classList.remove('beat');void b.offsetWidth;b.classList.add('beat')},+b.dataset.cycle)});
[].forEach.call(s.querySelectorAll('[data-car]'),function(c){var tr=c.querySelector('.trk'),n=tr.children.length,d=c.parentNode.querySelectorAll('.dots i'),i=0;setInterval(function(){i=(i+1)%n;tr.style.transform='translateX('+(-100*i)+'%)';[].forEach.call(d,function(x,k){x.classList.toggle('on',k===i)})},+c.dataset.car)});
})();</script>`
}

export function renderService(site: Site, s: Doc, noindex: boolean) {
  const l = site.locale
  const T = L[l]
  const st = site.settings
  const home = homePath(l)
  const enUrl = servicePath(s, 'en')
  const esUrl = servicePath(s, 'es')
  const url = SITE + (l === 'es' ? esUrl : enUrl)
  const title = `${s.title} | Angie Whittemore`
  const byId = new Map(site.services.map((x) => [x.id, x]))

  const get = (s.get || [])
    .map((g: Doc, i: number) => `<article class="card"><span class="n">0${i + 1}</span><h3>${esc(g.itemTitle)}</h3><p>${esc(g.itemText)}</p></article>`)
    .join('')
  const steps = (s.steps || [])
    .map((g: Doc, i: number) => `<li><span class="sn">${i + 1}</span><h3>${esc(g.stepTitle)}</h3><p>${esc(g.stepText)}</p></li>`)
    .join('')
  const faqs: Doc[] = s.faq || []
  const faq = faqs
    .map((f, i) => `<details${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span>${chevron}</summary><p>${esc(f.a)}</p></details>`)
    .join('')
  const rel = (s.related || [])
    .map((r: unknown) => byId.get(typeof r === 'object' && r ? (r as Doc).id : r))
    .filter(Boolean)
    .map((r: Doc) => `<a class="rel" href="${servicePath(r, l)}"><span class="ic">${iconSvg(r.icon)}</span><b>${esc(r.title)}</b><span class="arr" aria-hidden="true">&rarr;</span></a>`)
    .join('')

  let proof = ''
  if (s.showWork && site.projects.length) {
    const shots = site.projects
      .slice(0, 3)
      .map((p) => {
        const host = String(p.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '')
        const src = mediaUrl(p.screenshot) || p.image || ''
        return `<a class="shot" href="${esc(p.url)}"><span class="frame"><img src="${esc(src)}" alt="${T.homeOf} ${esc(host)}" loading="lazy"></span><b>${esc(p.name)}</b><small>${esc(host)}</small></a>`
      })
      .join('')
    proof = `<section class="proof gut"><div class="wrap"><div class="ph"><p class="kicker">${T.prK}</p><h2>${T.prH}</h2></div><div class="shots">${shots}</div></div></section>`
  }
  const priceCta =
    s.slug === 'travel-marketing'
      ? `<a class="btn" href="https://findable.travel">${T.findable}</a>`
      : `<a class="btn" href="${hashLink(l, 'ask')}">${T.quote}</a>`

  const plans: Doc[] = s.plans || []
  const tick = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  const planCards = plans
    .map(
      (p) => `<article class="plan${p.recommended ? ' rec' : ''}">${p.recommended ? `<span class="badge">${T.rec}</span>` : ''}
      <h3>${esc(p.name)}</h3>${p.blurb ? `<p class="pb">${esc(p.blurb)}</p>` : ''}
      <p class="pp"><b>${esc(p.price)}</b>${p.unit ? ` <span>${esc(p.unit)}</span>` : ''}</p>
      <ul>${String(p.features || '').split('\n').map((x) => x.trim()).filter(Boolean).map((x) => `<li>${tick}${esc(x)}</li>`).join('')}</ul>
      <a class="${p.recommended ? 'btn' : 'btn alt'}" href="${hashLink(l, 'ask')}" data-contact>${T.quote2}</a>
      ${p.note ? `<p class="pn">${esc(p.note)}</p>` : ''}
    </article>`,
    )
    .join('')

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.title,
        serviceType: s.title,
        description: s.lede,
        areaServed: ['Panama', 'Worldwide'],
        availableLanguage: ['en', 'es'],
        inLanguage: l,
        provider: { '@type': 'Person', name: 'Angie Whittemore', url: SITE + home },
        url,
      },
      ...(faqs.length
        ? [{ '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: T.home, item: SITE + home },
          { '@type': 'ListItem', position: 2, name: s.title, item: url },
        ],
      },
    ],
  }

  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(s.lede)}">
${headLinks(enUrl, esUrl, l, noindex)}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="${esc(st.colorAccent || '#002CFE')}">
<meta property="og:site_name" content="Angie Whittemore">
<meta property="og:locale" content="${l === 'es' ? 'es_PA' : 'en_US'}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(s.lede)}">
<meta property="og:url" content="${url}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..900&family=Instrument+Serif:ital@0;1&display=swap">
<link rel="stylesheet" href="/site.css?v=14">
<style>${serviceCss}</style>
${themeStyle(st)}
<script type="application/ld+json">${jsonScript(ld)}</script>
</head>
<body data-base="/" data-service="${esc(s.slug)}">
<a class="skip" href="#main">${T.skip}</a>
<header class="nav">
  <a class="logo" href="${home}" aria-label="angie, home">angie</a>
  <nav class="links" aria-label="Main">
    <a href="${hashLink(l, 'work')}">${T.work}</a>
    <button type="button" class="mtrig" aria-expanded="false" aria-controls="mega"><span>${T.services}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
    <a href="${hashLink(l, 'about')}">${T.about}</a>
  </nav>
  <div class="lang" role="group" aria-label="Language"><button type="button" data-lang="en" aria-pressed="${l === 'en'}">EN</button><button type="button" data-lang="es" aria-pressed="${l === 'es'}">ES</button></div>
  <a class="btn sm" href="${hashLink(l, 'ask')}">${T.ask}</a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="mega" aria-label="${T.services}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button>
  <div class="mega" id="mega"></div>
</header>
<main id="main">
<section class="hero gut">
  <div class="sky" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap hero-in">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${home}">${T.home}</a><span aria-hidden="true">/</span><a href="${hashLink(l, 'services')}">${T.services}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(s.title)}</span></nav>
      <span class="hic">${iconSvg(s.icon)}</span>
      <h1>${esc(s.h1)}</h1>
      <p class="lede">${esc(s.lede)}</p>
      <div class="ctas"><a class="btn" href="${hashLink(l, 'ask')}">${T.ask}</a><a class="ghost" href="#price">${T.seeP}</a></div>
    </div>
    <aside class="glance" aria-label="${T.glance}">
      <p class="kicker">${T.glance}</p>
      <dl>
        <div><dt>${T.price}</dt><dd>${esc(s.priceLabel)}</dd></div>
        <div><dt>${T.langs}</dt><dd>${T.langsV}</dd></div>
        <div><dt>${T.who}</dt><dd class="who"><img src="/angie-avatar.jpg" alt="Angie Whittemore" width="40" height="40">${T.whoV}</dd></div>
        <div><dt>${T.based}</dt><dd>${T.basedV}</dd></div>
      </dl>
    </aside>
  </div>
</section>
<section class="get gut"><div class="wrap">
  <p class="kicker">${T.getK}</p>
  <h2>${T.getH}</h2>
  <div class="cards">${get}</div>
</div></section>
${s.slug === 'social-media' ? igSection(l) : ''}
<section class="how gut"><div class="wrap">
  <p class="kicker">${T.howK}</p>
  <h2>${T.howH}</h2>
  <ol class="steps">${steps}</ol>
</div></section>
${proof}
${plans.length ? `<section class="plans gut" id="price"><div class="wrap">
  <p class="kicker">${T.prcK}</p><h2>${esc(s.priceLabel)}</h2>${s.priceNote ? `<p class="plans-note">${esc(s.priceNote)}</p>` : ''}
  <div class="plan-grid">${planCards}</div>
</div></section>` : `<section class="price gut" id="price"><div class="wrap price-in">
  <div><p class="kicker">${T.prcK}</p><h2>${esc(s.priceLabel)}</h2><p>${esc(s.priceNote)}</p></div>
  ${priceCta}
</div></section>`}
${faq ? `<section class="faq gut"><div class="wrap faq-in">
  <div><p class="kicker">${T.fqK}</p><h2>${T.fqH}</h2></div>
  <div class="qs">${faq}</div>
</div></section>` : ''}
${rel ? `<section class="related gut"><div class="wrap">
  <p class="kicker">${T.rlK}</p>
  <div class="rels">${rel}</div>
</div></section>` : ''}
<section class="end gut">
  <p class="hand" lang="${l}">${T.script}</p>
  <h2>${T.eH}</h2>
  <p>${T.eP}</p>
  <a class="btn" href="${hashLink(l, 'ask')}" data-contact>${T.eB}</a>
</section>
</main>
${footer(site)}
${menuScript(site)}
<script src="/site.js?v=12"></script>
<script>ANGIE.lang();</script>
</body>
</html>
`
}
