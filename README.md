# ecosysgreen.org

Kurumsal site ve blog. Statik olarak `scripts/build.mjs` ile üretilir, GitHub Actions ile GitHub Pages'e yayınlanır.

- Sayfa metinleri: `scripts/pages.mjs`
- İletişim bilgileri, şirket unvanı: `scripts/config.mjs` (boş alanlar sitede görünmez)
- Blog yazıları: `content/posts/*.json`
- Otomatik blog: Apps Script her gün bir yazı üretir (BLOG sayfası). Bu depo her sabah 06:30'da yazıları çekip yayınlar. Elle yayınlamak için Actions → "Siteyi yayınla" → Run workflow.
- Görseller derleme sırasında Unsplash'ten indirilir (`scripts/config.mjs` → IMAGES).
