(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const mobil = () => innerWidth <= 820;
  const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const yuvarla = (n) => Math.round(n / 10) * 10;
  const ARTI = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg>`;

  // ---------- VERİ ----------
  const OLCU = {
    nev: [
      { ad: "Tek", cm: "160×220", d: 0, ic: "Nevresim 160×220 · Düz çarşaf 160×240 · 1 yastık kılıfı 50×70" },
      { ad: "Çift", cm: "200×220", d: 400, ic: "Nevresim 200×220 · Düz çarşaf 240×260 · 2 yastık kılıfı 50×70" },
      { ad: "King", cm: "240×220", d: 800, ic: "Nevresim 240×220 · Düz çarşaf 260×280 · 2 yastık kılıfı 50×70 + 2 adet 65×65" },
    ],
    kir: [{ ad: "30×50", d: -60 }, { ad: "45×45", d: 0 }, { ad: "50×50", d: 60 }],
    yuv: [{ ad: "Ø 40 cm", d: 0 }],
    hav: [{ ad: "El", cm: "50×90", d: 0 }, { ad: "Banyo", cm: "70×140", d: 300 }, { ad: "Plaj", cm: "90×150", d: 500 }],
    per: [{ ad: "140×260", d: 0 }, { ad: "200×260", d: 400 }, { ad: "300×260", d: 1000 }],
    sal: [{ ad: "130×170", d: 0 }, { ad: "150×200", d: 300 }],
    pike: [{ ad: "Tek", cm: "160×240", d: 0 }, { ad: "Çift", cm: "200×240", d: 400 }],
    kilim: [{ ad: "60×180", d: 0 }, { ad: "80×200", d: 450 }],
    yas: [{ ad: "50×70", d: 0 }, { ad: "50×80", d: 40 }, { ad: "65×65", d: 60 }],
  };
  const etiket = (o) => (o.cm ? `${o.ad} · ${o.cm}` : o.ad);

  const URUN = [
    { id: "sabah", ad: "Sabah pamuk saten nevresim takımı", kat: "Nevresim", f: 1490, o: "nev", v: 1, rz: "Çok satan",
      r: [{ ad: "Kar beyazı", k: "#F3F1EC", i: "p1", t: ["beyaz", "krem"] }, { ad: "Krem", k: "#E9DFCC", i: "p3", t: ["krem", "yulaf"] }],
      kumas: "%100 Ege pamuğu, 300 TC pamuk saten. İpeksi yüzey, mat parlaklık; her yıkamada daha da yumuşar." },
    { id: "duman", ad: "Duman yıkanmış pamuk nevresim", kat: "Nevresim", f: 1690, o: "nev", v: 1,
      r: [{ ad: "Duman gri", k: "#A9A8A3", i: "p7", p: "50% 70%", t: ["gri"] }],
      kumas: "Taş yıkamalı %100 pamuk. İlk günden yumuşak, ütü istemeyen doğal kırışık görünüm." },
    { id: "ada", ad: "Ada ince çizgili nevresim", kat: "Nevresim", f: 1390, o: "nev", v: 1, rz: "Yeni",
      r: [{ ad: "Beyaz çizgi", k: "#EEEDE6", i: "p4", p: "62% 62%", z: 1.08, t: ["beyaz", "gri"] }],
      kumas: "250 TC pamuk saten, iplik boyalı ince çizgi dokuma. Otel yatağı dokunuşu." },
    { id: "gece", ad: "Gece kadife kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1,
      r: [{ ad: "Lacivert", k: "#22344A", i: "p6", p: "62% 55%", z: 1.18, t: ["lacivert"] }, { ad: "Mürekkep", k: "#1F2B3A", i: "p5", p: "24% 62%", z: 1.18, t: ["lacivert"] }],
      kumas: "Pamuk kadife ön yüz, keten arka yüz. Gizli fermuar, kaz tüyü karışımlı iç yastık." },
    { id: "hasat", ad: "Hasat çizgili keten kırlent", kat: "Kırlent", f: 460, o: "kir", v: 2,
      r: [{ ad: "Taş çizgi", k: "#BDB3A3", i: "p2", p: "78% 60%", z: 1.25, t: ["krem", "gri"] }, { ad: "Füme tüvit", k: "#55534F", i: "p2", p: "40% 62%", z: 1.7, t: ["gri"] }],
      kumas: "%100 yıkanmış keten, iplik boyalı çizgi. Kenarları ince biye ile bitirilmiş." },
    { id: "kiremit", ad: "Kiremit çizgili kırlent", kat: "Kırlent", f: 390, o: "kir", v: 1, rz: "Yeni",
      r: [{ ad: "Kiremit", k: "#B9644A", i: "p8", p: "18% 45%", z: 1.22, t: ["kiremit"] }],
      kumas: "Pamuk-keten karışım, ince mavi çizgili dokuma. Yeşil ve bej koltuklarla doğal uyum." },
    { id: "liman", ad: "Liman çizgili pamuk kırlent", kat: "Kırlent", f: 360, o: "kir", v: 1,
      r: [{ ad: "Krem-antrasit", k: "#E8E2D4", i: "p9", p: "55% 34%", z: 1.35, t: ["krem", "gri"] }, { ad: "Bahar çiçekli", k: "#E9C6C8", i: "p9", p: "93% 18%", z: 1.9, t: ["pembe", "krem"] }],
      kumas: "%100 pamuk kanvas, iplik boyalı çizgi. Çıkarılabilir kılıf, 30°C yıkanabilir." },
    { id: "pastel", ad: "Pastel düğmeli yün kırlent", kat: "Kırlent", f: 540, o: "kir", v: 1,
      r: [{ ad: "Gece mavisi", k: "#59677A", i: "p10", p: "22% 45%", z: 1.5, t: ["mavi", "lacivert"] }, { ad: "Pudra", k: "#D4B8C2", i: "p10", p: "70% 46%", z: 1.5, t: ["pembe"] }, { ad: "Hardal", k: "#D9B13B", i: "p10", p: "98% 34%", z: 1.9, t: ["hardal"] }],
      kumas: "Yün-pamuk keçe dokuma, ortada kumaş kaplı düğme. Yumuşak ama formunu korur." },
    { id: "gunes", ad: "Güneş dokuma kırlent", kat: "Kırlent", f: 440, o: "kir", v: 1,
      r: [{ ad: "Hardal", k: "#D9A520", i: "p15", p: "15% 55%", z: 1.3, t: ["hardal"] }, { ad: "Baklava desen", k: "#D8B680", i: "p15", p: "78% 72%", z: 1.4, t: ["hardal", "krem"] }],
      kumas: "Pamuk dobby dokuma, kabarık doku. Baklava desen jakarlı örgü." },
    { id: "dalga", ad: "Dalga jakarlı havlu", kat: "Havlu", f: 290, o: "hav", v: 1, kt: 2,
      r: [{ ad: "Petrol", k: "#14A0A8", i: "p11", p: "58% 35%", z: 1.15, t: ["petrol"] }, { ad: "Mürdüm", k: "#B8237A", i: "p11", p: "36% 86%", z: 2.1, t: ["mor", "pembe"] }, { ad: "Antrasit", k: "#5E5A55", i: "p11", p: "34% 74%", z: 2.1, t: ["gri"] }],
      kumas: "%100 Ege pamuğu, 600 GSM jakarlı bukle. Dalga deseni dokumanın içinde, baskı değil." },
    { id: "nar", ad: "Nar petek havlu", kat: "Havlu", f: 260, ind: 20, o: "hav", v: 1, kt: 3,
      r: [{ ad: "Nar", k: "#D8283A", i: "p12", t: ["kirmizi", "kiremit"] }],
      kumas: "Petek dokulu bukle, 520 GSM. Hafif, çabuk kurur; mutfak ve plaj için de ideal." },
    { id: "bulut", ad: "Bulut bukle havlu", kat: "Havlu", f: 320, o: "hav", v: 1, rz: "Çok satan", kt: 1,
      r: [{ ad: "Kül gri", k: "#A6A7A9", i: "p14", t: ["gri"] }],
      kumas: "Bükümsüz (zero-twist) pamuk, 650 GSM. İlk yıkamadan itibaren bulut gibi yumuşak." },
    { id: "ruzgar", ad: "Rüzgâr keten fon perde", kat: "Örtü & perde", f: 1190, o: "per", v: 1,
      r: [{ ad: "Kum bej", k: "#D6CCBC", i: "p13", p: "82% 40%", z: 1.5, t: ["krem", "yulaf"] }],
      kumas: "%55 keten %45 pamuk, yarı geçirgen. Pileli bant, korniş ve ray ile uyumlu." },
    { id: "yulaf", ad: "Yulaf örgü şal", kat: "Örtü & perde", f: 1290, o: "sal", v: 0, rz: "Yeni",
      r: [{ ad: "Yulaf", k: "#D9C7AC", i: "r4", p: "38% 66%", z: 1.25, t: ["yulaf", "krem"] }],
      kumas: "Yün-akrilik iri örgü, püsküllü kenar. Yatak ucunda da koltukta da aynı sıcaklık." },
  ];
  const fiyat = (u, j) => u.f + OLCU[u.o][j].d;
  const eski = (u, j) => yuvarla(fiyat(u, j) / (1 - u.ind / 100));
  const KATLAR = ["Tümü", "Nevresim", "Kırlent", "Havlu", "Örtü & perde"];

  const ODA = [
    { id: "yulaf-oda", ad: "Yulaf yatak odası", tur: "Yatak odası", img: "r4", p: [
      { ad: "Ekose yün kırlent", kat: "Kırlent", f: 490, o: "kir", v: 1, renk: "Kahve ekose", x: 29, y: 32, z: 3.2 },
      { ad: "Petek dokulu pike", kat: "Pike", f: 1390, o: "pike", v: 1, renk: "Kırık beyaz", x: 14, y: 61, z: 2.6 },
      { ad: "Yulaf örgü şal", kat: "Şal", f: 1290, o: "sal", v: 0, renk: "Yulaf", x: 39, y: 72, z: 2.4, u: "yulaf" },
      { ad: "Jüt örgü kilim", kat: "Kilim", f: 1690, o: "kilim", v: 0, renk: "Doğal jüt", x: 54, y: 88, z: 3.4 } ] },
    { id: "beyaz-oda", ad: "Beyaz yatak odası", tur: "Yatak odası", img: "r1", p: [
      { ad: "Ponponlu yün kırlent", kat: "Kırlent", f: 470, o: "kir", v: 1, renk: "Antrasit", x: 44, y: 52, z: 3.6 },
      { ad: "Geometrik jakarlı kırlent", kat: "Kırlent", f: 440, o: "kir", v: 2, renk: "Kırık beyaz-füme", x: 49, y: 63, z: 3.6 },
      { ad: "Keten yastık kılıfı · 2'li", kat: "Yastık kılıfı", f: 390, o: "yas", v: 0, renk: "Kar beyazı", x: 31, y: 58, z: 3 },
      { ad: "Püsküllü pamuk yatak örtüsü", kat: "Yatak örtüsü", f: 1590, o: "pike", v: 1, renk: "Kırık beyaz", x: 66, y: 76, z: 2.2 } ] },
    { id: "lacivert-oda", ad: "Lacivert yatak odası", tur: "Yatak odası", img: "r2", p: [
      { ad: "Kobalt keten kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1, renk: "Kobalt", x: 28, y: 54, z: 3.4 },
      { ad: "Ay kadife yuvarlak kırlent", kat: "Kırlent", f: 460, o: "yuv", v: 0, renk: "Gece mavisi", x: 36, y: 60, z: 3.6 },
      { ad: "Sabah pamuk saten nevresim", kat: "Nevresim", f: 1490, o: "nev", v: 1, renk: "Kar beyazı", x: 50, y: 79, z: 2.2, u: "sabah" },
      { ad: "Rüzgâr keten fon perde", kat: "Perde", f: 1190, o: "per", v: 1, renk: "Krem", x: 95, y: 50, z: 2.8, u: "ruzgar" } ] },
    { id: "adacayi-oda", ad: "Adaçayı salon", tur: "Oturma odası", img: "r5", p: [
      { ad: "Bukle kırlent", kat: "Kırlent", f: 450, o: "kir", v: 2, renk: "Krem", x: 35, y: 55, z: 3.4 },
      { ad: "Kadife kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1, renk: "Bronz", x: 45, y: 57, z: 3.6 },
      { ad: "Saten kırlent", kat: "Kırlent", f: 480, o: "kir", v: 1, renk: "Şampanya", x: 58, y: 56, z: 3.6 },
      { ad: "Jakarlı yaprak kırlent", kat: "Kırlent", f: 520, o: "kir", v: 2, renk: "Krem yaprak", x: 74, y: 52, z: 3.4 } ] },
    { id: "kum-oda", ad: "Kum salon", tur: "Oturma odası", img: "r6", p: [
      { ad: "Keten kırlent", kat: "Kırlent", f: 390, o: "kir", v: 2, renk: "Kül gri", x: 21, y: 64, z: 3 },
      { ad: "Püsküllü desenli şal", kat: "Şal", f: 990, o: "sal", v: 0, renk: "Krem-bal", x: 64, y: 56, z: 3 },
      { ad: "Beyaz keten kırlent", kat: "Kırlent", f: 390, o: "kir", v: 1, renk: "Kırık beyaz", x: 55, y: 69, z: 3.4 },
      { ad: "Yarım ay baskılı kırlent", kat: "Kırlent", f: 440, o: "kir", v: 1, renk: "Beyaz-siyah", x: 70, y: 71, z: 3.4 } ] },
  ];

  const KUMAS = [
    { t: "t1", ad: "Gül kurusu", kod: "N°01", tur: "Bukle havlu", iplik: "%100 Ege pamuğu, penye 20/1", gsm: 550, dokuma: "Çift bukle", not: "İki yüzü de havlu", t2: ["pembe"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 2], ["utuYok"], ["kuruYok"]] },
    { t: "t2", ad: "Kar", kod: "N°02", tur: "Zero-twist havlu", iplik: "%100 pamuk, bükümsüz iplik", gsm: 650, dokuma: "Uzun bukle", not: "Bulut gibi kabarık", t2: ["beyaz"], bakim: [["yika", 60], ["agartmaYok"], ["tambur", 2], ["utuYok"], ["kuruYok"]] },
    { t: "t3", ad: "Petrol", kod: "N°03", tur: "Jakarlı havlu", iplik: "%100 Ege pamuğu, penye 16/1", gsm: 600, dokuma: "Jakarlı bukle", not: "Desen dokumanın içinde", t2: ["petrol"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 2], ["utuYok"], ["kuruYok"]] },
    { t: "t4", ad: "Mercan", kod: "N°04", tur: "Bukle havlu", iplik: "%100 pamuk, penye 20/1", gsm: 520, dokuma: "Kısa bukle", not: "Hızlı kurur", t2: ["kiremit", "pembe"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 2], ["utuYok"], ["kuruYok"]] },
    { t: "t5", ad: "Liman", kod: "N°05", tur: "Çizgili havlu", iplik: "%100 pamuk, iplik boyalı", gsm: 480, dokuma: "Jakarlı çizgi", not: "Solmayan iplik boyası", t2: ["lacivert", "beyaz"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 1], ["utuYok"], ["kuruYok"]] },
    { t: "t6", ad: "Zümrüt", kod: "N°06", tur: "Bambu havlu", iplik: "%60 bambu viskon, %40 pamuk", gsm: 700, dokuma: "Yoğun bukle", not: "Doğal ipeksi parlaklık", t2: ["yesil", "petrol"], bakim: [["yika", 30], ["agartmaYok"], ["tambur", 1], ["utuYok"], ["kuruYok"]] },
    { t: "t7", ad: "Kobalt", kod: "N°07", tur: "Kadife havlu", iplik: "%100 pamuk, traşlı yüzey", gsm: 520, dokuma: "Velur", not: "Kadife tuşe", t2: ["mavi", "lacivert"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 1], ["utuYok"], ["kuruYok"]] },
    { t: "t8", ad: "Deniz", kod: "N°08", tur: "Fitilli peştemal", iplik: "%100 pamuk", gsm: 380, dokuma: "Fitilli çizgi", not: "İnce, çok emici", t2: ["petrol", "beyaz"], bakim: [["yika", 40], ["agartmaYok"], ["asarak"], ["utu", 1], ["kuruYok"]] },
    { t: "t9", ad: "Bahçe", kod: "N°09", tur: "Pötikare müslin", iplik: "%100 organik pamuk", gsm: 220, dokuma: "Gofre pötikare", not: "Hafif, nefes alır", t2: ["yesil", "adacayi"], bakim: [["yika", 30], ["agartmaYok"], ["asarak"], ["utu", 1], ["kuruYok"]] },
    { t: "t10", ad: "Nane", kod: "N°10", tur: "Keten karışım", iplik: "%55 keten, %45 pamuk", gsm: 260, dokuma: "Panama", not: "Doğal çizgili yüzey", t2: ["adacayi", "yesil"], bakim: [["yika", 40], ["agartmaYok"], ["tambur", 1], ["utu", 2], ["kuruYok"]] },
  ];

  const RENK = {
    duvar: [
      { ad: "Kırık beyaz", kod: "NST 101", k: "#ECE6DA", u: { yulaf: 3, kiremit: 3, krem: 2, petrol: 1.5, gri: 1, adacayi: 3.5 }, not: "Açık zemin katman ister: yulaf örgü, krem saten ve bir tutam kiremit. Adaçayı bir kumaş tazelik katar." },
      { ad: "Adaçayı", kod: "NST 214", k: "#A9B49B", u: { beyaz: 3, kiremit: 3.2, krem: 2, hardal: 1.5, yulaf: 1.5 }, not: "Yeşilin tamamlayıcısı sıcak kiremit; beyaz nevresim ve keten perde odaya nefes aldırır." },
      { ad: "Gece mavisi", kod: "NST 330", k: "#2F3C56", koyu: true, u: { hardal: 3, beyaz: 3, krem: 2, yulaf: 1, lacivert: 1 }, not: "Koyu lacivertte hardal parlar; beyaz saten ve krem keten dengeyi kurar." },
      { ad: "Antrasit", kod: "NST 418", k: "#4A4946", koyu: true, u: { hardal: 3, yulaf: 2.5, beyaz: 2, gri: 1.5, kiremit: 1 }, not: "Antrasit duvar sıcak vurgu ister: hardal kırlent, yulaf örgü ve ince bir çizgi." },
      { ad: "Pudra", kod: "NST 507", k: "#E6CFC5", u: { gri: 3, pembe: 3, beyaz: 2, lacivert: 1.5, krem: 1 }, not: "Pudrayı gri tonlarla olgunlaştır; çiçekli bir kırlent romantizmi tamamlar." },
    ],
    koltuk: [
      { ad: "Zeytin yeşili", kod: "KLT 22", k: "#5E6647", koyu: true, u: { kiremit: 4, krem: 2, hardal: 2, yulaf: 2.5, beyaz: 1 }, not: "Zeytin yeşili koltukta kiremit çizgi klasiktir; yulaf şal ve hardal dokuyla ısıt." },
      { ad: "Açık gri", kod: "KLT 08", k: "#A4A29D", u: { hardal: 3, pembe: 2.5, lacivert: 2, mavi: 2, beyaz: 1 }, not: "Gri koltuk her renge açık: mavi derinlik, hardal enerji, çiçek desen yumuşaklık katar." },
      { ad: "Bej keten", kod: "KLT 31", k: "#D7CAB2", u: { lacivert: 3, petrol: 3, kiremit: 2.5, mavi: 2, yesil: 2 }, not: "Bej keten zemin koyu tonlarla netleşir: lacivert kadife, düğmeli mavi ve bir kiremit vurgu." },
      { ad: "Lacivert kadife", kod: "KLT 45", k: "#28324A", koyu: true, u: { hardal: 3.2, krem: 2, kiremit: 2.5, yulaf: 2, beyaz: 1 }, not: "Lacivert kadifenin en iyi dostu hardal; yulaf örgü dokuyla yumuşar." },
    ],
  };

  const YATAK = {
    tek: { ad: "Tek kişilik", w: 100, l: 200, nw: 160, nl: 220, duz: [160, 240], dahil: 1, min: 1, max: 2, vars: 1, taban: 990 },
    cift: { ad: "Çift kişilik", w: 160, l: 200, nw: 200, nl: 220, duz: [240, 260], dahil: 2, min: 1, max: 4, vars: 2, taban: 1390 },
    king: { ad: "King size", w: 180, l: 200, nw: 240, nl: 220, duz: [260, 280], dahil: 2, min: 1, max: 6, vars: 4, taban: 1690 },
  };
  const KSET = [
    { ad: "Ranforce", not: "Günlük kullanım, dayanıklı · 144 TC", k: 1, et: "Taban" },
    { ad: "Pamuk saten", not: "İpeksi dokunuş, mat parlaklık · 300 TC", k: 1.3, et: "+%30" },
    { ad: "Yıkanmış keten", not: "Nefes alır, doğal kırışık · %100 keten", k: 1.7, et: "+%70" },
  ];
  const SRENK = [{ ad: "Kar beyazı", k: "#F4F1EA" }, { ad: "Yulaf", k: "#DCCBB0" }, { ad: "Adaçayı", k: "#AEBAA0" }, { ad: "Kiremit", k: "#CB8B6C" }];

  // ---------- YARDIMCILAR ----------
  const img = (v, cls = "", alt = "") => `<img class="zg ${cls}" src="f/${v.i}.webp" alt="${alt}" loading="lazy" draggable="false" style="object-position:${v.p || "50% 50%"};transform-origin:${v.p || "50% 50%"};--z:${v.z || 1}">`;
  const kirp = (src, x, y, z = 3, cA = 1, iA = 1.5) => {
    const zy = (z * cA) / iA;
    const p = Math.max(0, Math.min(100, (((x / 100) * z - 0.5) / (z - 1)) * 100));
    const q = zy > 1 ? Math.max(0, Math.min(100, (((y / 100) * zy - 0.5) / (zy - 1)) * 100)) : 50;
    return `background-image:url(${src});background-size:${z * 100}% auto;background-position:${p.toFixed(1)}% ${q.toFixed(1)}%`;
  };
  function zikzak(n, d, kenar = "tblr") {
    const p = [], m = n * 2, ust = kenar.includes("t"), alt = kenar.includes("b"), sol = kenar.includes("l"), sag = kenar.includes("r");
    for (let i = 0; i <= m; i++) p.push([(i / m) * 100, ust ? (i % 2 ? 0 : d) : 0]);
    for (let i = 1; i < m; i++) p.push([sag ? 100 - (i % 2 ? 0 : d) : 100, (i / m) * 100]);
    for (let i = m; i >= 0; i--) p.push([(i / m) * 100, alt ? 100 - (i % 2 ? 0 : d) : 100]);
    for (let i = m - 1; i > 0; i--) p.push([sol ? (i % 2 ? 0 : d) : 0, (i / m) * 100]);
    return `polygon(${p.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
  }
  const ZZ = zikzak(12, 2.6), ZZK = zikzak(7, 4.5), ZZY = zikzak(6, 2.4, "t");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const yeniden = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

  // Kumaş serilmesi: dalgalı kenarla yukarıdan aşağı açılır
  function serilme(el, sure = 1700) {
    if (az) { el.style.clipPath = "none"; return; }
    const t0 = performance.now();
    cancelAnimationFrame(el._ser);
    const adim = (t) => {
      const k = Math.min(1, (t - t0) / sure), e = 1 - Math.pow(1 - k, 3);
      const taban = -10 + e * 122, gen = 6.5 * (1 - e) + 0.4 * Math.sin(k * Math.PI), faz = k * 6;
      const p = ["0% 0%", "100% 0%"];
      for (let i = 24; i >= 0; i--) p.push(`${((i / 24) * 100).toFixed(2)}% ${(taban + Math.sin((i / 24) * Math.PI * 2.6 + faz) * gen).toFixed(2)}%`);
      el.style.clipPath = `polygon(${p.join(",")})`;
      if (k < 1) el._ser = requestAnimationFrame(adim); else el.style.clipPath = "none";
    };
    el._ser = requestAnimationFrame(adim);
  }

  // ---------- GENEL ----------
  const kyz = ["Ücretsiz kumaş numunesi", "30 gece deneme", "OEKO-TEX® Standard 100", "1.250 TL üzeri ücretsiz kargo", "Ege pamuğu", "Odanın tamamına %10", "Kapıda ödeme", "doğru ölçü, ilk seferde"];
  const yaprakSvg = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 12c0-6 4-10 10-10 0 6-4 10-10 10zM2 12l5-5"/></svg>`;
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}${yaprakSvg}</span>`).join("");
  const gi = $("#gr-img");
  let girisBasladi = false;
  const girisSer = () => { if (girisBasladi) return; girisBasladi = true; serilme(gi, 2100); };
  if (gi.complete) girisSer(); else { gi.addEventListener("load", girisSer); gi.addEventListener("error", girisSer); setTimeout(girisSer, 2500); }
  const gozcu = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); gozcu.unobserve(e.target); } }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".yavas").forEach((el) => gozcu.observe(el));

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 1250;
  const numuneler = () => sepet.filter((s) => s.numune);
  const bosSvg = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M3.5 14.5h25"/><path d="M4.2 14.5c.9 7.4 6.4 11.5 11.8 11.5s10.9-4.1 11.8-11.5"/><path d="M6.8 18.6c5.2 2.1 13.2 2.1 18.4 0"/><path d="M9.6 22.6c4.2 1.4 8.6 1.4 12.8 0"/></svg>`;
  function zipla() { const sb = $("#sepet-btn"); yeniden(sb, "zipla"); }
  function ucur(el, klon, hedefEl) {
    if (!el || az) return;
    const r = el.getBoundingClientRect(), h = (hedefEl || $("#sepet-btn")).getBoundingClientRect();
    if (!r.width) return;
    const c = klon || el.cloneNode(true);
    c.classList.add("ucan"); c.removeAttribute("id");
    c.style.setProperty("--z", 1);
    const hw = hedefEl ? h.width : 22, hh = hedefEl ? h.height : 22;
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", transform: "none" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + (hedefEl ? 0 : 12) + "px", top: h.top + (hedefEl ? 0 : 12) + "px", width: hw + "px", height: hh + "px", opacity: hedefEl ? ".9" : ".25", transform: hedefEl ? "rotate(4deg)" : "rotate(-10deg)" })));
    setTimeout(() => c.remove(), 980);
  }
  function sepeteEkle(k, kaynak, klon) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet += k.adet || 1 : sepet.push({ ...k, adet: k.adet || 1 });
    if (kaynak) ucur(kaynak, klon);
    sepetCiz();
    zipla();
  }
  function sepetCiz() {
    const urunler = sepet.filter((s) => !s.numune);
    const top = urunler.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = urunler.reduce((t, s) => t + (s.ind ? (s.liste - s.f) * s.adet : 0), 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    const mesaj = !sepet.length ? `<b>1.250 TL</b> üzeri siparişlerde kargo bedava` : !urunler.length ? `Numuneler <b>ücretsiz</b> kargoyla gönderilir` : kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bedava!</b> Siparişin keten torbada yola çıkar`;
    $("#ck-kargo").innerHTML = `${mesaj}<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r${s.numune ? " numune" : ""}">${s.th}</div><div>${s.ad}<small>${s.not}</small>${s.numune ? `<button class="kaldir" data-sil="${i}">Kaldır</button>` : `<span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Artır">+</button></span>`}</div><div class="sag-f">${s.numune ? `<span class="bedava">Ücretsiz</span>` : `${tl(s.f * s.adet)}${s.ind ? `<s>${tl(s.liste * s.adet)}</s>` : ""}`}</div></div>`).join("")
      : `<div class="ck-bos">${bosSvg}Sepetin şimdilik boş.<br>Bir odaya bak, bir kumaşa dokun.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `${ind > 0 ? `<div class="ind"><span>Oda seti indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><b>${tl(top)}</b></div><button class="btn koyu tam" id="odeme">Güvenli ödemeye geç</button>` : "";
    zarfCiz();
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const sil = e.target.closest("[data-sil]");
    if (sil) { sepet.splice(+sil.dataset.sil, 1); sepetCiz(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d;
    if (s.adet < 1) sepet.splice(+b.dataset.a, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };

  // ---------- 1. ODADA GÖR ----------
  let odaI = 0, odaAcik = -1;
  const odaSec = {};
  const odaKey = (j) => `oda-${ODA[odaI].id}-${j}`;
  const odaSi = (j) => odaSec[odaKey(j)] ?? ODA[odaI].p[j].v ?? 0;
  const odaFiyat = (j) => { const p = ODA[odaI].p[j]; return p.f + OLCU[p.o][odaSi(j)].d; };
  const odaKirp = (j, cA = 1) => { const o = ODA[odaI], p = o.p[j]; return kirp(`f/${o.img}.webp`, p.x, p.y, p.z || 3, cA); };
  $("#oda-sekme").innerHTML = ODA.map((o, i) => `<button role="tab" data-i="${i}" aria-selected="${i === 0}"><i style="background-image:url(f/${o.img}.webp)"></i>${o.ad}</button>`).join("");
  $("#oda-sahne").insertAdjacentHTML("afterbegin", ODA.map((o, i) => `<img src="f/${o.img}.webp" alt="${o.ad}" data-i="${i}" draggable="false"${i ? ' loading="lazy"' : ""}>`).join(""));
  function odaGit(i) {
    odaI = i; odaKartKapat();
    $$("#oda-sekme button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
    $$("#oda-sahne img").forEach((im) => im.classList.toggle("on", +im.dataset.i === i));
    const o = ODA[i];
    $("#oda-noktalar").innerHTML = o.p.map((p, j) => `<button class="nokta${p.x > 64 ? " sol" : ""}" data-j="${j}" style="left:${p.x}%;top:${p.y}%;--d:${500 + j * 160}ms" aria-label="${p.ad}, ${tl(p.f + OLCU[p.o][p.v || 0].d)}">${ARTI}<span class="et">${p.ad}</span></button>`).join("");
    $("#oda-liste").classList.remove("sabit");
    $("#oda-tur").textContent = `${o.tur} · ${o.p.length} ürün`;
    $("#oda-ad").textContent = o.ad;
    odaListeCiz();
  }
  function odaListeCiz() {
    const o = ODA[odaI];
    $("#oda-liste").innerHTML = o.p.map((p, j) => `<div class="ol" data-j="${j}" style="animation-delay:${j * 90}ms"><i class="kr" style="${odaKirp(j)}"></i><div><b>${p.ad}</b><small>${p.renk} · ${tl(odaFiyat(j))}</small></div><button class="ekle" data-hekle="${j}" aria-label="${p.ad} sepete ekle">${ARTI}</button></div>`).join("");
    const top = o.p.reduce((t, p, j) => t + odaFiyat(j), 0);
    $("#oda-alt").innerHTML = `<div class="toplam"><span>Odanın tamamı <span class="rozet">%10</span></span><span><s>${tl(top)}</s><b>${tl(top * 0.9)}</b></span></div><button class="btn kiremit tam" id="oda-hepsi">Odadaki her şeyi al</button>`;
  }
  function odaKartAc(j) {
    const o = ODA[odaI], p = o.p[j], O = OLCU[p.o], si = odaSi(j), kart = $("#oda-kart");
    odaAcik = j;
    $("#oda-ipucu").style.opacity = 0;
    $$("#oda-noktalar .nokta").forEach((n) => n.classList.toggle("on", +n.dataset.j === j));
    $$("#oda-liste .ol").forEach((r) => r.classList.toggle("isik", +r.dataset.j === j));
    kart.innerHTML = `<button class="kapat" data-okapat aria-label="Kartı kapat">✕</button>
      <div class="ok-ust"><i class="kr" style="${odaKirp(j)}"></i><div><span class="mono">${String(j + 1).padStart(2, "0")} · ${p.kat}</span><b>${p.ad}</b><small>${p.renk}</small><span class="ok-f">${tl(odaFiyat(j))}</span></div></div>
      ${O.length > 1 ? `<div class="ok-olcu">${O.map((x, k) => `<button data-os="${k}" class="${k === si ? "on" : ""}">${x.ad}${x.cm ? `<small>${x.cm}</small>` : ""}</button>`).join("")}</div>` : `<div class="ok-olcu tek"><span>Ölçü · ${etiket(O[0])}</span></div>`}
      <div class="ok-al"><button class="btn koyu" data-oekle>Sepete ekle</button>${p.u ? `<button class="btn cizgi" data-oincele>İncele</button>` : ""}</div>`;
    kart.classList.add("on");
    odaKartKonum();
    if (mobil()) setTimeout(() => kart.scrollIntoView({ block: "nearest", behavior: az ? "auto" : "smooth" }), 60);
  }
  function odaKartKonum() {
    if (odaAcik < 0) return;
    const kart = $("#oda-kart"), p = ODA[odaI].p[odaAcik];
    if (mobil()) { kart.style.left = kart.style.top = ""; return; }
    const s = $("#oda-sahne"), W = s.clientWidth, H = s.clientHeight, kw = kart.offsetWidth, kh = kart.offsetHeight;
    const px = (p.x / 100) * W, py = (p.y / 100) * H;
    let left = px + 30;
    if (left + kw > W - 14) left = px - 30 - kw;
    left = Math.max(14, Math.min(W - kw - 14, left));
    const top = Math.max(14, Math.min(H - kh - 14, py - kh / 2));
    kart.style.left = left + "px"; kart.style.top = top + "px";
  }
  function odaKartKapat() {
    odaAcik = -1;
    $("#oda-kart").classList.remove("on");
    $$("#oda-noktalar .nokta").forEach((n) => n.classList.remove("on"));
    $$("#oda-liste .ol").forEach((r) => r.classList.remove("isik"));
  }
  function odaEkle(j, set, kaynak) {
    const o = ODA[odaI], p = o.p[j], O = OLCU[p.o], si = odaSi(j), f = odaFiyat(j);
    sepeteEkle({ key: `${odaKey(j)}-${si}${set ? "-set" : ""}`, ad: p.ad, not: `${etiket(O[si])} · ${p.renk}${set ? " · Oda seti" : ""}`, f: set ? f * 0.9 : f, liste: f, ind: set, th: `<i class="kr" style="${odaKirp(j, 0.82)}"></i>` }, kaynak || $(`#oda-liste .ol[data-j="${j}"] .kr`));
  }
  $("#oda-sekme").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && +b.dataset.i !== odaI) odaGit(+b.dataset.i); });
  $("#oda-noktalar").addEventListener("click", (e) => { const n = e.target.closest(".nokta"); if (!n) return; +n.dataset.j === odaAcik ? odaKartKapat() : odaKartAc(+n.dataset.j); });
  $("#oda-kart").addEventListener("click", (e) => {
    if (e.target.closest("[data-okapat]")) return odaKartKapat();
    const os = e.target.closest("[data-os]");
    if (os) { odaSec[odaKey(odaAcik)] = +os.dataset.os; const j = odaAcik; odaKartAc(j); $("#oda-liste").classList.add("sabit"); odaListeCiz(); $(`#oda-liste .ol[data-j="${j}"]`).classList.add("isik"); return; }
    if (e.target.closest("[data-oekle]")) {
      const j = odaAcik, p = ODA[odaI].p[j];
      odaEkle(j, false, $("#oda-kart .kr"));
      bildir(`${p.ad} · ${etiket(OLCU[p.o][odaSi(j)])} sepette`);
      const b = $("#oda-kart [data-oekle]"); b.textContent = "Eklendi ✓"; setTimeout(() => { if (b.isConnected) b.textContent = "Bir tane daha ekle"; }, 1400);
      return;
    }
    if (e.target.closest("[data-oincele]")) { const u = URUN.find((x) => x.id === ODA[odaI].p[odaAcik].u); if (u) penAc(u, 0); }
  });
  $("#oda-liste").addEventListener("click", (e) => {
    const ek = e.target.closest("[data-hekle]");
    if (ek) { const j = +ek.dataset.hekle; odaEkle(j, false); ek.classList.add("tik"); setTimeout(() => ek.classList.remove("tik"), 1200); bildir(`${ODA[odaI].p[j].ad} sepette`); return; }
    const r = e.target.closest(".ol"); if (r) odaKartAc(+r.dataset.j);
  });
  $("#oda-liste").addEventListener("mouseover", (e) => { const r = e.target.closest(".ol"); $$("#oda-noktalar .nokta").forEach((n) => n.classList.toggle("isik", !!r && +n.dataset.j === +r.dataset.j)); });
  $("#oda-liste").addEventListener("mouseleave", () => $$("#oda-noktalar .nokta").forEach((n) => n.classList.remove("isik")));
  $("#oda-alt").addEventListener("click", (e) => {
    if (e.target.id !== "oda-hepsi") return;
    const o = ODA[odaI];
    o.p.forEach((p, j) => setTimeout(() => odaEkle(j, true), j * 160));
    setTimeout(() => bildir(`${o.ad}: ${o.p.length} ürün %10 indirimle sepette`), o.p.length * 160 + 250);
  });
  document.addEventListener("click", (e) => { if (odaAcik >= 0 && e.target.isConnected && !e.target.closest(".oda-kart,.nokta,.ol,.urun-pen,.cekmece")) odaKartKapat(); });
  odaGit(0);

  // ---------- 2. KOLEKSİYON ----------
  let filtre = "Tümü";
  const renkSec = {};
  const EDIT = `<a class="uk-edit" href="#olcu"><img src="f/r8.webp" alt="Beyaz kapitone yastıklı yatak" loading="lazy" draggable="false"><div><span class="mono">Ölçü sihirbazı</span><h3>Yatağın kaç santim? <em>Nevresimin ona göre.</em></h3><span class="ok">Ölçünü bul →</span></div></a>`;
  function filtreCiz() {
    $("#filtre").innerHTML = KATLAR.map((k) => `<button role="tab" data-k="${k}" class="${k === filtre ? "on" : ""}" aria-selected="${k === filtre}">${k}<sup>${k === "Tümü" ? URUN.length : URUN.filter((u) => u.kat === k).length}</sup></button>`).join("");
  }
  function kartHTML(u, i) {
    const ri = renkSec[u.id] || 0, v = u.r[ri], O = OLCU[u.o], vo = O[u.v];
    return `<article class="uk" data-id="${u.id}" style="animation-delay:${(i % 4) * 90}ms">
      <div class="uk-g">${img(v, "", u.ad)}${u.ind ? `<span class="rz ind">%${u.ind} indirim</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <button class="uk-hizli" data-hizli aria-label="${u.ad} hızlı ekle">${ARTI}<span>Hızlı ekle · ${vo.ad}</span></button></div>
      <div class="uk-b"><div><span class="mono">${u.kat} · <span data-rad>${v.ad}</span></span><b>${u.ad}</b></div><span class="f">${tl(fiyat(u, u.v))}${u.ind ? `<s>${tl(eski(u, u.v))}</s>` : ""}</span></div>
      <div class="renkler">${u.r.length > 1 ? u.r.map((r, j) => `<button data-ri="${j}" class="${j === ri ? "on" : ""}" style="background:${r.k}" aria-label="${r.ad}"></button>`).join("") : `<span style="background:${v.k}" title="${v.ad}"></span>`}</div>
    </article>`;
  }
  function izgaraCiz() {
    const liste = URUN.filter((u) => filtre === "Tümü" || u.kat === filtre);
    const kartlar = liste.map(kartHTML);
    if (filtre === "Tümü") kartlar.splice(6, 0, EDIT);
    $("#izgara").innerHTML = kartlar.join("");
  }
  function filtreGit(k) {
    if (k === filtre) return;
    filtre = k; filtreCiz();
    const g = $("#izgara"); g.classList.add("sol");
    setTimeout(() => { izgaraCiz(); g.classList.remove("sol"); }, az ? 0 : 320);
  }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) filtreGit(b.dataset.k); });
  $$("[data-git]").forEach((a) => a.addEventListener("click", () => filtreGit(a.dataset.git)));
  function renkDegis(kart, i) {
    const u = URUN.find((x) => x.id === kart.dataset.id), v = u.r[i], im = $(".uk-g img", kart);
    renkSec[u.id] = i;
    $$(".renkler button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    $("[data-rad]", kart).textContent = v.ad;
    im.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => im.classList.remove("gecis");
      im.onload = bitti;
      Object.assign(im.style, { objectPosition: v.p || "50% 50%", transformOrigin: v.p || "50% 50%" });
      im.style.setProperty("--z", v.z || 1);
      im.src = `f/${v.i}.webp`;
      if (im.complete) setTimeout(bitti, 30);
    }, 260);
  }
  function hizliEkle(u, ri, kaynak) {
    const v = u.r[ri], O = OLCU[u.o];
    sepeteEkle({ key: `${u.id}-${ri}-${u.v}`, ad: u.ad, not: `${etiket(O[u.v])} · ${v.ad}`, f: fiyat(u, u.v), liste: fiyat(u, u.v), th: img(v) }, kaynak);
    bildir(`${u.ad} · ${O[u.v].ad} sepette`);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    if (e.target.closest("[data-hizli]")) { hizliEkle(u, ri, $(".uk-g img", kart)); return; }
    penAc(u, ri);
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb && !rb.classList.contains("on") && matchMedia("(hover:hover)").matches) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });
  filtreCiz(); izgaraCiz();

  // Ürün penceresi
  const BAKIM_KAT = {
    Nevresim: [["yika", 40], ["agartmaYok"], ["tambur", 1], ["utu", 2], ["kuruYok"]],
    "Kırlent": [["yika", 30], ["agartmaYok"], ["asarak"], ["utu", 1], ["kuruYok"]],
    Havlu: [["yika", 40], ["agartmaYok"], ["tambur", 2], ["utuYok"], ["kuruYok"]],
    "Örtü & perde": [["yika", 30], ["agartmaYok"], ["asarak"], ["utu", 1], ["kuruYok"]],
  };
  const pm = { u: null, r: 0, o: 0, adet: 1 };
  function penAc(u, ri) {
    Object.assign(pm, { u, r: ri, o: u.v, adet: 1 });
    penCiz();
    document.body.classList.add("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "false");
    setTimeout(() => { const k = $("#urun-pen [data-kapat]"); if (k) k.focus({ preventScroll: true }); }, 80);
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = pm.u, v = u.r[pm.r], O = OLCU[u.o], fy = fiyat(u, pm.o);
    $("#urun-pen").innerHTML = `<div class="up-g">${img(v, "", u.ad)}<span class="mono">${u.kat}</span></div>
      <div class="up-b"><button class="kapat" data-kapat aria-label="Pencereyi kapat">✕</button>
        <span class="mono">Nest · ${u.kat} · ${v.ad}</span><h3>${u.ad}</h3>
        <span class="yildiz"><b>★ 4,${6 + (u.f % 4)}</b> · ${32 + (u.f % 140)} değerlendirme</span>
        <div class="fiyat">${tl(fy * pm.adet)}${u.ind ? `<s>${tl(eski(u, pm.o) * pm.adet)}</s>` : ""}</div>
        <div class="renkler">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === pm.r ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}"></button>`).join("")}<span class="up-renk-ad">${v.ad}</span></div>
        <span class="mono">Ölçü seç</span>
        <div class="olcu-sec">${O.map((o, j) => `<button data-o="${j}" class="${j === pm.o ? "on" : ""}"><b>${o.ad}</b>${o.cm ? `<small>${o.cm} cm</small>` : `<small>cm · ${tl(fiyat(u, j))}</small>`}</button>`).join("")}</div>
        ${O[pm.o].ic ? `<p class="takim-ic">${O[pm.o].ic}</p>` : ""}
        <div class="up-al"><div class="adet"><button data-adet="-1" aria-label="Azalt">−</button><span>${pm.adet}</span><button data-adet="1" aria-label="Artır">+</button></div><button class="btn koyu" data-pekle style="flex:1">Sepete ekle · ${tl(fy * pm.adet)}</button></div>
        <button class="numune-link" data-numune>Kumaşa dokunmak ister misin? Ücretsiz numune iste →</button>
        <details open><summary>Kumaş</summary><p>${u.kumas}</p></details>
        <details><summary>Bakım</summary><div class="bakim">${bakimHTML(BAKIM_KAT[u.kat])}</div></details>
        <details><summary>Kargo ve iade</summary><p>1 iş gününde kargoda. 30 gece boyunca kullan, beğenmezsen ücretsiz iade et. Kapıda ödeme seçeneği var.</p></details>
      </div>`;
    const sp = $(".up-renk-ad").previousElementSibling;
    if (u.r.length < 2 && sp) sp.style.pointerEvents = "none";
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const pr = e.target.closest("[data-pr]"); if (pr) { pm.r = +pr.dataset.pr; penCiz(); return; }
    const o = e.target.closest("[data-o]"); if (o) { pm.o = +o.dataset.o; penCiz(); return; }
    const a = e.target.closest("[data-adet]"); if (a) { pm.adet = Math.max(1, Math.min(9, pm.adet + +a.dataset.adet)); penCiz(); return; }
    if (e.target.closest("[data-numune]")) {
      penKapat();
      if (pm.u.kt != null) { ktSec = pm.u.kt; ktCiz(); yelpazeDiz(); }
      $("#kartela").scrollIntoView({ behavior: az ? "auto" : "smooth" });
      return;
    }
    if (e.target.closest("[data-pekle]")) {
      const u = pm.u, v = u.r[pm.r], O = OLCU[u.o];
      sepeteEkle({ key: `${u.id}-${pm.r}-${pm.o}`, ad: u.ad, not: `${etiket(O[pm.o])} · ${v.ad}`, f: fiyat(u, pm.o), liste: fiyat(u, pm.o), th: img(v), adet: pm.adet }, $(".up-g img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 520);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-g"); if (!g) return;
    const r = g.getBoundingClientRect(), im = $("img", g), v = pm.u.r[pm.r];
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = `scale(${(v.z || 1) * 1.8})`;
  });
  $("#urun-pen").addEventListener("mouseout", (e) => {
    const g = e.target.closest(".up-g"); if (!g || g.contains(e.relatedTarget)) return;
    const im = $("img", g), v = pm.u.r[pm.r];
    im.style.transform = ""; im.style.transformOrigin = v.p || "50% 50%";
  });

  // ---------- BAKIM SİMGELERİ ----------
  const nk = (n, cy) => Array.from({ length: n }, (_, i) => `<circle class="d" cx="${20 + (i - (n - 1) / 2) * 5.5}" cy="${cy}" r="1.7"/>`).join("");
  const UTU = `<path d="M4 27h32v-6c0-6-4-10-10-10H15c-5 0-8 4-11 16z"/><path d="M15 11c0-4 3-6 7-6h9"/>`;
  const BAKIM = {
    yika: (n) => [`<svg viewBox="0 0 40 34"><path d="M4 9l4 20h24l4-20"/><path d="M4 9c3 3 5 3 8 0s5-3 8 0 5 3 8 0 5-3 8 0"/><text x="20" y="25">${n}</text></svg>`, `${n}°C yıkama`],
    agartmaYok: () => [`<svg viewBox="0 0 40 34"><path d="M20 4l16 26H4z"/><path d="M9 8l22 22M31 8L9 30"/></svg>`, "Ağartıcı yok"],
    tambur: (n) => [`<svg viewBox="0 0 40 34"><rect x="5" y="3" width="30" height="28" rx="3"/><circle cx="20" cy="17" r="10"/>${nk(n, 17)}</svg>`, n > 1 ? "Orta ısı kurutma" : "Düşük ısı kurutma"],
    asarak: () => [`<svg viewBox="0 0 40 34"><rect x="5" y="3" width="30" height="28" rx="3"/><path d="M20 8v18"/></svg>`, "Asarak kurut"],
    utu: (n) => [`<svg viewBox="0 0 40 34">${UTU}${nk(n, 20)}</svg>`, n > 1 ? "Orta ısı ütü" : "Düşük ısı ütü"],
    utuYok: () => [`<svg viewBox="0 0 40 34">${UTU}<path d="M6 5l28 25M34 5L6 30"/></svg>`, "Ütü yok"],
    kuruYok: () => [`<svg viewBox="0 0 40 34"><circle cx="20" cy="17" r="12"/><path d="M9 6l22 22M31 6L9 28"/></svg>`, "Kuru temizleme yok"],
  };
  function bakimHTML(l) { return l.map(([k, n]) => { const [s, t] = BAKIM[k](n); return `<span title="${t}">${s}${t}</span>`; }).join(""); }

  // ---------- 3. KUMAŞ KARTELASI ----------
  let ktSec = 2;
  const yelpaze = $("#yelpaze");
  const gosterilen = new Set();
  yelpaze.innerHTML = KUMAS.map((k, i) => `<button class="yaprak" data-i="${i}" style="--i:${i}" aria-label="${k.ad}, ${k.tur}, ${k.gsm} GSM"><span class="yp-ic" style="clip-path:${ZZY}"><span class="yp-doku" style="background-image:url(f/${k.t}.webp)"></span><span class="yp-et"><b>${k.ad}</b><small>${k.kod} · ${k.gsm} GSM</small></span></span></button>`).join("") + `<span class="perno"></span><span class="yelpaze-ipucu mono">Bir kumaşa dokun · ← → ile gez</span>`;
  function yelpazeDiz() {
    const n = KUMAS.length, acik = yelpaze.classList.contains("acik"), ac = mobil() ? 58 : 84;
    $$(".yaprak", yelpaze).forEach((el, i) => {
      let a = acik ? -ac / 2 + (ac / (n - 1)) * i : (i - (n - 1) / 2) * 0.9;
      if (acik) a += i < ktSec ? -4 : i > ktSec ? 4 : 0;
      el.style.setProperty("--a", a.toFixed(2) + "deg");
      el.style.setProperty("--y", acik && i === ktSec ? (mobil() ? "-20px" : "-34px") : "0px");
      el.style.zIndex = acik && i === ktSec ? 30 : i;
      el.classList.toggle("on", acik && i === ktSec);
    });
    yelpaze.classList.toggle("secili", acik);
  }
  new IntersectionObserver((es, ob) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    ob.disconnect();
    yelpaze.classList.add("acik", "acilis"); yelpazeDiz();
    setTimeout(() => yelpaze.classList.remove("acilis"), 2000);
  }), { threshold: 0.35 }).observe(yelpaze);
  function ktGit(i, odak) {
    i = (i + KUMAS.length) % KUMAS.length;
    if (i === ktSec) return;
    ktSec = i;
    if (!yelpaze.classList.contains("acik")) yelpaze.classList.add("acik");
    yelpazeDiz(); ktCiz();
    if (odak) $$(".yaprak", yelpaze)[i].focus({ preventScroll: true });
  }
  yelpaze.addEventListener("click", (e) => { const y = e.target.closest(".yaprak"); if (y) ktGit(+y.dataset.i); });
  yelpaze.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); ktGit(ktSec + 1, true); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); ktGit(ktSec - 1, true); }
  });
  const IK = {
    iplik: `<svg viewBox="0 0 16 16"><path d="M3 13c3-1 4-4 5-6s3-4 5-4"/><circle cx="4" cy="4" r="2"/></svg>`,
    gramaj: `<svg viewBox="0 0 16 16"><path d="M3 14h10l-1.5-8h-7z"/><circle cx="8" cy="4" r="1.6"/></svg>`,
    dokuma: `<svg viewBox="0 0 16 16"><path d="M2 5h12M2 8h12M2 11h12M5 2v12M8 2v12M11 2v12"/></svg>`,
    bakim: `<svg viewBox="0 0 16 16"><path d="M2 4l2 9h8l2-9"/><path d="M2 4c1.5 1.5 3 1.5 4 0s3-1.5 4 0 3 1.5 4 0"/></svg>`,
  };
  function ktCiz(ilk) {
    const k = KUMAS[ktSec], doku = $("#kt-doku"), b = $("#kt-buyuk");
    const eski = doku.style.backgroundImage;
    if (eski && !ilk) { b.style.backgroundImage = eski; b.style.backgroundSize = "cover"; b.style.backgroundPosition = "center"; }
    doku.style.backgroundImage = `url(f/${k.t}.webp)`;
    $("#kt-lup").style.backgroundImage = `url(f/${k.t}.webp)`;
    if (!ilk) { serilme(doku, 1400); yeniden(b, "supur"); }
    $("#kt-ad").innerHTML = `<div><span class="mono">${k.kod} · ${k.tur}</span><h3>${k.ad}</h3></div><span class="ipucu">İmleci gezdir · dokuya yaklaş</span>`;
    const p = Math.round(((k.gsm - 150) / (750 - 150)) * 100);
    $("#kt-spek").innerHTML = `
      <div><dt>${IK.iplik}İplik</dt><dd>${k.iplik}</dd></div>
      <div style="animation-delay:70ms"><dt>${IK.gramaj}Gramaj</dt><dd><b>${k.gsm}</b> GSM<div class="gsm"><i data-p="${p}%"></i></div><div class="gsm-et"><span>Hafif</span><span>Orta</span><span>Yoğun</span></div></dd></div>
      <div style="animation-delay:140ms"><dt>${IK.dokuma}Dokuma</dt><dd>${k.dokuma}<small>${k.not}</small></dd></div>
      <div style="animation-delay:210ms"><dt>${IK.bakim}Bakım</dt><dd class="bakim">${bakimHTML(k.bakim)}</dd></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => { const i = $("#kt-spek .gsm i"); if (i) i.style.setProperty("--p", i.dataset.p); }));
    zarfCiz();
  }
  function zarfCiz() {
    const n = numuneler(), k = KUMAS[ktSec], var_ = n.some((s) => s.t === k.t), btn = $("#numune-btn");
    $("#zarf-say").textContent = `${n.length} / 3`;
    $("#bas-numune").textContent = n.length;
    $("#zarf-slot").innerHTML = [0, 1, 2].map((i) => {
      const s = n[i];
      if (!s) return `<div class="zarf-slot">${i + 1}</div>`;
      const yeni = !gosterilen.has(s.key);
      return `<div class="zarf-slot"><i style="background-image:url(f/${s.t}.webp);clip-path:${ZZK};${yeni ? "animation-delay:.45s" : "animation:none"}"></i><small>${s.kumasAd}</small><button data-nsil="${s.key}" aria-label="${s.kumasAd} numunesini çıkar">✕</button></div>`;
    }).join("");
    gosterilen.clear(); n.forEach((s) => gosterilen.add(s.key));
    btn.textContent = var_ ? `${k.ad} zarfta ✓ · Çıkar` : n.length >= 3 ? "Zarf dolu · 3 / 3" : `${k.ad} numunesi ekle · 0 TL`;
    btn.classList.toggle("pasif", !var_ && n.length >= 3);
    btn.classList.toggle("kiremit", !var_);
    btn.classList.toggle("cizgi", var_);
  }
  $("#zarf-slot").addEventListener("click", (e) => {
    const b = e.target.closest("[data-nsil]"); if (!b) return;
    const i = sepet.findIndex((s) => s.key === b.dataset.nsil);
    if (i > -1) { const ad = sepet[i].kumasAd; sepet.splice(i, 1); sepetCiz(); bildir(`${ad} numunesi çıkarıldı`); }
  });
  $("#numune-btn").onclick = () => {
    const k = KUMAS[ktSec], n = numuneler(), mevcut = n.find((s) => s.t === k.t);
    if (mevcut) { sepet.splice(sepet.indexOf(mevcut), 1); sepetCiz(); bildir(`${k.ad} numunesi zarftan çıkarıldı`); return; }
    if (n.length >= 3) { yeniden($("#zarf"), "salla"); bildir("En fazla 3 numune seçebilirsin"); return; }
    const hedef = $$("#zarf-slot .zarf-slot")[n.length];
    const kl = document.createElement("i");
    kl.style.cssText = `background-image:url(f/${k.t}.webp);background-size:cover;background-position:center;clip-path:${ZZK};border-radius:0`;
    ucur($("#kt-buyuk"), kl, hedef);
    sepet.push({ key: "n-" + k.t, ad: `Numune · ${k.ad}`, kumasAd: k.ad, t: k.t, not: `10×10 cm kumaş · ${k.tur}`, f: 0, liste: 0, adet: 1, numune: true, th: `<i class="kr" style="background-image:url(f/${k.t}.webp);background-size:cover;background-position:center;clip-path:${ZZK}"></i>` });
    sepetCiz(); setTimeout(zipla, az ? 0 : 700);
    bildir(n.length + 1 === 3 ? `${k.ad} eklendi · zarfın hazır, 3/3` : `${k.ad} numunesi zarfa eklendi · ${n.length + 1}/3`);
  };
  // Lup ve eğim
  const ktb = $("#kt-buyuk"), lup = $("#kt-lup");
  const inceImlec = matchMedia("(hover:hover) and (pointer:fine)");
  ktb.addEventListener("pointermove", (e) => {
    if (!inceImlec.matches) return;
    const r = ktb.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, Z = 2.6, L = 150;
    ktb.classList.add("lup");
    lup.style.left = x + "px"; lup.style.top = y + "px";
    lup.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    lup.style.backgroundPosition = `${-(x * Z - L / 2)}px ${-(y * Z - L / 2)}px`;
    ktb.style.setProperty("--ry", ((x / r.width - 0.5) * 7).toFixed(2) + "deg");
    ktb.style.setProperty("--rx", (-(y / r.height - 0.5) * 7).toFixed(2) + "deg");
  });
  ktb.addEventListener("pointerleave", () => { ktb.classList.remove("lup"); ktb.style.setProperty("--rx", "0deg"); ktb.style.setProperty("--ry", "0deg"); });
  $(".gr-kart").addEventListener("click", () => { ktSec = 9; yelpazeDiz(); ktCiz(); });
  yelpazeDiz(); ktCiz(true);

  // ---------- 4. YATAK ÖLÇÜSÜ SİHİRBAZI ----------
  const sh = { tip: "cift", yastik: 2, yuk: 25, carsaf: "lastikli", kumas: 1, renk: 0, adim: 0 };
  const svg = $("#yatak-svg");
  svg.innerHTML = `<defs><pattern id="sh-doku" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,.22)" stroke-width="2"/></pattern></defs>
    <rect class="g-golge" rx="18"/><rect class="g-baza" rx="10"/><rect class="g-basluk" rx="6"/><rect class="g-yatak" rx="9"/>
    <rect class="g-nev" rx="12"/><rect class="g-desen" rx="12"/><rect class="g-kivrim" rx="12"/><rect class="g-dikis" rx="8"/><rect class="g-kontur" rx="9"/>
    <g class="g-yastiklar">${Array.from({ length: 6 }, () => `<g class="g-yastik"><rect class="d" rx="12"/><rect class="i" rx="8"/></g>`).join("")}</g>
    <text class="g-sark"></text>
    ${["gen", "boy", "ngen", "nboy"].map((k) => `<g class="g-olcu${k[0] === "n" ? " nev" : ""}"><line class="oc"/><line class="u1"/><line class="u2"/><text></text></g>`).join("")}`;
  const S = 1.25, CX = 260, Y0 = 72, NT = 20;
  const at = (el, o) => { for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? +o[k].toFixed(2) : o[k]); };
  const kutu = (el, x, y, w, h) => at(el, { x, y, width: Math.max(0, w), height: Math.max(0, h) });
  const [gGen, gBoy, gNgen, gNboy] = $$(".g-olcu", svg);
  function olcuCiz(g, x1, y1, x2, y2, metin, dikey) {
    const [oc, u1, u2] = $$("line", g), t = $("text", g);
    at(oc, { x1, y1, x2, y2 });
    if (dikey) { at(u1, { x1: x1 - 6, y1, x2: x1 + 6, y2: y1 }); at(u2, { x1: x2 - 6, y1: y2, x2: x2 + 6, y2 }); }
    else { at(u1, { x1, y1: y1 - 6, x2: x1, y2: y1 + 6 }); at(u2, { x1: x2, y1: y2 - 6, x2, y2: y2 + 6 }); }
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    t.textContent = metin;
    at(t, { x: mx, y: my + 4 });
    dikey ? t.setAttribute("transform", `rotate(-90 ${mx.toFixed(1)} ${my.toFixed(1)})`) : t.removeAttribute("transform");
  }
  function yastikYer(w, n) {
    const per = w >= 140 ? 2 : 1, px = [], py = [], po = [];
    for (let i = 0; i < 6; i++) {
      const row = Math.floor(i / per), col = i % per;
      let inRow = Math.min(per, n - row * per); if (inRow < 1) inRow = per;
      const rowW = inRow * 70 + (inRow - 1) * 6;
      px.push(-rowW / 2 + 35 + Math.min(col, inRow - 1) * 76 + (row % 2 ? 3 : 0));
      py.push(31 + row * 17);
      po.push(i < n ? 1 : 0);
    }
    return { px, py, po };
  }
  function shHedef() { const y = YATAK[sh.tip]; return { w: y.w, nw: y.nw, ...yastikYer(y.w, sh.yastik), renk: SRENK[sh.renk].k }; }
  function shCiz(c) {
    const w = c.w * S, l = 200 * S, nw = c.nw * S, nl = 220 * S, x0 = CX - w / 2, nx = CX - nw / 2, ny = Y0 + NT * S;
    kutu($(".g-golge", svg), x0 - 14, Y0 - 8, w + 28, l + 26);
    kutu($(".g-baza", svg), x0 - 9, Y0 - 6, w + 18, l + 14);
    kutu($(".g-basluk", svg), x0 - 14, Y0 - 22, w + 28, 16);
    kutu($(".g-yatak", svg), x0, Y0, w, l);
    const nev = $(".g-nev", svg); kutu(nev, nx, ny, nw, nl); nev.style.fill = c.renk;
    kutu($(".g-desen", svg), nx, ny, nw, nl);
    kutu($(".g-kivrim", svg), nx, ny, nw, 22 * S);
    kutu($(".g-dikis", svg), nx + 7, ny + 7, nw - 14, nl - 14);
    kutu($(".g-kontur", svg), x0, Y0, w, l);
    $$(".g-yastik", svg).forEach((g, i) => {
      const pw = 70 * S, ph = 50 * S;
      g.setAttribute("transform", `translate(${(CX + c.px[i] * S).toFixed(1)} ${(Y0 + c.py[i] * S).toFixed(1)})`);
      g.style.opacity = c.po[i].toFixed(3);
      kutu(g.children[0], -pw / 2, -ph / 2, pw, ph);
      kutu(g.children[1], -pw / 2 + 7, -ph / 2 + 7, pw - 14, ph - 14);
    });
    const sag = Math.max(x0 + w, nx + nw);
    olcuCiz(gGen, x0, Y0 - 40, x0 + w, Y0 - 40, `${Math.round(c.w)} cm`);
    olcuCiz(gBoy, sag + 24, Y0, sag + 24, Y0 + l, "200 cm", true);
    olcuCiz(gNgen, nx, ny + nl + 24, nx + nw, ny + nl + 24, `nevresim ${Math.round(c.nw)} cm`);
    olcuCiz(gNboy, nx - 24, ny, nx - 24, ny + nl, "220 cm", true);
    const sk = $(".g-sark", svg);
    at(sk, { x: CX, y: Y0 + l + (ny + nl - Y0 - l) / 2 + 4 });
    sk.textContent = `yan sarkma ${Math.round((c.nw - c.w) / 2)} cm · ayak ucu ${NT + 20} cm`;
  }
  let cur = null, tw = 0;
  const karistir = (a, b, e) => { const o = {}; for (const k in b) o[k] = Array.isArray(b[k]) ? b[k].map((v, i) => a[k][i] + (v - a[k][i]) * e) : typeof b[k] === "number" ? a[k] + (b[k] - a[k]) * e : b[k]; return o; };
  function shAnim(cizgiler) {
    const hedef = shHedef();
    if (cizgiler) [gGen, gBoy, gNgen, gNboy].forEach((g) => yeniden(g, "ciz"));
    if (!cur || az) { cur = hedef; shCiz(cur); return; }
    const bas = cur, t0 = performance.now(), D = 1000;
    cancelAnimationFrame(tw);
    const k = (t) => {
      const p = Math.min(1, (t - t0) / D), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      cur = karistir(bas, hedef, e); shCiz(cur);
      if (p < 1) tw = requestAnimationFrame(k);
    };
    tw = requestAnimationFrame(k);
  }
  $("#yatak-sec").innerHTML = Object.entries(YATAK).map(([k, y]) => {
    const w = (y.w / 200) * 46, np = y.w >= 140 ? 2 : 1, pw = 16, top = np * pw + (np - 1) * 2;
    return `<button data-t="${k}" class="${k === sh.tip ? "on" : ""}" aria-pressed="${k === sh.tip}"><svg viewBox="0 0 62 70"><rect class="y" x="${31 - w / 2}" y="8" width="${w}" height="56" rx="4"/><rect class="n" x="${31 - w / 2 - 3}" y="27" width="${w + 6}" height="40" rx="4"/>${Array.from({ length: np }, (_, i) => `<rect class="p" x="${31 - top / 2 + i * 18}" y="11" width="${pw}" height="10" rx="3"/>`).join("")}</svg><b>${y.ad}</b><small>${y.w}×${y.l} cm</small></button>`;
  }).join("");
  $("#kumas-sec").innerHTML = KSET.map((k, i) => `<button data-k="${i}" class="${i === sh.kumas ? "on" : ""}"><span><b>${k.ad}</b><small>${k.not}</small></span><span>${k.et}</span></button>`).join("");
  $("#set-renk").innerHTML = SRENK.map((r, i) => `<button data-r="${i}" class="${i === sh.renk ? "on" : ""}"><i style="--c:${r.k}"></i>${r.ad}</button>`).join("");
  function yanCiz() {
    const h = sh.yuk * 1.3, top = 78 - h, las = sh.carsaf === "lastikli";
    $("#yan-svg").innerHTML = `<line class="z" x1="6" y1="100" x2="196" y2="100"/><rect class="b" x="16" y="78" width="170" height="16" rx="3"/><rect class="b" x="22" y="94" width="8" height="6"/><rect class="b" x="172" y="94" width="8" height="6"/>
      <rect class="m" x="18" y="${top}" width="166" height="${h}" rx="6"/>
      ${las ? `<path class="c" d="M14 ${top + h * 0.78} V${top + 5} Q14 ${top - 3} 22 ${top - 3} H180 Q188 ${top - 3} 188 ${top + 5} V${top + h * 0.78}"/>` : `<path class="c" d="M8 ${top + h + 12} V${top + 4} Q8 ${top - 3} 16 ${top - 3} H186 Q194 ${top - 3} 194 ${top + 4} V${top + h + 12}"/>`}
      <line class="o" x1="206" y1="${top}" x2="206" y2="78"/><line class="o" x1="202" y1="${top}" x2="210" y2="${top}"/><line class="o" x1="202" y1="78" x2="210" y2="78"/>
      <text x="210" y="${top - 7}" text-anchor="end">${sh.yuk} cm</text>`;
  }
  function yastikIkon() { $("#yastik-ikon").innerHTML = Array.from({ length: sh.yastik }, (_, i) => `<i style="animation-delay:${i * 40}ms"></i>`).join(""); $("#yastik-say").textContent = sh.yastik; }
  const cepHesap = () => Math.max(20, Math.ceil((sh.yuk + 5) / 5) * 5);
  function shFiyat() { const y = YATAK[sh.tip], k = KSET[sh.kumas]; return yuvarla(y.taban * k.k + Math.max(0, sh.yastik - y.dahil) * 140 * k.k + (sh.carsaf === "lastikli" ? 60 : 0)); }
  const yaz = (sel, v) => { const el = $(sel); if (el.textContent !== v) { el.textContent = v; yeniden(el, "tazele"); } };
  let fGos = 0, fAnim = 0;
  function fiyatSay(h) {
    const bas = fGos, t0 = performance.now();
    cancelAnimationFrame(fAnim);
    const k = (t) => { const p = az ? 1 : Math.min(1, (t - t0) / 750), e = 1 - Math.pow(1 - p, 3); fGos = bas + (h - bas) * e; $("#sh-fiyat").textContent = tl(fGos); if (p < 1) fAnim = requestAnimationFrame(k); };
    fAnim = requestAnimationFrame(k);
  }
  function shOzet() {
    const y = YATAK[sh.tip], las = sh.carsaf === "lastikli";
    yaz("#oz-nev", `${y.nw} × ${y.nl} cm`);
    $("#oz-carsaf-ad").textContent = las ? "Lastikli çarşaf" : "Düz çarşaf";
    yaz("#oz-carsaf", las ? `${y.w} × ${y.l} + ${cepHesap()} cm` : `${y.duz[0]} × ${y.duz[1]} cm`);
    yaz("#oz-yastik", `${sh.yastik} × 50 × 70 cm`);
    const ek = Math.max(0, sh.yastik - y.dahil);
    $("#oz-not").textContent = `${KSET[sh.kumas].ad} · ${SRENK[sh.renk].ad}${ek ? ` · +${ek} ek kılıf` : ""}`;
    fiyatSay(shFiyat());
  }
  function shAdim(a) {
    sh.adim = Math.max(0, Math.min(2, a));
    $$(".sh-adim").forEach((x) => x.classList.toggle("on", +x.dataset.a === sh.adim));
    $$("#sh-adim-bar button").forEach((b, i) => { b.classList.toggle("on", i === sh.adim); b.classList.toggle("gecti", i < sh.adim); });
    $("#sh-geri").classList.toggle("gizli", sh.adim === 0);
    $("#sh-ileri").classList.toggle("gizli", sh.adim === 2);
  }
  $("#sh-adim-bar").addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) shAdim(+b.dataset.a); });
  $("#sh-geri").onclick = () => shAdim(sh.adim - 1);
  $("#sh-ileri").onclick = () => shAdim(sh.adim + 1);
  $("#yatak-sec").addEventListener("click", (e) => {
    const b = e.target.closest("[data-t]"); if (!b || b.dataset.t === sh.tip) return;
    sh.tip = b.dataset.t; sh.yastik = YATAK[sh.tip].vars;
    $$("#yatak-sec button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    yastikIkon(); shAnim(true); shOzet();
  });
  const yastikDegis = (d) => {
    const y = YATAK[sh.tip], n = Math.max(y.min, Math.min(y.max, sh.yastik + d));
    if (n === sh.yastik) { bildir(d > 0 ? `${y.ad} yatakta en fazla ${y.max} yastık önerilir` : "En az 1 yastık"); return; }
    sh.yastik = n; yastikIkon(); shAnim(); shOzet();
  };
  $("#yastik-az").onclick = () => yastikDegis(-1);
  $("#yastik-art").onclick = () => yastikDegis(1);
  const yr = $("#yukseklik");
  const yukGuncelle = () => { sh.yuk = +yr.value; $("#yuk-d").textContent = sh.yuk; yr.style.setProperty("--p", ((yr.value - yr.min) / (yr.max - yr.min)) * 100 + "%"); yanCiz(); shOzet(); };
  yr.addEventListener("input", yukGuncelle);
  $("#carsaf").addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b) return; sh.carsaf = b.dataset.v; $$("#carsaf button").forEach((x) => x.classList.toggle("on", x === b)); yanCiz(); shOzet(); });
  $("#kumas-sec").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; sh.kumas = +b.dataset.k; $$("#kumas-sec button").forEach((x) => x.classList.toggle("on", x === b)); shOzet(); });
  $("#set-renk").addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (!b) return; sh.renk = +b.dataset.r; $$("#set-renk button").forEach((x) => x.classList.toggle("on", x === b)); shAnim(); shOzet(); });
  const yatakIkon = (renk) => `<svg viewBox="0 0 66 80"><rect x="13" y="9" width="40" height="62" rx="5" fill="#FDFBF7" stroke="#CDC2AE"/><rect x="9" y="26" width="48" height="50" rx="6" fill="${renk}" stroke="rgba(46,42,36,.15)"/><rect x="17" y="13" width="14" height="10" rx="3" fill="#fff" stroke="#D2C8B5"/><rect x="35" y="13" width="14" height="10" rx="3" fill="#fff" stroke="#D2C8B5"/></svg>`;
  $("#sh-ekle").onclick = () => {
    const y = YATAK[sh.tip], k = KSET[sh.kumas], r = SRENK[sh.renk], f = shFiyat(), las = sh.carsaf === "lastikli", cep = cepHesap();
    const kl = document.createElement("i"); kl.style.cssText = `background:${r.k};border-radius:12px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)`;
    sepeteEkle({ key: `set-${sh.tip}-${sh.kumas}-${sh.renk}-${sh.yastik}-${sh.carsaf}-${cep}`, ad: `${k.ad} nevresim takımı · ${y.ad}`, not: `${r.ad} · Nevresim ${y.nw}×${y.nl} · ${las ? `Lastikli ${y.w}×${y.l}+${cep}` : `Düz ${y.duz[0]}×${y.duz[1]}`} · ${sh.yastik} kılıf 50×70`, f, liste: f, th: yatakIkon(r.k) }, $(".g-nev", svg), kl);
    bildir(`${y.ad} takım sepette · ${tl(f)}`);
  };
  yastikIkon(); yukGuncelle(); shAdim(0);
  new IntersectionObserver((es, ob) => es.forEach((e) => { if (e.isIntersecting) { ob.disconnect(); [gGen, gBoy, gNgen, gNboy].forEach((g) => yeniden(g, "ciz")); } }), { threshold: 0.4 }).observe(svg);
  shAnim();

  // ---------- 5. RENK UYUMU ----------
  let rnGrup = "duvar", rnSec = 0, rnSon = null;
  function eslestir(r, grup) {
    const puan = (tags) => tags.reduce((t, g, j) => t + (r.u[g] || 0) * (j ? 0.7 : 1), 0);
    const aday = [];
    URUN.forEach((u) => {
      if (grup === "koltuk" && u.kat !== "Kırlent" && u.id !== "yulaf") return;
      u.r.forEach((v, vi) => { const s = puan(v.t); if (s > 0) aday.push({ u, vi, s }); });
    });
    aday.sort((a, b) => b.s - a.s || a.u.f - b.u.f);
    const max = grup === "koltuk" ? 2 : 1, sec = [], say = {}, idler = new Set();
    const al = (a) => { sec.push(a); say[a.u.kat] = (say[a.u.kat] || 0) + 1; idler.add(a.u.id); };
    for (const a of aday) if (sec.length < 3 && !idler.has(a.u.id) && (say[a.u.kat] || 0) < max) al(a);
    for (const a of aday) if (sec.length < 3 && !idler.has(a.u.id)) al(a);
    const kum = KUMAS.map((k) => ({ k, s: puan(k.t2) })).sort((a, b) => b.s - a.s)[0].k;
    return { sec, kum };
  }
  function rnCipler() {
    $("#rn-cipler").innerHTML = RENK[rnGrup].map((r, i) => `<button data-i="${i}" class="${i === rnSec ? "on" : ""}" style="--c:${r.k};animation-delay:${i * 60}ms" aria-pressed="${i === rnSec}"><i></i><span>${r.ad}</span><small>${r.kod}</small></button>`).join("");
  }
  function panoCiz(hemen) {
    const r = RENK[rnGrup][rnSec], sonuc = eslestir(r, rnGrup), pano = $("#pano");
    rnSon = sonuc;
    pano.style.setProperty("--duvar", r.k);
    pano.classList.toggle("koyu", !!r.koyu);
    $("#rn-not").textContent = r.not;
    $("#rn-liste").innerHTML = sonuc.sec.map((a, i) => { const v = a.u.r[a.vi]; return `<div class="rl" data-pn="${i}" style="animation-delay:${i * 90}ms;cursor:pointer"><i style="background:${v.k}"></i><span>${a.u.ad}<small>${v.ad} · ${etiket(OLCU[a.u.o][a.u.v])}</small></span><b>${tl(fiyat(a.u, a.u.v))}</b></div>`; }).join("");
    const ciz = () => {
      pano.classList.remove("cik");
      pano.innerHTML = `<span class="pn-etiket mono">${rnGrup === "duvar" ? "Duvar" : "Koltuk"} · ${r.ad} · ${r.kod}</span>
        ${sonuc.sec.map((a, i) => { const v = a.u.r[a.vi]; return `<figure class="pt pt${i + 1}" style="--d:${i * 150}ms"><div class="pt-g" data-pac="${i}" style="cursor:pointer">${img(v, "", a.u.ad)}</div><figcaption><span><b>${a.u.ad}</b><small>${v.ad} · ${tl(fiyat(a.u, a.u.v))}</small></span><button data-pekle2="${i}" aria-label="${a.u.ad} sepete ekle">${ARTI}</button></figcaption></figure>`; }).join("")}
        <div class="pt pt-k" style="--d:480ms"><i style="background-image:url(f/${sonuc.kum.t}.webp);clip-path:${ZZ}"></i><span class="mono">${sonuc.kum.kod} · ${sonuc.kum.ad}</span></div>
        <div class="pn-palet">${[r.k, ...sonuc.sec.map((a) => a.u.r[a.vi].k)].map((c, i) => `<i style="background:${c};--d:${700 + i * 90}ms"></i>`).join("")}<span class="mono">Palet</span></div>`;
    };
    if (hemen || az) return ciz();
    pano.classList.add("cik");
    clearTimeout(pano._t); pano._t = setTimeout(ciz, 380);
  }
  function panoEkle(i, kaynak) {
    const a = rnSon.sec[i], u = a.u, v = u.r[a.vi], O = OLCU[u.o];
    sepeteEkle({ key: `${u.id}-${a.vi}-${u.v}`, ad: u.ad, not: `${etiket(O[u.v])} · ${v.ad}`, f: fiyat(u, u.v), liste: fiyat(u, u.v), th: img(v) }, kaynak);
  }
  $("#rn-sekme").addEventListener("click", (e) => {
    const b = e.target.closest("[data-g]"); if (!b || b.dataset.g === rnGrup) return;
    rnGrup = b.dataset.g; rnSec = 0;
    $$("#rn-sekme button").forEach((x) => x.classList.toggle("on", x === b));
    rnCipler(); panoCiz();
  });
  $("#rn-cipler").addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]"); if (!b || +b.dataset.i === rnSec) return;
    rnSec = +b.dataset.i;
    $$("#rn-cipler button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    panoCiz();
  });
  $("#pano").addEventListener("click", (e) => {
    const ek = e.target.closest("[data-pekle2]");
    if (ek) { const i = +ek.dataset.pekle2; panoEkle(i, $(`.pt${i + 1} img`, $("#pano"))); bildir(`${rnSon.sec[i].u.ad} sepette`); return; }
    const ac = e.target.closest("[data-pac]");
    if (ac) { const a = rnSon.sec[+ac.dataset.pac]; penAc(a.u, a.vi); }
  });
  $("#rn-liste").addEventListener("click", (e) => { const r = e.target.closest("[data-pn]"); if (r) { const a = rnSon.sec[+r.dataset.pn]; penAc(a.u, a.vi); } });
  $("#rn-hepsi").onclick = () => {
    rnSon.sec.forEach((a, i) => setTimeout(() => panoEkle(i, $(`.pt${i + 1} img`, $("#pano"))), i * 170));
    setTimeout(() => bildir("Panodaki 3 ürün sepette"), 3 * 170 + 200);
  };
  rnCipler(); panoCiz(true);

  // ---------- KLAVYE VE BOYUT ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) return penKapat();
    if (document.body.classList.contains("sepet-acik")) return sepetKapat();
    if (odaAcik >= 0) odaKartKapat();
  });
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { yelpazeDiz(); odaKartKonum(); }, 120); });
  sepetCiz();
})();
