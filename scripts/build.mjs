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
export const NAV = [
  ['/hizmetler/', 'Hizmetler'],
  ['/hibe-tesvik-kredi/', 'Hibe ve Kredi'],
  ['/skdm-cbam/', 'SKDM / CBAM'],
  ['/belediyeler/', 'Belediyeler'],
  ['/blog/', 'Blog'],
  ['/hakkimizda/', 'Hakkımızda'],
  ['/iletisim/', 'İletişim'],
];

const brand = `<a class="brand" href="/" aria-label="ecosysgreen ana sayfa"><img src="/assets/logo-mark.svg" alt="" width="38" height="38"><span>ecosys<b>green</b></span></a>`;

function header(p) {
  const links = NAV.map(([href, label]) =>
    `<a href="${href}"${p.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="site-head"><div class="wrap">${brand}
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menü</button>
<nav class="nav" id="nav" aria-label="Ana menü">${links}<a class="btn btn-lime btn-sm" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a></nav>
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
 <div>${brand}<p>Küçük işletmelerden sanayi şirketlerine ve belediyelere kadar yeşil dönüşümü finanse edilebilir projelere çeviriyoruz.</p><a class="btn btn-lime btn-sm" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a></div>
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
<meta name="theme-color" content="#16352d">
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${BUILD_DATE}">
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
  esc, pic, imgUrl, trDate, SITE,
  hero: ({ img, alt, kicker, h1, lead, btns = '', crumbs }) => `<section class="hero${crumbs ? ' sub' : ''}">${pic(img, alt, { eager: true, sizes: '100vw' })}<div class="wrap">
${crumbs ? `<nav class="crumbs" aria-label="Konum"><a href="/">Ana sayfa</a> / ${crumbs.map(([u, n], i) => i === crumbs.length - 1 ? esc(n) : `<a href="${u}">${esc(n)}</a>`).join(' / ')}</nav>` : ''}
${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${btns ? `<div class="btns">${btns}</div>` : ''}</div></section>`,
  faq: (items, title = 'Sık sorulan sorular') => `<section class="band"><div class="wrap narrow"><h2>${title}</h2><div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div></div></section>`,
  faqSchema: items => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }),
  service: (name, description, url, type) => ({ '@type': 'Service', name, description, serviceType: type || name, url: abs(url), provider: { '@id': SITE.url + '/#org' }, areaServed: { '@type': 'Country', name: 'Türkiye' } }),
  cta: (h = 'Nereden başlayacağınızı birlikte netleştirelim', p = 'İşletmenize hangi hibe, teşvik ve kredinin uyduğunu ücretsiz sorgulayın. Başvuruyu kendiniz yapabilir ya da danışmanlık alıp bize bırakabilirsiniz.') =>
    `<section class="band dark"><div class="wrap cta"><div><h2>${h}</h2><p class="lead">${p}</p></div><div class="btns" style="margin:0"><a class="btn btn-lime" href="${SITE.applyUrl}">Ücretsiz destek sorgula</a><a class="btn btn-line" href="/iletisim/">Görüşme talep et</a></div></div></section>`,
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
