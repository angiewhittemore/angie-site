import json, re, sys, os
sys.path.insert(0, '/mnt/project-files/site/build')
from services_data import SERVICES

SRC = '/mnt/project-files/site/homepage-motionsites/'
REPO = '/home/user/angie-site/'
h = open(SRC + 'index.html').read()
J = json.load(open('/tmp/build/js.json'))
ES = J['es']

def inner(key):
    m = re.search(r'<(\w+)([^>]*?) data-t="' + key + r'"([^>]*)>(.*?)</\1>', h, re.S)
    return m.group(4) if m else None

# ---------- home texts ----------
TABS = [
 ('Hero', [('script','Script line (handwritten)'),('h1a','Headline, line 1'),('h1b','Headline, line 2'),('lede','Intro paragraph'),('start','Main button'),('see','Second link'),('cue','Scroll hint')]),
 ('Navigation', [('nWork','Menu: Work'),('nServices','Menu: Services'),('nAbout','Menu: About'),('ask','Top button')]),
 ('Services intro', [('svcH','Services heading'),('more','"Learn more" link')]),
 ('Work', [('wK','Small label'),('wH','Heading'),('wP','Paragraph'),('visit','"Visit the site" link')]),
 ('About', [('aH','Heading'),('aP','Paragraph'),('meC','Photo caption'),('r1','Reason 1 title'),('r1p','Reason 1 text'),('r2','Reason 2 title'),('r2p','Reason 2 text'),('r3','Reason 3 title'),('r3p','Reason 3 text'),('r4','Reason 4 title'),('r4p','Reason 4 text')]),
 ('findable.travel', [('fH','Heading'),('fP','Paragraph'),('fB','Button')]),
 ('Contact', [('eH','Heading'),('eP','Paragraph'),('eB','WhatsApp button'),('eOr','"Or email" text')]),
 ('Footer', [('fSc','Script line'),('fBlurb','About blurb'),('fH1','Services column title'),('fH2','Explore column title'),('fL1','Link: Work'),('fL2','Link: About'),('fL3','Link: Contact'),('fH3','Contact column title'),('fMail','Label: Email'),('fWa','Label: WhatsApp'),('fBase','Label: Based in'),('fBv','Based in value'),('fPay','Label: Payments'),('fPv','Payments text'),('fCopy','Copyright line')]),
]
home = {'en': {}, 'es': {}}
fields = []
for tab, ks in TABS:
    for k, label in ks:
        en = inner(k)
        assert en is not None, k
        home['en'][k] = en.strip()
        home['es'][k] = ES.get(k, en).strip()
        fields.append({'tab': tab, 'name': k, 'label': label, 'long': len(en) > 70})

# ---------- services ----------
S = {x['slug']: x for x in J['S']}
# homepage cards: order of hrefs in the flight rows
flight = h[h.index('<div class="axis"></div>'):h.index('<div class="spacer"></div>')]
home_cards = re.findall(r'<h3 data-t="(s\d)t">(.*?)</h3><p data-t="\1p">(.*?)</p><a href="services/([^".]+)\.html"', flight)
card = {slug: (k, t, p) for k, t, p, slug in home_cards}
services = []
for i, s in enumerate(SERVICES):
    m = S[s['slug']]
    c = card.get(s['slug'])
    pair = lambda p: {'en': p[0], 'es': p[1]}
    services.append({
        'slug': s['slug'], 'slugEs': s['es'], 'icon': s['icon'], 'order': i + 1,
        'title': {'en': m['t'][0], 'es': m['t'][1]},
        'menuBlurb': {'en': m['d'][0], 'es': m['d'][1]},
        'onHomepage': bool(c),
        'homeBlurb': {'en': c[2], 'es': ES.get(c[0] + 'p', c[2])} if c else None,
        'h1': pair(s['h1']), 'lede': pair(s['lede']),
        'get': [{'title': pair(a), 'text': pair(b)} for a, b in s['get']],
        'steps': [{'title': pair(a), 'text': pair(b)} for a, b in s['steps']],
        'priceLabel': pair(s['price'][0]), 'priceNote': pair(s['price'][1]),
        'faq': [{'q': pair(q), 'a': pair(a)} for q, a in s['faq']],
        'related': list(s['rel']), 'showWork': bool(s['proof']),
    })
assert sum(1 for s in services if s['onHomepage']) == 6

# ---------- projects ----------
imgs = re.findall(r'<img class="wk-img" src="([^"?]+)(?:\?v=\d+)?" alt="([^"]*)" width="(\d+)" height="(\d+)"', h)
arts = re.findall(r'<article class="wk-item"[^>]*>(.*?)</article>', h, re.S)
assert len(imgs) == len(arts) == 5
projects = []
for i, (a, (src, alt, w, hh)) in enumerate(zip(arts, imgs)):
    name = re.search(r'<h3>(.*?)</h3>', a).group(1).replace('&amp;', '&')
    url = re.search(r'href="([^"]+)"', a).group(1)
    tags = re.findall(r'<li data-t="w%dt(\d)">(.*?)</li>' % i, a)
    projects.append({
        'name': name, 'url': url, 'order': i + 1, 'image': '/' + src, 'alt': alt,
        'location': {'en': inner('w%dl' % i), 'es': ES.get('w%dl' % i)},
        'description': {'en': inner('w%dd' % i), 'es': ES.get('w%dd' % i)},
        'tags': [{'en': t, 'es': ES.get('w%dt%s' % (i, j), t)} for j, t in tags],
    })

# ---------- settings ----------
settings = {
    'email': 'hello@angiewhittemore.com', 'whatsapp': '50768120647', 'whatsappDisplay': '+507 6812-0647',
    'whatsappMessage': 'Hola Angie', 'ruc': 'RUC 8-754-1016 DV 25',
    'facebook': 'https://www.facebook.com/MarketingPanama/', 'instagram': 'https://www.instagram.com/panamaindesign/',
    'linkedin': 'https://pa.linkedin.com/in/angiewhittemore', 'x': 'https://twitter.com/PanamaInDesign',
    'colorAccent': '#B84A72', 'colorAccentDark': '#9C3A60', 'colorInk': '#3A0D22', 'colorBlush': '#F6E4EA',
    'seoTitle': {'en': J['titles'][0], 'es': J['titles'][1]},
    'seoDescription': {'en': re.search(r'<meta name="description" content="([^"]+)"', h).group(1),
                       'es': 'Sitios web bilingües, SEO e IA para pequeños negocios en Panamá. Pregúntame.'},
}

os.makedirs(REPO + 'seed', exist_ok=True)
json.dump({'home': home, 'services': services, 'projects': projects, 'settings': settings},
          open(REPO + 'seed/content.json', 'w'), ensure_ascii=False, indent=1)
os.makedirs(REPO + 'src/site', exist_ok=True)
open(REPO + 'src/site/homeFields.ts', 'w').write(
    '// Generated from the static homepage: one editable text per data-t key.\n'
    'export const homeFields = ' + json.dumps(fields, ensure_ascii=False, indent=1) + ' as const\n')

# ---------- template ----------
t = h
def sub(pat, rep, flags=re.S, count=1):
    global t
    new, n = re.subn(pat, rep, t, count=count, flags=flags)
    assert n == count or count == 0, pat
    t = new
sub(r'(<div class="axis"></div>).*?(\s*<div class="spacer"></div>)', r'\1\n{{SERVICES}}\2')
sub(r'(<div class="screen" id="screen">).*?(</div></div>)', r'\1{{WORK_IMGS}}\2')
sub(r'<span id="wkN">01</span> / 05', '<span id="wkN">01</span> / {{WORK_COUNT}}')
sub(r'(<div class="wk-texts" aria-live="polite">).*?(</div>\s*<ol)', r'\1{{WORK_ITEMS}}\2')
sub(r'(<ol class="wk-list" aria-label="Projects">).*?(</ol>)', r'\1{{WORK_LIST}}\2')
sub(r'<footer class="foot gut">.*?</footer>', '{{FOOTER}}')
sub(r'const T = \{\s*es: \{.*?\}\s*\};', 'const T = {es: {{ES}}};')
sub(r'ANGIE\.lang\(T\.es, \[[^\]]*\]\)', 'ANGIE.lang(T.es, {{TITLES}})')
sub(r'href="https://wa\.me/50768120647\?text=Hola%20Angie"', 'href="{{WA_LINK}}"')
sub(r'<a href="mailto:hello@angiewhittemore\.com">hello@angiewhittemore\.com</a>', '<a href="mailto:{{EMAIL}}">{{EMAIL}}</a>')
sub(r'<img src="angie\.jpg\?v=\d+"', '<img src="{{ABOUT_IMG}}"')
sub(r'<title>.*?</title>', '<title>{{TITLE}}</title>')
sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="{{DESCRIPTION}}">')
sub(r'href="site\.css\?v=\d+"', 'href="/site.css?v=9"')
sub(r'src="site\.js\?v=\d+"', 'src="/site.js?v=9"')
sub(r'url\(fonts/', 'url(/fonts/', count=3)
sub(r'(<script src="/site\.js\?v=9"></script>)', r'{{SERVICES_JS}}\1')
assert '</style>' in t
t = t.replace('</style>', '</style>\n{{THEME}}', 1)
t = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' + t
assert '<header class="nav">' in t
t = t.replace('<header class="nav">', '</head>\n<body data-base="/">\n<header class="nav">', 1)
t = t.rstrip() + '\n</body>\n</html>\n'
open(REPO + 'src/site/homeTemplate.ts', 'w').write(
    '// Generated from the static homepage (homepage-motionsites/index.html).\n'
    '// {{PLACEHOLDERS}} and data-t texts are filled from Payload at request time.\n'
    'export const homeTemplate = ' + json.dumps(t, ensure_ascii=False) + '\n')
left = set(re.findall(r'data-t="([^"]+)"', t))
print('template keys', sorted(left - set(home['en'])))
print('services', len(services), 'projects', len(projects), 'home', len(home['en']))
