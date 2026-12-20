(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const yuvarla = (n) => Math.round(n / 10) * 10;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hoverVar = matchMedia("(hover: hover)").matches;
  // Küçük alanlarda 640 px kopya (f/k/), büyük alanlarda srcset ile asıl görsel: telefonda bellek tasarrufu
  const kk = (ad) => `f/k/${ad}.webp`;
  const ss = (ad) => `src="${kk(ad)}" srcset="${kk(ad)} 640w, f/${ad}.webp 1000w"`;
  const kucukYol = (yol) => String(yol).replace(/^f\/(?!k\/)/, "f/k/");
  const kucukHarf = (s) => s.toLocaleLowerCase("tr-TR");
  const notMetni = (a) => a.map((n, i) => (i ? kucukHarf(n) : n)).join(", ");

  // ---------- VERİ ----------
  const OG = [
    { id: "cekirdek", ad: "Çekirdek", oneri: "Çekirdek olarak gönderilir. Demlemeden hemen önce öğüt; açılan paketi dört hafta içinde tüket." },
    { id: "turk", ad: "Türk kahvesi", oneri: "Pudra kıvamında öğütülür. Kişi başı 7 g kahve ve 70 ml soğuk su; kısık ateşte, köpürene kadar." },
    { id: "espresso", ad: "Espresso", oneri: "İnce öğütme. 18 g kahveden 25–30 saniyede 36 g espresso al." },
    { id: "moka", ad: "Moka", oneri: "Espresso'dan bir tık iri. Hazneyi kaynar suyla doldur, orta ateşte demle." },
    { id: "filtre", ad: "Filtre", oneri: "Orta öğütme, deniz tuzu kıvamı. 15 g kahve, 240 ml 94°C su, toplam üç dakika." },
    { id: "french", ad: "French press", oneri: "İri öğütme. 30 g kahve ve 450 ml 95°C su; dört dakika beklet, yavaşça bastır." },
  ];
  const ogBul = (id) => OG.find((o) => o.id === id);
  const KV = ["Açık", "Orta-açık", "Orta", "Orta-koyu", "Koyu"];
  const kvSev = (v) => Math.min(4, Math.floor(v / 20));
  const kvGrup = (v) => (kvSev(v) < 2 ? "acik" : kvSev(v) === 2 ? "orta" : "koyu");

  const KAHVE = [
    { id: "guji", ad: "Guji Hambela", kisa: "Guji", ulke: "Etiyopya", bolge: "Guji", islem: "Doğal", rakim: "2.000–2.200 m", varyete: "Yerel heirloom", kv: 18, pr: [5, 2, 4], notlar: ["Yaban mersini", "Yasemin", "Bergamot"], f: 620, img: "p7", hov: "p20", pos: "58% 50%", rz: "Yeni parti", nokta: [[5.8, 38.9]], acik: "Hambela'nın 2.100 metredeki bahçelerinden; kiraz halinde, yükseltilmiş yataklarda güneşte kurutuldu. Fincanda reçel kadar yoğun yaban mersini, ardından yasemin." },
    { id: "yirga", ad: "Yirgacheffe Konga", kisa: "Yirgacheffe", ulke: "Etiyopya", bolge: "Yirgacheffe", islem: "Yıkanmış", rakim: "1.900–2.100 m", varyete: "Kurume, Wolisho", kv: 26, pr: [5, 2, 3], notlar: ["Limon kabuğu", "Çiçek balı", "Beyaz çay"], f: 580, img: "p1", hov: "p12", nokta: [[6.2, 38.2]], acik: "Konga kooperatifinden yıkanmış bir Yirgacheffe. Çay kadar hafif gövde; limon kabuğu ve çiçek balıyla temiz bir bitiş." },
    { id: "kenya", ad: "Nyeri AA", kisa: "Nyeri", ulke: "Kenya", bolge: "Nyeri", islem: "Yıkanmış", rakim: "1.700–1.850 m", varyete: "SL28, SL34", kv: 36, pr: [5, 3, 3], notlar: ["Frenk üzümü", "Greyfurt", "Esmer şeker"], f: 640, img: "p4", hov: "p14", rz: "Sınırlı", nokta: [[-0.4, 36.9]], acik: "SL28 ve SL34 varyeteleri Nyeri'nin volkanik toprağında yetişiyor. Sulu ve parlak; frenk üzümü ve greyfurt, esmer şekerle kapanıyor." },
    { id: "huila", ad: "Huila Supremo", kisa: "Huila", ulke: "Kolombiya", bolge: "Huila", islem: "Yıkanmış", rakim: "1.500–1.800 m", varyete: "Caturra, Castillo", kv: 48, pr: [3, 3, 4], notlar: ["Kırmızı elma", "Karamel", "Sütlü çikolata"], f: 520, img: "p5", hov: "p21", nokta: [[2.5, -75.6]], acik: "Her güne uyan bir Huila. Kırmızı elma asiditesi, karamel ve sütlü çikolata; espresso'da da filtrede de dengeli." },
    { id: "cerrado", ad: "Cerrado Mineiro", kisa: "Cerrado", ulke: "Brezilya", bolge: "Cerrado", islem: "Doğal", rakim: "1.000–1.250 m", varyete: "Yellow Catuaí", kv: 54, pr: [2, 4, 4], notlar: ["Fındık", "Bitter çikolata", "Karamel"], f: 460, img: "p9", hov: "p19", nokta: [[-18.9, -46.9]], acik: "Cerrado platosunda doğal işlemle kurutulmuş Yellow Catuaí. Düşük asidite, fındık ve bitter çikolata; sütle çok iyi." },
    { id: "turk", ad: "Kavrum Türk Kahvesi", kisa: "Türk kahvesi", ulke: "Harman", bolge: "Brezilya, Kolombiya", islem: "Doğal ve yıkanmış", rakim: "1.100–1.700 m", varyete: "Mundo Novo, Castillo", kv: 58, pr: [2, 5, 3], notlar: ["Kavrulmuş fındık", "Kakao", "Bol köpük"], f: 380, img: "p2k", hov: "p15", rz: "Klasik", ogVar: "turk", nokta: [[-21.2, -47.4], [2.5, -75.6]], acik: "Brezilya ve Kolombiya'dan bir harman, Türk kahvesi için orta kavruldu ve pudra kıvamında öğütülür. Bol köpük, kavrulmuş fındık ve kakao." },
    { id: "no7", ad: "No.7 Espresso Harmanı", kisa: "No.7", ulke: "Harman", bolge: "Üç menşei", islem: "Doğal ve yıkanmış", rakim: "1.100–2.000 m", varyete: "Catuaí, Caturra, heirloom", kv: 70, pr: [2, 5, 4], notlar: ["Fındık ezmesi", "Kakao", "Vişne"], f: 480, img: "p8", hov: "p10", rz: "Çok satan", nokta: [[-18.9, -46.9], [2.5, -75.6], [5.8, 38.9]], acik: "Kavrum'un espresso harmanı: Brezilya gövdesi, Kolombiya tatlılığı ve Etiyopya'dan bir tutam vişne. Sütlü içeceklerde öne çıkar." },
    { id: "sumatra", ad: "Sumatra Gayo", kisa: "Gayo", ulke: "Endonezya", bolge: "Aceh, Gayo", islem: "Islak soyma", rakim: "1.300–1.600 m", varyete: "Tim Tim, Ateng", kv: 84, pr: [1, 5, 3], notlar: ["Sedir", "Baharat", "Bitter kakao"], f: 500, img: "p3", hov: "p18", nokta: [[4.6, 96.8]], acik: "Gayo dağlarında ıslak soyma yöntemiyle işlenir. Ağır gövde, sedir ve baharat; düşük asidite sevenler için." },
  ];
  const CAY = [
    { id: "rize", tur: "cay", ad: "Rize İlk Hasat", ulke: "Türkiye", bolge: "Rize, Çayeli", cesit: "Siyah çay", islem: "Siyah çay, ortodoks", rakim: "300–900 m", hasat: "Mayıs 2026", notlar: ["Kızıl renk", "Hafif buruk", "Kuru meyve"], f: 240, img: "p26", sicak: "Kaynar su", sure: "12–15 dk", miktar: "Bardak başına bir tatlı kaşığı", nokta: [[41.0, 40.5]], acik: "Çayeli'nin yamaçlarından mayısta toplanan ilk sürgünler. Kızıl, berrak, hafif buruk; ince belli bardağın klasiği." },
    { id: "oolong", tur: "cay", ad: "Alishan Oolong", ulke: "Tayvan", bolge: "Alishan", cesit: "Oolong", islem: "Yarı oksitlenmiş oolong", rakim: "1.200–1.600 m", hasat: "Bahar 2026", notlar: ["Süt", "Orkide", "Tereyağı"], f: 690, img: "p24", sicak: "90°C", sure: "3 dk", miktar: "5 g / 200 ml", nokta: [[23.5, 120.8]], acik: "Alishan'ın sisli bahçelerinden yarı oksitlenmiş oolong. Sütümsü yumuşaklık ve orkide kokusu; aynı yapraktan dört beş demleme." },
    { id: "beyaz", tur: "cay", ad: "Bai Mu Dan", ulke: "Çin", bolge: "Fujian, Fuding", cesit: "Beyaz çay", islem: "Beyaz çay", rakim: "600–900 m", hasat: "Nisan 2026", notlar: ["Kavun", "Saman", "Beyaz çiçek"], f: 560, img: "p25", sicak: "80°C", sure: "4 dk", miktar: "4 g / 250 ml", nokta: [[27.3, 120.2]], acik: "Fuding'den beyaz şakayık: tomurcuk ve ilk iki yaprak, güneşte kurutulur. Kavun, saman ve beyaz çiçek." },
    { id: "kis", tur: "cay", ad: "Kış Harmanı", ulke: "Türkiye", bolge: "Rize", cesit: "Siyah çay, elma, tarçın", islem: "Siyah çay, elma, tarçın, karanfil", rakim: "300–900 m", hasat: "Kasım 2026", notlar: ["Fırın elma", "Tarçın", "Karanfil"], f: 290, img: "p27", rz: "Sezonluk", sicak: "95°C", sure: "5 dk", miktar: "4 g / 250 ml", nokta: [[41.0, 40.5]], acik: "Rize siyah çayı, kurutulmuş elma, Seylan tarçını ve karanfil. Soğuk akşamlar için fırından yeni çıkmış elma tatlısı gibi." },
    { id: "chai", tur: "cay", ad: "Masala Chai", ulke: "Hindistan", bolge: "Assam", cesit: "Baharatlı siyah çay", islem: "Siyah çay, kakule, zencefil, karabiber", rakim: "50–150 m", hasat: "Yaz 2026", notlar: ["Kakule", "Zencefil", "Karabiber"], f: 320, img: "p28", sicak: "Sütle kaynat", sure: "5 dk", miktar: "Bir tatlı kaşığı / 200 ml süt", nokta: [[26.2, 92.9]], acik: "Assam siyah çayı, yeşil kakule, zencefil ve karabiber. Sütle birlikte kaynatıp balla tatlandırmanı öneririz." },
  ];
  const URUN = [...KAHVE, ...CAY];
  const bul = (id) => URUN.find((u) => u.id === id);
  const GR_KAHVE = [250, 500, 1000], GR_CAY = [50, 100, 250];
  const gramAd = (g) => (g >= 1000 ? g / 1000 + " kg" : g + " g");
  const fiyat = (u, g) => (u.tur === "cay" ? (g === 100 ? u.f : yuvarla(u.f * (g === 50 ? 0.56 : 2.3))) : g === 250 ? u.f : yuvarla(u.f * (g === 500 ? 1.85 : 3.4)));
  const varsayilanOg = (u) => u.ogVar || "cekirdek";

  // ---------- TARİH ----------
  const KAVURMA_GUN = [2, 5];
  const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function sonKavurma() {
    const n = new Date();
    for (let d = 0; d < 9; d++) { const c = new Date(n.getFullYear(), n.getMonth(), n.getDate() - d, 7, 0); if (KAVURMA_GUN.includes(c.getDay()) && c <= n) return c; }
    return n;
  }
  function sonrakiKavurma(bas = new Date()) {
    for (let d = 0; d < 9; d++) { const c = new Date(bas.getFullYear(), bas.getMonth(), bas.getDate() + d, 7, 0); if (KAVURMA_GUN.includes(c.getDay()) && c > bas) return c; }
    return bas;
  }
  const tarih = (d) => `${d.getDate()} ${AY[d.getMonth()]} ${GUN[d.getDay()]}`;
  const sk = sonrakiKavurma(), son = sonKavurma();
  $("#parti-not").textContent = `Son kavurma ${tarih(son)} · ${KAHVE.length} kahve`;

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.innerHTML = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  $$("[data-demo]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); bildir(`Demo: ${b.dataset.demo.toLocaleLowerCase("tr-TR")} bu tasarımda gösterilmiyor`); }));

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key);
    v ? (v.adet += k.adet || 1) : sepet.push({ ...k, adet: k.adet || 1 });
    sepetCiz();
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + ((s.liste || s.f) - s.f) * s.adet, 0);
    const say = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = say;
    $("#ck-baslik").textContent = `Sepet (${say})`;
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya ${tl(kalan)} kaldı` : `Kargo ücretsiz`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r"><img src="${kucukYol(s.img)}" alt="" decoding="async"></div><div><span class="ad">${s.ad}</span><small>${s.alt}</small>${s.icerik ? `<small>${s.icerik}</small>` : ""}<div class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></div></div><span>${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos"><p>Sepetin henüz boş.</p><a href="#kahveler" class="cizgi-link" data-sepet-kapat>Kahvelere bak</a></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `${ind > 0 ? `<div class="ind"><span>Kutu ve abonelik indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Ara toplam</span><span>${tl(top)}</span></div><p class="ck-not">Sonraki kavurma ${tarih(sk)}. Kargo ödeme adımında hesaplanır.</p><button class="btn koyu tam" id="odeme">Ödemeye geç</button>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    if (e.target.closest("[data-sepet-kapat]")) { sepetKapat(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { menuKapat(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); menuKapat(); };
  sepetCiz();

  // ---------- MOBİL MENÜ ----------
  const menuAc = () => { document.body.classList.add("menu-acik"); $("#mmenu").setAttribute("aria-hidden", "false"); $("#menu-btn").setAttribute("aria-expanded", "true"); };
  function menuKapat() { document.body.classList.remove("menu-acik"); $("#mmenu").setAttribute("aria-hidden", "true"); $("#menu-btn").setAttribute("aria-expanded", "false"); }
  $("#menu-btn").onclick = () => (document.body.classList.contains("menu-acik") ? menuKapat() : menuAc());
  $$("#mmenu a").forEach((a) => a.addEventListener("click", menuKapat));
  $("#mm-kapat").onclick = menuKapat;

  // ---------- ÜRÜN KARTLARI ----------
  const kvIsaret = (v) => `<span class="kv" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<i class="${i <= kvSev(v) ? "on" : ""}"></i>`).join("")}</span>`;
  // Izgara: telefonda 2, tablette 3, masaüstünde 4 sütun. Raf: telefonda 66vw, masaüstünde en çok 340 px.
  const IZGARA_SIZES = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw", RAF_SIZES = "(max-width:820px) 66vw, 340px";
  const kartHTML = (u, i, sizes = IZGARA_SIZES) => {
    const cay = u.tur === "cay", g = cay ? 100 : 250;
    return `
    <article class="urun" data-id="${u.id}" data-g="${cay ? "cay" : kvGrup(u.kv)}">
      <div class="u-foto rv-img" style="--d:${(i % 4) * 90}ms">
        <img class="a" ${ss(u.img)} sizes="${sizes}" alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${u.pos || "50% 50%"}">
        ${u.hov && hoverVar ? `<img class="b" ${ss(u.hov)} sizes="${sizes}" alt="" loading="lazy" decoding="async">` : ""}
        ${u.rz ? `<span class="u-etiket">${u.rz}</span>` : ""}
        <button class="u-ekle" data-hizli>Sepete ekle · ${gramAd(g)}</button>
        <button class="u-arti" data-hizli aria-label="${u.ad} ${gramAd(g)} sepete ekle">+</button>
      </div>
      <div class="u-bilgi">
        <div class="u-sat"><h3>${u.ad}</h3><span>${tl(u.f)}</span></div>
        <p class="u-not">${notMetni(u.notlar)}</p>
        ${cay ? `<p class="u-demle">${u.ulke} · ${u.sicak} · ${u.sure} · 100 g</p>` : `<div class="u-kv">${kvIsaret(u.kv)}<span>${KV[kvSev(u.kv)]}<span class="kv-ek"> kavrum · ${u.ulke}</span></span></div>`}
      </div>
    </article>`;
  };
  $("#izgara").innerHTML = KAHVE.map((u, i) => kartHTML(u, i)).join("");
  $("#raf").innerHTML = CAY.map((u, i) => kartHTML(u, i, RAF_SIZES)).join("");

  function hizliEkle(u) {
    const cay = u.tur === "cay", g = cay ? 100 : 250, og = ogBul(varsayilanOg(u));
    sepeteEkle({ key: cay ? `${u.id}-${g}` : `${u.id}-${g}-${og.id}`, ad: u.ad, alt: cay ? `${gramAd(g)} · Dökme yaprak` : `${gramAd(g)} · ${og.ad}`, f: fiyat(u, g), img: `f/${u.img}.webp` });
    bildir(`${u.ad} sepete eklendi · ${gramAd(g)}${cay ? "" : " · " + og.ad}`);
  }
  let surukledi = false;
  function kartTik(e) {
    const kart = e.target.closest(".urun"); if (!kart || surukledi) return;
    const u = bul(kart.dataset.id);
    if (e.target.closest("[data-hizli]")) { hizliEkle(u); return; }
    penAc(u);
  }
  $("#izgara").addEventListener("click", kartTik);
  $("#raf").addEventListener("click", kartTik);

  // süzgeç
  $("#filtre").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]"); if (!b || b.classList.contains("on")) return;
    $$("#filtre button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
    const f = b.dataset.f; let k = 0;
    $$("#izgara .urun").forEach((el) => {
      const on = f === "tumu" || el.dataset.g === f;
      el.classList.toggle("gizli", !on);
      el.classList.remove("gel");
      if (on) { void el.offsetWidth; el.style.animationDelay = k++ * 60 + "ms"; el.classList.add("gel"); $(".rv-img", el).classList.add("gor"); }
    });
  });

  // ---------- HARİTA ----------
  const HARITA = ["000001ffff87ffff00020001e00ff801c000", "000003fff0007fff0000000701ffff03e000", "00f803ffe7f03fff000000063ffffffffe01", "03fffffffffc3ffc00000047ffffffffffff", "07fffffffffc3fc3e00000ffffffffffffff", "03fffffffdfc3f01c00007ffffffffffffff", "07fffffff0183e0000000ffffffffffffffc", "01f0ffffe07e000002007fffffffffffefc0", "01803ffffc7f00000710ffffffffffff0380", "00001fffffff80000fbfffffffffffff0380", "00000fffffffc0000bffffffffffffffc200", "000007ffffff800003ffffffffffffff4000", "000003ffffff000001ffffffffffffff4000", "000003fffff800000ffff1effffffffec000", "000003fffff000000f87fff7fffffff08000", "000003ffffc000000f02fff7ffffffb18000", "000001ffffc0000007f89fffffffffb38000", "000000ffffc0000007f803ffffffff0e0000", "0000007fff0000000fffffffffffff800000", "0000003fe30000001fffffffffffff800000", "0000003fc10000003fffffffffffff000000", "00000017800000007fffffff1ffffe800000", "00000003c9c000007fffffff0ffff8000000", "00000003f83800007ffffffe07c7e0800000", "00000000fc0000007fffff7c0783f0800000", "000000001e0000007ffffff00701f0c00000", "00000000063c00007ffffff8030170c00000", "0000000003ff80003ffffff0038120600000", "00000000007fc0001ffffff0008183600000", "00000000007ff000001fffe00003c7000000", "0000000000fff800000fffc00001dec00000", "0000000001fffc00001fff800000ce8f0000", "0000000000ffff80000fff000000ee87c000", "0000000001ffffc00007ff0000007801e000", "0000000000ffffc00007ff0000000c01f000", "00000000007fffc00007ff00000000040000", "00000000007fff800007ff300000003ec000", "00000000003fff80000fff700000007fe000", "00000000000fff800007fe70000000ffe000", "00000000000fff000007fc70000007fff000", "00000000001ffe000003fc60000007fff800", "00000000001ff8000003fc00000007fffc00", "00000000001ff8000003f800000007fffc00", "00000000001ff0000001f000000003fff800", "00000000001fe0000001e000000003c3f800", "00000000003f80000000000000000001f000", "00000000003f80000000000000000000e006", "00000000003c00000000000000000000300e", "00000000003e000000000000000000002018", "00000000003c000000000000000000000038", "00000000003c000000000000000000000000", "000000000038000000000000000000000000", "00000000003c000000000000000000000000"];
  let haritaYol = "";
  const haritaPath = () => {
    if (haritaYol) return haritaYol;
    HARITA.forEach((row, y) => {
      const bits = row.split("").map((h) => parseInt(h, 16).toString(2).padStart(4, "0")).join("");
      for (let x = 0; x < 144; x++) if (bits[x] === "1") haritaYol += `M${x * 5 + 2.5} ${y * 5 + 2.5}h0`;
    });
    return haritaYol;
  };
  const proj = (lat, lon) => [((lon + 180) / 2.5) * 5, ((77.5 - lat) / 2.5) * 5];
  const IST = [41.01, 28.98];
  function mesafe([la1, lo1], [la2, lo2]) { const r = Math.PI / 180, a = Math.sin(((la2 - la1) * r) / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(a)); }
  function haritaSVG(u) {
    const ist = proj(...IST), pins = u.nokta.map((n) => proj(...n));
    let h = `<svg class="harita" viewBox="0 30 720 222" role="img" aria-label="${u.bolge}, ${u.ulke} menşei haritası"><path class="kara" d="${haritaPath()}"/>`;
    pins.forEach(([x, y]) => {
      if (Math.hypot(x - ist[0], y - ist[1]) < 8) return;
      const mx = (x + ist[0]) / 2, my = Math.max(40, Math.min(y, ist[1]) - Math.max(18, Math.abs(x - ist[0]) * 0.3));
      const l = Math.round(Math.hypot(x - ist[0], y - ist[1]) * 1.35 + 20);
      h += `<path class="yay" style="--l:${l}" d="M${ist[0].toFixed(1)} ${ist[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
    });
    const solda = pins.some(([x]) => x > ist[0] + 2);
    h += `<circle class="ist" cx="${ist[0]}" cy="${ist[1]}" r="4.5"/><text class="h-yazi" x="${ist[0] + (solda ? -10 : 10)}" y="${ist[1] - 11}" text-anchor="${solda ? "end" : "start"}">İstanbul</text>`;
    pins.forEach(([x, y]) => (h += `<circle class="pin-hale" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/><circle class="pin" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"/>`));
    if (pins.length === 1) { const [x, y] = pins[0], sag = x < 600; h += `<text class="h-yazi gri" x="${(x + (sag ? 16 : -16)).toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="${sag ? "start" : "end"}">${u.bolge}</text>`; }
    return h + `</svg>`;
  }

  // ---------- ÜRÜN PENCERESİ ----------
  let pen = null, sonOdak = null;
  function penAc(u, o = {}) {
    const cay = u.tur === "cay";
    sonOdak = document.activeElement;
    pen = { u, g: o.g || (cay ? 100 : 250), og: o.og || varsayilanOg(u), adet: 1, foto: u.img };
    penCiz();
    menuKapat();
    document.body.classList.add("pen-acik");
    const p = $("#urun-pen"); p.setAttribute("aria-hidden", "false"); p.scrollTop = 0;
    const b = $(".up-bilgi", p); if (b) b.scrollTop = 0;
    setTimeout(() => p.focus({ preventScroll: true }), 80);
  }
  function penKapat() {
    if (!document.body.classList.contains("pen-acik")) return;
    document.body.classList.remove("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "true");
    if (sonOdak && sonOdak.focus) sonOdak.focus({ preventScroll: true });
  }
  const demleMetni = () => {
    const u = pen.u;
    if (u.tur === "cay") return `${u.sicak === "Sütle kaynat" ? "Sütle birlikte kaynat" : u.sicak + " ile"}, ${u.sure} demle. Ölçü: ${kucukHarf(u.miktar)}.`;
    return ogBul(pen.og).oneri;
  };
  const prSatir = (ad, v, uc) => `<div class="pr"><span>${ad}</span><span class="kv" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= v ? "on" : ""}"></i>`).join("")}</span><small>${uc[v > 3 ? 1 : v < 3 ? 0 : 2]}</small></div>`;
  function penCiz() {
    const u = pen.u, cay = u.tur === "cay", G = cay ? GR_CAY : GR_KAHVE, f = fiyat(u, pen.g);
    const km = Math.round(mesafe(u.nokta[0], IST) / 50) * 50;
    const veri = cay
      ? [["Bölge", `${u.bolge}, ${u.ulke}`], ["Tür", u.islem], ["Rakım", u.rakim], ["Hasat", u.hasat], ["Demleme", `${u.sicak} · ${u.sure}`], ["Mesafe", `${km.toLocaleString("tr-TR")} km`]]
      : [["Bölge", `${u.bolge}${u.ulke !== "Harman" ? ", " + u.ulke : ""}`], ["Rakım", u.rakim], ["İşlem", u.islem], ["Varyete", u.varyete], ["Hasat", "2025/26"], ["Kavurma", `${kvIsaret(u.kv)} ${KV[kvSev(u.kv)]}`]];
    const fotolar = u.hov ? [u.img, u.hov] : [u.img];
    $("#urun-pen").innerHTML = `
      <button class="up-kapat" data-kapat aria-label="Ürün penceresini kapat">Kapat</button>
      <div class="up-gorsel">
        <img id="up-img" src="f/${pen.foto}.webp" alt="${u.ad}" style="object-position:${u.pos || "50% 50%"}">
        ${fotolar.length > 1 ? `<div class="up-kucuk">${fotolar.map((x) => `<button data-foto="${x}" class="${x === pen.foto ? "on" : ""}" aria-label="Fotoğrafı göster"><img src="${kk(x)}" alt=""></button>`).join("")}</div>` : ""}
      </div>
      <div class="up-bilgi">
        <span class="up-yer">${cay ? u.ulke + " · " + u.cesit : u.ulke !== "Harman" ? u.ulke + " · " + u.islem : "Harman · " + u.bolge}</span>
        <h3>${u.ad}</h3>
        <p class="up-not">${notMetni(u.notlar)}</p>
        <p class="up-fiyat"><span id="up-fiyat">${tl(f)}</span><small id="up-gram">/ ${gramAd(pen.g)}</small></p>
        <div class="up-grup"><span class="k-etiket">Ağırlık</span><div class="seg">${G.map((g) => `<button data-g="${g}" class="${g === pen.g ? "on" : ""}">${gramAd(g)}<small>${tl(fiyat(u, g))}</small></button>`).join("")}</div></div>
        ${cay ? "" : `<div class="up-grup"><span class="k-etiket">Öğütme</span><div class="cipler">${OG.map((o) => `<button data-og="${o.id}" class="${o.id === pen.og ? "on" : ""}">${o.ad}</button>`).join("")}</div></div>`}
        <div class="up-eylem"><div class="adet"><button data-adet="-1" aria-label="Azalt">−</button><span id="up-adet">1</span><button data-adet="1" aria-label="Arttır">+</button></div><button class="btn koyu" data-pekle>Sepete ekle · <span id="up-top">${tl(f)}</span></button></div>
        <p class="up-kargo">${cay ? "Stoktan bir iş gününde kargoda" : `Sonraki kavurma ${tarih(sk)}, aynı gün kargoda`} · 750 TL üzeri ücretsiz kargo</p>
        <p class="up-acik">${u.acik}</p>
        <div class="up-mensei"><span class="k-etiket">Menşei${u.nokta.length > 1 ? ` · ${u.nokta.length} bölge` : ` · İstanbul'a ${km.toLocaleString("tr-TR")} km`}</span>${haritaSVG(u)}<dl class="mk-veri">${veri.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
        ${cay ? "" : `<div class="up-profil"><span class="k-etiket">Fincanda</span>${prSatir("Asidite", u.pr[0], ["Yumuşak", "Canlı", "Dengeli"])}${prSatir("Gövde", u.pr[1], ["Hafif", "Dolgun", "Orta"])}${prSatir("Tatlılık", u.pr[2], ["Kuru", "Belirgin", "Orta"])}</div>`}
        <details open><summary>Demleme önerisi</summary><p id="up-demle">${demleMetni()}</p></details>
        <details><summary>Kargo ve tazelik</summary><p>${cay ? "Çaylar ışık ve nem almayan kilitli kraft pakette, stoktan bir iş gününde kargoya verilir." : `Siparişin ${tarih(sk)} sabahı kavrulur ve aynı gün kargoya verilir. Paketin üzerinde parti numarası ve kavurma tarihi yazar.`} 750 TL üzeri kargo ücretsiz, 14 gün içinde ücretsiz iade.</p></details>
      </div>`;
  }
  function penGuncelle() {
    const u = pen.u, f = fiyat(u, pen.g);
    $("#up-fiyat").textContent = tl(f); $("#up-gram").textContent = "/ " + gramAd(pen.g);
    $("#up-adet").textContent = pen.adet; $("#up-top").textContent = tl(f * pen.adet);
    $$("#urun-pen [data-g]").forEach((b) => b.classList.toggle("on", +b.dataset.g === pen.g));
    $$("#urun-pen [data-og]").forEach((b) => b.classList.toggle("on", b.dataset.og === pen.og));
    $("#up-demle").textContent = demleMetni();
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const ft = e.target.closest("[data-foto]");
    if (ft) { pen.foto = ft.dataset.foto; const im = $("#up-img"); im.src = `f/${pen.foto}.webp`; im.style.objectPosition = pen.foto === pen.u.img ? pen.u.pos || "50% 50%" : "50% 50%"; $$("#urun-pen [data-foto]").forEach((b) => b.classList.toggle("on", b === ft)); return; }
    const g = e.target.closest("[data-g]"); if (g) { pen.g = +g.dataset.g; penGuncelle(); return; }
    const og = e.target.closest("[data-og]"); if (og) { pen.og = og.dataset.og; penGuncelle(); return; }
    const a = e.target.closest("[data-adet]"); if (a) { pen.adet = Math.max(1, Math.min(20, pen.adet + +a.dataset.adet)); penGuncelle(); return; }
    if (e.target.closest("[data-pekle]")) {
      const u = pen.u, cay = u.tur === "cay", f = fiyat(u, pen.g), o = ogBul(pen.og);
      sepeteEkle({ key: cay ? `${u.id}-${pen.g}` : `${u.id}-${pen.g}-${pen.og}`, ad: u.ad, alt: cay ? `${gramAd(pen.g)} · Dökme yaprak` : `${gramAd(pen.g)} · ${o.ad}`, f, img: `f/${u.img}.webp`, adet: pen.adet });
      penKapat(); setTimeout(sepetAc, 260);
    }
  });
  $$("[data-ac]").forEach((b) => b.addEventListener("click", () => penAc(bul(b.dataset.ac))));

  // ---------- KAVRUM KUTUSU ----------
  const kutu = [];
  let abone = 0, kutuOg = "cekirdek", yeniYuva = -1;
  $("#ks-liste").innerHTML = KAHVE.map((u) => `<div class="ks" data-id="${u.id}"><span class="ks-f"><img src="${kk(u.img)}" alt="" loading="lazy" decoding="async" style="object-position:${u.pos || "50% 50%"}"></span><span class="ks-m"><b>${u.ad}</b><small><span class="ks-ulke">${u.ulke} · </span>${KV[kvSev(u.kv)]} kavrum</small></span><span class="ks-fi">${tl(u.f)}</span><div class="adet sifir"><button data-k="-1" aria-label="${u.ad} paketini çıkar">−</button><span>0</span><button data-k="1" aria-label="${u.ad} paketini kutuya ekle">+</button></div></div>`).join("");
  $("#kutu-ogutme").innerHTML = OG.map((o) => `<button data-og="${o.id}" class="${o.id === kutuOg ? "on" : ""}">${o.ad}</button>`).join("");
  function kutuHesap() {
    const n = kutu.length, ara = kutu.reduce((t, id) => t + bul(id).f, 0);
    const oran = n >= 4 ? 0.15 : n === 3 ? 0.1 : 0, kInd = ara * oran, aInd = abone ? (ara - kInd) * 0.1 : 0;
    return { n, ara, oran, kInd, aInd, top: ara - kInd - aInd };
  }
  function yuvaCiz() {
    $("#yuvalar").innerHTML = [0, 1, 2, 3].map((i) => {
      const id = kutu[i];
      if (!id) return `<div class="yuva"><span class="bos"><b>${i + 1}</b>Paket seç</span></div>`;
      const u = bul(id);
      return `<figure class="yuva${i === yeniYuva ? " yeni" : ""}"><img src="${kk(u.img)}" alt="${u.ad}" style="object-position:${u.pos || "50% 50%"}"><button class="cikar" data-cikar="${i}" aria-label="${u.ad} paketini kutudan çıkar">×</button></figure>`;
    }).join("");
    yeniYuva = -1;
    sahneCiz();
  }
  let sahneSrc = "w1";
  function sahneCiz() {
    const n = kutu.length, u = n ? bul(kutu[n - 1]) : null, src = u ? u.img : "w1";
    $("#k-yazi").innerHTML = u ? `<b>${u.ad}</b><span>${n} / 4 paket</span>` : `<b>Kavrum kutusu</b><span>4 × 250 g</span>`;
    if (src === sahneSrc) return;
    sahneSrc = src;
    const [a, b] = $$("#k-sahne img"), on = a.classList.contains("on") ? a : b, off = on === a ? b : a;
    off.onload = () => { off.classList.add("on"); on.classList.remove("on"); off.onload = null; };
    off.style.objectPosition = u ? u.pos || "50% 50%" : "100% 50%";
    off.alt = u ? u.ad : "";
    off.src = `f/${src}.webp`;
    if (off.complete && off.naturalWidth) off.onload();
  }
  function kutuOzet() {
    const h = kutuHesap(), n = h.n;
    const sayac = {}; kutu.forEach((id) => (sayac[id] = (sayac[id] || 0) + 1));
    $$("#ks-liste .ks").forEach((r) => {
      const c = sayac[r.dataset.id] || 0, ad = $(".adet", r);
      ad.classList.toggle("sifir", !c); $("span", ad).textContent = c;
      $('[data-k="1"]', ad).disabled = n >= 4;
    });
    const mesaj = n === 0 ? "Üç pakette %10, dört pakette %15 indirim." : n < 3 ? `%10 indirim için ${3 - n} paket daha.` : n === 3 ? "%10 indirim uygulandı. Bir paket daha eklersen %15." : "%15 indirim uygulandı. Kutun hazır.";
    $("#kademe").innerHTML = `<div class="kd-bar"><i style="width:${(n / 4) * 100}%"></i><b style="left:75%"></b></div><div class="kd-et"><span class="${n >= 3 ? "on" : ""}" style="left:75%">3 paket · %10</span><span class="${n >= 4 ? "on" : ""}" style="left:100%">4 paket · %15</span></div><p class="kd-mesaj">${mesaj}</p>`;
    $("#kutu-ozet").innerHTML = n
      ? `<div><span>${n} × 250 g</span><span>${tl(h.ara)}</span></div>
         ${h.kInd ? `<div class="ind"><span>Kutu indirimi %${Math.round(h.oran * 100)}</span><span>−${tl(h.kInd)}</span></div>` : ""}
         ${h.aInd ? `<div class="ind"><span>Abonelik indirimi %10</span><span>−${tl(h.aInd)}</span></div>` : ""}
         <div class="t"><span>${abone ? "Teslimat başına" : "Toplam"}</span><span>${h.kInd || h.aInd ? `<s>${tl(h.ara)}</s>` : ""}${tl(h.top)}</span></div>`
      : `<p class="ko-bos">Kutun boş. Listeden paket seçerek başla.</p>`;
    const btn = $("#kutu-ekle");
    btn.disabled = n < 3;
    btn.textContent = n < 3 ? `${3 - n} paket daha seç` : `${abone ? "Aboneliği başlat" : "Kutuyu sepete ekle"} · ${tl(h.top)}`;
  }
  function takvimCiz() {
    const ilk = sonrakiKavurma(new Date(Date.now() + 12 * 36e5));
    $("#takvim").textContent = abone
      ? `İlk kutu ${tarih(ilk)} kargoda, sonra her ${abone / 7} haftada bir ${GUN[ilk.getDay()]}. İstediğin zaman durdurabilirsin.`
      : `Kavrulduğu gün kargoda: ${tarih(ilk)}.`;
  }
  function kutuEkle(id) {
    if (kutu.length >= 4) { bildir("Kutu dolu, en fazla dört paket"); return; }
    kutu.push(id); yeniYuva = kutu.length - 1;
    yuvaCiz(); kutuOzet();
  }
  function kutuCikar(i) { kutu.splice(i, 1); yuvaCiz(); kutuOzet(); }
  $("#ks-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"), r = e.target.closest(".ks"); if (!b || !r) return;
    if (+b.dataset.k > 0) kutuEkle(r.dataset.id);
    else { const i = kutu.lastIndexOf(r.dataset.id); if (i > -1) kutuCikar(i); }
  });
  $("#yuvalar").addEventListener("click", (e) => { const b = e.target.closest("[data-cikar]"); if (b) kutuCikar(+b.dataset.cikar); });
  $("#seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    abone = +b.dataset.s;
    $$("#seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
    takvimCiz(); kutuOzet();
  });
  $("#kutu-ogutme").addEventListener("click", (e) => {
    const b = e.target.closest("[data-og]"); if (!b) return;
    kutuOg = b.dataset.og; $$("#kutu-ogutme button").forEach((x) => x.classList.toggle("on", x === b));
  });
  $("#kutu-ekle").onclick = () => {
    const h = kutuHesap(); if (h.n < 3) return;
    const o = ogBul(kutuOg), sayac = {};
    kutu.forEach((id) => (sayac[id] = (sayac[id] || 0) + 1));
    const icerik = Object.entries(sayac).map(([id, c]) => `${c > 1 ? c + "× " : ""}${bul(id).kisa}`).join(", ");
    sepeteEkle({ key: "kutu-" + Date.now(), ad: `Kavrum kutusu · ${h.n} × 250 g`, alt: `${abone ? `Her ${abone / 7} haftada bir` : "Tek seferlik"} · ${o.ad}`, icerik, f: h.top, liste: h.ara, img: `f/${bul(kutu[0]).img}.webp` });
    kutu.length = 0; yuvaCiz(); kutuOzet();
    setTimeout(sepetAc, 300);
  };
  yuvaCiz(); kutuOzet(); takvimCiz();

  // ---------- ÇAY RAFI ----------
  const raf = $("#raf"), cubuk = $("#raf-cubuk");
  const adim = () => { const k = $(".urun", raf); return k ? k.offsetWidth + 12 : 300; };
  function cubukCiz() {
    const sw = raf.scrollWidth, cw = raf.clientWidth;
    cubuk.style.width = Math.min(100, (cw / sw) * 100) + "%";
    cubuk.style.transform = `translateX(${(raf.scrollLeft / cw) * 100}%)`;
  }
  raf.addEventListener("scroll", cubukCiz, { passive: true });
  addEventListener("resize", cubukCiz);
  cubukCiz();
  $("#raf-geri").onclick = () => raf.scrollBy({ left: -adim(), behavior: "smooth" });
  $("#raf-ileri").onclick = () => raf.scrollBy({ left: adim(), behavior: "smooth" });
  let sx = 0, sl = 0, basili = false;
  raf.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; basili = true; surukledi = false; sx = e.clientX; sl = raf.scrollLeft; });
  addEventListener("pointermove", (e) => {
    if (!basili) return;
    const dx = e.clientX - sx;
    if (!surukledi && Math.abs(dx) > 6) { surukledi = true; raf.classList.add("surukle"); }
    if (surukledi) raf.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => {
    if (!basili) return; basili = false;
    if (surukledi) { raf.classList.remove("surukle"); setTimeout(() => (surukledi = false), 0); }
  });

  // ---------- BÜLTEN ----------
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); bildir("Teşekkürler, bir sonraki kavurmada haber vereceğiz"); });

  // ---------- GÖRÜNME + PARALAKS ----------
  const hedefler = $$(".rv-img, .yukari");
  if ("IntersectionObserver" in window && !azHareket) {
    // kırpılmış öğe kesişim vermez; görünürlüğü ebeveynden ölç
    const hedefMap = new Map();
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { hedefMap.get(en.target).classList.add("gor"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    hedefler.forEach((el) => { const g = el.classList.contains("rv-img") ? el.parentElement : el; hedefMap.set(g, el); io.observe(g); });
  } else hedefler.forEach((el) => el.classList.add("gor"));

  const mBolum = $("#mensei"), mImg = $("#m-img");
  if (!azHareket) {
    let bekliyor = false;
    const paralaks = () => {
      bekliyor = false;
      const r = mBolum.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const t = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      mImg.style.setProperty("--py", (Math.max(-1, Math.min(1, t)) * -36).toFixed(1) + "px");
    };
    addEventListener("scroll", () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(paralaks); } }, { passive: true });
    paralaks();
  }

  // ---------- DEV YAZI ----------
  const dev = $("#alt-dev"), devSpan = $("span", dev);
  const devSigdir = () => { dev.style.fontSize = "100px"; const w = devSpan.getBoundingClientRect().width; if (w) dev.style.fontSize = (100 * dev.clientWidth / w).toFixed(2) + "px"; };
  devSigdir();
  if (document.fonts) document.fonts.ready.then(devSigdir);
  let devT; addEventListener("resize", () => { clearTimeout(devT); devT = setTimeout(devSigdir, 120); });

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
    else if (document.body.classList.contains("menu-acik")) menuKapat();
  });
})();
