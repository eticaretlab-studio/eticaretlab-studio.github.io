(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const yuvarla = (n) => Math.round(n / 10) * 10;
  const iki = (n) => String(n).padStart(2, "0");
  const mobil = () => innerWidth <= 820;
  const inceIsaret = matchMedia("(hover: hover) and (pointer: fine)");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const buyukHarf = (s) => s.toLocaleUpperCase("tr-TR");
  // Küçük alanlarda 640 px kopya (f/k/), büyük alanlarda srcset ile asıl görsel: telefonda bellek tasarrufu
  const kk = (ad) => `f/k/${ad}.webp`;
  const ss = (ad) => `src="${kk(ad)}" srcset="${kk(ad)} 640w, f/${ad}.webp 1000w"`;
  const kucukYol = (yol) => String(yol).replace(/^f\/(?!k\/)/, "f/k/");

  // ---------- İKONLAR ----------
  const IK = {
    turk: '<path d="M12 17h20"/><path d="M14.5 17l1.8 4-3 14.5a4 4 0 0 0 3.9 4.5h9.6a4 4 0 0 0 3.9-4.5l-3-14.5 1.8-4"/><path d="M31.5 23l12-6"/><path d="M20 12c1.6-1.4 1.6-3 0-4.6M25 12c1.6-1.4 1.6-3 0-4.6"/>',
    espresso: '<path d="M7 12h26"/><path d="M10 12v3.5a10 6 0 0 0 20 0V12"/><path d="M30 15l13 4"/><path d="M17 23v3M23 23v3"/><path d="M11 30h18v4a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z"/><path d="M29 32h1.5a3 3 0 0 1 0 6H28"/>',
    moka: '<path d="M21 5.5h6"/><path d="M14 9h20l-2.4 13H16.4z"/><path d="M16.4 22h15.2l3.4 19H13z"/><path d="M34 9l4-2.5"/><path d="M33.5 12c6 .4 6 9-.8 9.5"/>',
    v60: '<path d="M8 11h32l-10 17H18z"/><path d="M13 30h22"/><path d="M15 33h18l2 9H13z"/><path d="M39.5 13c5 1 5 8.5-.5 9.5"/>',
    french: '<path d="M11 13h22"/><path d="M13 13v25a2.5 2.5 0 0 0 2.5 2.5h13A2.5 2.5 0 0 0 31 38V13"/><path d="M22 13V5M18.5 5h7"/><path d="M13 21h18"/><path d="M31 17h4a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-4"/>',
    cekirdek: '<path d="M24 6c9.5 0 14.5 8.5 14.5 18S33.5 42 24 42 9.5 33.5 9.5 24 14.5 6 24 6z"/><path d="M25.5 8c-6.5 6.5 6 10.5 0 16s6.5 10-1 16"/>',
    termo: '<path d="M20 30V9a4 4 0 0 1 8 0v21a7 7 0 1 1-8 0z"/><path d="M24 18v15"/>',
    saat: '<circle cx="24" cy="25" r="15"/><path d="M24 17v8l5 4"/><path d="M20 5h8"/>',
  };
  const ikon = (id, cls = "") => `<svg class="ik ${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[id]}</svg>`;
  const CEKIRDEK_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="16" rx="10.5" ry="14" transform="rotate(28 16 16)" fill="currentColor"/><path d="M20.5 4.6c-6 4.4 1.8 8.6-4 12.2-5.6 3.4 1.4 7.4-4.2 11" fill="none" style="stroke:var(--zemin-c,#1B120D)" stroke-width="2.2" stroke-linecap="round"/></svg>';

  // ---------- VERİ ----------
  const EKSEN = ["Meyvemsi", "Çikolata", "Fındık", "Çiçeksi", "Gövde", "Asidite"];
  const OG = [
    { id: "turk", ad: "Türk kahvesi", kisa: "Türk", boy: "~0,1 mm", tanim: "Pudra", su: "Soğuk su, kısık ateş", sure: "3–4 dk", oran: "1:10 · 7 g / 70 ml", s: 6.6, foto: "p15", olcek: 3, not: "Un kıvamında öğütülür. Telve fincanın dibinde kalır, o meşhur köpük de bu incelikten gelir." },
    { id: "espresso", ad: "Espresso", kisa: "Espresso", boy: "~0,25 mm", tanim: "İnce", su: "93°C", sure: "25–30 sn", oran: "1:2 · 18 g → 36 g", s: 9, foto: "p10", olcek: 22, not: "Basınç altında hızlı demlenir. İnce öğütme suya direnç gösterir; crema bu dirençten doğar." },
    { id: "moka", ad: "Moka", kisa: "Moka", boy: "~0,4 mm", tanim: "İnce-orta", su: "Kaynar su, orta ateş", sure: "4–5 dk", oran: "1:7 · 15 g / 100 ml", s: 11.5, foto: "p19", olcek: 38, not: "Espresso'dan bir tık iri. Süzgecin tıkanmasını önler, ocak üstünde yoğun bir gövde verir." },
    { id: "v60", ad: "V60 / Filtre", kisa: "V60", boy: "~0,7 mm", tanim: "Orta", su: "94°C", sure: "2:30–3:00 dk", oran: "1:16 · 15 g / 240 ml", s: 15, foto: "p20", olcek: 56, not: "Deniz tuzu kıvamı. Su yatağın içinden eşit akar; meyvemsi ve çiçeksi notalar berrak çıkar." },
    { id: "french", ad: "French press", kisa: "French press", boy: "~1,1 mm", tanim: "İri", su: "95°C", sure: "4 dk", oran: "1:15 · 30 g / 450 ml", s: 21, foto: "p18", olcek: 77, not: "İri ve düzensiz taneler metal süzgeçten geçmez. Daldırma demleme dolgun, yağlı bir gövde verir." },
    { id: "cekirdek", ad: "Çekirdek", kisa: "Çekirdek", boy: "Bütün çekirdek", tanim: "Bütün", su: "Kendi değirmenin", sure: "Öğüttüğün an", oran: "Açılınca 4 hafta taze", s: 30, foto: "p9", olcek: 96, not: "Aroma çekirdek kırıldığı anda uçmaya başlar. Evde değirmenin varsa en taze fincan böyle demlenir." },
  ];
  const ogBul = (id) => OG.find((o) => o.id === id);

  const KAHVE = [
    { id: "guji", ad: "Guji Hambela", kisa: "Guji", ulke: "Etiyopya", bolge: "Guji", islem: "Doğal", rakim: "2.000–2.200 m", varyete: "Yerel heirloom", kv: 18, p: [9, 2, 2, 8, 4, 8], notlar: ["Yaban mersini", "Yasemin", "Bergamot"], f: 620, img: "p7", hov: "p20", pos: "60% 50%", renk: "#C8553D", rz: "Yeni parti", nokta: [[5.8, 38.9]], acik: "Hambela'nın yüksek bahçelerinden; kiraz halinde güneşte kurutuldu. Fincanda reçel kadar yoğun yaban mersini, ardından yasemin." },
    { id: "yirga", ad: "Yirgacheffe Konga", kisa: "Yirgacheffe", ulke: "Etiyopya", bolge: "Yirgacheffe", islem: "Yıkanmış", rakim: "1.900–2.100 m", varyete: "Kurume, Wolisho", kv: 26, p: [7, 2, 2, 9, 3, 9], notlar: ["Limon kabuğu", "Çiçek balı", "Beyaz çay"], f: 580, img: "p1", hov: "p16", renk: "#E09F3E", nokta: [[6.2, 38.2]], acik: "Konga kooperatifinden yıkanmış bir Yirgacheffe. Çay kadar hafif gövde; limon kabuğu ve çiçek balıyla temiz bir bitiş." },
    { id: "ruanda", ad: "Nyamasheke", kisa: "Nyamasheke", ulke: "Ruanda", bolge: "Batı Eyaleti", islem: "Yıkanmış", rakim: "1.700–1.900 m", varyete: "Red Bourbon", kv: 31, p: [8, 3, 3, 6, 5, 7], notlar: ["Kırmızı erik", "Hibiskus", "Panela"], f: 560, img: "w4", hov: "p14", pos: "42% 55%", renk: "#B5651D", nokta: [[-2.3, 29.1]], acik: "Kivu Gölü kıyısındaki tepelerden Red Bourbon. Kırmızı erik ve hibiskus asiditesi panela tatlılığıyla dengeleniyor." },
    { id: "kenya", ad: "Nyeri AA", kisa: "Nyeri AA", ulke: "Kenya", bolge: "Nyeri", islem: "Yıkanmış", rakim: "1.700–1.850 m", varyete: "SL28, SL34", kv: 36, p: [9, 3, 2, 5, 6, 9], notlar: ["Frenk üzümü", "Greyfurt", "Esmer şeker"], f: 640, img: "p4", hov: "p23", renk: "#8E3B46", rz: "Sınırlı", nokta: [[-0.4, 36.9]], acik: "SL28 ve SL34 varyeteleri, Nyeri'nin volkanik toprağında yetişiyor. Sulu ve parlak; frenk üzümü ile greyfurt yoğunluğu." },
    { id: "kosta", ad: "Tarrazú Honey", kisa: "Tarrazú", ulke: "Kosta Rika", bolge: "Tarrazú", islem: "Honey", rakim: "1.600–1.800 m", varyete: "Caturra, Catuaí", kv: 42, p: [6, 5, 5, 4, 6, 6], notlar: ["Şeftali", "Bal", "Kavrulmuş badem"], f: 560, img: "p6", hov: "p11", pos: "62% 55%", renk: "#6B8F71", nokta: [[9.6, -84.0]], acik: "Honey işlemde meyvenin balçığı çekirdeğin üzerinde kurur. Şeftali tatlılığı, bal ve kavrulmuş badem; filtrede de sütle de iyi." },
    { id: "kolombiya", ad: "Huila Supremo", kisa: "Huila", ulke: "Kolombiya", bolge: "Huila", islem: "Yıkanmış", rakim: "1.500–1.800 m", varyete: "Caturra, Castillo", kv: 48, p: [5, 6, 5, 3, 6, 5], notlar: ["Kırmızı elma", "Karamel", "Sütlü çikolata"], f: 520, img: "p5", hov: "p12", renk: "#C9971C", nokta: [[2.5, -75.6]], acik: "Her güne uyan bir Huila. Kırmızı elma asiditesi, karamel ve sütlü çikolata; espresso'da da filtrede de dengeli." },
    { id: "decaf", ad: "Kafeinsiz Caldas", kisa: "Kafeinsiz", ulke: "Kolombiya", bolge: "Caldas", islem: "Şeker kamışı ile kafeinsiz", rakim: "1.400–1.700 m", varyete: "Castillo", kv: 53, p: [3, 6, 6, 2, 6, 3], notlar: ["Panela", "Kakao", "Kuru erik"], f: 540, img: "p17", hov: "p21", renk: "#7A7A9D", nokta: [[5.3, -75.5]], acik: "Şeker kamışından elde edilen etil asetatla kafeinsizleştirildi. Tadından vazgeçmeden bir akşam fincanı: panela ve kakao." },
    { id: "guatemala", ad: "Antigua Pastores", kisa: "Antigua", ulke: "Guatemala", bolge: "Antigua", islem: "Yıkanmış", rakim: "1.500–1.700 m", varyete: "Bourbon", kv: 57, p: [4, 7, 6, 3, 7, 5], notlar: ["Kakao", "Portakal kabuğu", "Badem"], f: 540, img: "p2", hov: "p22", renk: "#5B6C8F", nokta: [[14.6, -90.7]], acik: "Üç volkanın gölgesinde yetişen Bourbon. Kakao ağırlıklı, portakal kabuğu ferahlığıyla; moka ve French press için ideal." },
    { id: "turk", ad: "Kavrum Türk Kahvesi", kisa: "Türk", ulke: "Harman", bolge: "Brezilya, Kolombiya", islem: "Doğal ve yıkanmış", rakim: "1.100–1.700 m", varyete: "Mundo Novo, Castillo", kv: 62, p: [2, 7, 8, 1, 9, 2], notlar: ["Kavrulmuş fındık", "Kakao", "Bol köpük"], f: 380, img: "p15", hov: "p13", renk: "#8B2E1F", rz: "Klasik", ogVar: "turk", nokta: [[-21.2, -47.4], [2.5, -75.6]], acik: "Brezilya ve Kolombiya'nın orta-koyu harmanı, Türk kahvesi için özel kavruldu. Bol köpük, kavrulmuş fındık ve kakao." },
    { id: "brezilya", ad: "Cerrado Mineiro", kisa: "Cerrado", ulke: "Brezilya", bolge: "Cerrado", islem: "Doğal", rakim: "1.000–1.250 m", varyete: "Yellow Catuaí", kv: 66, p: [2, 8, 9, 1, 8, 2], notlar: ["Fındık", "Bitter çikolata", "Karamel"], f: 460, img: "p9", hov: "p19", renk: "#3E6B48", nokta: [[-18.9, -46.9]], acik: "Cerrado platosunda doğal işlemle kurutulmuş Yellow Catuaí. Düşük asidite, fındık ve bitter çikolata; sütle mükemmel." },
    { id: "no7", ad: "No.7 Espresso Harmanı", kisa: "No.7", ulke: "Harman", bolge: "3 menşei", islem: "Doğal ve yıkanmış", rakim: "1.100–2.000 m", varyete: "Catuaí, Caturra, heirloom", kv: 72, p: [3, 9, 7, 1, 9, 3], notlar: ["Fındık ezmesi", "Kakao", "Vişne"], f: 480, img: "p8", hov: "p10", renk: "#2B2B2B", rz: "Çok satan", nokta: [[-18.9, -46.9], [2.5, -75.6], [5.8, 38.9]], acik: "Kavrum'un imza espresso harmanı: Brezilya gövdesi, Kolombiya tatlılığı ve Etiyopya'dan bir tutam vişne. Sütlü içeceklerin yıldızı." },
    { id: "sumatra", ad: "Sumatra Gayo", kisa: "Gayo", ulke: "Endonezya", bolge: "Aceh, Gayo", islem: "Islak soyma", rakim: "1.300–1.600 m", varyete: "Tim Tim, Ateng", kv: 80, p: [2, 8, 4, 1, 10, 1], notlar: ["Sedir", "Baharat", "Bitter kakao"], f: 500, img: "p3", hov: "p22", renk: "#2F4858", nokta: [[4.6, 96.8]], acik: "Gayo dağlarında ıslak soyma (giling basah) yöntemiyle işlenir. Ağır gövde, sedir ve baharat; düşük asidite sevenlere." },
  ];
  const CAY = [
    { id: "rize", tur: "cay", ad: "Rize İlk Hasat", ulke: "Türkiye", bolge: "Rize, Çayeli", islem: "Siyah çay · Ortodoks", rakim: "300–900 m", hasat: "Mayıs 2026", notlar: ["Kızıl renk", "Hafif buruk", "Kuru meyve"], f: 240, img: "p26", sicak: "Kaynar", sure: "12–15 dk", miktar: "Bardak başına 1 tatlı kaşığı", nokta: [[41.0, 40.5]], acik: "Çayeli'nin yamaçlarından mayısta toplanan ilk sürgünler. Kızıl, berrak, hafif buruk; ince belli bardağın klasiği." },
    { id: "oolong", tur: "cay", ad: "Alishan Oolong", ulke: "Tayvan", bolge: "Alishan", islem: "Yarı oksitlenmiş oolong", rakim: "1.200–1.600 m", hasat: "Bahar 2026", notlar: ["Süt", "Orkide", "Tereyağı"], f: 690, img: "p24", sicak: "90°C", sure: "3 dk", miktar: "5 g / 200 ml", nokta: [[23.5, 120.8]], acik: "Alishan'ın sisli bahçelerinden yarı oksitlenmiş oolong. Sütümsü yumuşaklık ve orkide kokusu; aynı yapraktan 4–5 demleme." },
    { id: "beyaz", tur: "cay", ad: "Bai Mu Dan", ulke: "Çin", bolge: "Fujian, Fuding", islem: "Beyaz çay", rakim: "600–900 m", hasat: "Nisan 2026", notlar: ["Kavun", "Saman", "Beyaz çiçek"], f: 560, img: "p25", sicak: "80°C", sure: "4 dk", miktar: "4 g / 250 ml", nokta: [[27.3, 120.2]], acik: "Fuding'den beyaz şakayık: tomurcuk ve ilk iki yaprak, güneşte kurutulur. Kavun, saman ve beyaz çiçek." },
    { id: "kis", tur: "cay", ad: "Kış Harmanı", ulke: "Türkiye", bolge: "Rize", islem: "Siyah çay, elma, tarçın, karanfil", rakim: "300–900 m", hasat: "Kasım 2026", notlar: ["Fırın elma", "Tarçın", "Karanfil"], f: 290, img: "p27", sicak: "95°C", sure: "5 dk", miktar: "4 g / 250 ml", nokta: [[41.0, 40.5]], acik: "Rize siyah çayı, kurutulmuş elma, Seylan tarçını ve karanfil. Soğuk akşamlar için fırından yeni çıkmış elma tatlısı gibi." },
    { id: "chai", tur: "cay", ad: "Masala Chai", ulke: "Hindistan", bolge: "Assam", islem: "Siyah çay, kakule, zencefil, karabiber", rakim: "50–150 m", hasat: "Yaz 2026", notlar: ["Kakule", "Zencefil", "Karabiber"], f: 320, img: "p28", sicak: "Sütle kaynat", sure: "5 dk", miktar: "1 tatlı kaşığı / 200 ml süt", nokta: [[26.2, 92.9]], acik: "Assam siyah çayı, yeşil kakule, zencefil ve karabiber. Sütle birlikte kaynatıp balla tatlandırmanı öneririz." },
  ];
  const URUN = [...KAHVE, ...CAY];
  const bul = (id) => URUN.find((u) => u.id === id);

  const GR_KAHVE = [250, 500, 1000], GR_CAY = [50, 100, 250];
  const gramAd = (g) => (g >= 1000 ? g / 1000 + " kg" : g + " g");
  const fiyat = (u, g) => (u.tur === "cay" ? (g === 100 ? u.f : yuvarla(u.f * (g === 50 ? 0.56 : 2.3))) : g === 250 ? u.f : yuvarla(u.f * (g === 500 ? 1.85 : 3.4)));

  // ---------- KAVURMA MATEMATİĞİ ----------
  const KV = [
    { ad: "Açık", en: "Cinnamon", not: "1. çatlamadan hemen sonra", tat: ["Çiçeksi", "Narenciye", "Çay gibi hafif", "Parlak asidite"] },
    { ad: "Orta-açık", en: "City", not: "Çatlama sonrası kısa gelişim", tat: ["Kırmızı meyve", "Bal", "Sulu", "Canlı asidite"] },
    { ad: "Orta", en: "City+", not: "Şekerler tam karamelize", tat: ["Karamel", "Sütlü çikolata", "Fındık", "Dengeli"] },
    { ad: "Orta-koyu", en: "Full City", not: "2. çatlamanın eşiği", tat: ["Bitter çikolata", "Kavrulmuş fındık", "Melas", "Yoğun gövde"] },
    { ad: "Koyu", en: "Vienna", not: "2. çatlamanın içinde", tat: ["İsli", "Baharat", "Sedir", "Yağlı yüzey", "Düşük asidite"] },
  ];
  const kvSev = (v) => Math.min(4, Math.floor(v / 20));
  const KV_RENK = [[0, "#BE8F58"], [25, "#9D6738"], [50, "#76451F"], [75, "#4C2A15"], [100, "#23130A"]];
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgb = (a) => `rgb(${a.map((x) => Math.round(x)).join(",")})`;
  const karis = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function kvRenk(v) {
    for (let i = 1; i < KV_RENK.length; i++) {
      const [v1, c1] = KV_RENK[i], [v0, c0] = KV_RENK[i - 1];
      if (v <= v1) return karis(hexRgb(c0), hexRgb(c1), (v - v0) / (v1 - v0));
    }
    return hexRgb(KV_RENK[KV_RENK.length - 1][1]);
  }
  const aydin = (c, t) => karis(c, [255, 238, 214], t);
  const koyu = (c, t) => karis(c, [12, 6, 3], t);
  const BT = (t) => (t <= 1.2 ? 95 + 105 * (1 - t / 1.2) ** 2 : 95 + 34.3 * (t - 1.2) ** 0.563);
  const btTers = (T) => 1.2 + ((T - 95) / 34.3) ** (1 / 0.563);
  const CAT1 = btTers(196), CAT2 = btTers(224);
  const kvVeri = (v) => { const t = 9.25 + (4.25 * v) / 100; return { t, T: Math.round(BT(t)), agtron: Math.round(85 - v * 0.5), gel: Math.max(0, t - CAT1), oran: Math.round((Math.max(0, t - CAT1) / t) * 100) }; };
  const dk = (t) => { const s = Math.round(t * 60); return Math.floor(s / 60) + ":" + iki(s % 60); };

  // ---------- TARİH ----------
  const KAVURMA_GUN = [2, 5];
  const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function sonKavurma(sa, dkk) {
    const n = new Date();
    for (let d = 0; d < 9; d++) { const c = new Date(n.getFullYear(), n.getMonth(), n.getDate() - d, sa, dkk); if (KAVURMA_GUN.includes(c.getDay()) && c <= n) return c; }
    return n;
  }
  function sonrakiKavurma(bas = new Date(), sa = 7) {
    for (let d = 0; d < 9; d++) { const c = new Date(bas.getFullYear(), bas.getMonth(), bas.getDate() + d, sa, 0); if (KAVURMA_GUN.includes(c.getDay()) && c > bas) return c; }
    return bas;
  }
  const tarihUzun = (d) => `${d.getDate()} ${AY[d.getMonth()]} ${GUN[d.getDay()]}`;

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.innerHTML = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  const sk = sonrakiKavurma();
  $("#sonraki").innerHTML = `<i></i>Sonraki kavurma · ${GUN[sk.getDay()]} 07:00`;
  const KAYAN = ["Kavrulduğu gün kargoda", "750 TL üzeri ücretsiz kargo", "Salı ve Cuma kavurma", "Öğütmeyi sen seç", "Abonelikte ek %10", "Kendi kutunu yap, %15 kazan", "8 ülkeden 12 kahve", "Kapıda ödeme"];
  $("#kayan").innerHTML = [...KAYAN, ...KAYAN].map((s, i) => `<span class="${i % 3 === 1 ? "vurgu" : ""}">${s}</span>${CEKIRDEK_SVG}`).join("");

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key);
    v ? (v.adet += k.adet || 1) : sepet.push({ ...k, adet: k.adet || 1 });
    if (kaynak) ucur(kaynak);
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(el, hedefEl) {
    const r = el.getBoundingClientRect(), h = (hedefEl || $("#sepet-btn")).getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const c = el.cloneNode(true);
    c.classList.add("ucan"); c.classList.remove("dus");
    c.removeAttribute("id");
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + h.width / 2 - 14 + "px", top: h.top + h.height / 2 - 14 + "px", width: "28px", height: "28px", opacity: ".35", transform: "rotate(-14deg)" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + ((s.liste || s.f) - s.f) * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bizden.</b> Kavrulduğu gün yola çıkıyor.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r"><img src="${kucukYol(s.img)}" alt="" decoding="async"></div><div><b>${s.ad}</b><small>${s.alt}</small>${s.icerik ? `<small class="ic">${s.icerik}</small>` : ""}<span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos">${CEKIRDEK_SVG}<p>Sepetin henüz boş.</p><a href="#tat" class="cip" data-sepet-kapat>Tat profilini bul →</a></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `${ind > 0 ? `<div class="ind"><span>Kutu ve abonelik indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><p class="kunye ck-not">Sonraki kavurma: ${tarihUzun(sk)}</p><button class="btn turuncu tam" id="odeme">Güvenli ödemeye geç</button>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    if (e.target.closest("[data-sepet-kapat]")) { sepetKapat(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ---------- GLOBAL ÖĞÜTME ----------
  let ogSecim = "cekirdek";
  const urunOg = (u) => (u.ogVar && ogSecim === "cekirdek" ? u.ogVar : ogSecim);

  // ---------- GİRİŞ · KAVURMA ETİKETİ ----------
  const PARTI = [{ no: "#0412", id: "guji", saat: [7, 40] }, { no: "#0413", id: "kolombiya", saat: [9, 5] }, { no: "#0414", id: "sumatra", saat: [10, 30] }];
  let pi = 0, partiZaman = new Date(), yazT, partiT;
  $("#et-nokta").innerHTML = PARTI.map((p, i) => `<button data-p="${i}" aria-label="Parti ${p.no}"></button>`).join("");
  function partiGoster(i) {
    pi = (i + PARTI.length) % PARTI.length;
    const P = PARTI[pi], u = bul(P.id), d = kvVeri(u.kv);
    partiZaman = sonKavurma(...P.saat);
    // animasyonu yeniden başlatmak için reflow yalnızca sınıf zaten varken (açılışta gereksiz zorunlu yerleşim yok)
    const et = $("#etiket"); if (et.classList.contains("yeni")) { et.classList.remove("yeni"); void et.offsetWidth; } et.classList.add("yeni");
    $("#et-no").textContent = P.no;
    $("#et-ad").textContent = u.ad;
    const satir = [["Menşei", `${u.ulke} · ${u.bolge}`], ["İşlem", u.islem], ["Rakım", u.rakim], ["Profil", `${d.T}°C · ${dk(d.t)} dk`], ["Notlar", u.notlar.slice(0, 2).join(", ")]];
    $("#et-veri").innerHTML = satir.map(([a, b]) => `<dt class="kunye">${a}</dt><dd data-t="${b}"></dd>`).join("");
    $("#et-kv").style.left = u.kv + "%";
    $("#et-kv-ad").textContent = KV[kvSev(u.kv)].ad;
    $("#damga-t").innerHTML = `${partiZaman.getDate()} ${buyukHarf(AY[partiZaman.getMonth()].slice(0, 3))}<span>${iki(P.saat[0])}:${iki(P.saat[1])}</span>`;
    $$("#et-nokta button").forEach((b, j) => b.classList.toggle("on", j === pi));
    yaz(); sureGuncelle();
  }
  function yaz() {
    const dds = $$("#et-veri dd"); let i = 0, j = 0;
    clearInterval(yazT);
    if (azHareket) { dds.forEach((d) => (d.textContent = d.dataset.t)); return; }
    yazT = setInterval(() => {
      const dd = dds[i]; if (!dd) return clearInterval(yazT);
      const t = dd.dataset.t; j = Math.min(t.length, j + 2); dd.textContent = t.slice(0, j);
      if (j >= t.length) { i++; j = 0; }
    }, 22);
  }
  function sureGuncelle() {
    const f = Math.max(0, Date.now() - partiZaman), g = Math.floor(f / 864e5), s = Math.floor((f % 864e5) / 36e5), d = Math.floor((f % 36e5) / 6e4), sn = Math.floor((f % 6e4) / 1e3);
    $("#et-sure").textContent = `${g ? g + " gün " : ""}${iki(s)}:${iki(d)}:${iki(sn)}`;
  }
  // Giriş ekran dışındayken parti döngüsü ve sayaç durur (boşta işlemci/pil)
  let girisGor = true;
  setInterval(() => { if (girisGor && !document.hidden) sureGuncelle(); }, 1000);
  const partiOto = () => { clearInterval(partiT); partiT = setInterval(() => { if (girisGor && !document.hidden) partiGoster(pi + 1); }, 7000); };
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => { girisGor = es[0].isIntersecting; if (girisGor) sureGuncelle(); }).observe($("#ust"));
  $("#et-nokta").addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) { partiGoster(+b.dataset.p); partiOto(); } });
  $("#etiket").addEventListener("mouseenter", () => clearInterval(partiT));
  $("#etiket").addEventListener("mouseleave", partiOto);
  $("#et-incele").onclick = () => penAc(bul(PARTI[pi].id));
  partiGoster(0); partiOto();
  const giris = $(".giris");
  if (inceIsaret.matches && !azHareket) {
    giris.addEventListener("pointermove", (e) => {
      const r = giris.getBoundingClientRect();
      giris.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      giris.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    giris.addEventListener("pointerleave", () => { giris.style.setProperty("--mx", 0); giris.style.setProperty("--my", 0); });
  }

  // ---------- RADAR ----------
  function radar(el, o = {}) {
    const B = o.boyut || 360, R = o.r || 112, c = B / 2, yazi = o.yazi || 11, sen = o.sen !== false;
    const pt = (i, v) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [c + Math.cos(a) * R * v / 10, c + Math.sin(a) * R * v / 10]; };
    const poly = (arr) => arr.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");
    let h = `<svg viewBox="0 0 ${B} ${B}" class="rd" aria-hidden="true">`;
    for (let k = 2; k <= 10; k += 2) h += `<polygon class="rd-ag${k === 10 ? " dis" : ""}" points="${poly(Array(6).fill(k))}"/>`;
    for (let i = 0; i < 6; i++) { const [x, y] = pt(i, 10); h += `<line class="rd-eks" x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }
    for (let i = 0; i < 6; i++) {
      const [x, y] = pt(i, 11.6), an = Math.abs(x - c) < 4 ? "middle" : x > c ? "start" : "end";
      const dy = i === 0 ? -4 : i === 3 ? yazi + 2 : 3;
      h += `<text class="rd-et" x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}" style="font-size:${yazi}px">${buyukHarf(EKSEN[i])} <tspan class="rd-v">0</tspan></text>`;
    }
    if (sen) h += `<polygon class="rd-sen" points="${poly(Array(6).fill(0))}"/>`;
    h += `<polygon class="rd-kahve" points="${poly(Array(6).fill(0))}"/>`;
    for (let i = 0; i < 6; i++) h += `<circle class="rd-n" r="${B > 300 ? 4 : 3}" cx="${c}" cy="${c}"/>`;
    h += `</svg>`;
    el.innerHTML = h;
    const pS = $(".rd-sen", el), pK = $(".rd-kahve", el), dots = $$(".rd-n", el), vals = $$(".rd-v", el);
    const cA = Array(6).fill(0), cB = Array(6).fill(0); let tA = cA.slice(), tB = cB.slice(), raf = null;
    function ciz() {
      if (pS) pS.setAttribute("points", poly(cA));
      pK.setAttribute("points", poly(cB));
      cB.forEach((v, i) => { const [x, y] = pt(i, v); dots[i].setAttribute("cx", x.toFixed(1)); dots[i].setAttribute("cy", y.toFixed(1)); vals[i].textContent = Math.round(v); });
    }
    function adim() {
      let hareket = false;
      for (let i = 0; i < 6; i++) {
        cA[i] += (tA[i] - cA[i]) * 0.14; cB[i] += (tB[i] - cB[i]) * 0.12;
        if (Math.abs(tA[i] - cA[i]) > 0.01 || Math.abs(tB[i] - cB[i]) > 0.01) hareket = true;
      }
      ciz(); raf = hareket ? requestAnimationFrame(adim) : null;
    }
    return { set(a, b) { if (a) tA = a.slice(); if (b) tB = b.slice(); if (!raf) raf = requestAnimationFrame(adim); } };
  }

  // ---------- 1. TAT PROFİLİ ----------
  const SORU = [
    { k: "sut", ad: "Süt", s: "Kahveni nasıl içersin?", tip: "foto", sec: [
      { v: "sade", ad: "Sade", alt: "Olduğu gibi, katkısız", img: "p21", d: [2, -1, -1, 2, -1, 1] },
      { v: "sutlu", ad: "Sütlü", alt: "Latte, flat white, kortado", img: "w2", d: [-2, 3, 2, -2, 3, -2] } ] },
    { k: "asit", ad: "Asidite", s: "Asiditeyi nasıl seversin?", tip: "dalga", sec: [
      { v: "dusuk", ad: "Yumuşak", alt: "Düşük asidite, yuvarlak", d: [-2, 1, 1, -1, 1, -3], dalga: "M2 20 C 22 17, 40 23, 60 20 S 100 17, 118 20" },
      { v: "orta", ad: "Dengeli", alt: "Ne ekşi ne düz", d: [0, 0, 1, 0, 0, 0], dalga: "M2 20 C 12 9, 24 9, 32 20 S 52 31, 61 20 S 80 9, 90 20 S 108 31, 118 20" },
      { v: "yuksek", ad: "Canlı", alt: "Parlak, sulu, narenciye", d: [2, -1, -1, 1, -1, 3], dalga: "M2 20 L9 6 L17 34 L25 5 L33 35 L41 6 L49 34 L57 5 L65 35 L73 6 L81 34 L89 5 L97 35 L105 6 L113 30 L118 20" } ] },
    { k: "yontem", ad: "Demleme", s: "Nasıl demliyorsun?", tip: "ikon", sec: [
      { v: "turk", ad: "Türk kahvesi", d: [-1, 1, 2, -2, 3, -1] },
      { v: "espresso", ad: "Espresso", d: [-1, 2, 1, -1, 2, 0] },
      { v: "moka", ad: "Moka", d: [0, 2, 1, -1, 1, -1] },
      { v: "v60", ad: "V60 / Filtre", d: [2, -1, -1, 2, -2, 1] },
      { v: "french", ad: "French press", d: [1, 1, 0, 0, 2, -1] } ] },
    { k: "zaman", ad: "Zaman", s: "En çok ne zaman içersin?", tip: "foto", sec: [
      { v: "sabah", ad: "Sabah", alt: "Güne canlı bir başlangıç", img: "p13", d: [1, 0, 0, 1, 0, 1] },
      { v: "aksam", ad: "Akşam", alt: "Yavaş, tatlı, yumuşak", img: "p16", d: [-1, 2, 1, 0, 1, -2] } ] },
  ];
  const cevap = {};
  let qi = 0, bitti = false, qT, sonEslesme = null, eslesmeU = KAHVE[5], eslesmeOg = null;
  const RD = radar($("#radar"), { boyut: 360, r: 112, yazi: 10.5 });
  const qGovde = $("#q-govde");
  const cevapSay = () => Object.keys(cevap).length;
  function hedef(c = cevap) {
    const v = [5, 5, 5, 5, 5, 5];
    SORU.forEach((S) => { const i = c[S.k]; if (i != null) S.sec[i].d.forEach((d, j) => (v[j] += d)); });
    return v.map((x) => Math.max(0, Math.min(10, x)));
  }
  function eslestir(v, c = cevap) {
    const aksam = c.zaman != null && SORU[3].sec[c.zaman].v === "aksam";
    return KAHVE.map((u) => {
      let d = Math.sqrt(u.p.reduce((t, x, j) => t + (x - v[j]) ** 2, 0));
      if (u.id === "decaf") d += aksam ? -1.2 : 1.6;
      return { u, d };
    }).sort((a, b) => a.d - b.d);
  }
  const yuzde = (d) => Math.round(Math.max(64, Math.min(98, 100 - d * 3.4)));
  const ilkBos = () => { const i = SORU.findIndex((S) => cevap[S.k] == null); return i < 0 ? SORU.length : i; };
  function adimCiz() {
    $("#q-adim").innerHTML = SORU.map((S, i) => {
      const c = cevap[S.k];
      return `<button data-q="${i}" class="${i === qi && !bitti ? "on" : ""}${c != null ? " tamam" : ""}" ${c == null && i > ilkBos() ? "disabled" : ""}><i>${c != null ? "✓" : iki(i + 1)}</i><span>${S.ad}<small>${c != null ? S.sec[c].ad : "—"}</small></span></button>`;
    }).join("");
  }
  function qCiz(yon = 1) {
    bitti = false;
    const S = SORU[qi];
    adimCiz();
    const secHTML = S.sec.map((o, i) => {
      const on = cevap[S.k] === i ? " on" : "";
      if (S.tip === "foto") return `<button class="qs foto${on}" data-i="${i}"><span class="qs-g"><img src="${kk(o.img)}" alt="" decoding="async"></span><span class="qs-m"><b>${o.ad}</b><small>${o.alt}</small></span><i class="qs-tik">✓</i></button>`;
      if (S.tip === "dalga") return `<button class="qs dalga${on}" data-i="${i}"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="${o.dalga}"/></svg><span class="qs-m"><b>${o.ad}</b><small>${o.alt}</small></span><i class="qs-tik">✓</i></button>`;
      return `<button class="qs ikon${on}" data-i="${i}">${ikon(o.v)}<b>${o.ad}</b><i class="qs-tik">✓</i></button>`;
    }).join("");
    qGovde.innerHTML = `<div class="q-ic ${yon > 0 ? "ileri" : "geri"}"><span class="kunye">Soru ${iki(qi + 1)}</span><h3>${S.s}</h3><div class="q-sec q-${S.tip}">${secHTML}</div></div>`;
    $("#q-sayac").textContent = `${iki(qi + 1)} / 04`;
    $("#q-geri").style.visibility = qi ? "visible" : "hidden";
  }
  function qSon() {
    bitti = true; adimCiz();
    const m = eslestir(hedef())[0];
    qGovde.innerHTML = `<div class="q-ic ileri q-son"><span class="kunye">Profilin hazır</span><h3>Senin fincanın:<br><em>${m.u.ad}</em></h3><ul class="q-ozet">${SORU.map((S) => `<li><span class="kunye">${S.ad}</span><b>${S.sec[cevap[S.k]].ad}</b></li>`).join("")}</ul><div class="q-son-btn"><button class="btn koyu" data-es-ekle>Sepete ekle · ${tl(m.u.f)}</button><button class="btn cizgi" id="q-bastan">Baştan başla</button></div></div>`;
    $("#q-sayac").textContent = "Tamamlandı";
    $("#q-geri").style.visibility = "visible";
  }
  function eslesmeCiz() {
    const v = hedef(), sira = eslestir(v), m = sira[0], u = m.u, n = cevapSay();
    const yi = cevap.yontem != null ? SORU[2].sec[cevap.yontem].v : null;
    eslesmeU = u; eslesmeOg = yi;
    RD.set(v, u.p);
    $("#radar-baslik").textContent = n === 4 ? "Senin kahven" : n ? `Ön eşleşme · ${n}/4 cevap` : "İlk soruyu yanıtla, harita şekillensin";
    const og = ogBul(yi || urunOg(u));
    $("#eslesme").innerHTML = `
      <div class="es-ic${sonEslesme && sonEslesme !== u.id ? " degisti" : ""}">
        <div class="es-foto"><img src="${kk(u.img)}" alt="${u.ad}" decoding="async" style="object-position:${u.pos || "50% 50%"}"></div>
        <div class="es-bilgi">
          <span class="kunye es-yuzde">%${yuzde(m.d)} eşleşme</span>
          <h4>${u.ad}</h4>
          <span class="kunye">${u.ulke} · ${u.bolge} · ${u.islem}</span>
          <div class="es-kv"><span class="kv-olcer acik"><i style="left:${u.kv}%"></i></span><span>${KV[kvSev(u.kv)].ad} kavurma</span></div>
          <p class="es-og">${ikon(og.id)}Öğütme: <b>${og.ad}</b></p>
        </div>
      </div>
      <div class="es-btn"><button class="btn turuncu" data-es-ekle>Sepete ekle · ${tl(u.f)}</button><button class="btn cizgi-acik" data-es-incele>İncele</button></div>
      <p class="es-yakin kunye">Yakın eşleşme: ${sira[1].u.ad} · %${yuzde(sira[1].d)}</p>`;
    sonEslesme = u.id;
    const rk = $("#radar-kart"), once = rk.classList.contains("bitti");
    rk.classList.toggle("bitti", n === 4);
    if (n === 4 && !once) { const mh = $("#muhur"); mh.classList.remove("bas"); void mh.offsetWidth; mh.classList.add("bas"); }
  }
  function tatEkle(kaynak) {
    const u = eslesmeU, og = eslesmeOg || urunOg(u), o = ogBul(og);
    sepeteEkle({ key: `${u.id}-250-${og}`, ad: u.ad, alt: `250 g · ${o.kisa}`, f: u.f, img: `f/${u.img}.webp` }, kaynak);
    bildir(`<b>${u.ad}</b> · ${o.kisa} öğütme sepette`);
  }
  qGovde.addEventListener("click", (e) => {
    if (e.target.closest("#q-bastan")) { Object.keys(cevap).forEach((k) => delete cevap[k]); qi = 0; qCiz(-1); eslesmeCiz(); return; }
    if (e.target.closest("[data-es-ekle]")) { tatEkle($("#eslesme .es-foto img")); return; }
    const b = e.target.closest(".qs"); if (!b) return;
    cevap[SORU[qi].k] = +b.dataset.i;
    $$(".qs", qGovde).forEach((x) => x.classList.toggle("on", x === b));
    eslesmeCiz(); adimCiz();
    clearTimeout(qT);
    qT = setTimeout(() => { if (cevapSay() === 4) qSon(); else { qi = ilkBos(); qCiz(1); } }, 460);
  });
  qGovde.addEventListener("pointerover", (e) => {
    if (!inceIsaret.matches || bitti) return;
    const b = e.target.closest(".qs"); if (!b) return;
    const c = { ...cevap, [SORU[qi].k]: +b.dataset.i }, v = hedef(c);
    RD.set(v, eslestir(v, c)[0].u.p);
  });
  qGovde.addEventListener("pointerleave", () => { const v = hedef(); RD.set(v, eslestir(v)[0].u.p); });
  $("#q-adim").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b || b.disabled) return; clearTimeout(qT); const y = +b.dataset.q; const yon = y >= qi ? 1 : -1; qi = y; qCiz(yon); });
  $("#q-geri").onclick = () => { clearTimeout(qT); if (bitti) { qi = SORU.length - 1; qCiz(-1); return; } if (qi > 0) { qi--; qCiz(-1); } };
  $("#eslesme").addEventListener("click", (e) => {
    if (e.target.closest("[data-es-ekle]")) tatEkle($("#eslesme .es-foto img"));
    if (e.target.closest("[data-es-incele]")) penAc(eslesmeU, { og: eslesmeOg || undefined });
  });
  qCiz(1); eslesmeCiz();

  // ---------- 2. ÖĞÜTME SEÇİCİ ----------
  $("#og-yontem").innerHTML = OG.map((o, i) => `<button role="radio" data-og="${o.id}" aria-checked="false">${ikon(o.id)}<b>${o.ad}</b><small class="kunye">${o.boy}</small></button>`).join("");
  const POOL = 900, GA = Math.PI * (3 - Math.sqrt(5));
  const tepsi = $("#tepsi"), PT = [];
  const PR = ["#6e4329", "#7d4e2e", "#5c3720", "#8b5b37", "#4f2f1c", "#966641"];
  // 900 partikül sayfa açılışında değil, tepsi ekrana yaklaşınca kurulur (açılıştaki uzun yerleşim görevini kısaltır)
  let tepsiHazir = false;
  const tepsiKur = () => {
    if (tepsiHazir) return;
    tepsiHazir = true;
    const fr = document.createDocumentFragment(), r = Math.random, p = () => 38 + r() * 24 + "%";
    for (let i = 0; i < POOL; i++) {
      const el = document.createElement("i");
      el.className = "pt";
      el.style.background = PR[(r() * PR.length) | 0];
      el.style.setProperty("--br", `${p()} ${p()} ${p()} ${p()} / ${p()} ${p()} ${p()} ${p()}`);
      fr.appendChild(el);
      PT.push({ el, jr: r() * 2 - 1, ja: r() * 2 - 1, js: r() * 2 - 1, rot: r() * 360 });
    }
    tepsi.appendChild(fr);
    tepsiCiz(ogSecim);
  };
  if ("IntersectionObserver" in window) {
    const tg = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { tg.disconnect(); tepsiKur(); } }, { rootMargin: "600px 0px" });
    tg.observe(tepsi);
  } else requestAnimationFrame(tepsiKur);
  function tepsiCiz(id) {
    tepsi.dataset.mod = id;
    if (!tepsiHazir) return;
    const o = ogBul(id), R = (tepsi.clientWidth / 2) * 0.82, cek = id === "cekirdek";
    const c = o.s * (cek ? 1.08 : 0.92), K = Math.min(POOL, Math.floor((R / c) ** 2 * 0.96));
    tepsi.dataset.mod = id;
    PT.forEach((p, i) => {
      const on = i < K, rr = c * Math.sqrt(i + 0.5), a = i * GA;
      const x = (Math.cos(a) * rr + p.jr * c * 0.3).toFixed(1), y = (Math.sin(a) * rr + p.ja * c * 0.3).toFixed(1);
      const sc = on ? (o.s / 20) * (1 + p.js * (id === "french" ? 0.34 : 0.16)) : 0;
      p.el.style.transform = cek ? `translate(${x}px,${y}px) rotate(${p.rot.toFixed(0)}deg) scale(${(sc * 0.78).toFixed(3)},${(sc * 1.08).toFixed(3)})` : `translate(${x}px,${y}px) rotate(${p.rot.toFixed(0)}deg) scale(${sc.toFixed(3)})`;
      p.el.style.transitionDelay = (azHareket ? 0 : on ? Math.round((i / K) * 280) : 0) + "ms";
    });
  }
  let ogFotoT;
  function ogAyarla(id, sessiz) {
    ogSecim = id;
    const o = ogBul(id), i = OG.indexOf(o);
    $$("#og-yontem button").forEach((b) => { const on = b.dataset.og === id; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
    tepsiCiz(id);
    $("#tepsi-et").textContent = `${o.boy} · ${o.tanim}`;
    $("#og-kod").textContent = `${iki(i + 1)} / 06`;
    $("#og-ad").textContent = o.ad;
    $("#og-not").textContent = o.not;
    $("#og-imlec").style.left = o.olcek + "%";
    $("#og-veri").innerHTML = [["Partikül", o.boy], ["Su", o.su], ["Süre", o.sure], ["Oran", o.oran]].map(([a, b]) => `<div><dt class="kunye">${a}</dt><dd>${b}</dd></div>`).join("");
    const img = $("#og-foto"); img.classList.add("gecis"); clearTimeout(ogFotoT);
    ogFotoT = setTimeout(() => { const bit = () => img.classList.remove("gecis"); img.onload = bit; img.src = kk(o.foto); if (img.complete) bit(); }, 220);
    const dr = $("#og-durum"); dr.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Tüm kahvelerde ve kutunda ön seçili: <b>${o.ad}</b></span>`;
    if (!sessiz) { dr.classList.remove("nabiz"); void dr.offsetWidth; dr.classList.add("nabiz"); }
    $("#kt-ogutme").textContent = `Öğütme: ${o.kisa} · değiştir`;
    $$(".k-og").forEach((x) => { const u = bul(x.closest(".kart").dataset.id); x.textContent = `Öğütme: ${ogBul(urunOg(u)).kisa}`; });
    $$("#kutu-ogutme button").forEach((b) => b.classList.toggle("on", b.dataset.og === id));
    if (!sessiz) bildir(`Öğütme: <b>${o.ad}</b> · tüm kahvelerde ön seçili`);
  }
  $("#og-yontem").addEventListener("click", (e) => { const b = e.target.closest("[data-og]"); if (b && b.dataset.og !== ogSecim) ogAyarla(b.dataset.og); });
  $("#og-yontem").addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const i = OG.findIndex((o) => o.id === ogSecim), n = (i + (e.key === "ArrowRight" ? 1 : -1) + OG.length) % OG.length;
    ogAyarla(OG[n].id); $(`#og-yontem [data-og="${OG[n].id}"]`).focus(); e.preventDefault();
  });
  let rzT; addEventListener("resize", () => { clearTimeout(rzT); rzT = setTimeout(() => tepsiCiz(ogSecim), 160); });

  // ---------- 3. KAVURMA ÖLÇEĞİ ----------
  const kvR = $("#kv-range");
  const minikCek = (c) => `<svg viewBox="0 0 40 52" aria-hidden="true"><ellipse cx="20" cy="26" rx="15" ry="22" fill="${c}"/><path d="M21 6c-7 8 5 13-1 20-5 7 4 13-2 20" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  $("#kv-cekirdekler").innerHTML = KV.map((L, i) => `<button data-kv="${i * 20 + 10}">${minikCek(rgb(kvRenk(i * 20 + 10)))}<span>${L.ad}</span></button>`).join("");
  const EX = (t) => 34 + (t / 15) * 316, EY = (T) => 150 - ((T - 80) / 170) * 136;
  (() => {
    let h = "";
    [100, 150, 200, 250].forEach((T) => { h += `<line class="eg-ag" x1="34" x2="350" y1="${EY(T)}" y2="${EY(T)}"/><text class="eg-y" x="28" y="${EY(T) + 3}" text-anchor="end">${T}°</text>`; });
    [0, 3, 6, 9, 12, 15].forEach((t) => { h += `<text class="eg-y" x="${EX(t)}" y="166" text-anchor="middle">${t}${t === 15 ? " dk" : ""}</text>`; });
    h += `<rect id="eg-gel" class="eg-gel" x="${EX(CAT1)}" y="10" width="0" height="140"/>`;
    [[CAT1, "1. çatlama"], [CAT2, "2. çatlama"]].forEach(([t, ad]) => { h += `<line class="eg-cat" x1="${EX(t)}" x2="${EX(t)}" y1="10" y2="150"/><text class="eg-cat-y" x="${EX(t) - 4}" y="145" text-anchor="end">${ad}</text>`; });
    let tam = ""; for (let t = 0; t <= 15.0001; t += 0.1) tam += (t ? "L" : "M") + EX(t).toFixed(1) + " " + EY(BT(t)).toFixed(1);
    h += `<path class="eg-tam" d="${tam}"/><path id="eg-ilerle" class="eg-ilerle" d=""/>`;
    h += `<g class="eg-et" transform="translate(44 12)"><rect width="132" height="24" rx="5"/><text id="eg-im-y" x="66" y="16" text-anchor="middle">—</text></g>`;
    h += `<g id="eg-im" class="eg-im"><circle r="9" class="eg-hale"/><circle r="4.5"/></g>`;
    $("#egri").innerHTML = h;
  })();
  let sonSev = -1;
  function kvGuncelle(v, filtre) {
    const s = kvSev(v), d = kvVeri(v), L = KV[s], c = kvRenk(v);
    $("#kv-ad").textContent = L.ad;
    $("#kv-en").textContent = `${L.en} · ${L.not}`;
    $("#kv-sicak").textContent = d.T + "°C";
    $("#kv-sure").textContent = dk(d.t);
    $("#kv-gel").textContent = `${dk(d.gel)} · %${d.oran}`;
    $("#kv-agtron").textContent = "#" + d.agtron;
    $("#bc-s1").setAttribute("stop-color", rgb(aydin(c, 0.3)));
    $("#bc-s2").setAttribute("stop-color", rgb(c));
    $("#bc-s3").setAttribute("stop-color", rgb(koyu(c, 0.5)));
    $("#bc-yarik").setAttribute("stroke", rgb(koyu(c, 0.6)));
    $("#bc-yarik2").setAttribute("stroke", rgb(aydin(c, 0.55)));
    $("#bc-yag").style.opacity = (Math.max(0, (v - 56) / 44) * 0.9).toFixed(2);
    $("#buyuk-cekirdek").style.setProperty("--olcek", (0.86 + v * 0.0018).toFixed(3));
    $(".kv-sahne").style.setProperty("--kv", rgb(c));
    const ring = `${buyukHarf(L.ad)} · ${buyukHarf(L.en)} · ${d.T}°C · AGTRON ${d.agtron} · `;
    $("#kv-halka-yazi").textContent = ring + ring;
    kvR.style.setProperty("--p", v + "%");
    let p = ""; for (let t = 0; t <= d.t + 0.0001; t += 0.1) p += (t ? "L" : "M") + EX(t).toFixed(1) + " " + EY(BT(t)).toFixed(1);
    p += `L${EX(d.t).toFixed(1)} ${EY(BT(d.t)).toFixed(1)}`;
    $("#eg-ilerle").setAttribute("d", p);
    $("#eg-im").setAttribute("transform", `translate(${EX(d.t).toFixed(1)} ${EY(BT(d.t)).toFixed(1)})`);
    $("#eg-im-y").textContent = `Tambur · ${d.T}°C · ${dk(d.t)}`;
    $("#eg-gel").setAttribute("width", Math.max(0, EX(d.t) - EX(CAT1)).toFixed(1));
    $$("#kv-cekirdekler button").forEach((b, i) => b.classList.toggle("on", i === s));
    if (s !== sonSev) {
      sonSev = s;
      $("#kv-tat").innerHTML = L.tat.map((t, i) => `<span style="animation-delay:${i * 60}ms">${t}</span>`).join("");
    }
    if (filtre) katalogFiltre(v);
  }
  kvR.addEventListener("input", () => kvGuncelle(+kvR.value, true));
  $("#kv-cekirdekler").addEventListener("click", (e) => { const b = e.target.closest("[data-kv]"); if (!b) return; kvAnimasyon(+b.dataset.kv); });
  let kvRaf;
  function kvAnimasyon(hedefV) {
    cancelAnimationFrame(kvRaf);
    const bas = +kvR.value, t0 = performance.now(), sure = 650;
    const ad = (t) => { const k = Math.min(1, (t - t0) / sure), e = 1 - (1 - k) ** 3, v = Math.round(bas + (hedefV - bas) * e); kvR.value = v; kvGuncelle(v, k === 1); if (k < 1) kvRaf = requestAnimationFrame(ad); };
    kvRaf = requestAnimationFrame(ad);
  }
  kvGuncelle(50, false);

  // ---------- KAHVELER ----------
  // Kart görseli: telefonda 2, tablette 3, masaüstünde 4 sütun. İkinci (üzerine gelince) fotoğraf yalnızca fareli cihazda yüklenir.
  const KART_SIZES = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 340px";
  const kartHTML = (u, i) => `
    <article class="kart" data-id="${u.id}" style="--i:${i}">
      <div class="k-foto">
        <img class="ana" ${ss(u.img)} sizes="${KART_SIZES}" alt="${u.ad} kahve çekirdeği" loading="lazy" decoding="async" style="object-position:${u.pos || "50% 50%"}">
        ${inceIsaret.matches ? `<img class="arka" ${ss(u.hov)} sizes="${KART_SIZES}" alt="" loading="lazy" decoding="async">` : ""}
        ${u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <span class="k-kv kunye"><i style="background:${rgb(kvRenk(u.kv))}"></i>${KV[kvSev(u.kv)].ad}</span>
        <div class="k-hizli">
          <span class="kunye k-og">Öğütme: ${ogBul(urunOg(u)).kisa}</span>
          <div class="k-g">${GR_KAHVE.map((g) => `<button data-hg="${g}"><b>${gramAd(g)}</b><small>${tl(fiyat(u, g))}</small></button>`).join("")}</div>
        </div>
        <button class="k-arti" data-arti aria-label="${u.ad} 250 g sepete ekle">+</button>
      </div>
      <div class="k-bilgi">
        <span class="kunye">${u.ulke} · ${u.bolge}</span>
        <h3>${u.ad}</h3>
        <p><em>${u.notlar.join(", ")}</em></p>
        <div class="k-alt"><span class="kv-olcer" aria-label="Kavurma: ${KV[kvSev(u.kv)].ad}"><i style="left:${u.kv}%"></i></span><b>${tl(u.f)}<small> / 250 g</small></b></div>
      </div>
    </article>`;
  $("#izgara").innerHTML = KAHVE.map(kartHTML).join("");
  function katalogFiltre(v) {
    const yakin = KAHVE.map((u) => ({ u, d: Math.abs(u.kv - v) })).sort((a, b) => a.d - b.d);
    const goster = new Set(yakin.filter((x, i) => x.d <= 14 || i < 2).map((x) => x.u.id));
    let k = 0;
    $$("#izgara .kart").forEach((el) => {
      const on = goster.has(el.dataset.id);
      if (on && el.classList.contains("gizli")) { el.classList.remove("gizli", "gel"); void el.offsetWidth; el.style.animationDelay = k++ * 50 + "ms"; el.classList.add("gel"); }
      else if (!on) el.classList.add("gizli");
    });
    $("#kt-sonuc").textContent = `${goster.size} kahve · ${KV[kvSev(v)].ad} kavurma`;
    $("#kt-tumu").hidden = false;
  }
  $("#kt-tumu").onclick = () => {
    $$("#izgara .kart.gizli").forEach((el, k) => { el.classList.remove("gizli", "gel"); void el.offsetWidth; el.style.animationDelay = k * 40 + "ms"; el.classList.add("gel"); });
    $("#kt-sonuc").textContent = `${KAHVE.length} kahve`; $("#kt-tumu").hidden = true;
  };
  function hizliEkle(u, g, kaynak) {
    const og = urunOg(u), o = ogBul(og);
    sepeteEkle({ key: `${u.id}-${g}-${og}`, ad: u.ad, alt: `${gramAd(g)} · ${o.kisa}`, f: fiyat(u, g), img: `f/${u.img}.webp` }, kaynak);
    bildir(`<b>${u.ad}</b> · ${gramAd(g)} · ${o.kisa} sepette`);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".kart"); if (!kart) return;
    const u = bul(kart.dataset.id), img = $(".ana", kart);
    const hg = e.target.closest("[data-hg]"); if (hg) { hizliEkle(u, +hg.dataset.hg, img); return; }
    if (e.target.closest("[data-arti]")) { hizliEkle(u, 250, img); return; }
    penAc(u);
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
    let h = `<svg class="harita" viewBox="0 30 720 222" role="img" aria-label="${u.bolge}, ${u.ulke} menşei haritası">`;
    if (u.tur !== "cay") { const y1 = proj(25, 0)[1], y2 = proj(-30, 0)[1]; h += `<rect class="kusak" x="0" y="${y1}" width="720" height="${y2 - y1}"/><text class="kusak-y" x="10" y="${y1 + 14}">KAHVE KUŞAĞI · 25°K – 30°G</text>`; }
    h += `<path class="kara" d="${haritaPath()}"/>`;
    pins.forEach(([x, y], i) => {
      const mx = (x + ist[0]) / 2, my = Math.max(40, Math.min(y, ist[1]) - Math.max(18, Math.abs(x - ist[0]) * 0.3));
      h += `<path class="yay" style="animation-delay:${0.25 + i * 0.18}s" d="M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ist[0].toFixed(1)} ${ist[1].toFixed(1)}"/>`;
    });
    const solda = pins.some(([x]) => x > ist[0] + 2);
    h += `<circle class="ist" cx="${ist[0]}" cy="${ist[1]}" r="5"/><text class="ist-y" x="${ist[0] + (solda ? -10 : 10)}" y="${ist[1] - 8}" text-anchor="${solda ? "end" : "start"}">İSTANBUL</text>`;
    pins.forEach(([x, y]) => (h += `<circle class="nabiz" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"/><circle class="pin" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5"/>`));
    return h + `</svg>`;
  }

  // ---------- ÜRÜN PENCERESİ ----------
  let pen = null;
  function penAc(u, o = {}) {
    const cay = u.tur === "cay";
    pen = { u, g: o.g || (cay ? 100 : 250), og: o.og || urunOg(u), adet: 1, foto: u.img };
    penCiz();
    document.body.classList.add("pen-acik");
    const p = $("#urun-pen"); p.setAttribute("aria-hidden", "false"); p.scrollTop = 0;
    const b = $(".up-bilgi", p); if (b) b.scrollTop = 0;
    setTimeout(() => { const k = $(".kapat", p); if (k) k.focus({ preventScroll: true }); }, 60);
  }
  function penKapat() { if (!document.body.classList.contains("pen-acik")) return; document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  const demleMetni = () => {
    const u = pen.u;
    if (u.tur === "cay") return `${u.sicak === "Sütle kaynat" ? "Sütle birlikte kaynat" : u.sicak + " su"}, ${u.sure} demle. Ölçü: ${u.miktar}.`;
    const o = ogBul(pen.og);
    return o.id === "cekirdek" ? `Çekirdek olarak gönderilir. Demlemeden hemen önce yönteme göre öğüt; açılan paketi 4 hafta içinde tüket.` : `${o.ad}: ${o.oran} · su ${o.su} · süre ${o.sure}. ${o.not}`;
  };
  function penCiz() {
    const u = pen.u, cay = u.tur === "cay", G = cay ? GR_CAY : GR_KAHVE, f = fiyat(u, pen.g);
    const km = Math.round(mesafe(u.nokta[0], IST) / 50) * 50, son = sonKavurma(7, 40);
    const veri = cay
      ? [["Bölge", `${u.bolge}, ${u.ulke}`], ["Tür", u.islem], ["Rakım", u.rakim], ["Hasat", u.hasat], ["Demleme", `${u.sicak} · ${u.sure}`]]
      : [["Bölge", `${u.bolge}${u.ulke !== "Harman" ? ", " + u.ulke : ""}`], ["İşlem", u.islem], ["Rakım", u.rakim], ["Varyete", u.varyete], ["Hasat", "2025/26"], ["Kavurma", `<span class="kv-olcer"><i style="left:${u.kv}%"></i></span> ${KV[kvSev(u.kv)].ad}`]];
    $("#urun-pen").innerHTML = `
      <div class="up-gorsel">
        <img id="up-img" src="f/${pen.foto}.webp" alt="${u.ad}" style="object-position:${u.pos || "50% 50%"}">
        ${!cay ? `<span class="up-parti kunye">Son kavurma · ${son.getDate()} ${AY[son.getMonth()]}</span>` : `<span class="up-parti kunye">Dökme yaprak · Kraft paket</span>`}
        <div class="up-kucuk">${!u.hov ? "" : [u.img, u.hov].map((x) => `<button data-foto="${x}" class="${x === pen.foto ? "on" : ""}" aria-label="Fotoğrafı göster"><img src="${kk(x)}" alt=""></button>`).join("")}</div>
      </div>
      <div class="up-bilgi">
        <button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="kunye">${u.ulke} · ${u.bolge}</span>
        <h3>${u.ad}</h3>
        <p class="up-not"><em>${u.notlar.join(" · ")}</em></p>
        <div class="up-fiyat"><b id="up-fiyat">${tl(f)}</b><span class="kunye" id="up-gram">/ ${gramAd(pen.g)}</span><span class="yildiz">★ 4,${7 + (u.f % 3)} <span>· ${60 + (u.f % 140)} değerlendirme</span></span></div>
        <div class="up-grup"><span class="kunye">Ağırlık</span><div class="secim-cip">${G.map((g) => `<button data-g="${g}" class="${g === pen.g ? "on" : ""}"><b>${gramAd(g)}</b><small>${tl(fiyat(u, g))}</small></button>`).join("")}</div></div>
        ${cay
          ? `<div class="up-demle">${ikon("termo")}<div><span class="kunye">Sıcaklık</span><b>${u.sicak}</b></div>${ikon("saat")}<div><span class="kunye">Süre</span><b>${u.sure}</b></div></div>`
          : `<div class="up-grup"><span class="kunye">Öğütme</span><div class="og-cip">${OG.map((o) => `<button data-og="${o.id}" class="${o.id === pen.og ? "on" : ""}">${ikon(o.id)}<span>${o.kisa}</span></button>`).join("")}</div></div>`}
        <div class="up-eylem"><div class="adet buyuk"><button data-adet="-1" aria-label="Azalt">−</button><span id="up-adet">1</span><button data-adet="1" aria-label="Arttır">+</button></div><button class="btn turuncu" data-pekle>Sepete ekle · <span id="up-top">${tl(f)}</span></button></div>
        <div class="mensei">
          <div class="mk-ust"><span class="kunye">Menşei kartı</span><span class="kunye">${u.nokta.length > 1 ? u.nokta.length + " menşei" : "≈ " + km.toLocaleString("tr-TR") + " km"} → İstanbul</span></div>
          ${haritaSVG(u)}
          <dl class="mk-veri">${veri.map(([a, b]) => `<div><dt class="kunye">${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
        </div>
        ${cay ? `<p class="up-acik">${u.acik}</p>` : `<div class="up-tat"><span class="kunye">Tat haritası</span><div class="up-radar" id="up-radar"></div><div><span class="kunye">Tadım notaları</span><ul class="nota">${u.notlar.map((n) => `<li>${n}</li>`).join("")}</ul><p>${u.acik}</p></div></div>`}
        <details open><summary>Demleme önerisi</summary><p id="up-demle">${demleMetni()}</p></details>
        <details><summary>Kargo ve tazelik</summary><p>${cay ? "Çaylar stoktan 1 iş gününde kargoya verilir. Işık ve nem almayan kilitli kraft pakette gelir." : `Siparişin ${tarihUzun(sk)} sabahı kavrulur ve aynı gün kargoya verilir. Paketin üzerinde parti numarası ve kavurma tarihi yazar.`} 750 TL üzeri kargo ücretsiz.</p></details>
      </div>`;
    if (!cay) radar($("#up-radar"), { boyut: 300, r: 84, yazi: 11, sen: false }).set(null, u.p);
  }
  function penGuncelle() {
    const u = pen.u, f = fiyat(u, pen.g);
    $("#up-fiyat").textContent = tl(f); $("#up-gram").textContent = "/ " + gramAd(pen.g);
    $("#up-adet").textContent = pen.adet; $("#up-top").textContent = tl(f * pen.adet);
    $$("#urun-pen [data-g]").forEach((b) => b.classList.toggle("on", +b.dataset.g === pen.g));
    $$("#urun-pen [data-og]").forEach((b) => b.classList.toggle("on", b.dataset.og === pen.og));
    const d = $("#up-demle"); if (d) d.textContent = demleMetni();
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
      sepeteEkle({ key: cay ? `${u.id}-${pen.g}` : `${u.id}-${pen.g}-${pen.og}`, ad: u.ad, alt: cay ? `${gramAd(pen.g)} · Dökme yaprak` : `${gramAd(pen.g)} · ${o.kisa}`, f, img: `f/${u.img}.webp`, adet: pen.adet }, $("#up-img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 520);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g || e.target.closest(".up-kucuk") || mobil()) return;
    const r = g.getBoundingClientRect(), im = $("#up-img");
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.7)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("#up-img").style.transform = ""; });

  // ---------- 4. KENDİ KUTUNU YAP ----------
  const kutu = [];
  let abone = 0;
  $("#ks-liste").innerHTML = KAHVE.map((u) => `<button class="ks" data-id="${u.id}"><span class="ks-f"><img src="${kk(u.img)}" alt="" loading="lazy" decoding="async" style="object-position:${u.pos || "50% 50%"}"></span><span class="ks-m"><b>${u.ad}</b><small class="kunye">${u.ulke} · ${KV[kvSev(u.kv)].ad}</small><span class="ks-fi">${tl(u.f)}</span></span><span class="ks-arti" aria-hidden="true">+</span><span class="ks-adet"></span></button>`).join("");
  $("#kutu-ogutme").innerHTML = OG.map((o) => `<button data-og="${o.id}" class="${o.id === ogSecim ? "on" : ""}" title="${o.ad}">${ikon(o.id)}<span>${o.kisa}</span></button>`).join("");
  const torbaHTML = (u) => `<span class="torba-ust"></span><span class="valf"></span><span class="torba-et" style="--r:${u.renk}"><small>${u.ulke}</small><b>${u.kisa}</b><i>250 g</i></span><span class="torba-kv" style="background:${rgb(kvRenk(u.kv))}"></span>`;
  function kutuHesap() {
    const n = kutu.length, ara = kutu.reduce((t, id) => t + bul(id).f, 0);
    const oran = n >= 4 ? 0.15 : n === 3 ? 0.1 : 0, kInd = ara * oran, aInd = abone ? (ara - kInd) * 0.1 : 0;
    return { n, ara, oran, kInd, aInd, top: ara - kInd - aInd };
  }
  function kutuOzet() {
    const h = kutuHesap(), n = h.n;
    $("#kutu-sayi").textContent = `${n}/4`;
    $("#ks-bilgi").textContent = `${n} / 4 seçildi`;
    $$("#kutu-bos span").forEach((s, i) => s.classList.toggle("dolu", i < n));
    const sayac = {}; kutu.forEach((id) => (sayac[id] = (sayac[id] || 0) + 1));
    $$("#ks-liste .ks").forEach((b) => { const c = sayac[b.dataset.id] || 0; b.classList.toggle("secili", c > 0); $(".ks-adet", b).textContent = c ? "×" + c : ""; b.classList.toggle("kapali", n >= 4); });
    const mesaj = n === 0 ? "3 paket seç, %10 indirim kazan" : n < 3 ? `%10 indirim için <b>${3 - n} paket</b> daha` : n === 3 ? "<b>%10 indirim açıldı.</b> Bir paket daha ekle, %15 olsun" : "<b>En yüksek indirim: %15</b> · kutun hazır";
    $("#kademe").innerHTML = `<div class="kd-bar"><i style="width:${(n / 4) * 100}%"></i>${[1, 2, 3, 4].map((k) => `<span class="${n >= k ? "on" : ""}" style="left:${k * 25}%"><em>${k}</em>${k === 3 ? "<small>%10</small>" : k === 4 ? "<small>%15</small>" : ""}</span>`).join("")}</div><p class="kd-mesaj">${mesaj}</p>`;
    $("#kutu-ozet").innerHTML = n
      ? `<div><span>Ara toplam · ${n} × 250 g</span><span>${tl(h.ara)}</span></div>
         ${h.kInd ? `<div class="ind"><span>Kutu indirimi %${Math.round(h.oran * 100)}</span><span>−${tl(h.kInd)}</span></div>` : ""}
         ${h.aInd ? `<div class="ind"><span>Abonelik indirimi %10</span><span>−${tl(h.aInd)}</span></div>` : ""}
         <div class="t"><span>${abone ? "Teslimat başına" : "Toplam"}</span><span>${h.kInd || h.aInd ? `<s>${tl(h.ara)}</s>` : ""}${tl(h.top)}</span></div>`
      : `<p class="ko-bos">Kutun boş. Soldan paket seçerek başla.</p>`;
    const btn = $("#kutu-ekle");
    btn.disabled = n < 3;
    btn.textContent = n < 3 ? `${3 - n} paket daha seç` : `${abone ? "Aboneliği başlat" : "Kutuyu sepete ekle"} · ${tl(h.top)}`;
  }
  function takvimCiz() {
    const ilk = sonrakiKavurma(new Date(Date.now() + 12 * 36e5));
    if (!abone) {
      $("#takvim").innerHTML = `<div class="tk-tek">${ikon("saat")}<div><span class="kunye">Kargo</span><b>${tarihUzun(ilk)}</b><small>Kavrulduğu gün yola çıkar</small></div></div>`;
      return;
    }
    const ts = [0, 1, 2, 3].map((k) => new Date(ilk.getFullYear(), ilk.getMonth(), ilk.getDate() + k * abone));
    $("#takvim").innerHTML = `<span class="kunye tk-bas">Teslimat takvimin · her ${abone / 7} haftada bir ${GUN[ilk.getDay()]}</span><div class="tk-sira">${ts.map((d, k) => `<div class="tk" style="animation-delay:${k * 70}ms"><small class="kunye">${k + 1}. kutu</small><b>${d.getDate()}</b><span>${AY[d.getMonth()].slice(0, 3)} · ${GUN[d.getDay()].slice(0, 3)}</span></div>`).join("")}<div class="tk devam" style="animation-delay:280ms"><small class="kunye">sonra</small><b>…</b><span>istediğinde durdur</span></div></div>`;
  }
  function segRay() { const on = $("#seg .on"), ray = $("#seg .seg-ray"); ray.style.left = on.offsetLeft + "px"; ray.style.width = on.offsetWidth + "px"; }
  function kutuEkle(id) {
    if (kutu.length >= 4) { bildir("Kutu dolu · en fazla 4 paket"); const k = $("#kutu-vis"); k.classList.remove("salla"); void k.offsetWidth; k.classList.add("salla"); return; }
    kutu.push(id);
    const u = bul(id), el = document.createElement("button");
    el.className = "torba dus"; el.type = "button"; el.innerHTML = torbaHTML(u); el.setAttribute("aria-label", `${u.ad} paketini kutudan çıkar`);
    el.addEventListener("animationend", () => el.classList.remove("dus"), { once: true });
    $("#kutu-yuva").appendChild(el);
    kutuOzet();
  }
  $("#ks-liste").addEventListener("click", (e) => { const b = e.target.closest(".ks"); if (b) kutuEkle(b.dataset.id); });
  $("#kutu-yuva").addEventListener("click", (e) => {
    const t = e.target.closest(".torba"); if (!t || t.classList.contains("cik")) return;
    const i = $$("#kutu-yuva .torba:not(.cik)").indexOf(t);
    kutu.splice(i, 1); t.classList.add("cik"); setTimeout(() => t.remove(), 420); kutuOzet();
  });
  $("#seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    abone = +b.dataset.s;
    $$("#seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
    segRay(); takvimCiz(); kutuOzet();
  });
  $("#kutu-ogutme").addEventListener("click", (e) => { const b = e.target.closest("[data-og]"); if (b) ogAyarla(b.dataset.og); });
  $("#kutu-ekle").onclick = () => {
    const h = kutuHesap(); if (h.n < 3) return;
    const o = ogBul(ogSecim), sayac = {};
    kutu.forEach((id) => (sayac[id] = (sayac[id] || 0) + 1));
    const icerik = Object.entries(sayac).map(([id, c]) => `${c > 1 ? c + "× " : ""}${bul(id).kisa}`).join(", ");
    sepeteEkle({ key: "kutu-" + Date.now(), ad: `Kavrum kutusu · ${h.n} × 250 g`, alt: `${abone ? `Her ${abone / 7} haftada bir` : "Tek seferlik"} · ${o.kisa}`, icerik, f: h.top, liste: h.ara, img: "f/p2.webp" }, $("#kutu-yuva .torba"));
    bildir(abone ? `Abonelik sepette · her ${abone / 7} haftada bir` : `Kutun sepette · ${tl(h.ara - h.top)} kazandın`);
    $$("#kutu-yuva .torba").forEach((t, i) => setTimeout(() => t.classList.add("cik"), i * 70));
    setTimeout(() => ($("#kutu-yuva").innerHTML = ""), 700);
    kutu.length = 0; kutuOzet();
    setTimeout(sepetAc, 750);
  };
  kutuOzet(); takvimCiz(); requestAnimationFrame(segRay);
  addEventListener("resize", segRay);

  // ---------- 5. ÇAY RAFI ----------
  $("#raf").innerHTML = CAY.map((u) => `
    <article class="cay-kart" data-id="${u.id}">
      <div class="ct-foto"><img ${ss(u.img)} sizes="300px" alt="${u.ad}" loading="lazy" decoding="async"></div>
      <div class="ct-ic">
        <span class="kunye">${u.ulke} · ${u.bolge}</span>
        <h3>${u.ad}</h3>
        <p><em>${u.notlar.join(", ")}</em></p>
        <div class="ct-demle kunye"><span>${ikon("termo")}${u.sicak}</span><span>${ikon("saat")}${u.sure}</span></div>
        <div class="ct-alt"><b>${tl(u.f)}<small> / 100 g</small></b><button class="ct-arti" data-carti aria-label="${u.ad} 100 g sepete ekle">+</button></div>
      </div>
    </article>`).join("");
  $("#raf").addEventListener("click", (e) => {
    const k = e.target.closest(".cay-kart"); if (!k) return;
    const u = bul(k.dataset.id);
    if (e.target.closest("[data-carti]")) {
      sepeteEkle({ key: `${u.id}-100`, ad: u.ad, alt: "100 g · Dökme yaprak", f: u.f, img: `f/${u.img}.webp` }, $(".ct-foto img", k));
      bildir(`<b>${u.ad}</b> · 100 g sepette`); return;
    }
    penAc(u);
  });
  const rafKay = (y) => { const r = $("#raf"), k = $(".cay-kart", r); r.scrollBy({ left: y * (k ? k.offsetWidth + 18 : 300), behavior: "smooth" }); };
  $("#raf-geri").onclick = () => rafKay(-1); $("#raf-ileri").onclick = () => rafKay(1);

  // ---------- KAVURMAHANE SAYAÇLARI ----------
  if ("IntersectionObserver" in window && !azHareket) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; io.disconnect();
      $$("#sayaclar b").forEach((b) => {
        const n = +b.dataset.n, t0 = performance.now();
        const ad = (t) => { const k = Math.min(1, (t - t0) / 1300); b.textContent = Math.round(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(ad); };
        requestAnimationFrame(ad);
      });
    }), { threshold: 0.5 });
    io.observe($("#sayaclar"));
  }

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
  });

  ogAyarla(ogSecim, true);
})();
