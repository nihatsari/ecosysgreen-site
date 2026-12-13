// Önizleme dalının derlenmiş sitesini /onizleme/ altına kopyalar (arama motorlarına kapalı).
// Kullanım: node scripts/onizleme.mjs <kaynak _site> <hedef klasör>
import fs from 'node:fs';
import path from 'node:path';
const [src, dst] = process.argv.slice(2);
const SKIP = new Set(['CNAME', 'robots.txt', 'sitemap.xml', 'llms.txt', 'feed.xml', '.nojekyll']);
const fix = t => t
  .replace(/(href|src|action)="\/(?!\/|onizleme\/)/g, '$1="/onizleme/')
  .replace(/([\s"])\/(images|assets)\//g, '$1/onizleme/$2/')
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">');
const walk = (d, rel = '') => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const r = path.join(rel, e.name);
    if (!rel && SKIP.has(e.name)) continue;
    const from = path.join(d, e.name), to = path.join(dst, r);
    if (e.isDirectory()) { walk(from, r); continue; }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (/\.html$/.test(e.name)) fs.writeFileSync(to, fix(fs.readFileSync(from, 'utf8')));
    else fs.copyFileSync(from, to);
  }
};
walk(src);
console.log('önizleme kopyalandı →', dst);
