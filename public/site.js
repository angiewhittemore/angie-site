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

/* contact: a three-step pop-up, opened by "Just ask me", "Contact me" and any link to #ask */
const CT = {
 en:{h:'Tell me what you need.',steps:['About you','Your business','Details'],name:'Your name',email:'Email',phone:'Phone or WhatsApp',opt:'optional',
  ind:'What industry are you in?',indO:['Hotel, B&B or vacation rental','Tours and activities','Restaurant or café','Real estate','Shop or retail','Professional services','Nonprofit','Other'],
  svc:'Which services are you interested in?',other:'Other',otherL:'What else can I help with?',msg:'Tell me a bit more',msgP:'What you have now, what you would like, and any dates I should know about.',
  next:'Next',back:'Back',send:'Send message',sending:'Sending…',close:'Close',req:'Please fill this in.',bad:'Please check your email address.',pick:'Choose your industry.',
  okSc:'Talk soon.',okH:'Thank you, {n}!',okP:'Your message is on its way to me. I usually answer within one business day.',fail:'Something went wrong. Please try again, or write to me on WhatsApp.',wa:'Prefer WhatsApp?',waL:'Message me there',wa2:'Need it sooner?',waL2:'Message me on WhatsApp'},
 es:{h:'Cuéntame qué necesitas.',steps:['Sobre ti','Tu negocio','Detalles'],name:'Tu nombre',email:'Correo',phone:'Teléfono o WhatsApp',opt:'opcional',
  ind:'¿En qué industria estás?',indO:['Hotel, B&B o alquiler vacacional','Tours y actividades','Restaurante o café','Bienes raíces','Tienda o comercio','Servicios profesionales','Sin fines de lucro','Otra'],
  svc:'¿Qué servicios te interesan?',other:'Otro',otherL:'¿En qué más te puedo ayudar?',msg:'Cuéntame un poco más',msgP:'Lo que tienes hoy, lo que te gustaría y cualquier fecha que deba saber.',
  next:'Siguiente',back:'Atrás',send:'Enviar mensaje',sending:'Enviando…',close:'Cerrar',req:'Completa este campo.',bad:'Revisa tu correo.',pick:'Elige tu industria.',
  okSc:'Hablamos pronto.',okH:'¡Gracias, {n}!',okP:'Tu mensaje ya me llegó. Normalmente respondo en un día hábil.',fail:'Algo salió mal. Inténtalo de nuevo o escríbeme por WhatsApp.',wa:'¿Prefieres WhatsApp?',waL:'Escríbeme ahí',wa2:'¿Lo necesitas antes?',waL2:'Escríbeme por WhatsApp'}
};
let dlg, openedAtC = 0;
function contactDialog(){
  if (dlg) return dlg;
  const l = document.documentElement.lang === 'es' ? 'es' : 'en', c = CT[l];
  const opt = (v) => '<option value="' + esc(v) + '">' + esc(v) + '</option>';
  const chk = (v) => '<label class="ct-chip"><input type="checkbox" name="services" value="' + esc(v) + '"><span>' + esc(v) + '</span></label>';
  dlg = document.createElement('dialog');
  dlg.className = 'ct';
  dlg.setAttribute('aria-labelledby', 'ct-h');
  dlg.innerHTML =
   '<form class="ct-card" novalidate>' +
    '<button type="button" class="ct-x" aria-label="' + c.close + '"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
    '<p class="ct-sc" lang="' + l + '">' + (SIDE[l] || SIDE.en).sc + '</p><h2 id="ct-h">' + c.h + '</h2>' +
    '<ol class="ct-steps" aria-hidden="true">' + c.steps.map((s, i) => '<li data-s="' + i + '"><i>' + (i + 1) + '</i><span>' + s + '</span></li>').join('') + '</ol>' +
    '<fieldset data-step="0"><legend class="sr">' + c.steps[0] + '</legend>' +
     '<label class="ct-f"><span>' + c.name + ' <b aria-hidden="true">*</b></span><input name="name" autocomplete="name" required maxlength="120"><em></em></label>' +
     '<label class="ct-f"><span>' + c.email + ' <b aria-hidden="true">*</b></span><input name="email" type="email" autocomplete="email" required maxlength="200"><em></em></label>' +
     '<label class="ct-f"><span>' + c.phone + ' <small>' + c.opt + '</small></span><input name="phone" type="tel" autocomplete="tel" maxlength="60"><em></em></label>' +
     '<label class="ct-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
    '</fieldset>' +
    '<fieldset data-step="1" hidden><legend class="sr">' + c.steps[1] + '</legend>' +
     '<label class="ct-f"><span>' + c.ind + ' <b aria-hidden="true">*</b></span><select name="industry" required><option value=""></option>' + c.indO.map(opt).join('') + '</select><em></em></label>' +
     '<div class="ct-f"><span id="ct-svc">' + c.svc + '</span><div class="ct-chips" role="group" aria-labelledby="ct-svc">' + S.map(x => chk(x.t)).join('') + chk(c.other) + '</div></div>' +
     '<label class="ct-f ct-other" hidden><span>' + c.otherL + '</span><textarea name="otherServices" rows="3" maxlength="2000"></textarea></label>' +
    '</fieldset>' +
    '<fieldset data-step="2" hidden><legend class="sr">' + c.steps[2] + '</legend>' +
     '<label class="ct-f"><span>' + c.msg + '</span><textarea name="message" rows="6" maxlength="5000" placeholder="' + c.msgP + '"></textarea></label>' +
    '</fieldset>' +
    '<div class="ct-done" hidden><p>' + c.okP + '</p></div>' +
    '<p class="ct-err" role="alert"></p>' +
    '<div class="ct-nav"><button type="button" class="ghost ct-back" hidden>' + c.back + '</button><button type="submit" class="btn ct-go">' + c.next + '</button></div>' +
    (window.ANGIE_WA ? '<p class="ct-wa">' + c.wa + ' <a href="' + esc(window.ANGIE_WA) + '">' + c.waL + '</a></p>' : '') +
   '</form>';
  document.body.appendChild(dlg);
  const f = dlg.querySelector('form'), sets = [...f.querySelectorAll('fieldset')], go = f.querySelector('.ct-go'), back = f.querySelector('.ct-back'), err = f.querySelector('.ct-err');
  let step = 0;
  function show(n){
    step = n;
    sets.forEach((s, i) => s.hidden = i !== n);
    f.querySelectorAll('.ct-steps li').forEach((li, i) => { li.toggleAttribute('data-on', i === n); li.toggleAttribute('data-done', i < n); });
    back.hidden = n === 0;
    go.textContent = n === sets.length - 1 ? c.send : c.next;
    err.textContent = '';
    const first = sets[n].querySelector('input:not([name=website]),select,textarea');
    if (first) setTimeout(() => first.focus(), 30);
  }
  function check(){
    let ok = true;
    sets[step].querySelectorAll('[required]').forEach(inp => {
      const box = inp.closest('.ct-f').querySelector('em');
      let m = '';
      if (!inp.value.trim()) m = inp.tagName === 'SELECT' ? c.pick : c.req;
      else if (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) m = c.bad;
      box.textContent = m; inp.setAttribute('aria-invalid', String(!!m));
      if (m && ok) { ok = false; inp.focus(); }
    });
    return ok;
  }
  f.addEventListener('change', e => {
    if (e.target.name === 'services' && e.target.value === c.other) f.querySelector('.ct-other').hidden = !e.target.checked;
  });
  f.addEventListener('input', e => { const em = e.target.closest('.ct-f') && e.target.closest('.ct-f').querySelector('em'); if (em) { em.textContent = ''; e.target.removeAttribute('aria-invalid'); } });
  back.addEventListener('click', () => show(step - 1));
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!check()) return;
    if (step < sets.length - 1) return show(step + 1);
    const fd = new FormData(f);
    const body = {name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'), website: fd.get('website'), industry: fd.get('industry'),
      services: fd.getAll('services'), otherServices: fd.get('otherServices'), message: fd.get('message'), language: l, page: location.pathname, elapsed: Date.now() - openedAtC};
    go.disabled = true; go.textContent = c.sending; err.textContent = '';
    try {
      const r = await fetch('/send-message', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
      if (!r.ok) throw new Error(r.status);
      sets.forEach(s => s.hidden = true);
      f.querySelector('.ct-steps').hidden = true;
      const first = String(fd.get('name') || '').trim().split(/\s+/)[0];
      f.querySelector('.ct-sc').textContent = c.okSc;
      f.querySelector('#ct-h').textContent = first ? c.okH.replace('{n}', first) : c.okH.replace(', {n}', '');
      const wa = f.querySelector('.ct-wa');
      if (wa) wa.innerHTML = c.wa2 + ' <a href="' + esc(window.ANGIE_WA) + '">' + c.waL2 + '</a>';
      f.querySelector('.ct-done').hidden = false;
      back.hidden = true; go.hidden = true;
    } catch (x) { err.textContent = c.fail; go.textContent = c.send; }
    go.disabled = false;
  });
  dlg.querySelector('.ct-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => document.documentElement.classList.remove('ct-open'));
  dlg._show = show;
  return dlg;
}
function openContact(pre){
  const d = contactDialog();
  if (d.open) return;
  setOpen(false);
  openedAtC = Date.now();
  if (!d.querySelector('.ct-done').hidden) { d.remove(); dlg = null; return openContact(pre); }
  if (pre && typeof pre === 'object') {
    const f = d.querySelector('form'), l = document.documentElement.lang === 'es' ? 'es' : 'en';
    f.querySelectorAll('input[name=services]').forEach(x => {
      const on = (pre.services || []).includes(x.value) || (pre.other && x.value === CT[l].other);
      if (on) x.checked = true;
    });
    if (pre.other) f.querySelector('.ct-other').hidden = false;
    if (pre.message) { const m = f.querySelector('textarea[name=message]'); if (m && !m.value) m.value = pre.message; }
  }
  document.documentElement.classList.add('ct-open');
  d.showModal();
  d._show(0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href$="#ask"],[data-contact]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  openContact();
});
if (location.hash === '#contact') setTimeout(openContact, 300);
window.ANGIE = {S, svg, lang, buildMega, openContact};
})();
