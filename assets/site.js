// ecosysgreen.org – menü, ESG hazırlık kontrolü ve iletişim formu
(() => {
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz5NUzBYt3Jv5fZnuUCfQQYjOuF9g_UzknKJ4J5Z78ArbA-vwfGEWviybbfyhVyoV0j/exec';
  const $ = id => document.getElementById(id);

  // Menü: mobil panel + açılır alt menüler
  const head = document.querySelector('.site-head'), btn = document.querySelector('.menu-btn'), nav = $('nav');
  const desk = matchMedia('(min-width: 1181px)');
  const setHeadH = () => document.documentElement.style.setProperty('--head-top', (head ? head.getBoundingClientRect().bottom : 82) + 'px');
  const closeAll = except => document.querySelectorAll('.has-dd.open').forEach(li => { if (li !== except) { li.classList.remove('open'); li.querySelector('.dd-btn').setAttribute('aria-expanded', 'false'); } });
  const toggle = (li, open) => { if (open) closeAll(li); li.classList.toggle('open', open); li.querySelector('.dd-btn').setAttribute('aria-expanded', String(open)); };
  document.querySelectorAll('.has-dd').forEach(li => {
    let t;
    li.querySelector('.dd-btn').addEventListener('click', () => toggle(li, !li.classList.contains('open')));
    li.addEventListener('mouseenter', () => { if (desk.matches) { clearTimeout(t); toggle(li, true); } });
    li.addEventListener('mouseleave', () => { if (desk.matches) t = setTimeout(() => toggle(li, false), 160); });
    li.addEventListener('focusout', e => { if (desk.matches && !li.contains(e.relatedTarget)) toggle(li, false); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-dd')) closeAll(); });
  if (btn && nav) {
    btn.addEventListener('click', () => {
      setHeadH();
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
      document.documentElement.classList.toggle('nav-open', open);
    });
    desk.addEventListener('change', () => { if (desk.matches && nav.classList.contains('open')) btn.click(); });
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeAll();
    if (nav && nav.classList.contains('open')) btn.click();
  });

  // Kaydırınca: başlık gölgesi, yukarı çık düğmesi, okuma çubuğu
  const top = document.createElement('button');
  top.className = 'to-top'; top.type = 'button'; top.setAttribute('aria-label', 'Sayfanın başına dön');
  top.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(top);
  const prose = document.querySelector('.prose');
  let bar;
  if (prose) { bar = document.createElement('div'); bar.className = 'read-bar'; document.body.appendChild(bar); }
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    if (head) head.classList.toggle('scrolled', y > 40);
    top.classList.toggle('show', y > 900);
    if (bar) {
      const r = prose.getBoundingClientRect(), h = r.height - innerHeight * .6;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, -r.top / Math.max(h, 1))) + ')';
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Kaydırırken beliren bölümler (tek bir görünme hareketi; betik yoksa her şey görünür)
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const groups = ['.grid3', '.aud-grid', '.paths', '.figs', '.svc', '.index', '.faq'];
    const sel = ['.band .head', '.band h2', '.band .lead', '.photo', '.tbl', '.check', '.form', '.cta > *', '.prose > *', '.toc', '.note', '.band .btns', '.ticks'];
    const mark = (el, d) => { if (el.closest('.hero, .ledge, .site-head, .rv')) return; el.classList.add('rv'); if (d) el.style.setProperty('--d', d + 's'); };
    groups.forEach(g => document.querySelectorAll(g).forEach(box => [...box.children].forEach((c, i) => mark(c, Math.min(i, 6) * .07))));
    document.querySelectorAll(sel.join(',')).forEach(el => mark(el));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .05 });
    document.querySelectorAll('.rv, .band, .step, .tl').forEach(el => io.observe(el));
  } else document.querySelectorAll('.rv, .band, .step, .tl').forEach(el => el.classList.add('in-view'));

  const post = data => fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });

  // ESG hazırlık kontrolü
  const box = $('questions');
  if (box) {
    const QUESTIONS = [
      'Enerji tüketimi ve sera gazı verileriniz var mı?',
      'Finansman belirli bir yatırım veya iyileştirme için mi?',
      'Yatırımın enerji veya emisyon etkisini gösteren belge ya da tahmin var mı?',
      'KOSGEB kaydınız ve güncel İşletme Değerlendirme Raporunuz var mı?',
      'Çevre, çalışan ve iş etiği politikalarınız yazılı mı?'
    ];
    const answers = {};
    const update = () => {
      const score = Object.values(answers).filter(Boolean).length, n = Object.keys(answers).length;
      $('score').textContent = score + '/5';
      $('verdict').textContent = n < 5 ? 'Beş soruyu yanıtlayın, hazırlık seviyenizi görelim.' :
        score >= 4 ? 'Güçlü bir başlangıç. Dosyanız hızlıca başvuruya hazırlanabilir.' :
        score >= 2 ? 'Temel var; birkaç eksik belgeyle başvuruya hazır hâle gelebilirsiniz.' :
        'Önce veri ve belge hazırlığıyla başlamanızı öneririz. Yol haritasını birlikte çıkaralım.';
    };
    QUESTIONS.forEach((q, i) => {
      const row = document.createElement('div');
      row.className = 'q';
      row.innerHTML = '<span></span><div><button type="button" data-v="1" aria-pressed="false">Evet</button><button type="button" data-v="0" aria-pressed="false">Henüz yok</button></div>';
      row.querySelector('span').textContent = (i + 1) + '. ' + q;
      row.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        answers[i] = b.dataset.v === '1';
        row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        update();
      }));
      box.appendChild(row);
    });
    $('quickForm').addEventListener('submit', async ev => {
      ev.preventDefault();
      const f = ev.target, msg = $('quickMsg'), b = $('quickBtn');
      if (!f.adSoyad.value.trim() || !f.iletisim.value.trim()) { msg.textContent = 'Lütfen adınızı ve e-posta ya da telefonunuzu yazın.'; return; }
      if (!f.kvkk.checked) { msg.textContent = 'Lütfen aydınlatma metni onayını işaretleyin.'; return; }
      b.disabled = true; msg.textContent = 'Gönderiliyor…';
      try {
        await post({
          tip: 'hizliAnaliz', adSoyad: f.adSoyad.value.trim(), firma: f.firma.value.trim(), iletisim: f.iletisim.value.trim(),
          website: f.website.value, kvkk: 'evet', puan: String(Object.values(answers).filter(Boolean).length),
          cevaplar: QUESTIONS.map((q, i) => (i + 1) + ':' + (answers[i] === undefined ? '-' : answers[i] ? 'E' : 'H')).join(' ')
        });
        msg.textContent = 'Teşekkürler, sizinle en kısa sürede iletişime geçeceğiz.';
        f.reset();
      } catch (e) { msg.textContent = 'Gönderilemedi. Lütfen tekrar deneyin.'; b.disabled = false; }
    });
  }

  // İletişim formu
  const cf = $('contactForm');
  if (cf) cf.addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = cf, msg = $('contactMsg'), b = $('contactBtn');
    if (!f.adSoyad.value.trim() || !f.eposta.value.trim() || !f.mesaj.value.trim()) { msg.textContent = 'Lütfen adınızı, e-postanızı ve mesajınızı yazın.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.eposta.value.trim())) { msg.textContent = 'Lütfen geçerli bir e-posta adresi yazın.'; return; }
    if (!f.kvkk.checked) { msg.textContent = 'Lütfen aydınlatma metni onayını işaretleyin.'; return; }
    b.disabled = true; msg.textContent = 'Gönderiliyor…';
    try {
      await post({
        tip: 'iletisim', adSoyad: f.adSoyad.value.trim(), firma: f.firma.value.trim(), eposta: f.eposta.value.trim(),
        telefon: f.telefon.value.trim(), konu: f.konu.value, mesaj: f.mesaj.value.trim(), website: f.website.value, kvkk: 'evet', sayfa: location.pathname
      });
      msg.textContent = 'Teşekkürler, mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.';
      f.reset();
    } catch (e) { msg.textContent = 'Gönderilemedi. Lütfen tekrar deneyin.'; b.disabled = false; }
    b.disabled = false;
  });
})();
