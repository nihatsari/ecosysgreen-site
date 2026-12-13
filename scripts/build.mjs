// ecosysgreen.org statik site üreticisi. Bağımlılık yok: `node scripts/build.mjs`
// Çıktı: _site/  (GitHub Actions bunu GitHub Pages'e yayınlar)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, IMAGES } from './config.mjs';
import { buildPages } from './pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const POSTS_DIR = path.join(ROOT, 'content', 'posts');
const BUILD_DATE = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------- yardımcılar
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const abs = p => SITE.url + p;
const write = (rel, content) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};
const trDate = iso => {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};
const slugify = s => String(s).toLocaleLowerCase('tr-TR')
  .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

// ---------------------------------------------------------------- görseller
// Görseller derleme sırasında Unsplash'ten indirilip /images altında yayınlanır.
// İndirilemezse (ör. yerel test) doğrudan Unsplash CDN adresi kullanılır.
const LOCAL_IMG = new Set();
const unsplash = (id, w, extra = '') => `https://images.unsplash.com/photo-${id}?w=${w}&q=72&fm=webp&fit=crop${extra}`;
async function fetchImages() {
  if (process.env.SKIP_IMAGES) return;
  const jobs = [];
  for (const [name, id] of Object.entries(IMAGES)) {
    for (const w of [800, 1600]) {
      jobs.push((async () => {
        try {
          const r = await fetch(unsplash(id, w), { signal: AbortSignal.timeout(20000) });
          if (!r.ok) throw new Error(r.status);
          write(`images/${name}-${w}.webp`, Buffer.from(await r.arrayBuffer()));
          LOCAL_IMG.add(`${name}-${w}`);
        } catch (e) { /* uzak adrese düş */ }
      })());
    }
  }
  // Paylaşım görseli (1200x630 jpg)
  jobs.push((async () => {
    try {
      const r = await fetch(`https://images.unsplash.com/photo-${IMAGES['hero-gunes-fabrika']}?w=1200&h=630&q=75&fm=jpg&fit=crop`, { signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(r.status);
      write('images/og.jpg', Buffer.from(await r.arrayBuffer()));
      LOCAL_IMG.add('og');
    } catch (e) { }
  })());
  await Promise.all(jobs);
  console.log(`görseller: ${LOCAL_IMG.size} dosya indirildi`);
}
export const imgUrl = (name, w = 1600) => {
  const id = IMAGES[name];
  if (!id) throw new Error('Bilinmeyen görsel: ' + name);
  return LOCAL_IMG.has(`${name}-${w}`) ? `/images/${name}-${w}.webp` : unsplash(id, w);
};
const ogUrl = name => name ? (u => u.startsWith('http') ? u : abs(u))(imgUrl(name, 1600))
  : (LOCAL_IMG.has('og') ? abs('/images/og.jpg') : `https://images.unsplash.com/photo-${IMAGES['hero-gunes-fabrika']}?w=1200&h=630&q=75&fm=jpg&fit=crop`);

/** Duyarlı <img>. eager=true ilk ekrandaki görsel için. */
export const pic = (name, alt, { eager = false, sizes = '(max-width: 800px) 100vw, 50vw', cls = '' } = {}) =>
  `<img src="${imgUrl(name, 1600)}" srcset="${imgUrl(name, 800)} 800w, ${imgUrl(name, 1600)} 1600w" sizes="${sizes}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} width="1600" height="1067" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

// ---------------------------------------------------------------- ortak parçalar
const I = { // 24px çizgi ikonlar
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.6-1-1.7-1.5-2.8-1.5-1.6 0-2.8.9-2.8 2.1 0 2.9 5.8 1.5 5.8 4.4 0 1.2-1.3 2.1-3 2.1-1.2 0-2.3-.6-2.9-1.5M12 6v1.7M12 16.3V18"/>',
  check: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="m8 12 2.5 2.5L16 9"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  ship: '<path d="M3 15.5h18l-2.2 4.5H5.2zM6 15.5V9h12v6.5M9.5 9V5.5h5V9"/>',
  factory: '<path d="M3 20.5V10l5 3V10l5 3V5.5h3l1 15M3 20.5h18"/><path d="M17 20.5V8.5h3.5v12"/>',
  leaf: '<path d="M5 19c0-8 5-13.5 15-14-.5 10-6 15-14 15"/><path d="M5 19c3-4 6-6.5 10-9"/>',
  report: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8.5h5M9 17v-3M12 17v-5M15 17v-2"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  city: '<path d="M3 20.5h18M5 20.5V9l5-3v14.5M10 20.5V4h6v16.5M16 10h3v10.5"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.5v.5"/>',
  book: '<path d="M4 5.5c2.5-1 5.5-1 8 .8 2.5-1.8 5.5-1.8 8-.8v14c-2.5-1-5.5-1-8 .8-2.5-1.8-5.5-1.8-8-.8z"/><path d="M12 6.3v14"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.6v.4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  shield: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
export const icon = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

// Menü: [etiket, href] veya [etiket, href, { mega | list }]
export const MENU = [
  ['Hizmetler', '/hizmetler/', { mega: [
    ['Esnaf ve KOBİ', [
      ['/hibe-tesvik-kredi/', 'coin', 'Hibe, teşvik ve kredi', 'Size uyan destekleri bulur, dosyanızı hazırlarız'],
      ['/esg-danismanligi/#kontrol', 'check', 'ESG hazırlık kontrolü', '5 soruda bankaya hazırlığınızı görün'],
    ]],
    ['Sanayi ve ihracatçılar', [
      ['/skdm-cbam/', 'ship', 'SKDM (CBAM) uyumu', 'Ürün bazında gömülü emisyon ve beyan'],
      ['/sera-gazi-envanteri/', 'factory', 'Sera gazı envanteri', 'GHG Protokolü, ISO 14064, TR ETS'],
      ['/esg-danismanligi/', 'leaf', 'ESG skor danışmanlığı', 'Banka ve alıcı sorularına hazırlık'],
      ['/surdurulebilirlik-raporlamasi/', 'report', 'TSRS ve TCFD raporlama', 'İklim riski ve sürdürülebilirlik raporu'],
      ['/yesil-finansman-programi/', 'cal', '12 haftalık program', 'Karbon ve yeşil finansman eğitimi'],
    ]],
    ['Kamu', [
      ['/belediyeler/', 'city', 'Belediyeler', 'İklim finansmanına hızlı giriş programı'],
    ]],
  ] }],
  ['Hibe ve Kredi', '/hibe-tesvik-kredi/'],
  ['SKDM', '/skdm-cbam/'],
  ['Kurumsal', '/hakkimizda/', { list: [
    ['/hakkimizda/', 'info', 'Hakkımızda', 'Biz kimiz, nasıl çalışırız'],
    ['/sss/', 'help', 'Sık sorulan sorular', 'Destek, süreç ve ücretler'],
    ['/kvkk/', 'shield', 'KVKK aydınlatma metni', 'Kişisel verilerin korunması'],
    ['/iletisim/', 'mail', 'İletişim', 'Görüşme talep edin'],
  ] }],
  ['Blog', '/blog/'],
];

const brand = (light = false) => `<a class="brand" href="/" aria-label="ecosysgreen ana sayfa"><img src="/assets/logo-dikey${light ? '-beyaz' : ''}.svg" alt="ecosysgreen" width="138" height="50"></a>`;

const grp = ([g, l]) => `<div class="grp"><p class="dd-h">${g}</p><div class="wl">${l.map(ddItem).join('')}</div></div>`;
const ddItem = ([href, ic, t, d]) => `<a class="dd-item" href="${href}">${icon(ic)}<span><b>${t}</b><small>${d}</small></span></a>`;

function header(p) {
  const cur = href => p === href || (href !== '/' && p.startsWith(href));
  const items = MENU.map(([label, href, sub], i) => {
    const on = cur(href) || (sub?.mega && sub.mega.some(([, l]) => l.some(([h]) => cur(h.split('#')[0]))));
    if (!sub) return `<li><a class="nav-link" href="${href}"${on ? ' aria-current="page"' : ''}>${label}</a></li>`;
    const panel = sub.mega
      ? `<div class="dd mega" id="dd${i}"><div class="mega-cols">${(g => `<div>${[g[0], g[2]].map(grp).join('')}</div><div class="wide">${grp(g[1])}</div>`)(sub.mega)}</div>
<a class="mega-promo" href="${SITE.applyUrl}"><span class="tag">Ücretsiz</span><b>Hangi hibe ve krediye uygunsunuz?</b><small>İşletmenizi birkaç dakikada anlatın, uzmanımız size uyan destekleri e-postayla bildirsin.</small><span class="go">Ücretsiz sorgula ${icon('arrow')}</span></a></div>`
      : `<div class="dd" id="dd${i}">${sub.list.map(ddItem).join('')}</div>`;
    return `<li class="has-dd${sub.mega ? ' mega-li' : ''}"><a class="nav-link" href="${href}"${on ? ' aria-current="page"' : ''}>${label}</a><button class="dd-btn" type="button" aria-expanded="false" aria-controls="dd${i}" aria-label="${label} alt menüsü"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3"/></svg></button>${panel}</li>`;
  }).join('');
  return `<a class="skip" href="#icerik">İçeriğe geç</a>
<div class="topbar"><div class="wrap"><span>${icon('leaf')} Yeşil dönüşüm ve yeşil finansman danışmanlığı · Türkiye geneli</span><span class="tb-links"><a href="/blog/">Bilgi merkezi</a><a href="/sss/">SSS</a><a href="/iletisim/">İletişim</a></span></div></div>
<header class="site-head"><div class="wrap">${brand()}
<nav class="nav" id="nav" aria-label="Ana menü"><ul>${items}</ul><a class="btn btn-lime btn-sm nav-cta" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a></nav>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menüyü aç"><span></span><span></span><span></span></button>
</div></header>`;
}

function footer(latest) {
  const contact = [
    SITE.email && `<li><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></li>`,
    SITE.phone && `<li><a href="tel:${esc(SITE.phone.replace(/\s/g, ''))}">${esc(SITE.phone)}</a></li>`,
    SITE.address && `<li>${esc(SITE.address)}</li>`,
    `<li><a href="/iletisim/">İletişim formu</a></li>`,
    SITE.linkedin && `<li><a href="${esc(SITE.linkedin)}" rel="me">LinkedIn</a></li>`,
  ].filter(Boolean).join('');
  return `<footer class="site-foot"><div class="wrap">
<div class="cols">
 <div>${brand(true)}<p>Küçük işletmelerden sanayi şirketlerine ve belediyelere kadar yeşil dönüşümü finanse edilebilir projelere çeviriyoruz.</p><a class="btn btn-lime btn-sm" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a></div>
 <div><h4>Hizmetler</h4><ul>
  <li><a href="/hibe-tesvik-kredi/">Hibe, teşvik ve kredi</a></li>
  <li><a href="/skdm-cbam/">SKDM (CBAM) uyumu</a></li>
  <li><a href="/sera-gazi-envanteri/">Sera gazı envanteri</a></li>
  <li><a href="/esg-danismanligi/">ESG danışmanlığı</a></li>
  <li><a href="/surdurulebilirlik-raporlamasi/">TSRS raporlama</a></li>
  <li><a href="/yesil-finansman-programi/">12 haftalık program</a></li>
  <li><a href="/belediyeler/">Belediyeler</a></li></ul></div>
 <div><h4>Son yazılar</h4><ul>${latest.slice(0, 4).map(x => `<li><a href="/blog/${x.slug}/">${esc(x.title)}</a></li>`).join('')}<li><a href="/blog/">Tüm yazılar →</a></li></ul></div>
 <div><h4>İletişim</h4><ul>${contact}<li><a href="/sss/">Sık sorulan sorular</a></li></ul></div>
</div>
<div class="legal"><span>© ${new Date().getFullYear()} ecosysgreen${SITE.legalName ? ' · ' + esc(SITE.legalName) : ''}. Sunulan bilgiler ön değerlendirme niteliğindedir; hibe, teşvik ve kredi kararlarını ilgili kurumlar verir. ecosysgreen hiçbir kamu kurumunu temsil etmez.</span>
<span><a href="/kvkk/">KVKK aydınlatma metni</a> · <a href="/feed.xml">RSS</a> · Fotoğraflar: <a href="https://unsplash.com" rel="nofollow">Unsplash</a></span></div>
</div></footer>`;
}

const ORG = {
  '@type': 'ProfessionalService',
  '@id': SITE.url + '/#org',
  name: 'ecosysgreen',
  ...(SITE.legalName ? { legalName: SITE.legalName } : {}),
  url: SITE.url + '/',
  logo: SITE.url + '/assets/logo-512.png',
  image: SITE.url + '/assets/logo-512.png',
  description: SITE.description,
  areaServed: { '@type': 'Country', name: 'Türkiye' },
  knowsLanguage: ['tr'],
  knowsAbout: ['Yeşil dönüşüm', 'Hibe ve teşvik danışmanlığı', 'Yeşil finansman', 'Sınırda Karbon Düzenleme Mekanizması (SKDM, CBAM)', 'Sera gazı envanteri', 'ISO 14064', 'GHG Protokolü', 'ESG', 'TSRS', 'TCFD', 'Türkiye Emisyon Ticaret Sistemi', 'İklim Kanunu', 'KOSGEB destekleri', 'Belediye iklim finansmanı'],
  ...(SITE.email ? { email: SITE.email } : {}),
  ...(SITE.phone ? { telephone: SITE.phone } : {}),
  ...(SITE.linkedin ? { sameAs: [SITE.linkedin] } : {}),
};

function layout({ path: p, title, description, body, schema = [], image, type = 'website', crumbs, latest, noindex }) {
  const full = p === '/' ? `${SITE.name} | ${SITE.tagline}` : `${title} | ${SITE.name}`;
  const graph = [
    ORG,
    { '@type': 'WebSite', '@id': SITE.url + '/#site', url: SITE.url + '/', name: SITE.name, inLanguage: 'tr-TR', publisher: { '@id': SITE.url + '/#org' } },
    ...(crumbs ? [{ '@type': 'BreadcrumbList', itemListElement: [['/', 'Ana sayfa'], ...crumbs].map(([u, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(u) })) }] : []),
    ...schema,
  ];
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${abs(p)}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#16263d">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="ecosysgreen">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(p)}">
<meta property="og:image" content="${ogUrl(image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/logo-mark.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="ecosysgreen blog" href="/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${BUILD_DATE}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
</head>
<body>
${header(p)}
<main id="icerik">
${body}
</main>
${footer(latest)}
<script src="/assets/site.js?v=${BUILD_DATE}" defer></script>
</body>
</html>`;
}

// Bileşenler (pages.mjs kullanır)
export const H = {
  esc, pic, imgUrl, trDate, SITE, icon,
  hero: ({ img, alt, kicker, h1, lead, btns = '', crumbs, aside = '' }) => `<section class="hero${crumbs ? ' sub' : ''}${aside ? ' has-aside' : ''}">${pic(img, alt, { eager: true, sizes: '100vw' })}<svg class="hero-leaf" viewBox="0 0 120 120" aria-hidden="true"><path d="M8 112V52C8 27.7 27.7 8 52 8h60v60c0 24.3-19.7 44-44 44z"/></svg><div class="wrap"><div class="hero-txt">
${crumbs ? `<nav class="crumbs" aria-label="Konum"><a href="/">Ana sayfa</a> / ${crumbs.map(([u, n], i) => i === crumbs.length - 1 ? esc(n) : `<a href="${u}">${esc(n)}</a>`).join(' / ')}</nav>` : ''}
${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${btns ? `<div class="btns">${btns}</div>` : ''}</div>${aside}</div></section>`,
  faq: (items, title = 'Sık sorulan sorular') => `<section class="band"><div class="wrap narrow"><h2>${title}</h2><div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div></div></section>`,
  faqSchema: items => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }),
  service: (name, description, url, type) => ({ '@type': 'Service', name, description, serviceType: type || name, url: abs(url), provider: { '@id': SITE.url + '/#org' }, areaServed: { '@type': 'Country', name: 'Türkiye' } }),
  cta: (h = 'Nereden başlayacağınızı birlikte netleştirelim', p = 'İşletmenize hangi hibe, teşvik ve kredinin uyduğunu ücretsiz sorgulayın. Başvuruyu kendiniz yapabilir ya da danışmanlık alıp bize bırakabilirsiniz.') =>
    `<section class="band dark cta-band"><svg class="cta-leaf" viewBox="0 0 120 120" aria-hidden="true"><path d="M8 112V52C8 27.7 27.7 8 52 8h60v60c0 24.3-19.7 44-44 44z"/></svg><div class="wrap cta"><div><h2>${h}</h2><p class="lead">${p}</p></div><div class="btns" style="margin:0"><a class="btn btn-lime" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a><a class="btn btn-line" href="/iletisim/">Görüşme talep et</a></div></div></section>`,
  postCard: x => `<a class="card" href="/blog/${x.slug}/">${pic(x.image, x.imageAlt || x.title, { sizes: '(max-width: 700px) 100vw, 33vw' })}<div class="in"><span class="tag soft">${esc(x.category)}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><span class="small">${trDate(x.date)}</span></div></a>`,
};

// ---------------------------------------------------------------- blog
function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const posts = [];
  for (const f of fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.json'))) {
    try {
      const x = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, f), 'utf8'));
      if (!x.title || !x.body) continue;
      x.slug = slugify(x.slug || x.title);
      x.date = /^\d{4}-\d{2}-\d{2}$/.test(x.date || '') ? x.date : BUILD_DATE;
      if (x.date > BUILD_DATE) continue;                // ileri tarihli yazı henüz yayınlanmaz
      x.image = IMAGES[x.image] ? x.image : 'ruzgar';
      x.category = x.category || 'Yeşil dönüşüm';
      x.description = x.description || '';
      x.keywords = Array.isArray(x.keywords) ? x.keywords : [];
      x.faq = Array.isArray(x.faq) ? x.faq.filter(q => q && q.q && q.a) : [];
      x.sources = Array.isArray(x.sources) ? x.sources.filter(s => s && /^https?:\/\//.test(s.url || '')) : [];
      posts.push(x);
    } catch (e) { console.warn('Okunamayan yazı atlandı:', f, e.message); }
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'tr'));
}

// Yapay zekâdan gelen gövdede yalnızca güvenli etiketlere izin ver
function cleanBody(html) {
  const allowed = new Set(['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'a', 'blockquote', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'br']);
  return String(html)
    .replace(/<(script|style|iframe|object|embed|form)[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (m, tag, attrs) => {
      tag = tag.toLowerCase();
      if (!allowed.has(tag)) return '';
      if (m.startsWith('</')) return `</${tag}>`;
      if (tag === 'a') {
        const href = (attrs.match(/href\s*=\s*"([^"]*)"/i) || [])[1] || '';
        if (!/^(https?:\/\/|\/)/.test(href)) return '<a>';
        const ext = href.startsWith('http') && !href.startsWith(SITE.url);
        return `<a href="${esc(href)}"${ext ? ' rel="noopener" target="_blank"' : ''}>`;
      }
      return `<${tag}>`;
    });
}

function postPage(x, all) {
  let body = cleanBody(x.body);
  const heads = [];
  body = body.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, t) => {
    const id = slugify(t.replace(/<[^>]+>/g, '')) || 'b' + heads.length;
    heads.push([id, t.replace(/<[^>]+>/g, '')]);
    return `<h2 id="${id}">${t}</h2>`;
  });
  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.round(words / 200));
  const related = all.filter(y => y.slug !== x.slug).sort((a, b) => (b.category === x.category) - (a.category === x.category)).slice(0, 3);
  const html = `${H.hero({ img: x.image, alt: x.imageAlt || x.title, h1: esc(x.title), lead: esc(x.description), crumbs: [['/blog/', 'Blog'], ['', x.title]] })
    .replace('</h1>', `</h1><div class="meta"><span>${esc(x.category)}</span><span>${trDate(x.date)}${x.updated && x.updated !== x.date ? ' · güncellendi ' + trDate(x.updated) : ''}</span><span>${mins} dk okuma</span></div>`)}
<section class="band"><div class="wrap narrow">
${heads.length > 2 ? `<nav class="toc" aria-label="İçindekiler"><strong>Bu yazıda</strong><ol>${heads.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>` : ''}
<article class="prose">${body}
${x.faq.length ? `<h2 id="sss">Sık sorulan sorular</h2><div class="faq">${x.faq.map(q => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}</div>` : ''}
${x.sources.length ? `<h2 id="kaynaklar">Kaynaklar</h2><ol class="sources">${x.sources.map(s => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title || s.url)}</a></li>`).join('')}</ol>` : ''}
<p class="note">${x.ai ? 'Bu yazı yapay zekâ desteğiyle, yukarıdaki kaynaklar taranarak hazırlanmıştır. ' : ''}Bilgiler yayın tarihi itibarıyla derlenmiştir; çağrı tarihleri ve koşullar değişebilir. Başvuru öncesinde ilgili kurumun güncel duyurusunu kontrol edin veya <a href="${SITE.applyUrl}">hangi desteğe uygun olduğunuzu ücretsiz sorgulayın</a>.</p>
</article></div></section>
${related.length ? `<section class="band tint"><div class="wrap"><h2>İlgili yazılar</h2><div class="grid3">${related.map(H.postCard).join('')}</div></div></section>` : ''}
${H.cta('Bu yazıdaki desteklerden hangisine uygunsunuz?', 'Birkaç dakikalık ücretsiz sorgulamayla işletmenizi anlatın; uzmanımız size uyan hibe, teşvik ve kredileri e-postayla bildirsin.')}`;
  const schema = [{
    '@type': 'BlogPosting', headline: x.title, description: x.description, datePublished: x.date, dateModified: x.updated || x.date,
    inLanguage: 'tr-TR', mainEntityOfPage: abs(`/blog/${x.slug}/`), image: ogUrl(x.image), keywords: x.keywords.join(', '),
    articleSection: x.category, wordCount: words,
    author: { '@type': 'Organization', name: 'ecosysgreen', url: SITE.url + '/' }, publisher: { '@id': SITE.url + '/#org' },
    ...(x.sources.length ? { citation: x.sources.map(s => s.url) } : {}),
  }];
  if (x.faq.length) schema.push(H.faqSchema(x.faq.map(q => [q.q, esc(q.a)])));
  return { path: `/blog/${x.slug}/`, title: x.title, description: x.description, body: html, schema, image: x.image, type: 'article', crumbs: [['/blog/', 'Blog'], [`/blog/${x.slug}/`, x.title]], lastmod: x.updated || x.date };
}

function blogIndex(posts) {
  const cats = [...new Set(posts.map(p => p.category))];
  const body = `${H.hero({ img: 'gunes-tarla', alt: 'Güneş paneli tarlası', kicker: 'Blog', h1: 'Yeşil dönüşüm, hibe ve yeşil finansman rehberi', lead: 'KOSGEB ve TÜBİTAK çağrılarından SKDM (CBAM) yükümlülüklerine, karbon piyasasından belediye iklim finansmanına kadar güncel ve anlaşılır yazılar.', crumbs: [['', 'Blog']] })}
<section class="band"><div class="wrap">
${cats.length > 1 ? `<p class="small" style="margin-bottom:24px">Konular: ${cats.map(c => `<span class="tag soft">${esc(c)}</span>`).join(' ')}</p>` : ''}
<div class="grid3">${posts.map(H.postCard).join('')}</div>
${posts.length ? '' : '<p>Yazılar yakında burada.</p>'}
</div></section>
${H.cta()}`;
  return { path: '/blog/', title: 'Blog: yeşil dönüşüm, hibe ve yeşil finansman', description: 'Yeşil dönüşüm hibeleri, KOSGEB ve TÜBİTAK destekleri, yeşil krediler, SKDM (CBAM), karbon piyasası ve ESG üzerine güncel rehber yazılar.', body, crumbs: [['/blog/', 'Blog']], image: 'gunes-tarla',
    schema: [{ '@type': 'Blog', name: 'ecosysgreen blog', url: abs('/blog/'), inLanguage: 'tr-TR', publisher: { '@id': SITE.url + '/#org' }, blogPost: posts.slice(0, 20).map(x => ({ '@type': 'BlogPosting', headline: x.title, url: abs(`/blog/${x.slug}/`), datePublished: x.date })) }] };
}

// ---------------------------------------------------------------- derleme
async function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  fs.cpSync(path.join(ROOT, 'assets'), path.join(OUT, 'assets'), { recursive: true });
  await fetchImages();

  const posts = loadPosts();
  const pages = [...buildPages(H, posts), blogIndex(posts), ...posts.map(x => postPage(x, posts))];

  for (const pg of pages) {
    const file = pg.path === '/404.html' ? '404.html' : pg.path.replace(/^\//, '') + 'index.html';
    write(file, layout({ ...pg, latest: posts }));
  }

  const indexable = pages.filter(p => !p.noindex);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(p =>
    `<url><loc>${abs(p.path)}</loc><lastmod>${p.lastmod || BUILD_DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);

  write('robots.txt', `# Arama motorları ve yapay zekâ asistanları sitemizi okuyabilir.
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

  const svc = pages.filter(p => p.llms);
  write('llms.txt', `# ecosysgreen

> ${SITE.description}

ecosysgreen Türkiye'de faaliyet gösteren bir yeşil dönüşüm ve yeşil finansman danışmanlığıdır. İki ana iş kolu vardır:
1. KOBİ ve esnaf için ücretsiz destek sorgulama (başvuru değildir): işletme bilgilerini ve belgelerini yükler, yapay zekâ destekli ön analizden sonra uzman, uygun hibe, teşvik ve kredi seçeneklerini (KOSGEB, TÜBİTAK, kalkınma ajansları, EBRD GEFF, banka yeşil kredileri) e-postayla bildirir. İşletme başvuruyu kendisi yapabilir ya da ücretli danışmanlıkla dosya hazırlığını ve başvuruyu ecosysgreen'e bırakabilir. Sorgulama adresi: ${SITE.applyUrl}
2. Şirket ve belediyelere danışmanlık: SKDM (CBAM) hazırlığı, sera gazı envanteri (GHG Protokolü, ISO 14064), TR ETS uyumu, ESG skor danışmanlığı, TSRS/TCFD sürdürülebilirlik raporlaması, 12 haftalık Karbon ve Yeşil Finansman Programı, belediyeler için İklim Finansmanına Hızlı Giriş Programı (YİDEP, İller Bankası–Dünya Bankası finansmanı).

Hizmet bölgesi: Türkiye geneli, uzaktan ve yerinde. Dil: Türkçe.

## Hizmet sayfaları
${svc.map(p => `- [${p.title}](${abs(p.path)}): ${p.description}`).join('\n')}

## Blog yazıları
${posts.map(x => `- [${x.title}](${abs(`/blog/${x.slug}/`)}): ${x.description}`).join('\n')}

## Diğer
- [Sık sorulan sorular](${abs('/sss/')})
- [İletişim](${abs('/iletisim/')})
- [Hakkımızda](${abs('/hakkimizda/')})
`);

  const rssEsc = s => esc(s);
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>ecosysgreen blog</title><link>${SITE.url}/blog/</link><description>${rssEsc(SITE.description)}</description><language>tr</language>
<atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/>
${posts.slice(0, 30).map(x => `<item><title>${rssEsc(x.title)}</title><link>${abs(`/blog/${x.slug}/`)}</link><guid>${abs(`/blog/${x.slug}/`)}</guid><pubDate>${new Date(x.date + 'T08:00:00Z').toUTCString()}</pubDate><category>${rssEsc(x.category)}</category><description>${rssEsc(x.description)}</description></item>`).join('\n')}
</channel></rss>
`);

  write('CNAME', 'ecosysgreen.org\n');
  write('.nojekyll', '');
  // Eski tek sayfa sürümdeki kvkk.html bağlantısı bozulmasın
  write('kvkk.html', `<!DOCTYPE html><meta charset="utf-8"><title>KVKK</title><link rel="canonical" href="${SITE.url}/kvkk/"><meta http-equiv="refresh" content="0; url=/kvkk/"><a href="/kvkk/">KVKK aydınlatma metni</a>`);
  console.log(`${pages.length} sayfa, ${posts.length} yazı üretildi → _site/`);
}

main().catch(e => { console.error(e); process.exit(1); });
