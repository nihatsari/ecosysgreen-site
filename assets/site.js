// ecosysgreen.org – menü, ESG hazırlık kontrolü ve iletişim formu
(() => {
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz5NUzBYt3Jv5fZnuUCfQQYjOuF9g_UzknKJ4J5Z78ArbA-vwfGEWviybbfyhVyoV0j/exec';
  const $ = id => document.getElementById(id);

  // Mobil menü
  const btn = document.querySelector('.menu-btn'), nav = $('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Kapat' : 'Menü';
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) btn.click(); });
  }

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
