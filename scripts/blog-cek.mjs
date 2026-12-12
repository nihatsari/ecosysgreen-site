// Apps Script'teki BLOG sayfasından YAYINDA yazıları çekip content/posts altına yazar.
// KALDIRILDI/TASLAK yapılan yapay zekâ yazılarını siler. Elle yazılmış yazılara dokunmaz.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './config.mjs';

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'posts');
const safe = s => String(s || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 80);

try {
  const r = await fetch(SITE.scriptUrl + '?tip=blog', { redirect: 'follow', signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const data = await r.json();
  if (!data.ok) throw new Error('Yanıt ok değil');
  fs.mkdirSync(DIR, { recursive: true });
  let yeni = 0, silinen = 0;
  for (const p of data.posts || []) {
    const slug = safe(p.slug);
    if (!slug || !p.title || !p.body) continue;
    const f = path.join(DIR, slug + '.json');
    const content = JSON.stringify({ ...p, slug, ai: true }, null, 1) + '\n';
    if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== content) { fs.writeFileSync(f, content); yeni++; }
  }
  for (const s of data.removed || []) {
    const f = path.join(DIR, safe(s) + '.json');
    if (fs.existsSync(f)) {
      try { if (JSON.parse(fs.readFileSync(f, 'utf8')).ai) { fs.unlinkSync(f); silinen++; } } catch (e) { }
    }
  }
  console.log(`blog: ${yeni} yeni/güncel, ${silinen} kaldırıldı`);
} catch (e) {
  // Blog kaynağına ulaşılamazsa site yine mevcut yazılarla derlenir
  console.warn('Blog yazıları çekilemedi:', e.message);
}
