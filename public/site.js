/* shared: services list, icons, mega menu, language switch */
(function(){
const ICON = {
 web:'<rect x="4" y="8" width="36" height="24" rx="3"/><path d="M15 38h14M22 32v6M4 14h36"/>',
 seo:'<circle cx="19" cy="19" r="12"/><path d="M28 28l11 11M14 19h10M19 14v10"/>',
 re:'<path d="M6 20L22 7l16 13M10 17v20h24V17"/><path d="M18 37V26h8v11"/>',
 social:'<rect x="12" y="4" width="20" height="36" rx="4"/><path d="M19 9h6"/><path d="M19 20l7 4-7 4z" fill="currentColor"/>',
 ai:'<path d="M8 10h28v18H20l-8 7v-7H8z"/><path d="M15 19h2M21 19h2M27 19h2"/>',
 host:'<rect x="7" y="7" width="30" height="12" rx="3"/><rect x="7" y="25" width="30" height="12" rx="3"/><path d="M13 13h2M13 31h2"/>',
 mail:'<rect x="5" y="10" width="34" height="24" rx="3"/><path d="M6 12l16 12 16-12"/>',
 cam:'<path d="M5 15h8l3-5h12l3 5h8v19H5z"/><circle cx="22" cy="24" r="6"/>',
 travel:'<path d="M22 38V18"/><path d="M22 18c-3-6-10-7-15-4 5 0 9 2 11 5M22 18c3-6 10-7 15-4-5 0-9 2-11 5M22 18c-1-6 2-11 7-13-3 3-4 8-4 12"/><path d="M10 38h24"/>'
};
const S = window.ANGIE_S || [];
const HOME = window.ANGIE_HOME || '/';
const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = k => '<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>';
const base = document.body.dataset.base || '';
const here = document.body.dataset.service || '';
const SIDE = {
 en:{sc:'Just ask me.',p:'Not sure which one you need? Tell me what is going on and I will point you the right way.',b:'Send me a message',tr:'Hotel, rental or tour?',trl:'See findable.travel'},
 es:{sc:'Pregúntame.',p:'¿No sabes cuál necesitas? Cuéntame qué pasa y te digo por dónde empezar.',b:'Escríbeme',tr:'¿Hotel, alquiler o tour?',trl:'Ver findable.travel'}
};
const mega = document.getElementById('mega');
function buildMega(l){
  if (!mega) return;
  const s = SIDE[l] || SIDE.en;
  mega.innerHTML = '<ul>' + S.map(x => '<li><a href="' + x.href + '"' + (x.slug === here ? ' aria-current="page"' : '') + '><span class="ic">' + svg(x.i) + '</span><span><b>' + esc(x.t) + '</b><small>' + esc(x.d) + '</small></span></a></li>').join('') + '</ul>' +
    '<div class="side"><p class="sc" lang="' + l + '">' + s.sc + '</p><p>' + s.p + '</p><a class="btn sm" href="' + HOME + '#ask">' + s.b + '</a><p class="tr">' + s.tr + ' <a href="https://findable.travel">' + s.trl + '</a></p></div>';
}
const trigs = [...document.querySelectorAll('.mtrig,.burger')];
let closeT, openedAt = 0;
function setOpen(open, focusBack){
  if (!mega) return;
  clearTimeout(closeT);
  if (open && !mega.hasAttribute('data-open')) openedAt = Date.now();
  if (open) mega.setAttribute('data-open', ''); else mega.removeAttribute('data-open');
  trigs.forEach(t => t.setAttribute('aria-expanded', String(open)));
  if (!open && focusBack) focusBack.focus();
}
trigs.forEach(t => t.addEventListener('click', e => { e.stopPropagation(); const open = mega.hasAttribute('data-open'); if (open && Date.now() - openedAt < 600) return; setOpen(!open); }));
const mt = document.querySelector('.mtrig');
if (mt && matchMedia('(hover:hover)').matches) {
  [mt, mega].forEach(el => {
    el.addEventListener('pointerenter', () => setOpen(true));
    el.addEventListener('pointerleave', () => { closeT = setTimeout(() => setOpen(false), 180); });
  });
}
document.addEventListener('click', e => { if (mega && mega.hasAttribute('data-open') && !mega.contains(e.target)) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mega && mega.hasAttribute('data-open')) setOpen(false, document.querySelector('.mtrig:not([hidden])') || trigs[0]); });

/* language: each page is served in one language; EN/ES go to the matching page */
function lang(){
  const l = document.documentElement.lang === 'es' ? 'es' : 'en';
  document.querySelectorAll('.lang button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    b.addEventListener('click', () => {
      if (b.dataset.lang === l) return;
      const alt = document.querySelector('link[rel=alternate][hreflang="' + b.dataset.lang + '"]');
      if (alt) { const u = new URL(alt.href); location.href = u.pathname + location.hash; }
    });
  });
  buildMega(l);
  document.dispatchEvent(new CustomEvent('angie:lang', {detail: l}));
}
buildMega(document.documentElement.lang === 'es' ? 'es' : 'en');
window.ANGIE = {S, svg, lang, buildMega};
})();
