// Sayfa içerikleri. Her sayfa: { path, title, description, body, schema, image, crumbs, llms }
export function buildPages(H, posts) {
  const { pic, esc, SITE, icon } = H;
  const A = SITE.applyUrl;
  const apply = (t = 'Ücretsiz destek sorgula') => `<a class="btn btn-lime" href="${A}">${t}</a>`;
  const talk = (t = 'Görüşme talep et') => `<a class="btn btn-line" href="/iletisim/">${t}</a>`;
  const card = (href, img, alt, tag, h, p, more = 'Detaylı bilgi →') =>
    `<a class="card" href="${href}">${pic(img, alt, { sizes: '(max-width: 700px) 100vw, 33vw' })}<div class="in">${tag ? `<span class="tag">${tag}</span>` : ''}<h3>${h}</h3><p>${p}</p><span class="more">${more}</span></div></a>`;
  const ticks = items => `<ul class="ticks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  const table = (head, rows) => `<div class="tbl"><table class="stack"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${esc(head[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const latest = (n = 3) => posts.length ? `<section class="band tint"><div class="wrap"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;margin-bottom:28px"><div><p class="kicker">Blog</p><h2 style="margin:0">Güncel rehber yazılar</h2></div><a class="btn btn-ink btn-sm" href="/blog/">Tüm yazılar</a></div><div class="grid3">${posts.slice(0, n).map(H.postCard).join('')}</div></div></section>` : '';
  const tl = rows => `<div class="tl">${rows.map(([label, from, to, txt]) => `<div class="tl-row"><span>${label}</span><div class="tl-bar"><i style="left:${(from - 1) / 12 * 100}%;width:${(to - from + 1) / 12 * 100}%">${txt}</i></div></div>`).join('')}</div>`;

  const REG_ROWS = [
    ['<strong>AB Sınırda Karbon Düzenleme Mekanizması (SKDM / CBAM)</strong>', '1 Ocak 2026 itibarıyla mali yükümlülük dönemi başladı. 2026 ithalatı için sertifika satışı 1 Şubat 2027\'de, ilk yıllık beyan 30 Eylül 2027\'de.', 'Demir-çelik, çimento, alüminyum, gübre, elektrik ve hidrojen ihracatçıları ve tedarikçileri'],
    ['<strong>Türkiye Emisyon Ticaret Sistemi (TR ETS)</strong>', 'Yönetmelik 27 Ağustos 2026\'da yürürlüğe girdi. Yıllık 50 bin ton CO₂e üzerindeki tesisler için emisyon izni, izleme, raporlama ve tahsisat teslimi.', 'Enerji ve büyük sanayi tesisleri'],
    ['<strong>Türkiye Sürdürülebilirlik Raporlama Standartları (TSRS)</strong>', 'Aktif toplamı 1 milyar TL, net satış 2 milyar TL ve 500 çalışan eşiklerinden ikisini art arda iki dönem aşan şirketler için zorunlu raporlama.', 'Büyük şirketler, borsa şirketleri, bankalar ve tedarik zincirleri'],
    ['<strong>7552 sayılı İklim Kanunu</strong>', 'Sera gazı izleme, azaltım, uyum ve karbon kredisi sistemi için genel çerçeve.', 'Tüm sanayi ve hizmet sektörleri'],
    ['<strong>Ulusal Uyum Planı (İDUSEP 2026–2035)</strong>', 'Sanayide iklim risk analizi, OSB\'lerde risk değerlendirmesi, KOBİ\'lerin uyum finansmanına erişimi, belediyelere 24 somut eylem.', 'Sanayi tesisleri, OSB\'ler, KOBİ\'ler, belediyeler'],
  ];

  const SOURCES = [
    ['Hibe + kredi', 'KOSGEB Yeşil Sanayi destekleri', 'Dünya Bankası destekli; temiz üretim, enerji ve kaynak verimliliği, döngüsel ekonomi yatırımları için imalatçı KOBİ\'lere destek.'],
    ['Ar-Ge hibesi', 'TÜBİTAK 1832 Sanayide Yeşil Dönüşüm', 'Yeşil dönüşüm Ar-Ge ve yenilik projeleri için KOBİ ve büyük ölçekli sanayi kuruluşlarına hibe çağrıları.'],
    ['Kredi', 'EBRD GEFF Türkiye', 'Yerel bankalar aracılığıyla enerji verimliliği, yenilenebilir enerji ve yeşil teknoloji yatırım kredisi.'],
    ['Kredi', 'TSKB, TKYB ve ticari bankalar', 'Uluslararası kaynaklı, uzun vadeli yeşil yatırım ve endüstriyel emisyon azaltımı kredileri.'],
    ['Karma', 'Kalkınma ajansları', 'Bölgesel fizibilite, teknik destek ve mali destek programları; yeşil dönüşüm öncelikli çağrılar.'],
    ['Gelir', 'Karbon piyasası', 'Doğrulanmış emisyon azaltımlarından karbon kredisi; ETS tesisleri bu kredileri yükümlülüklerinin bir kısmında kullanabilecek.'],
  ];
  const sourceCards = `<div class="grid3">${SOURCES.map(([t, h, p]) => `<div class="card"><div class="in"><span class="tag">${t}</span><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>`;

const heroReport = `<div class="hero-card" aria-label="Örnek uygunluk raporu">
 <div class="hc-head"><img src="/assets/logo-mark.svg" alt="" width="28" height="28"><div><b>Uygunluk raporu</b><small>Örnek · metal işleme KOBİ'si</small></div><span class="hc-badge">Örnek</span></div>
 <ul class="hc-list">
  <li><span>KOSGEB Yeşil Sanayi</span><i style="--w:88%"></i><em class="ok">Uygun</em></li>
  <li><span>EBRD GEFF yeşil kredi</span><i style="--w:76%"></i><em class="ok">Uygun</em></li>
  <li><span>Kalkınma ajansı çağrısı</span><i style="--w:54%"></i><em class="mid">Çağrı bekleniyor</em></li>
  <li><span>TÜBİTAK 1832</span><i style="--w:32%"></i><em class="low">Ar-Ge gerekli</em></li>
 </ul>
 <div class="hc-foot"><span>Eksik belge: <b>İDR</b></span><span class="hc-ok">${icon('shield')} Uzman incelemeli</span></div>
</div>`;
  const marquee = items => `<div class="marquee" aria-label="Takip ettiğimiz destek ve finansman kaynakları"><div class="mq-track">${[...items, ...items].map((t, i) => `<span${i >= items.length ? ' aria-hidden="true"' : ''}>${t}</span>`).join('')}</div></div>`;

  const pages = [];

  // ================================================================ ANA SAYFA
  const homeFaq = [
    ['Destek sorgulama ücretli mi?', 'Hayır. Sorgulama ve uzmanımızın değerlendirmesi ücretsizdir; bu bir hibe veya kredi başvurusu değildir. Size hangi hibe, teşvik ve kredilere uygun olabileceğinizi e-postayla bildiririz. Başvuruyu kendiniz yapabilirsiniz; “uğraşmak istemiyorum, siz yapın” derseniz dosya hazırlığını ve başvuruyu ücretli danışmanlık hizmetimizle biz üstleniriz.'],
    ['Hangi işletmeler başvurabilir?', 'Esnaf ve şahıs işletmelerinden imalatçı KOBİ\'lere, ihracatçı sanayi şirketlerine kadar her ölçekte işletme başvurabilir. Belediyeler için ayrı bir programımız vardır.'],
    ['Hibe veya kredi almayı garanti ediyor musunuz?', 'Hayır. Destek kararlarını ilgili kurumlar verir. Biz uygunluğunuzu değerlendirir, eksiklerinizi gösterir ve dosyanızı güçlendirerek başvuru şansınızı artırırız.'],
    ['Başvuru için hangi belgeler gerekiyor?', 'Vergi levhası, KOSGEB İşletme Değerlendirme Raporu (İDR), kapasite raporu, varsa sertifikalarınız ve finansman ihtiyacınızı anlatan kısa bilgiler yeterlidir. Eksik belgelerinizi daha sonra da yükleyebilirsiniz.'],
  ];
  pages.push({
    path: '/', title: 'Yeşil dönüşüm, hibe ve yeşil finansman danışmanlığı', image: 'hero-gunes-fabrika',
    description: SITE.description,
    schema: [H.faqSchema(homeFaq)],
    body: `${H.hero({ img: 'hero-gunes-fabrika', alt: 'Çatısında güneş panelleri bulunan fabrika', kicker: 'Yeşil dönüşüm ve yeşil finansman danışmanlığı',
      h1: 'Yeşil dönüşümünüzü finanse edilebilir bir projeye çevirelim',
      lead: 'KOBİ ve esnafa hibe, teşvik ve kredi başvurusunda; sanayi şirketlerine ve belediyelere SKDM, karbon ve iklim finansmanı hazırlığında yol gösteriyoruz.',
      btns: apply('Hangi desteğe uygunum? Ücretsiz sorgula') + `<a class="btn btn-line" href="/hizmetler/">Hizmetlerimizi inceleyin</a>`, aside: heroReport })}
<div class="wrap"><div class="figs">
 <div class="fig"><b>1.2.2027</b><span>AB'de SKDM sertifika satışı başlıyor</span></div>
 <div class="fig"><b>30.9.2027</b><span>2026 ihracatı için ilk SKDM beyanı</span></div>
 <div class="fig"><b>50.000 t</b><span>TR ETS kapsam eşiği (CO₂e/yıl)</span></div>
 <div class="fig"><b>Ücretsiz</b><span>Uzman incelemeli destek sorgulama</span></div>
</div></div>
<div class="wrap src-strip"><p class="small">Takip ettiğimiz destek ve finansman kaynakları</p>${marquee(['KOSGEB', 'TÜBİTAK 1832', 'EBRD GEFF', 'Kalkınma ajansları', 'TSKB', 'Türkiye Kalkınma ve Yatırım Bankası', 'İller Bankası', 'Dünya Bankası programları', 'Ticari bankaların yeşil kredileri', 'Karbon piyasası'])}</div>

<section class="band"><div class="wrap">
 <p class="kicker">Kimlere hizmet veriyoruz</p>
 <h2>Ölçeğiniz ne olursa olsun, yeşil dönüşümün bir finansman yolu var</h2>
 <p class="lead" style="margin-bottom:36px">Hibe ve kredi fırsatları çoğu zaman haberdar olmayan işletmelerin elinden kaçıyor. Biz bu fırsatları bulup sizin dosyanıza uyarlıyoruz.</p>
 <div class="grid3">
  <a class="aud" href="/hibe-tesvik-kredi/">${pic('kobi-atolye', 'Atölyede çalışan küçük işletme sahibi', { sizes: '(max-width: 700px) 100vw, 33vw' })}<div><h3>Esnaf ve KOBİ'ler</h3><p>Makine yenileme, enerji verimliliği, güneş enerjisi, temiz üretim. Uygun hibe, teşvik ve krediyi bulup başvurunuzu hazırlıyoruz.</p><span class="go">Hibe ve kredi rehberi →</span></div></a>
  <a class="aud" href="/hizmetler/">${pic('celik-fabrika', 'Çelik fabrikasında üretim hattı', { sizes: '(max-width: 700px) 100vw, 33vw' })}<div><h3>Sanayi ve ihracatçılar</h3><p>SKDM, TR ETS, TSRS ve banka ESG soruları. Emisyonunuzu ölçüyor, raporluyor, yeşil finansmana hazırlıyoruz.</p><span class="go">Kurumsal hizmetler →</span></div></a>
  <a class="aud" href="/belediyeler/">${pic('yesil-sehir', 'Yeşil alanlarla çevrili şehir', { sizes: '(max-width: 700px) 100vw, 33vw' })}<div><h3>Belediyeler</h3><p>İklim Kanunu ve YİDEP süreci. Risk analizi, proje havuzu ve başvuruya hazır proje fişleriyle iklim fonlarına erişim.</p><span class="go">Belediye programı →</span></div></a>
 </div>
</div></section>

<section class="band"><div class="wrap">
 <p class="kicker">Sorgulama ücretsiz, karar sizin</p>
 <h2>Başvuruyu kim yapsın? Siz seçin.</h2>
 <p class="lead" style="margin-bottom:36px">Hangi hibe, teşvik ve krediye uygun olduğunuzu ücretsiz öğrenirsiniz. Sonrasında başvuruyu kendiniz yapabilir ya da “uğraşmak istemiyorum” deyip dosyayı bize bırakabilirsiniz.</p>
 <div class="paths">
  <div class="path"><span class="tag soft">Ücretsiz</span><h3>Kendim başvururum</h3><p>Size uyan destekleri, eksik belgeleri ve başvuru takvimini içeren raporu e-postayla alın, başvuruyu kendiniz yapın.</p>
   ${ticks(['Uygun hibe, teşvik ve kredi listesi', 'Eksik belge ve hazırlık listesi', 'Güncel çağrı ve son başvuru tarihleri'])}
   <div class="btns">${apply('Ücretsiz sorgula')}</div></div>
  <div class="path pro"><span class="tag">Danışmanlık</span><h3>Siz yapın</h3><p>Dosya hazırlığından kurum ve banka takibine kadar tüm süreci uzman ekibimiz üstlenir; siz işinize odaklanırsınız.</p>
   ${ticks(['Proje anlatımı, bütçe ve teklif hazırlığı', 'Teknik belgeler, enerji ve emisyon hesapları', 'Başvuru, ek belge talepleri ve sonuç takibi'])}
   <div class="btns"><a class="btn btn-lime" href="/iletisim/">Görüşme talep et</a></div></div>
 </div>
</div></section>

<section class="band tint"><div class="wrap">
 <p class="kicker">Destek sorgulama nasıl işler?</p>
 <h2>Dört adımda size özel destek raporu</h2>
 <div class="steps flow" style="margin-top:36px">
  <div class="step"><b>01</b><h3>Formu doldurun</h3><p>İşletmenizi ve finansman ihtiyacınızı birkaç dakikada anlatın.</p></div>
  <div class="step"><b>02</b><h3>Belgelerinizi yükleyin</h3><p>Vergi levhası, İDR, kapasite raporu gibi belgeleri yükleyin; eksikleri sonra tamamlayabilirsiniz.</p></div>
  <div class="step"><b>03</b><h3>Ön analiz ve uzman incelemesi</h3><p>Belgeleriniz yapay zekâ desteğiyle ön analizden geçer, ardından uzmanımız dosyanızı tek tek inceler.</p></div>
  <div class="step"><b>04</b><h3>Size özel rapor</h3><p>Uygun olduğunuz hibe, teşvik ve kredileri, eksiklerinizi ve sonraki adımları e-postayla iletiriz. Başvuruyu ister kendiniz yapın, ister danışmanlıkla bize bırakın.</p></div>
 </div>
 <div class="btns">${apply('Ücretsiz sorgulamaya başla')}</div>
</div></section>

<section class="band"><div class="wrap">
 <p class="kicker">Hizmetlerimiz</p>
 <h2>Yeşil dönüşümün her adımında yanınızdayız</h2>
 <div class="grid3" style="margin-top:36px">
  ${card('/hibe-tesvik-kredi/', 'gunes-montaj', 'Çatıya güneş paneli montajı yapan teknisyenler', 'KOBİ', 'Hibe, teşvik ve kredi danışmanlığı', 'KOSGEB, TÜBİTAK, kalkınma ajansları ve yeşil kredilerde uygunluk analizi ve başvuru dosyası.')}
  ${card('/skdm-cbam/', 'liman', 'Konteyner limanı', 'İhracatçı', 'SKDM (CBAM) uyumu', 'Ürün bazında gömülü emisyon, maliyet projeksiyonu ve AB alıcılarınıza doğrulanabilir veri.')}
  ${card('/sera-gazi-envanteri/', 'muhendis-tablet', 'Tablet ile tesis verisi inceleyen mühendis', 'Sanayi', 'Sera gazı envanteri', 'GHG Protokolü ve ISO 14064 esaslı Kapsam 1–2 envanteri, Kapsam 3 ön taraması.')}
  ${card('/esg-danismanligi/', 'rapor-grafik', 'Sürdürülebilirlik verilerini gösteren grafikler', 'Kurumsal', 'ESG skor danışmanlığı', 'Bankaların ve alıcıların ESG sorularına hazır olun; boşlukları kapatan yol haritası.')}
  ${card('/surdurulebilirlik-raporlamasi/', 'belge-inceleme', 'Rapor belgelerini inceleyen ekip', 'Kurumsal', 'TSRS ve TCFD raporlama', 'İklim riski taraması, senaryo analizi ve sürdürülebilirlik raporu.')}
  ${card('/yesil-finansman-programi/', 'toplanti', 'Toplantı odasında eğitim alan ekip', '12 hafta', 'Karbon ve Yeşil Finansman Programı', 'Durum analizi ve 5 modüllük uygulamalı eğitimle şirketinizi karbon yönetimine hazırlıyoruz.')}
 </div>
</div></section>

<section class="band dark"><div class="wrap">
 <p class="kicker">Değişen kurallar</p>
 <h2>Karbon artık bir maliyet kalemi</h2>
 <p class="lead" style="margin-bottom:32px">Kredi ve teşvikler; emisyonunu ölçen, azaltım projesini tanımlayan ve verisini kanıtlayabilen işletmelere gidiyor.</p>
 <div style="color:var(--ink)">${table(['Düzenleme', 'Ne getiriyor', 'Kimi etkiliyor'], REG_ROWS.slice(0, 4))}</div>
 <div class="btns"><a class="btn btn-lime" href="/skdm-cbam/">SKDM rehberi</a><a class="btn btn-line" href="/yesil-finansman-programi/">12 haftalık program</a></div>
</div></section>

<section class="band"><div class="wrap">
 <p class="kicker">Takip ettiğimiz kaynaklar</p>
 <h2>Hangi kapıları açıyoruz?</h2>
 <p class="lead" style="margin-bottom:32px">Çağrılar ve koşullar sık değişir. Uzmanımız başvuru anında güncel durumu kontrol eder ve sizi doğru kaynağa yönlendirir.</p>
 ${sourceCards}
</div></section>

<section class="band tint"><div class="wrap grid2">
 <div class="photo">${pic('ekip-belge', 'Belgeler üzerinde birlikte çalışan danışman ekibi')}</div>
 <div>
  <p class="kicker">Neden ecosysgreen?</p>
  <h2>Mevzuatı, finansmanı ve sahayı aynı masada buluşturuyoruz</h2>
  ${ticks([
    '<strong>Tek noktadan yol haritası:</strong> mevzuat yükümlülüğü, emisyon verisi ve finansman fırsatını birlikte ele alıyoruz.',
    '<strong>Uzman incelemesi:</strong> yapay zekâ ön analizi hızlandırır, kararı her zaman uzmanımız verir.',
    '<strong>Şirketinizin kendi verisiyle:</strong> genel eğitim değil, sizin projeleriniz üzerinden somut başvuru dosyası.',
    '<strong>Her ölçeğe uygun:</strong> esnaftan ihracatçı sanayiciye, belediyeden kurumsal gruplara.',
  ])}
  <div class="btns"><a class="btn btn-ink" href="/hakkimizda/">Hakkımızda</a></div>
 </div>
</div></section>

${latest()}
${H.faq(homeFaq)}
${H.cta()}`,
  });

  // ================================================================ HİZMETLER
  pages.push({
    path: '/hizmetler/', title: 'Hizmetlerimiz', image: 'toplanti', llms: true,
    description: 'Hibe, teşvik ve kredi danışmanlığı, SKDM (CBAM) uyumu, sera gazı envanteri, ESG skor danışmanlığı, TSRS raporlama, 12 haftalık karbon ve yeşil finansman programı, belediye iklim finansmanı.',
    crumbs: [['/hizmetler/', 'Hizmetler']],
    schema: [{ '@type': 'ItemList', itemListElement: [
      ['Hibe, teşvik ve kredi danışmanlığı', '/hibe-tesvik-kredi/'], ['SKDM (CBAM) uyum danışmanlığı', '/skdm-cbam/'], ['Sera gazı envanteri', '/sera-gazi-envanteri/'],
      ['ESG skor danışmanlığı', '/esg-danismanligi/'], ['Sürdürülebilirlik raporlaması (TSRS, TCFD)', '/surdurulebilirlik-raporlamasi/'], ['Karbon ve Yeşil Finansman Programı', '/yesil-finansman-programi/'], ['Belediyeler için İklim Finansmanına Hızlı Giriş', '/belediyeler/'],
    ].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: SITE.url + u })) }],
    body: `${H.hero({ img: 'toplanti', alt: 'Toplantı masasında danışmanlık görüşmesi', kicker: 'Hizmetler', h1: 'Mevzuattan finansmana, uçtan uca yeşil dönüşüm', lead: 'Durum analiziyle başlıyor, emisyonunuzu ölçüyor, ekibinizi eğitiyor ve projelerinizi hibe, teşvik ve kredi başvurusuna hazır hâle getiriyoruz.', crumbs: [['', 'Hizmetler']], btns: apply() + talk() })}
<section class="band"><div class="wrap">
 <p class="kicker">KOBİ ve esnaf</p><h2>İşletmeler için</h2>
 <div class="grid3" style="margin-top:28px">
  ${card('/hibe-tesvik-kredi/', 'gunes-montaj', 'Güneş paneli montajı', 'Ücretsiz sorgulama', 'Hibe, teşvik ve kredi danışmanlığı', 'Hangi desteğe uyduğunuzu ücretsiz sorgulayın; isterseniz başvuru dosyanızı biz hazırlayalım.')}
  ${card('/esg-danismanligi/', 'rapor-grafik', 'ESG grafikleri', '5 soruluk kontrol', 'ESG hazırlık kontrolü', 'Bankaların sorduğu temel ESG sorularına ne kadar hazırsınız? Bir dakikada görün.')}
  ${card(A, 'kobi-atolye', 'Atölyede çalışan usta', 'Hemen başlayın', 'Online destek sorgulama', 'İşletmenizi anlatın, ön analiz sonrası uzmanımız size uygun destekleri bildirsin.', 'Sorgulamaya git →')}
 </div>
</div></section>
<section class="band tint"><div class="wrap">
 <p class="kicker">Sanayi, ihracatçı ve kurumsal şirketler</p><h2>Şirketler için</h2>
 <div class="grid3" style="margin-top:28px">
  ${card('/skdm-cbam/', 'liman', 'Konteyner limanı', 'İhracat', 'SKDM (CBAM) uyumu', 'Gömülü emisyon hesabı, maliyet projeksiyonu, müşteri bildirimi şablonları ve doğrulama hazırlığı.')}
  ${card('/sera-gazi-envanteri/', 'muhendis-tablet', 'Mühendis tablet ile veri inceliyor', 'Ölçüm', 'Sera gazı envanteri ve TR ETS', 'Kapsam 1–2 envanteri, Kapsam 3 taraması, ETS izleme planı ve raporlama süreçleri.')}
  ${card('/surdurulebilirlik-raporlamasi/', 'belge-inceleme', 'Rapor inceleyen ekip', 'Raporlama', 'TSRS ve TCFD raporlama', 'İklim riski taraması, senaryo analizi, TSRS 1–2 uyumlu sürdürülebilirlik raporu.')}
  ${card('/esg-danismanligi/', 'rapor-grafik', 'ESG grafikleri', 'Strateji', 'ESG skor danışmanlığı', 'Mevcut durum analizi, öncelikli boşluklar ve uygulanabilir ESG yol haritası.')}
  ${card('/yesil-finansman-programi/', 'toplanti', 'Eğitim toplantısı', '12 hafta', 'Karbon ve Yeşil Finansman Programı', 'Durum analizi + 5 modüllük kapasite geliştirme; sonunda başvuruya hazır 1–2 proje.')}
  ${card('/hibe-tesvik-kredi/', 'gunes-tarla', 'Güneş enerjisi santrali', 'Finansman', 'Yeşil kredi ve teşvik dosyası', 'Azaltım projeleri havuzu, kredi ve teşvik eşleştirme matrisi, banka görüşmelerine hazırlık.')}
 </div>
</div></section>
<section class="band"><div class="wrap grid2">
 <div class="photo">${pic('yesil-sehir', 'Yeşil şehir manzarası')}</div>
 <div><p class="kicker">Yerel yönetimler</p><h2>Belediyeler için iklim finansmanına hızlı giriş</h2>
 <p class="lead">İklim Kanunu ve YİDEP süreciyle belediyeler iklim yatırımlarının merkezinde. 12 haftalık programımızla belediyenizi başvuruya hazır 2–3 proje fişine ve eğitimli bir iklim ekibine kavuşturuyoruz.</p>
 <div class="btns"><a class="btn btn-ink" href="/belediyeler/">Belediye programı</a></div></div>
</div></section>
${H.cta('İlk adım: 1 saatlik ücretsiz ön değerlendirme', 'Mevzuat maruziyetinizi ve hazırlık durumunuzu birlikte netleştirelim; size uygun hizmeti ve finansman yolunu önerelim.')}`,
  });

  // ================================================================ HİBE TEŞVİK KREDİ
  const hibeFaq = [
    ['Yeşil dönüşüm hibesi kimlere veriliyor?', 'Destekler programa göre değişir. KOSGEB\'in yeşil sanayi desteklerinde imalat sektöründeki KOBİ\'ler, TÜBİTAK 1832 çağrısında Ar-Ge yürüten KOBİ ve büyük sanayi kuruluşları, kalkınma ajanslarında ise bölgesel öncelikteki işletmeler öne çıkar. Ücretsiz destek sorgulamasıyla size uygun olanları belirleriz.'],
    ['İşletme Değerlendirme Raporu (İDR) nedir, neden isteniyor?', 'İDR, KOSGEB\'e kayıtlı işletmeler için kamu verilerinden üretilen ve işletmenin finansal ve operasyonel durumunu özetleyen rapordur. e-Devlet üzerinden alınabilir ve karekodla doğrulanabilir. Birçok destek başvurusunda işletmenin durumunu hızlıca göstermek için kullanılır.'],
    ['Hibe ile kredi arasındaki fark nedir?', 'Hibe geri ödenmez; ancak genellikle proje bütçesinin bir kısmını karşılar ve harcamalar belgelenmelidir. Faizsiz veya düşük faizli geri ödemeli destekler ve yeşil krediler ise geri ödenir, ama daha uzun vade ve avantajlı koşullar sunar. Çoğu projede ikisini birlikte kullanmak mümkündür.'],
    ['Sorgulama sonrası ne kadar sürede dönüş yapıyorsunuz?', 'Sorgulamanız ve belgeleriniz önce yapay zekâ desteğiyle ön analizden geçer, ardından uzmanımız dosyanızı inceler. Değerlendirme sonucunu e-postayla iletiriz.'],
    ['Belgelerim eksikse başvurabilir miyim?', 'Evet. Eksik belgelerinizi başvuru numaranızla daha sonra yükleyebilirsiniz. Değerlendirme raporumuzda hangi belgelerin eksik olduğunu da belirtiriz.'],
  ];
  pages.push({
    path: '/hibe-tesvik-kredi/', title: 'Yeşil dönüşüm hibe, teşvik ve kredi danışmanlığı', image: 'gunes-montaj', llms: true,
    description: 'KOBİ ve esnaf için yeşil dönüşüm hibe, teşvik ve kredi danışmanlığı: KOSGEB, TÜBİTAK 1832, kalkınma ajansları, EBRD GEFF ve banka yeşil kredileri. Hangi desteğe uygun olduğunuzu ücretsiz sorgulayın.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/hibe-tesvik-kredi/', 'Hibe, teşvik ve kredi']],
    schema: [H.service('Yeşil dönüşüm hibe, teşvik ve kredi danışmanlığı', 'KOBİ ve esnaf için hibe, teşvik ve yeşil kredi uygunluk analizi ve başvuru dosyası hazırlığı.', '/hibe-tesvik-kredi/', 'Hibe ve teşvik danışmanlığı'), H.faqSchema(hibeFaq)],
    body: `${H.hero({ img: 'gunes-montaj', alt: 'Çatıya güneş paneli kuran teknisyenler', kicker: 'Esnaf ve KOBİ\'ler için', h1: 'Hangi hibe, teşvik ve krediye uygunsunuz? Biz bulalım.', lead: 'Makine yenileme, enerji verimliliği, çatı güneş enerjisi, temiz üretim veya atık azaltımı. Yatırımınıza uygun desteği bulup dosyanızı başvuruya hazırlıyoruz.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', 'Hibe, teşvik ve kredi']], btns: apply('Hangi desteğe uygunum? Ücretsiz sorgula') })}
<section class="band"><div class="wrap grid2">
 <div><p class="kicker">Sorun</p><h2>Destek var, ama doğru kapıyı bulmak zor</h2>
 <p class="lead">Her yıl yeşil dönüşüm için milyarlarca liralık destek çağrısı açılıyor. Küçük işletmelerin çoğu bu çağrılardan ya geç haberdar oluyor ya da eksik belge nedeniyle başvuramıyor.</p>
 ${ticks(['Hangi programın size uygun olduğunu netleştiriyoruz.', 'Eksik belgelerinizi ve nasıl tamamlayacağınızı gösteriyoruz.', 'Yatırımınızın enerji ve emisyon etkisini başvuruya uygun dille anlatıyoruz.', 'Başvuru takvimini sizin yerinize takip ediyoruz.'])}</div>
 <div class="photo">${pic('torna', 'Torna tezgâhında çalışan usta')}</div>
</div></section>
<section class="band tint"><div class="wrap">
 <p class="kicker">Finansman kaynakları</p><h2>Takip ettiğimiz destek ve kredi kaynakları</h2>
 <p class="lead" style="margin-bottom:32px">Çağrılar ve koşullar sık değişir. Güncel çağrılar için <a href="/blog/">blog yazılarımıza</a> göz atın.</p>
 ${sourceCards}
</div></section>
<section class="band"><div class="wrap">
 <p class="kicker">Nasıl çalışıyoruz?</p><h2>Ücretsiz sorgulamadan destek kararına</h2>
 <div class="steps" style="margin-top:32px">
  <div class="step"><b>01</b><h3>Ücretsiz sorgulama</h3><p>İşletme bilgileriniz, yatırım planınız ve belgeleriniz.</p></div>
  <div class="step"><b>02</b><h3>Uygunluk raporu</h3><p>Başvurabileceğiniz programlar, eksikler, tahmini takvim. Ücretsiz.</p></div>
  <div class="step"><b>03</b><h3>Dosya hazırlığı (danışmanlık)</h3><p>Başvuruyu bize bırakırsanız: Proje anlatımı, bütçe, teklif ve teknik belgelerin hazırlanması.</p></div>
  <div class="step"><b>04</b><h3>Başvuru ve takip</h3><p>Kurum ve banka süreçlerinin takibi, ek belge taleplerine yanıt.</p></div>
 </div>
 <div class="note" style="margin-top:36px"><strong>Önemli:</strong> Destek ve kredi kararlarını ilgili kurumlar verir. ecosysgreen hiçbir kamu kurumunu temsil etmez; sonuç garantisi vermez, başvurunuzun en güçlü hâliyle yapılmasını sağlar.</div>
</div></section>
${latest()}
${H.faq(hibeFaq)}
${H.cta()}`,
  });

  // ================================================================ SKDM
  const skdmFaq = [
    ['SKDM (CBAM) hangi ürünleri kapsıyor?', 'Demir-çelik, çimento, alüminyum, gübre, elektrik ve hidrojen. Bu ürünleri AB\'ye ihraç eden şirketler ve onlara girdi sağlayan tedarikçiler doğrudan veya dolaylı olarak etkilenir.'],
    ['SKDM\'de önemli tarihler neler?', 'Mali yükümlülük dönemi 1 Ocak 2026\'da başladı. 2026 ithalatı için SKDM sertifika satışı 1 Şubat 2027\'de başlıyor; ilk yıllık beyan 30 Eylül 2027\'ye kadar yapılacak.'],
    ['Emisyon verimiz yoksa ne olur?', 'Doğrulanmış emisyon verisi sunamayan ihracatçı için AB\'deki alıcı varsayılan değerlerle beyan yapar. Varsayılan değerler genellikle gerçek emisyondan yüksektir ve bu maliyet fiyat pazarlığında size yansır.'],
    ['SKDM yükümlüsü kim, ihracatçı mı ithalatçı mı?', 'Beyan ve sertifika yükümlülüğü AB\'deki yetkili beyan sahibindedir. Ancak gömülü emisyon verisini üreticiden ister; veriyi sağlayamayan Türk ihracatçı fiyat ve müşteri kaybı riskiyle karşılaşır.'],
  ];
  pages.push({
    path: '/skdm-cbam/', title: 'SKDM (CBAM) uyum danışmanlığı', image: 'liman', llms: true,
    description: 'AB Sınırda Karbon Düzenleme Mekanizması (SKDM, CBAM) için ürün bazında gömülü emisyon hesabı, maliyet projeksiyonu, müşteri bildirimi ve doğrulama hazırlığı.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/skdm-cbam/', 'SKDM (CBAM)']],
    schema: [H.service('SKDM (CBAM) uyum danışmanlığı', 'İhracatçılar için gömülü emisyon hesabı, SKDM maliyet projeksiyonu ve doğrulama hazırlığı.', '/skdm-cbam/', 'Karbon düzenlemesi uyum danışmanlığı'), H.faqSchema(skdmFaq)],
    body: `${H.hero({ img: 'liman', alt: 'Konteyner gemileri ve liman vinçleri', kicker: 'İhracatçılar için', h1: 'SKDM ile karbon, ihracat fiyatınızın bir parçası oldu', lead: 'AB\'deki alıcılarınız ürün bazında doğrulanabilir emisyon verisi istiyor. Veriniz yoksa varsayılan değerler devreye giriyor ve maliyet size dönüyor.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', 'SKDM (CBAM)']], btns: talk('Ücretsiz ön değerlendirme') + `<a class="btn btn-line" href="/blog/">SKDM yazıları</a>` })}
<div class="wrap"><div class="figs">
 <div class="fig"><b>1.1.2026</b><span>Mali yükümlülük dönemi başladı</span></div>
 <div class="fig"><b>1.2.2027</b><span>SKDM sertifika satışı başlıyor</span></div>
 <div class="fig"><b>30.9.2027</b><span>2026 ithalatı için ilk yıllık beyan</span></div>
 <div class="fig"><b>6 sektör</b><span>Çelik, çimento, alüminyum, gübre, elektrik, hidrojen</span></div>
</div></div>
<section class="band"><div class="wrap grid2">
 <div><p class="kicker">Pratik sonuç</p><h2>Verisi olmayan ihracatçı varsayılan değerle beyan edilir</h2>
 <p class="lead">Doğrulanmış emisyon verisi sunamazsanız AB'deki alıcınız varsayılan değerleri kullanır. Örneğin varsayılan değerle Türk yarı mamul çeliğinde 2026 SKDM maliyeti ton başına yaklaşık 99,70 € seviyesinde hesaplanıyor. Bu maliyet fiyat pazarlığında doğrudan size yansır.</p>
 <p>Kendi gerçek verinizi ölçüp doğrulattığınızda alıcınızın sertifika maliyeti düşer, siz de fiyat baskısını azaltır ve tercih edilen tedarikçi olursunuz.</p></div>
 <div class="photo">${pic('celik-fabrika', 'Çelik üretim tesisi')}</div>
</div></section>
<section class="band tint"><div class="wrap">
 <p class="kicker">Hizmet kapsamı</p><h2>SKDM hazırlığında ne yapıyoruz?</h2>
 <div class="grid3" style="margin-top:28px">
  <div class="card"><div class="in"><h3>Maruziyet analizi</h3><p>Hangi ürünleriniz, hangi CN kodlarıyla kapsamda; hangi müşterilerinize ne zaman veri vermeniz gerekiyor?</p></div></div>
  <div class="card"><div class="in"><h3>Gömülü emisyon hesabı</h3><p>Tesis ve ürün bazında doğrudan ve dolaylı emisyonların AB metodolojisine uygun hesaplanması.</p></div></div>
  <div class="card"><div class="in"><h3>Maliyet projeksiyonu</h3><p>Varsayılan değer ile gerçek veri arasındaki farkın ürün ve yıl bazında maliyet etkisi.</p></div></div>
  <div class="card"><div class="in"><h3>Müşteri bildirimi şablonları</h3><p>AB alıcılarınıza göndereceğiniz emisyon verisi iletişim şablonları ve süreçler.</p></div></div>
  <div class="card"><div class="in"><h3>Tedarikçi verisi</h3><p>Girdi tedarikçilerinizden veri toplama şablonları ve kontrol yöntemleri.</p></div></div>
  <div class="card"><div class="in"><h3>Doğrulama hazırlığı</h3><p>Bağımsız doğrulama öncesi veri, kanıt ve izleme planı hazırlığı.</p></div></div>
 </div>
</div></section>
<section class="band"><div class="wrap">
 <p class="kicker">Mevzuat takvimi</p><h2>Sizi etkileyen düzenlemeler</h2>
 <div style="margin-top:28px">${table(['Düzenleme', 'Ne getiriyor', 'Kimi etkiliyor'], REG_ROWS)}</div>
 <p class="small" style="margin-top:14px">Mevzuat bilgileri Aralık 2026 itibarıyladır.</p>
</div></section>
${latest()}
${H.faq(skdmFaq)}
${H.cta('Ürünlerinizin SKDM maliyetini birlikte hesaplayalım', 'İlk adım 1 saatlik ücretsiz ön değerlendirme görüşmesi. Kapsamınızı, takvimi ve veri ihtiyacını netleştirelim.')}`,
  });

  // ================================================================ SERA GAZI
  const ghgFaq = [
    ['Kapsam 1, 2 ve 3 emisyonları nedir?', 'Kapsam 1, şirketin kendi kaynaklarındaki doğrudan emisyonlardır (kazan, fırın, araç). Kapsam 2, satın alınan elektrik ve ısıdan kaynaklanan dolaylı emisyonlardır. Kapsam 3 ise tedarik zinciri, ürün kullanımı, ulaşım gibi değer zincirindeki diğer dolaylı emisyonlardır.'],
    ['Sera gazı envanteri hangi standarda göre hazırlanır?', 'Kurumsal envanterler genellikle GHG Protokolü ve ISO 14064-1 esaslarına göre hazırlanır. TR ETS ve SKDM gibi düzenlemelerin kendi izleme ve raporlama kuralları da ayrıca dikkate alınır.'],
    ['TR ETS kimleri kapsıyor?', 'Türkiye Emisyon Ticaret Sistemi yönetmeliği 27 Ağustos 2026\'da yürürlüğe girdi. Yıllık 50 bin ton CO₂e üzerinde emisyonu olan enerji ve büyük sanayi tesisleri emisyon izni, izleme, raporlama ve tahsisat teslimi yükümlülükleriyle karşılaşır.'],
  ];
  pages.push({
    path: '/sera-gazi-envanteri/', title: 'Sera gazı envanteri ve TR ETS danışmanlığı', image: 'muhendis-tablet', llms: true,
    description: 'GHG Protokolü ve ISO 14064 esaslı kurumsal sera gazı envanteri (Kapsam 1, 2, 3), karbon ayak izi hesabı ve Türkiye Emisyon Ticaret Sistemi (TR ETS) uyumu.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/sera-gazi-envanteri/', 'Sera gazı envanteri']],
    schema: [H.service('Sera gazı envanteri ve karbon ayak izi hesaplama', 'GHG Protokolü ve ISO 14064 esaslı Kapsam 1–2 envanteri, Kapsam 3 taraması ve TR ETS izleme planı.', '/sera-gazi-envanteri/', 'Karbon ayak izi hesaplama'), H.faqSchema(ghgFaq)],
    body: `${H.hero({ img: 'muhendis-tablet', alt: 'Tesiste tablet ile veri toplayan mühendis', kicker: 'Ölçmeden yönetemezsiniz', h1: 'Sera gazı envanteri ve karbon ayak izi', lead: 'Emisyonunuzu doğru ölçmek; SKDM, TR ETS, banka ESG soruları ve yeşil kredi başvurularının ortak temelidir.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', 'Sera gazı envanteri']], btns: talk('Teklif isteyin') })}
<section class="band"><div class="wrap">
 <div class="grid3">
  <div class="card"><div class="in"><span class="tag">Kapsam 1</span><h3>Doğrudan emisyonlar</h3><p>Kazan, fırın, jeneratör, şirket araçları, proses emisyonları ve soğutucu gaz kaçakları.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Kapsam 2</span><h3>Enerji dolaylı emisyonlar</h3><p>Satın alınan elektrik, buhar ve ısıdan kaynaklanan emisyonlar; yenilenebilir enerji sertifikaları.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Kapsam 3</span><h3>Değer zinciri</h3><p>Satın alınan mal ve hizmetler, lojistik, iş seyahatleri, ürün kullanımı. Önce ön tarama, sonra önceliklendirme.</p></div></div>
 </div>
</div></section>
<section class="band tint"><div class="wrap grid2">
 <div class="photo">${pic('ruzgar', 'Rüzgâr türbinleri')}</div>
 <div><p class="kicker">Teslimatlar</p><h2>Elinizde ne olacak?</h2>
 ${ticks(['GHG Protokolü ve ISO 14064 esaslı Kapsam 1–2 sera gazı envanteri', 'Hesaplama dosyası, emisyon faktörleri ve veri kaynakları', 'Kapsam 3 ön taraması ve öncelikli kategoriler', 'TR ETS kapsamındaysanız izleme planı ve emisyon izni süreç desteği', 'Azaltım fırsatları ve proje havuzu', 'Yönetim için özet sunum'])}</div>
</div></section>
${H.faq(ghgFaq)}
${H.cta('Emisyonunuzu ölçmeye bugün başlayın', 'Envanter, SKDM ve ETS için aynı veri altyapısını kuruyoruz; bir kez toplayın, her yerde kullanın.')}`,
  });

  // ================================================================ ESG
  const esgFaq = [
    ['ESG skoru nedir?', 'ESG; çevresel, sosyal ve yönetişim performansını ifade eder. Bankalar, yatırımcılar ve büyük alıcılar tedarikçilerini bu başlıklarda değerlendirir. Farklı kuruluşların farklı puanlama yöntemleri vardır.'],
    ['Kredi almak için ESG skoru zorunlu mu?', 'Türkiye\'de bankalar yeşil varlık oranı kapsamında çevresel açıdan uyumlu faaliyetleri sınıflandırmak ve raporlamakla yükümlüdür. Bu düzenlemeler her işletme için ayrıca bir ESG skoru şartı koymaz; bankaların kriterleri ürüne ve yatırıma göre değişir.'],
    ['ESG danışmanlığı ne kadar sürer?', 'Mevcut durum analizi ve yol haritası çalışması işletmenin büyüklüğüne göre birkaç haftada tamamlanır. Uygulama desteği ihtiyaca göre planlanır.'],
  ];
  pages.push({
    path: '/esg-danismanligi/', title: 'ESG skor danışmanlığı', image: 'rapor-grafik', llms: true,
    description: 'ESG değerlendirmelerinde nerede durduğunuzu görün: mevcut durum analizi, öncelikli boşluklar ve uygulanabilir ESG yol haritası. Ücretsiz 5 soruluk ESG hazırlık kontrolü.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/esg-danismanligi/', 'ESG danışmanlığı']],
    schema: [H.service('ESG skor danışmanlığı', 'ESG mevcut durum analizi, boşluk tespiti ve yol haritası.', '/esg-danismanligi/', 'ESG danışmanlığı'), H.faqSchema(esgFaq)],
    body: `${H.hero({ img: 'rapor-grafik', alt: 'Sürdürülebilirlik verilerini gösteren grafikler', kicker: 'ESG skor danışmanlığı', h1: 'Sürdürülebilirlik performansınızı görünür kılın', lead: 'ESG değerlendirmelerinde nerede durduğunuzu anlayın, gelişim alanlarınızı belirleyin ve veriye dayalı bir yol haritasıyla ilerleyin.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', 'ESG danışmanlığı']], btns: `<a class="btn btn-lime" href="#kontrol">Hazırlığınızı ölçün</a>` + talk() })}
<section class="band"><div class="wrap">
 <p class="kicker">Yaklaşımımız</p><h2>Üç adımda ESG yol haritası</h2>
 <div class="steps" style="margin-top:32px">
  <div class="step"><b>01</b><h3>Mevcut durumu analiz edin</h3><p>Verilerinizi, politikalarınızı ve ilgili ESG kriterlerini gözden geçiriyoruz.</p></div>
  <div class="step"><b>02</b><h3>Öncelikli boşlukları belirleyin</h3><p>Gelişim alanlarını, veri ihtiyaçlarını ve iyileştirme fırsatlarını netleştiriyoruz.</p></div>
  <div class="step"><b>03</b><h3>Uygulanabilir yol haritası</h3><p>Sorumlulukları ve takip edilebilir adımları içeren bir plan hazırlıyoruz.</p></div>
 </div>
 <div class="note" style="margin-top:36px">Türkiye'de bankalar yeşil varlık oranı kapsamında çevresel açıdan uyumlu faaliyetleri sınıflandırmak ve raporlamakla yükümlüdür. Bu düzenlemeler her işletme için ayrıca bir ESG skoru şartı koymaz; bankaların kriterleri ürüne ve yatırıma göre değişir.</div>
</div></section>
<section class="band tint" id="kontrol"><div class="wrap">
 <p class="kicker">Ücretsiz, 1 dakika</p><h2>ESG ve yeşil finansman hazırlık kontrolü</h2>
 <p class="lead" style="margin-bottom:28px">Bankaların ve destek kurumlarının en sık sorduğu beş soruyu yanıtlayın; hazırlık seviyenizi görün. İsterseniz sonucunuzu uzmanımıza iletin.</p>
 <div class="check">
  <div id="questions"></div>
  <div class="res">
   <span class="small">Hazırlık puanınız</span>
   <div class="score" id="score">0/5</div>
   <p id="verdict" style="margin:0">Beş soruyu yanıtlayın, hazırlık seviyenizi görelim.</p>
   <form id="quickForm" class="form" style="padding:20px;margin-top:8px" novalidate>
    <label class="f">Ad soyad<input type="text" name="adSoyad" autocomplete="name" required></label>
    <label class="f">Firma<input type="text" name="firma" autocomplete="organization"></label>
    <label class="f">E-posta veya telefon<input type="text" name="iletisim" autocomplete="email" required></label>
    <div class="hp" aria-hidden="true"><label>Web sitesi<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label class="consent"><input type="checkbox" name="kvkk"> <span><a href="/kvkk/" target="_blank">KVKK aydınlatma metnini</a> okudum; bilgilerimin bu talep için işlenmesini kabul ediyorum.</span></label>
    <button class="btn btn-ink" id="quickBtn" type="submit">Sonucumu uzmana gönder</button>
    <p class="msg" id="quickMsg" role="status"></p>
    <p class="small" style="margin:0">Bu kısa kontrol bir ESG skoru veya kredi uygunluk kararı değildir.</p>
   </form>
  </div>
 </div>
</div></section>
${H.faq(esgFaq)}
${H.cta()}`,
  });

  // ================================================================ TSRS
  const tsrsFaq = [
    ['TSRS raporlaması kimler için zorunlu?', 'Aktif toplamı 1 milyar TL, net satış hasılatı 2 milyar TL ve çalışan sayısı 500 eşiklerinden ikisini art arda iki raporlama döneminde aşan kapsamdaki şirketler için zorunludur. Borsa şirketleri ve bankalar da kapsamdadır; bu şirketlerin tedarikçileri de veri talepleriyle dolaylı olarak etkilenir.'],
    ['TSRS 1 ve TSRS 2 arasındaki fark nedir?', 'TSRS 1 sürdürülebilirlikle ilgili finansal bilgilerin açıklanmasına ilişkin genel hükümleri, TSRS 2 ise iklimle ilgili açıklamaları düzenler. TSRS 2, TCFD yaklaşımına benzer şekilde yönetişim, strateji, risk yönetimi ile ölçüt ve hedefleri kapsar.'],
    ['Kapsamda değilsek rapor hazırlamalı mıyız?', 'Zorunlu olmasa da büyük alıcılarınız, bankalar ve yatırımcılar benzer bilgileri talep ediyor. Gönüllü bir sürdürülebilirlik raporu ya da veri seti hazırlamak finansmana erişimi kolaylaştırır.'],
  ];
  pages.push({
    path: '/surdurulebilirlik-raporlamasi/', title: 'Sürdürülebilirlik raporlaması: TSRS ve TCFD', image: 'belge-inceleme', llms: true,
    description: 'TSRS 1 ve TSRS 2 uyumlu sürdürülebilirlik raporlaması, TCFD esaslı iklim riski taraması ve senaryo analizi, gönüllü sürdürülebilirlik raporu hazırlığı.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/surdurulebilirlik-raporlamasi/', 'TSRS raporlama']],
    schema: [H.service('TSRS ve TCFD sürdürülebilirlik raporlaması', 'TSRS 1–2 uyumlu raporlama, iklim riski ve senaryo analizi.', '/surdurulebilirlik-raporlamasi/', 'Sürdürülebilirlik raporlaması'), H.faqSchema(tsrsFaq)],
    body: `${H.hero({ img: 'belge-inceleme', alt: 'Rapor taslaklarını inceleyen ekip', kicker: 'TSRS · TCFD', h1: 'Sürdürülebilirlik raporlaması', lead: 'Zorunlu TSRS raporlamasına hazırlık, iklim riski ve senaryo analizi, yatırımcı ve bankalar için güvenilir sürdürülebilirlik verisi.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', 'TSRS raporlama']], btns: talk() })}
<div class="wrap"><div class="figs">
 <div class="fig"><b>1 milyar TL</b><span>Aktif toplamı eşiği</span></div>
 <div class="fig"><b>2 milyar TL</b><span>Net satış hasılatı eşiği</span></div>
 <div class="fig"><b>500</b><span>Çalışan sayısı eşiği</span></div>
 <div class="fig"><b>2 / 3</b><span>Eşikten ikisi, art arda iki dönem</span></div>
</div></div>
<section class="band"><div class="wrap grid2">
 <div><p class="kicker">Hizmet kapsamı</p><h2>Raporun arkasındaki veriyi birlikte kuruyoruz</h2>
 ${ticks(['Kapsam ve önemlilik değerlendirmesi', 'TSRS 1–2 boşluk analizi', 'Fiziksel iklim riski taraması: sıcak hava, sel, su stresi', 'Geçiş riskleri ve senaryo analizi', 'Ölçütler, hedefler ve sera gazı verisinin bağlanması', 'Rapor yazımı ve yönetim kurulu sunumu'])}</div>
 <div class="photo">${pic('ekip-belge', 'Belgeler üzerinde çalışan ekip')}</div>
</div></section>
${H.faq(tsrsFaq)}
${H.cta('Raporlama döneminden önce hazır olun', 'Kapsamda olup olmadığınızı ve hazırlık durumunuzu ücretsiz ön değerlendirmede birlikte netleştirelim.')}`,
  });

  // ================================================================ 12 HAFTA PROGRAM
  const progFaq = [
    ['Program kimler için uygun?', 'SKDM kapsamındaki ihracatçılar, TR ETS\'ye girecek tesisler, TSRS kapsamındaki veya büyük alıcılara tedarik yapan şirketler ve yeşil kredi kullanmak isteyen sanayi kuruluşları için tasarlandı.'],
    ['Eğitimler nerede yapılıyor?', 'Modüller şirketinizde yerinde veya çevrim içi yürütülebilir. Her modül şirketin kendi verisi ve projeleriyle uygulamalı olarak işlenir.'],
    ['Program sonunda ne elde ediyoruz?', 'Kapsam 1–2 sera gazı envanteri, ürün bazında SKDM tablosu, azaltım projeleri havuzu ve finansman matrisi, iklim riski taraması, eğitimli bir karbon ekibi ve yeşil kredi veya teşvike hazır 1–2 proje dosyası.'],
  ];
  pages.push({
    path: '/yesil-finansman-programi/', title: 'Karbon Maliyetinden Yeşil Finansmana: 12 haftalık program', image: 'toplanti', llms: true,
    description: 'Şirketler için 12 haftalık durum analizi ve kapasite geliştirme programı: SKDM, TR ETS ve TSRS hazırlığı, sera gazı envanteri, 5 uygulamalı modül ve başvuruya hazır yeşil finansman dosyası.',
    crumbs: [['/hizmetler/', 'Hizmetler'], ['/yesil-finansman-programi/', '12 haftalık program']],
    schema: [H.service('Karbon ve Yeşil Finansman Programı (12 hafta)', 'Durum analizi ve 5 modüllük kapasite geliştirme ile SKDM, ETS, TSRS hazırlığı ve yeşil finansman dosyası.', '/yesil-finansman-programi/', 'Kurumsal eğitim ve danışmanlık programı'), H.faqSchema(progFaq)],
    body: `${H.hero({ img: 'toplanti', alt: 'Eğitim toplantısındaki şirket ekibi', kicker: 'Şirketler için danışmanlık programı', h1: 'Karbon maliyetinden yeşil finansmana, 12 haftada', lead: 'Şirketinizi SKDM, Emisyon Ticaret Sistemi ve sürdürülebilirlik raporlamasına hazır, yeşil kredi ve teşviklere başvurabilir bir konuma taşıyoruz.', crumbs: [['/hizmetler/', 'Hizmetler'], ['', '12 haftalık program']], btns: talk('Program için görüşelim') })}
<section class="band"><div class="wrap grid2" style="align-items:start">
 <div><p class="kicker">Bileşen 1</p><h2>Durum analizi</h2><p class="lead">Şirketinizin karbon maruziyetini, emisyonlarını, iklim risklerini ve finansmana hazırlığını ortaya koyuyoruz.</p>
 ${ticks(['Mevzuat maruziyet analizi: SKDM, TR ETS, TSRS, İklim Kanunu', 'Kapsam 1–2 sera gazı envanteri, Kapsam 3 ön taraması', 'SKDM için ürün bazında gömülü emisyon ve maliyet projeksiyonu', 'Fiziksel iklim riski taraması (sıcak hava, sel, su stresi)', 'Enerji ve emisyon azaltım fırsatları, proje havuzu', 'Yeşil kredi ve teşvik eşleştirme matrisi'])}</div>
 <div><p class="kicker">Bileşen 2</p><h2>Kapasite geliştirme</h2><p class="lead">Ekibinizi emisyonu hesaplayabilecek, raporlayabilecek ve finansman başvurusu hazırlayabilecek düzeye getiriyoruz.</p>
 ${ticks(['Yönetim kurulu ve üst yönetim için karbon stratejisi semineri', 'Enerji, üretim, kalite ve finans ekipleri için uygulamalı atölyeler', 'SKDM veri şablonları ve müşteri bildirimi uygulaması', 'Gerçek projelerle yeşil kredi ve teşvik dosyası hazırlama', 'Katılım belgesi ve eğitim sonrası mentorluk'])}</div>
</div></section>
<section class="band tint"><div class="wrap">
 <p class="kicker">Eğitim programı</p><h2>5 uygulamalı modül</h2>
 <div style="margin-top:28px">${table(['Modül', 'İçerik', 'Hedef kitle', 'Süre'], [
   ['<strong>1. Karbon fiyatlaması ve mevzuat</strong>', 'SKDM, TR ETS, TSRS, İklim Kanunu; şirket için takvim ve maliyet etkisi', 'Üst yönetim, yönetim kurulu', 'Yarım gün'],
   ['<strong>2. Sera gazı hesaplama</strong>', 'GHG Protokolü ve ISO 14064 esasları; Kapsam 1–2–3; veri toplama ve kontrol', 'Enerji, çevre, üretim', '1 gün'],
   ['<strong>3. SKDM ve tedarik zinciri verisi</strong>', 'Gömülü emisyon hesabı, müşteri bildirimi, doğrulama hazırlığı, tedarikçi verisi', 'İhracat, kalite, üretim, satın alma', '1 gün'],
   ['<strong>4. Yeşil finansman ve teşvikler</strong>', 'Yeşil taksonomi, GEFF, KOSGEB, kalkınma ajansı, yatırım teşviki; şirketin kendi projeleriyle başvuru atölyesi', 'Finans, strateji, yatırım', '2 gün'],
   ['<strong>5. Raporlama ve iklim riski</strong>', 'TSRS 1–2 esasları, iklim riski ve senaryo analizi, ETS izleme ve raporlama', 'Finans, sürdürülebilirlik, risk', '1 gün'],
 ])}</div>
</div></section>
<section class="band"><div class="wrap">
 <p class="kicker">Uygulama takvimi</p><h2>12 haftada karbon yönetimine hazır şirket</h2>
 ${tl([['Açılış ve veri talebi', 1, 2, '1–2. hafta'], ['Mevzuat maruziyet analizi', 2, 3, '2–3. hafta'], ['Üst yönetim semineri (Modül 1)', 3, 3, '3.'], ['Sera gazı envanteri ve SKDM hesapları', 3, 8, '3–8. hafta'], ['Teknik eğitim modülleri (2, 3, 5)', 4, 9, '4–9. hafta'], ['Azaltım fırsatları ve finansman matrisi', 8, 10, '8–10. hafta'], ['Finansman atölyesi (Modül 4)', 10, 11, '10–11.'], ['Sonuç raporu ve sunum', 12, 12, '12.']])}
</div></section>
<section class="band dark"><div class="wrap">
 <p class="kicker">Teslimatlar</p><h2>Program sonunda elinizde olacaklar</h2>
 <div class="grid2" style="align-items:start;margin-top:24px">
  ${ticks(['Durum analizi raporu ve karbon yol haritası', 'Sera gazı envanteri ve hesaplama dosyası', 'SKDM müşteri bildirimi şablonları', 'Azaltım projeleri havuzu ve finansman matrisi', 'İklim riski taraması', 'Yönetim kurulu için yönetici sunumu'])}
  <div><h3>Şirketinize kazandırdıkları</h3>${ticks(['AB alıcılarına doğrulanabilir veri sunarak fiyat baskısını azaltma', 'Bankaların ESG sorularına hazır yanıt; yeşil kredi başvurusuna hazırlık', 'ETS ve TSRS takvimine rahat uyum', 'Enerji ve maliyet tasarrufu fırsatlarının görünür hâle gelmesi'])}</div>
 </div>
</div></section>
<section class="band"><div class="wrap">
 <p class="kicker">Sonraki etaplar</p><h2>Uzun vadeli çözüm ortağınız</h2>
 <div style="margin-top:28px">${table(['Etap', 'Kapsam', 'Zaman'], [
   ['<strong>Etap 1</strong> Durum analizi ve kapasite geliştirme', '12 haftalık program', 'Ocak – Mart 2027'],
   ['<strong>Etap 2</strong> SKDM ve ETS uyum desteği', 'Gömülü emisyon doğrulama hazırlığı, izleme planı, emisyon izni süreçleri', '2027'],
   ['<strong>Etap 3</strong> Yeşil finansman ve proje desteği', 'Kredi ve teşvik başvuruları, fizibilite, banka görüşmeleri', '2027 – 2028'],
   ['<strong>Etap 4</strong> Raporlama ve karbon stratejisi', 'TSRS raporu, azaltım hedefleri, karbon kredisi projeleri', '2027 ve sonrası'],
 ])}</div>
</div></section>
${H.faq(progFaq)}
${H.cta('Karbonu maliyetten rekabet avantajına dönüştürelim', 'İlk adım: 1 saatlik ücretsiz ön değerlendirme toplantısı.')}`,
  });

  // ================================================================ BELEDİYELER
  const belFaq = [
    ['YİDEP nedir?', 'YİDEP, İklim Kanunu kapsamında il düzeyinde hazırlanan iklim değişikliği eylem planıdır. İl İklim Değişikliği Koordinasyon Kurulları 31 Aralık 2026\'ya kadar kuruluyor; taslaklar 1 Ekim 2027\'de kurula sunulacak ve ilk planlar 31 Aralık 2027\'ye kadar karara bağlanacak.'],
    ['Belediyeler hangi kaynaklardan iklim finansmanı alabilir?', 'İller Bankası – Dünya Bankası Türkiye İklim ve Afete Dayanıklı Şehirler Projesi (toplam 500 milyon € kredi programı), İller Bankası\'nın %50 hibe ve %50 kredi modeli, kalkınma ajansları, AB, Dünya Bankası, EBRD ve EIB kaynakları ile karbon piyasası başlıca seçeneklerdir.'],
    ['Programın süresi ne kadar?', 'Durum analizi ve kapasite geliştirme programı 12 hafta sürer. Sonrasında YİDEP hazırlığı, proje ve hibe başvuru desteği ile izleme ve raporlama etapları planlanabilir.'],
  ];
  pages.push({
    path: '/belediyeler/', title: 'Belediyeler için iklim finansmanına hızlı giriş', image: 'yesil-sehir', llms: true,
    description: 'Belediyeler için 12 haftalık iklim finansmanı programı: YİDEP hazırlığı, iklim risk haritası, proje havuzu, İller Bankası ve Dünya Bankası fonlarına başvuruya hazır 2–3 proje fişi.',
    crumbs: [['/belediyeler/', 'Belediyeler']],
    schema: [H.service('Belediyeler için İklim Finansmanına Hızlı Giriş Programı', 'YİDEP hazırlığı, iklim risk analizi, proje havuzu ve hibe dosyası hazırlığı.', '/belediyeler/', 'Belediye iklim finansmanı danışmanlığı'), H.faqSchema(belFaq)],
    body: `${H.hero({ img: 'yesil-sehir', alt: 'Yeşil alanları ve modern binaları olan şehir', kicker: 'Belediyeler için', h1: 'İklim finansmanının kapısı açıldı. Belediyeniz hazır mı?', lead: 'Fonlar ilk başvurana değil, projesi ve verisi hazır olana gidiyor. 12 haftada belediyenizi iklim fonlarına başvuruya hazır, YİDEP sürecinde öncü bir konuma taşıyoruz.', crumbs: [['', 'Belediyeler']], btns: talk('Belediyemiz için görüşelim') })}
<div class="wrap"><div class="figs">
 <div class="fig"><b>31.12.2026</b><span>İl İklim Değişikliği Koordinasyon Kurulları kuruluyor</span></div>
 <div class="fig"><b>1.10.2027</b><span>YİDEP taslakları kurula sunuluyor</span></div>
 <div class="fig"><b>31.12.2027</b><span>İlk YİDEP'ler karara bağlanıyor</span></div>
 <div class="fig"><b>2028</b><span>Proje uygulama ve ilk yatırım dönemi</span></div>
</div></div>
<section class="band"><div class="wrap grid2">
 <div><p class="kicker">Ulusal tablo</p><h2>Neden şimdi?</h2>
 ${ticks(['2025, 1964\'ten bu yana en kurak yıl oldu; yağış ortalamanın %27,6 altında kaldı.', 'İklim kaynaklı afetlerin yıllık ortalama kaybı GSYH\'nin %2,2\'si.', 'Ulusal Uyum Planı\'nda (İDUSEP 2026–2035) belediyelere 24 somut eylem verildi; her biri yıllık olarak izlenecek.'])}
 <p>Hazır belediye, il planına kendi öncelikli projelerini yazdırır, ilk fon çağrılarına hazır dosyayla başvurur ve sonuçlarını vatandaşa gösterir.</p></div>
 <div class="photo">${pic('istanbul', 'İstanbul şehir manzarası')}</div>
</div></section>
<section class="band tint"><div class="wrap">
 <p class="kicker">Finansman kaynakları</p><h2>Belediyenize açılan kaynaklar</h2>
 <div class="grid3" style="margin-top:28px">
  <div class="card"><div class="in"><span class="tag">Kredi</span><h3>İller Bankası – Dünya Bankası</h3><p>Türkiye İklim ve Afete Dayanıklı Şehirler Projesi: toplam 500 milyon € kredi programı; seçim kriterlerinden biri projenin hazır olması.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Hibe + kredi</span><h3>İller Bankası modeli</h3><p>İmar planı, içme suyu, atık su, katı atık, kent bilgi sistemi gibi işlerde %50 hibe katkısı, kalan %50 uzun vadeli kredi.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Teknik destek</span><h3>İDUSEP 2026–2035</h3><p>Uluslararası iklim fonlarından kaynak sağlanması ve yerel yönetimlere teknik hazırlık desteği hedefleniyor.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Karma</span><h3>Kalkınma ajansları</h3><p>Fizibilite, teknik destek ve mali destek programları.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Kredi + hibe</span><h3>AB, Dünya Bankası, EBRD, EIB</h3><p>Dayanıklı altyapı, enerji verimliliği, ulaşım ve atık yatırımları için uzun vadeli kaynak.</p></div></div>
  <div class="card"><div class="in"><span class="tag">Gelir</span><h3>Karbon piyasası</h3><p>Biyokömür, depo gazı ve kompost projelerinden ek gelir imkânı.</p></div></div>
 </div>
</div></section>
<section class="band"><div class="wrap">
 <p class="kicker">Eğitim programı</p><h2>5 uygulamalı modül</h2>
 <div style="margin-top:28px">${table(['Modül', 'İçerik', 'Hedef kitle', 'Süre'], [
   ['<strong>1. İklim Kanunu ve YİDEP</strong>', 'Yasal çerçeve, belediyenin görevleri, il kurulu süreci, takvim', 'Başkan yardımcıları, birim müdürleri', 'Yarım gün'],
   ['<strong>2. Risk analizi ve envanter</strong>', 'İklim risk değerlendirmesi, sera gazı envanteri, veri toplama', 'Çevre, imar, fen işleri, iklim birimi', '1 gün'],
   ['<strong>3. Uyum ve azaltım eylemleri</strong>', 'İDUSEP\'teki 24 belediye eylemi; yeşil altyapı, drenaj, enerji verimliliği örnekleri', 'Teknik birimler', '1 gün'],
   ['<strong>4. Proje döngüsü ve hibe yazımı</strong>', 'Fon kaynakları, proje fişi, bütçe, gösterge, başvuru dosyası; belediyenin kendi projeleriyle atölye', 'Proje ofisi, strateji, mali hizmetler', '2 gün'],
   ['<strong>5. İzleme, raporlama ve karbon piyasası</strong>', 'E-YİDEP ve E-İDUSEP veri girişi, yıllık rapor, karbon kredisi fırsatları', 'İklim birimi, bilgi işlem, atık yönetimi', '1 gün'],
 ])}</div>
 <h3 style="margin-top:48px">12 haftalık uygulama takvimi</h3>
 ${tl([['Açılış ve veri talebi', 1, 2, '1–2. hafta'], ['Mevzuat ve boşluk analizi', 2, 4, '2–4. hafta'], ['Yönetici semineri (Modül 1)', 3, 3, '3.'], ['Risk taraması ve envanter', 4, 8, '4–8. hafta'], ['Teknik modüller (2, 3, 5)', 5, 9, '5–9. hafta'], ['Proje havuzu ve finansman matrisi', 8, 10, '8–10. hafta'], ['Hibe yazım atölyesi (Modül 4)', 10, 11, '10–11.'], ['Sonuç raporu ve sunum', 12, 12, '12.']])}
</div></section>
<section class="band dark"><div class="wrap">
 <p class="kicker">Teslimatlar</p><h2>Programın sonunda belediyenizin elinde olacaklar</h2>
 <div class="grid2" style="align-items:start;margin-top:24px">
  ${ticks(['Durum analizi raporu ve YİDEP\'e hazırlık yol haritası', 'Veri envanteri ve sera gazı envanteri ön çalışması', 'İklim risk haritası ve öncelikli alanlar', 'Proje havuzu ve finansman eşleştirme matrisi'])}
  ${ticks(['Başvuruya hazır 2–3 proje fişi', 'İklim birimi organizasyon önerisi ve görev tanımları', 'Başkanlık ve meclis için yönetici sunumu', 'Eğitimli ve belgeli iklim ekibi'])}
 </div>
</div></section>
${H.faq(belFaq)}
${H.cta('Belediyenizi iklim finansmanında ilk dalgaya taşıyalım', 'İlk adım: 1 saatlik ücretsiz ön değerlendirme toplantısı. Kritik tarihlere hazırlığa bugün başlayın.')}`,
  });

  // ================================================================ HAKKIMIZDA
  pages.push({
    path: '/hakkimizda/', title: 'Hakkımızda', image: 'ekip-belge', llms: true,
    description: 'ecosysgreen, yeşil dönüşümü finanse edilebilir projelere çeviren bir danışmanlık girişimidir. KOBİ\'lere hibe ve kredi, şirket ve belediyelere iklim ve karbon danışmanlığı sunar.',
    crumbs: [['/hakkimizda/', 'Hakkımızda']],
    schema: [{ '@type': 'AboutPage', url: SITE.url + '/hakkimizda/', about: { '@id': SITE.url + '/#org' } }],
    body: `${H.hero({ img: 'ekip-belge', alt: 'Masa başında birlikte çalışan ekip', kicker: 'Hakkımızda', h1: 'Yeşil dönüşümü herkes için erişilebilir kılıyoruz', crumbs: [['', 'Hakkımızda']] })}
<section class="band"><div class="wrap grid2">
 <div><h2>Neden kurulduk?</h2>
 <p class="lead">Türkiye'de her yıl yeşil dönüşüm için önemli miktarda hibe, teşvik ve uygun koşullu kredi kaynağı açılıyor. Ama bu kaynaklardan en çok ihtiyacı olan küçük işletmeler çoğu zaman haberdar bile olmuyor.</p>
 <p>ecosysgreen bu boşluğu kapatmak için kuruldu. Bir yanda esnafın ve KOBİ'nin birkaç dakikada başvurabildiği, belgelerini yükleyip uzman görüşü alabildiği basit bir yol kurduk. Öbür yanda SKDM, emisyon ticareti ve sürdürülebilirlik raporlaması gibi yeni yükümlülüklerle karşılaşan şirketlere ve iklim planı hazırlayan belediyelere uçtan uca danışmanlık veriyoruz.</p></div>
 <div class="photo">${pic('sera', 'Sera içinde yetişen bitkiler')}</div>
</div></section>
<section class="band tint"><div class="wrap">
 <h2>Nasıl çalışıyoruz?</h2>
 <div class="grid3" style="margin-top:28px">
  <div class="card"><div class="in"><h3>Uzman kararı</h3><p>Yapay zekâyı belgeleri hızlı okumak için kullanıyoruz; her değerlendirme ve öneri uzmanımızın kontrolünden geçer.</p></div></div>
  <div class="card"><div class="in"><h3>Şeffaflık</h3><p>Hiçbir kamu kurumunu temsil etmiyoruz ve sonuç garantisi vermiyoruz. Ne yapabileceğimizi ve ne yapamayacağımızı baştan söylüyoruz.</p></div></div>
  <div class="card"><div class="in"><h3>Somut çıktı</h3><p>Genel tavsiye değil; envanter, rapor, proje fişi ve başvuru dosyası gibi elinizde kalan iş üretiyoruz.</p></div></div>
 </div>
</div></section>
${H.cta()}`,
  });

  // ================================================================ İLETİŞİM
  pages.push({
    path: '/iletisim/', title: 'İletişim', image: 'istanbul',
    description: 'ecosysgreen ile iletişime geçin: hibe, teşvik ve kredi başvurusu, SKDM, sera gazı envanteri, ESG ve belediye iklim finansmanı için ücretsiz ön değerlendirme görüşmesi.',
    crumbs: [['/iletisim/', 'İletişim']],
    schema: [{ '@type': 'ContactPage', url: SITE.url + '/iletisim/', about: { '@id': SITE.url + '/#org' } }],
    body: `${H.hero({ img: 'istanbul', alt: 'İstanbul manzarası', kicker: 'İletişim', h1: 'Ücretsiz ön değerlendirme görüşmesi', lead: 'Formu doldurun, size en kısa sürede dönelim. İşletmeniz için hibe ve kredi başvurusu yapmak istiyorsanız hangi desteğe uygun olduğunuzu online destek sorgulama sistemimizden ücretsiz öğrenebilirsiniz.', crumbs: [['', 'İletişim']] })}
<section class="band"><div class="wrap grid2" style="align-items:start">
 <form id="contactForm" class="form" novalidate>
  <h2 style="font-size:28px;margin:0">Bize yazın</h2>
  <div class="row2"><label class="f">Ad soyad<input type="text" name="adSoyad" autocomplete="name" required></label>
  <label class="f">Kurum / firma<input type="text" name="firma" autocomplete="organization"></label></div>
  <div class="row2"><label class="f">E-posta<input type="email" name="eposta" autocomplete="email" required></label>
  <label class="f">Telefon<input type="tel" name="telefon" autocomplete="tel"></label></div>
  <label class="f">Konu<select name="konu">
   <option>Hibe, teşvik ve kredi</option><option>SKDM (CBAM)</option><option>Sera gazı envanteri / TR ETS</option><option>ESG danışmanlığı</option><option>TSRS raporlama</option><option>12 haftalık program</option><option>Belediye programı</option><option>Diğer</option></select></label>
  <label class="f">Mesajınız<textarea name="mesaj" required></textarea></label>
  <div class="hp" aria-hidden="true"><label>Web sitesi<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <label class="consent"><input type="checkbox" name="kvkk"> <span><a href="/kvkk/" target="_blank">KVKK aydınlatma metnini</a> okudum; bilgilerimin bu talebe yanıt verilmesi için işlenmesini kabul ediyorum.</span></label>
  <button class="btn btn-ink" id="contactBtn" type="submit">Gönder</button>
  <p class="msg" id="contactMsg" role="status"></p>
 </form>
 <div>
  <div class="card" style="margin-bottom:24px"><div class="in"><span class="tag">KOBİ ve esnaf</span><h3>Ücretsiz destek sorgulama</h3><p>Hangi hibe, teşvik ve krediye uygun olduğunuzu ücretsiz öğrenin; size e-postayla bildirelim.</p><div class="btns" style="margin-top:12px">${apply('Sorgulamaya git')}</div></div></div>
  ${(SITE.email || SITE.phone || SITE.address) ? `<div class="card"><div class="in"><h3>İletişim bilgileri</h3>${SITE.email ? `<p><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p>` : ''}${SITE.phone ? `<p><a href="tel:${esc(SITE.phone.replace(/\s/g, ''))}">${esc(SITE.phone)}</a></p>` : ''}${SITE.address ? `<p>${esc(SITE.address)}</p>` : ''}</div></div>` : ''}
  <div class="photo" style="margin-top:24px">${pic('ruzgar', 'Rüzgâr türbinleri')}</div>
 </div>
</div></section>`,
  });

  // ================================================================ SSS
  const allFaq = [...homeFaq, ...hibeFaq.slice(0, 3), ...skdmFaq.slice(0, 3), ghgFaq[0], ghgFaq[2], esgFaq[1], tsrsFaq[0], belFaq[0], belFaq[1]];
  pages.push({
    path: '/sss/', title: 'Sık sorulan sorular', image: 'ruzgar', llms: true,
    description: 'Yeşil dönüşüm hibeleri, KOSGEB İDR, yeşil kredi, SKDM (CBAM), TR ETS, Kapsam 1-2-3 emisyonlar, ESG, TSRS ve belediye YİDEP süreci hakkında sık sorulan sorular.',
    crumbs: [['/sss/', 'SSS']],
    schema: [H.faqSchema(allFaq)],
    body: `${H.hero({ img: 'ruzgar', alt: 'Gün batımında rüzgâr türbinleri', kicker: 'SSS', h1: 'Sık sorulan sorular', lead: 'Hibe, kredi, karbon ve iklim mevzuatı hakkında en çok sorulan sorular.', crumbs: [['', 'SSS']] })}
${H.faq(allFaq, 'Sorular ve yanıtlar')}
${H.cta()}`,
  });

  // ================================================================ KVKK
  pages.push({
    path: '/kvkk/', title: 'KVKK aydınlatma metni', image: 'belge-inceleme',
    description: 'ecosysgreen kişisel verilerin korunması aydınlatma metni.',
    crumbs: [['/kvkk/', 'KVKK']],
    body: `<section class="band"><div class="wrap narrow prose">
<h1 style="font-size:clamp(30px,4vw,44px)">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
<h2>1. Veri sorumlusu</h2>
<p>${SITE.legalName ? esc(SITE.legalName) : 'ecosysgreen'}${SITE.address ? ', ' + esc(SITE.address) : ''}${SITE.email ? ', e-posta: ' + esc(SITE.email) : ''}. Bu metinde "ecosysgreen" olarak anılır.</p>
<h2>2. Hangi verileri işliyoruz?</h2>
<div class="tbl"><table><thead><tr><th>Kategori</th><th>Örnekler</th></tr></thead><tbody>
<tr><td>Kimlik ve iletişim</td><td>Yetkili kişinin adı soyadı, görevi, telefonu, e-postası; şahıs işletmelerinde T.C. kimlik numarası</td></tr>
<tr><td>İşletme bilgileri</td><td>Unvan, vergi kimlik numarası, faaliyet alanı, çalışan sayısı, ciro aralığı, il</td></tr>
<tr><td>Finansal bilgiler</td><td>Vergi/SGK borç durumu, mali tablolar, Findeks/KKB risk raporları, finansman ihtiyacı</td></tr>
<tr><td>Yüklenen belgeler</td><td>Vergi levhası, İşletme Değerlendirme Raporu, kapasite raporu, sertifikalar ve benzeri belgeler</td></tr>
<tr><td>Form verileri</td><td>Hazırlık kontrolü ve iletişim formlarında paylaştığınız ad soyad, kurum, iletişim bilgileri, yanıtlar ve mesajlar</td></tr>
</tbody></table></div>
<h2>3. Hangi amaçlarla ve hangi hukuki sebeple?</h2>
<p>Verileriniz; başvurunuzu almak, hangi hibe, teşvik ve finansman programlarına uygun olabileceğinizi değerlendirmek, size değerlendirme sonucunu iletmek ve talep ettiğiniz danışmanlık hizmeti için sizinle iletişime geçmek amacıyla işlenir. Hukuki sebep, KVKK m. 5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve m. 5/2-f (meşru menfaat) hükümleridir. Başvuru formunda verdiğiniz açık rıza kapsamında yüklediğiniz belgeler yapay zekâ destekli ön analizden geçirilir.</p>
<h2>4. Verileriniz kime ve nereye aktarılır?</h2>
<p>Başvuru verileri ve belgeler Google LLC'nin bulut hizmetlerinde (Google Drive, Google E-Tablolar, Gmail) saklanır ve ön analiz için Google'ın Gemini yapay zekâ hizmetine gönderilir. Bu hizmetlerin sunucuları yurt dışında bulunabilir. Verileriniz bunların dışında, yalnızca sizin talebiniz ve onayınızla, başvuru yapacağınız kurum veya kuruluşlarla paylaşılır.</p>
<h2>5. Ne kadar süre saklanır?</h2>
<p>Başvuru verileri ve belgeler, değerlendirme ve danışmanlık süreci boyunca ve sonrasında mevzuatın öngördüğü süre kadar saklanır, ardından silinir. Daha erken silinmesini istediğinizde bize başvurabilirsiniz.</p>
<h2>6. Haklarınız</h2>
<p>KVKK m. 11 uyarınca; verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı üçüncü kişileri öğrenme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Taleplerinizi ${SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> adresine veya ` : ''}<a href="/iletisim/">iletişim formuna</a> iletebilirsiniz; en geç 30 gün içinde yanıtlanır.</p>
</div></section>`,
  });

  // ================================================================ 404
  pages.push({
    path: '/404.html', title: 'Sayfa bulunamadı', noindex: true, description: 'Aradığınız sayfa bulunamadı.',
    body: `<section class="band"><div class="wrap narrow" style="text-align:center"><p class="kicker">404</p><h1>Aradığınız sayfayı bulamadık</h1><p class="lead" style="margin-inline:auto">Sayfa taşınmış veya kaldırılmış olabilir.</p><div class="btns" style="justify-content:center"><a class="btn btn-ink" href="/">Ana sayfa</a><a class="btn btn-line" href="/blog/">Blog</a>${apply()}</div></div></section>`,
  });

  return pages;
}
