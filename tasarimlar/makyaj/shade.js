(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const TLF = new Intl.NumberFormat("tr-TR"); // her çağrıda yeni biçimleyici kurmamak için (açılıştaki uzun görevi kısaltır)
  const tl = (n) => TLF.format(Math.round(n)) + " TL";
  const iki = (n) => String(n).padStart(2, "0");
  const sinir = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Küçük görünen görseller için hafif kopyalar (f/kk 320px, f/k 640px); büyük kullanımlar f/ aslını alır
  const fotoK = (id) => `f/kk/${id}.webp`;
  const SS = (id, sizes) => `src="f/${id}.webp" srcset="f/kk/${id}.webp 320w, f/k/${id}.webp 640w, f/${id}.webp 1000w" sizes="${sizes}"`;
  const KART_S = "(max-width:820px) 48vw, (max-width:1100px) 23vw, 320px";
  const fareVar = matchMedia("(hover: hover)").matches; // dokunmatikte üzerine gelme görseli hiç görünmez, yüklenmez

  // ---------- RENK ARAÇLARI ----------
  const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgb2hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(sinir(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  const karis = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(...A.map((v, i) => v + (B[i] - v) * t)); };
  const acik = (h, t) => karis(h, "#ffffff", t);
  const koyu = (h, t) => karis(h, "#000000", t);
  const parlaklik = (h) => { const [r, g, b] = hex2rgb(h); return (0.3 * r + 0.59 * g + 0.11 * b) / 255; };
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }

  // ---------- VERİ ----------
  const RUJ_F = 449;
  const RUJ = [
    { k: "R01", ad: "Kiraz Likörü", r: "#8E1230", not: "Şaraba çalan derin kiraz. Gece için, tek katta yoğun." },
    { k: "R02", ad: "Opera Kırmızısı", r: "#C4142F", not: "Mavi alt tonlu klasik kırmızı; dişleri daha beyaz gösterir." },
    { k: "R03", ad: "Mercan Gece", r: "#DA4A3A", not: "Turuncuya kayan canlı mercan. Bronz tende ışıl ışıl." },
    { k: "R04", ad: "Çıplak Gül", r: "#BE7268", not: "Gül kurusu nude. Her gün, her ten, her saat." },
    { k: "R05", ad: "Karamel", r: "#A8634E", not: "Sıcak kahve nude; altın aydınlatıcıyla eşleştir." },
    { k: "R06", ad: "Fuşya Neon", r: "#CF2A72", not: "Elektrik pembesi. Tek başına bir look." },
    { k: "R07", ad: "Erik", r: "#5E1A34", not: "Mürdüm erik; karanlık ama zarif." },
    { k: "R08", ad: "Şampanya Pembe", r: "#DE8C98", not: "Yumuşak pembe. Parlak bitişte cam etkisi verir." },
  ];
  const BITIS = {
    mat: { ad: "Kadife mat", k: 0.94, c: 0.85, bl: 0.8, p: 0 },
    saten: { ad: "Saten", k: 1, c: 0.95, bl: 0, p: 0.18 },
    parlak: { ad: "Cam parlak", k: 1, c: 1.1, bl: 0, p: 0.5 },
  };
  const BITIS_SIRA = ["mat", "saten", "parlak"];
  const G0 = 0.146; // p9 dudak bölgesinin ortalama gri parlaklığı (görselden ölçüldü)
  // p9.webp (1000×1250) üzerinde ızgarayla çizilen dudak yolları: dar = parlaklık katmanı, geniş = renk katmanı
  const DUDAK_DAR = "M-10 -10 L230 -10 L296 12 L376 36 L444 62 L498 86 L552 110 L610 150 L664 200 L720 248 L770 296 L812 342 L840 388 L860 428 L842 436 L805 416 L762 458 L724 466 L694 446 L652 414 L560 398 L500 390 L470 398 L380 392 L300 372 L200 355 L100 347 L-10 345Z M-10 788 L60 773 L150 759 L300 731 L462 698 L560 675 L666 649 L770 615 L838 580 L870 567 L890 570 L898 584 L886 644 L872 670 L806 754 L730 898 L616 1000 L574 1018 L524 1070 L488 1084 L430 1122 L370 1124 L326 1152 L314 1182 L234 1222 L174 1262 L-10 1262Z";
  const DUDAK_GENIS = "M-10 -10 L240 -10 L300 8 L380 30 L450 56 L510 82 L570 108 L628 150 L686 203 L745 252 L797 300 L845 350 L876 398 L902 440 L870 452 L808 428 L762 466 L720 478 L688 454 L650 420 L560 402 L500 394 L470 402 L380 395 L300 375 L200 358 L100 350 L-10 348Z M-10 786 L60 771 L150 757 L300 729 L462 696 L560 673 L666 647 L770 612 L838 576 L880 560 L925 562 L946 590 L928 642 L895 686 L862 728 L824 778 L782 848 L742 912 L692 970 L640 1020 L590 1050 L545 1088 L497 1104 L445 1136 L377 1140 L334 1164 L320 1194 L244 1234 L184 1262 L-10 1262Z";

  // Ten tonu şeridi (nötr duraklar, alt tona göre kaydırılır)
  const TON_DURAK = [[0, "#F7E3D6"], [0.14, "#EFCFBB"], [0.28, "#E2B79C"], [0.42, "#CFA07F"], [0.56, "#B78563"], [0.7, "#976748"], [0.84, "#6E4831"], [1, "#43291C"]];
  const TON_ADLARI = [[0.1, "Porselen"], [0.2, "Fildişi"], [0.3, "Vanilya"], [0.4, "Kum"], [0.5, "Bal"], [0.6, "Badem"], [0.7, "Karamel"], [0.8, "Tarçın"], [0.9, "Kakao"], [2, "Espresso"]];
  const ALT_TON = { W: "altın-şeftali alt tonlu", N: "dengeli bej alt tonlu", C: "pembe-gül alt tonlu" };
  const derinlik = (t) => (t < 0.15 ? "Çok açık" : t < 0.32 ? "Açık" : t < 0.48 ? "Açık-orta" : t < 0.64 ? "Orta" : t < 0.8 ? "Buğday-esmer" : "Koyu");
  const tonAd = (t) => TON_ADLARI.find(([s]) => t < s)[1];
  const tonKod = (t, u) => u + (100 + Math.round(t * 48) * 10);
  function tenRenk(t, u) {
    let i = 0;
    while (i < TON_DURAK.length - 2 && t > TON_DURAK[i + 1][0]) i++;
    const [t0, c0] = TON_DURAK[i], [t1, c1] = TON_DURAK[i + 1];
    let [h, s, l] = rgb2hsl(...hex2rgb(karis(c0, c1, sinir((t - t0) / (t1 - t0)))));
    if (u === "W") { h += 5; s *= 1.14; } else if (u === "C") { h -= 9; s *= 0.9; }
    return rgb2hex(...hsl2rgb((h + 360) % 360, sinir(s), l));
  }
  // Portreler: görsellerden ölçülen yaklaşık ten tonu (0 açık → 1 koyu) ve alt ton
  const PORTRE = [
    { m: "m2", t: 0.04, u: "C", ad: "Mei", o: "55% 40%", z: 1.15 },
    { m: "m11", t: 0.13, u: "W", ad: "Lara", o: "64% 34%", z: 1.2 },
    { m: "m8", t: 0.18, u: "N", ad: "Ece", o: "50% 45%", z: 1.18 },
    { m: "m6", t: 0.23, u: "W", ad: "Lina", o: "50% 45%", z: 1.1 },
    { m: "m4", t: 0.27, u: "N", ad: "Elif", o: "36% 55%", z: 1.12 },
    { m: "m10", t: 0.31, u: "N", ad: "İpek", o: "38% 55%", z: 1.12 },
    { m: "m7", t: 0.35, u: "C", ad: "Defne", o: "55% 55%", z: 1.1 },
    { m: "m9", t: 0.4, u: "W", ad: "Maya", o: "60% 55%", z: 1.2 },
    { m: "m1", t: 0.44, u: "N", ad: "Selin", o: "45% 50%", z: 1.12 },
    { m: "m12", t: 0.55, u: "W", ad: "Nora", o: "50% 38%", z: 1.5 },
    { m: "m5", t: 0.6, u: "N", ad: "Zara", o: "50% 45%", z: 1.1 },
    { m: "m14", t: 0.65, u: "W", ad: "Yasmin", o: "54% 35%", z: 1.5 },
    { m: "m3", t: 0.8, u: "W", ad: "Amara", o: "50% 35%", z: 1.05 },
    { m: "m13", t: 0.9, u: "C", ad: "Adaeze", o: "44% 40%", z: 1.2 },
    { m: "m15", t: 0.96, u: "N", ad: "Nia", o: "52% 30%", z: 1.9 },
  ];
  const FON_F = 649;

  const FON_U = (t, u) => ({ ad: "Kusursuz Likit Fondöten", ton: `${tonKod(t, u)} ${tonAd(t)}`, r: tenRenk(t, u), f: FON_F, img: "p1" });
  const LOOK = [
    { m: "m3", ad: "Altın Toz", alt: "Turkuaz simli göz, kadife kırmızı dudak", model: "Amara", a: [
      { t: "Ten", x: 56, y: 62, z: 1.6, d: "Nemli bazın üzerine fondöteni süngerle bastır, elmacık kemiklerine altın aydınlatıcı.", u: FON_U(0.8, "W") },
      { t: "Göz", x: 25, y: 20, z: 1.9, d: "Göz kapağına turkuaz simli far, alt kirpik dibine yoğun altın glitter.", u: { ad: "Buz Turkuaz Simli Far", ton: "Turkuaz", r: "#2FA7A8", f: 249, img: "p13" } },
      { t: "Dudak", x: 28, y: 50, z: 1.8, d: "Dudak kalemiyle sınırı çiz, Opera Kırmızısı'nı fırçayla iki kat uygula.", u: { ad: "Kadife Mat Ruj", ton: "Opera Kırmızısı", r: "#C4142F", f: 449, img: "p3" } } ] },
    { m: "m6", ad: "Neon Pop", alt: "Gökkuşağı göz, fuşya dudak", model: "Lina", a: [
      { t: "Ten", x: 67, y: 48, z: 1.6, d: "Hafif kapatıcılı fondötenle cam gibi, ışıltılı bir ten.", u: FON_U(0.23, "W") },
      { t: "Göz", x: 36, y: 32, z: 1.9, d: "Fuşyadan turuncuya geçişli far, alt kirpiğe kobalt mavisi kalem.", u: { ad: "Gece Yarısı Far Paleti", ton: "Gün batımı", r: "#E0457B", f: 899, img: "p15" } },
      { t: "Dudak", x: 52, y: 64, z: 1.8, d: "Fuşya Neon'u parmakla tamponla, ortasına parlatıcı ekle.", u: { ad: "Cam Etkili Parlatıcı", ton: "Fuşya Neon", r: "#CF2A72", f: 349, img: "p6" } } ] },
    { m: "m13", ad: "Kobalt Bant", alt: "Grafik mavi bant, erik dudak", model: "Adaeze", a: [
      { t: "Ten", x: 38, y: 44, z: 1.6, d: "Mat ama nefes alan bir taban; T bölgesine şeffaf pudra.", u: FON_U(0.9, "C") },
      { t: "Göz", x: 40, y: 35, z: 1.8, d: "Kobalt pigmenti düz fırçayla şakaktan şakağa bant hâlinde çek.", u: { ad: "Kobalt Pigment Far", ton: "Kobalt", r: "#2A4FB0", f: 249, img: "p13" } },
      { t: "Dudak", x: 49, y: 51, z: 1.9, d: "Erik tonunu saten bitişle sür, kenarları parmakla dağıt.", u: { ad: "Saten Ruj", ton: "Erik", r: "#5E1A34", f: 429, img: "p10" } } ] },
    { m: "m7", ad: "Klasik Kırmızı", alt: "Kedi gözü eyeliner, kiraz dudak", model: "Defne", a: [
      { t: "Ten", x: 42, y: 60, z: 1.5, d: "Pürüzsüz taban, elmacık kemiği altına hafif kontür.", u: FON_U(0.35, "C") },
      { t: "Göz", x: 46, y: 45, z: 1.9, d: "Kahve geçiş farı ve keskin kanatlı likit eyeliner.", u: { ad: "Likit Eyeliner & Maskara", ton: "Gece Siyahı", r: "#1D1418", f: 329, img: "p12" } },
      { t: "Dudak", x: 60, y: 70, z: 1.8, d: "Kiraz Likörü'nü aplikatörle sür; tek kat yeter.", u: { ad: "Kadife Mat Ruj", ton: "Kiraz Likörü", r: "#8E1230", f: 449, img: "p3" } } ] },
    { m: "m1", ad: "Mor Işık", alt: "Mor-mavi far, nude dudak", model: "Selin", a: [
      { t: "Ten", x: 60, y: 55, z: 1.5, d: "Islak görünümlü aydınlatıcıyla ışıldayan, nemli bir ten.", u: FON_U(0.44, "N") },
      { t: "Göz", x: 33, y: 42, z: 1.9, d: "Göz kapağına mor, dış köşeye ve alt kirpiğe elektrik mavisi.", u: { ad: "Mor Işık Simli Far", ton: "Mor Işık", r: "#7D4A9E", f: 249, img: "p13" } },
      { t: "Dudak", x: 43, y: 65, z: 1.8, d: "Karamel nude'u ince sür, ortasına şeffaf parlatıcı.", u: { ad: "Saten Ruj", ton: "Karamel", r: "#A8634E", f: 429, img: "p5" } } ] },
    { m: "m11", ad: "Buz Işıltı", alt: "Turkuaz glitter, şeftali dudak", model: "Lara", op: "60% 30%", a: [
      { t: "Ten", x: 60, y: 37, z: 1.6, d: "Çillerin görünür kaldığı hafif, şeffaf bir taban.", u: FON_U(0.13, "W") },
      { t: "Göz", x: 66, y: 24, z: 2, d: "Glitter bazı sür, turkuaz pul glitteri parmak ucuyla bastır.", u: { ad: "Buz Turkuaz Glitter", ton: "Turkuaz", r: "#45C2C4", f: 279, img: "p13" } },
      { t: "Dudak", x: 73, y: 45, z: 2, d: "Şampanya Pembe'yi parlak bitişle dudak ortasına.", u: { ad: "Simli Dudak Parlatıcısı", ton: "Şampanya Pembe", r: "#DE8C98", f: 379, img: "p16" } } ] },
    { m: "m9", ad: "Pembe Duman", alt: "Fuşya smokey göz, gül nude", model: "Maya", a: [
      { t: "Ten", x: 66, y: 58, z: 1.6, d: "Güneş öpmüş, sıcak bir ten; burun kemerine bronzer.", u: FON_U(0.4, "W") },
      { t: "Göz", x: 60, y: 44, z: 2, d: "Fuşya ve bordo farı göz çevresine yuvarlak hareketlerle dağıt.", u: { ad: "Gece Yarısı Far Paleti", ton: "Fuşya", r: "#C8327A", f: 899, img: "p15" } },
      { t: "Dudak", x: 50, y: 73, z: 1.9, d: "Çıplak Gül'ü saten bitişle tek kat sür.", u: { ad: "Saten Ruj", ton: "Çıplak Gül", r: "#BE7268", f: 429, img: "p11" } } ] },
    { m: "m2", ad: "Suluboya", alt: "Pastel geçişli göz, kahve nude", model: "Mei", a: [
      { t: "Ten", x: 43, y: 48, z: 1.7, d: "Porselen taban, yanaklara pembe krem allık.", u: FON_U(0.04, "C") },
      { t: "Göz", x: 38, y: 40, z: 2, d: "Mavi, turuncu ve sarıyı ıslak fırçayla suluboya gibi geçir.", u: { ad: "Pastel Pigment Paleti", ton: "Pastel", r: "#7FC4E8", f: 899, img: "p15" } },
      { t: "Dudak", x: 61, y: 47, z: 2, d: "Karamel'i parlak bitişle sür, kenarları yumuşat.", u: { ad: "Cam Etkili Parlatıcı", ton: "Karamel", r: "#A8634E", f: 349, img: "p6" } } ] },
  ];

  const FAR = [
    { ad: "Kadife Siyah", r: "#1D1418", t: "mat" }, { ad: "Kakao", r: "#5A3527", t: "mat" }, { ad: "Tarçın", r: "#8A4A2E", t: "mat" },
    { ad: "Gül Kurusu", r: "#A5636A", t: "mat" }, { ad: "Şeftali", r: "#E3A07F", t: "mat" }, { ad: "Vanilya", r: "#EFD9C3", t: "mat" },
    { ad: "Bordo", r: "#5E1424", t: "mat" }, { ad: "Erik", r: "#4A1F3D", t: "mat" },
    { ad: "Şampanya", r: "#E9CF9F", t: "simli" }, { ad: "Altın", r: "#C9963C", t: "simli" }, { ad: "Bronz", r: "#9C5A2C", t: "simli" },
    { ad: "Gül Altın", r: "#D39A8A", t: "simli" }, { ad: "Mor Işık", r: "#7D4A9E", t: "simli" }, { ad: "Kobalt", r: "#2A4FB0", t: "simli" },
    { ad: "Turkuaz", r: "#2FA7A8", t: "simli" }, { ad: "Zümrüt", r: "#1F6B4F", t: "simli" }, { ad: "Gümüş", r: "#C9C6CF", t: "simli" },
    { ad: "Fuşya", r: "#C8327A", t: "simli" },
  ];
  const PAN_F = 129, KASA_F = 179, TAM_IND = 0.2;

  const KUL = {
    dudak: "Dudak kalemiyle sınırı belirle, ortadan dışa doğru uygula. Yoğunluk için ikinci kat.",
    goz: "Bazdan sonra göz kapağına uygula, geçişi temiz bir fırçayla yumuşat.",
    ten: "Nemlendiricinin ardından süngerle tamponlayarak uygula, kat kat yoğunlaştır.",
    arac: "Her kullanımdan sonra ılık su ve hafif şampuanla yıka, yatay kurut.",
  };
  const FON_TON = [[0.1, "W"], [0.27, "N"], [0.44, "N"], [0.6, "W"], [0.75, "W"], [0.95, "C"]].map(([t, u]) => [`${tonKod(t, u)} ${tonAd(t)}`, tenRenk(t, u)]);
  const URUN = [
    { id: "kmat", ad: "Kadife Mat Ruj", tur: "Dudak", k: "dudak", f: 449, img: "p3", h: "m7", rz: "Çok satan", d: "Yüksek pigmentli kadife mat formül; jojoba ve E vitamini ile kurutmaz. 16 saate kadar kalıcı, aktarmaz.", ton: [["Opera Kırmızısı", "#C4142F"], ["Kiraz Likörü", "#8E1230"], ["Mercan Gece", "#DA4A3A"], ["Erik", "#5E1A34"], ["Karamel", "#A8634E"]] },
    { id: "saten", ad: "Saten Ruj", tur: "Dudak", k: "dudak", f: 429, img: "p5", h: "m10", d: "Hafif saten parlaklık; shea yağı ile gün boyu nem. Tek katta yoğun renk.", ton: [["Çıplak Gül", "#BE7268"], ["Şampanya Pembe", "#DE8C98"], ["Karamel", "#A8634E"], ["Erik", "#5E1A34"]] },
    { id: "cam", ad: "Cam Etkili Parlatıcı", tur: "Dudak", k: "dudak", f: 349, img: "p6", h: "m6", op: "40% 50%", rz: "Yeni", d: "Yapışmayan cam parlaklık; hyalüronik asit ile dolgun görünüm.", ton: [["Şeffaf", "#E9C9C3"], ["Gül", "#D07A86"], ["Fuşya Neon", "#CF2A72"], ["Kiraz", "#A3192F"]] },
    { id: "palet12", ad: "Gece Yarısı Far Paleti", tur: "Göz · 35 renk", k: "goz", f: 899, img: "p15", h: "m1", rz: "Editörün seçimi", d: "35 renk; mat, saten ve metalik dokular. Yüksek pigment, kolay dağılım.", ton: [["Gece", "#3A2340"], ["Gün batımı", "#D9603B"], ["Pastel", "#9FC9E6"]] },
    { id: "fon", ad: "Kusursuz Likit Fondöten", tur: "Ten · 30 ml", k: "ten", f: FON_F, img: "m8", h: "m12", op: "50% 40%", fon: true, d: "Orta-tam kapatıcılık, saten bitiş. 24 saate kadar kalıcı; niasinamid içerir.", ton: FON_TON },
    { id: "pembe", ad: "Pastel Seri Ruj", tur: "Dudak", k: "dudak", f: 399, e: 469, img: "p11", d: "Kremsi doku, yarı mat bitiş; hafif vanilya kokusu.", ton: [["Pudra Pembe", "#F0A7B8"], ["Mercan", "#EE6F6A"], ["Neon Mercan", "#F7584A"]] },
    { id: "liner", ad: "Likit Eyeliner & Maskara", tur: "Göz · ikili set", k: "goz", f: 329, img: "p12", h: "m4", d: "Keçe uçlu, suya dayanıklı likit eyeliner ve hacim veren maskara ikilisi.", ton: [["Gece Siyahı", "#141014"], ["Kahve", "#4A2E22"], ["Kobalt", "#2A4FB0"]] },
    { id: "simli", ad: "Simli Dudak Parlatıcısı", tur: "Dudak", k: "dudak", f: 379, img: "p16", h: "m5", d: "Altın ve gül pigmentli ince glitter; jel bazlı, yapışmaz.", ton: [["Altın Simli", "#D9A46A"], ["Gül Simli", "#D98C8C"], ["Şampanya", "#E8C3A4"]] },
    { id: "altin", ad: "Altın Kapsül Ruj Seti", tur: "Dudak · 3'lü set", k: "dudak", f: 1090, e: 1290, img: "p10", d: "Üç tamamlayıcı ton, altın kapsüllerde ve hediye kutusunda.", ton: [["Gece seti", "#6E2A2E"], ["Nude seti", "#B88378"]] },
    { id: "allik", ad: "Işıltılı Pudra Allık", tur: "Ten", k: "ten", f: 459, img: "p1", h: "m11", d: "İpeksi pudra allık, ince ışıltı parçacıklı; katlanabilir yoğunluk.", ton: [["Şeftali", "#E8977A"], ["Gül", "#D9788A"], ["Bronz", "#B0704A"]] },
    { id: "kesif", ad: "Mini Ruj Keşif Seti", tur: "Dudak · 4'lü", k: "dudak", f: 699, e: 799, img: "p2", d: "Dört mini ruj, 4 × 1,5 g. Yeni tonları denemenin en kolay yolu.", ton: [["Sıcak tonlar", "#C2603F"], ["Soğuk tonlar", "#C4224F"]] },
    { id: "firca", ad: "Profesyonel Fırça Seti", tur: "Aksesuar · 8 parça", k: "arac", f: 749, img: "p14", d: "Sentetik vegan kıllar; ten, göz ve dudak için 8 profesyonel fırça, saklama kılıfıyla.", ton: [["Gece siyahı", "#1A1416"], ["Gül altın", "#C99A86"]] },
  ];

  // ---------- GENEL ----------
  const kyz = ["Gece boyu kalıcı", "Rujunu fotoğrafta dene", "Look'un tamamında %10", "750 TL üzeri ücretsiz kargo", "Tam palete %20", "Vegan ve cruelty-free", "Fondöten tonunu bul", "Kapıda ödeme"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span>`).join("");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  // eşik, öğe ekrandan çok uzunsa (ör. yatay telefon) hiç tutmaz; o zaman öğe ekranın yarısını kaplayınca tetiklenir
  const ESIKLER = (esik) => Array.from({ length: Math.ceil(esik / 0.05) + 1 }, (_, i) => Math.min(esik, i * 0.05));
  const esikTuttu = (e, esik) => e.isIntersecting && (e.intersectionRatio >= esik - 0.001 || (e.boundingClientRect.height * esik > innerHeight && e.intersectionRect.height >= innerHeight * 0.5));
  const gorunce = (el, fn, esik = 0.3) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (esikTuttu(e, esik)) { fn(); io.disconnect(); } }), { threshold: ESIKLER(esik) }); io.observe(el); };

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k, kaynak, renk) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak, renk || (Array.isArray(k.sw) ? k.sw[0] : k.sw));
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(el, renk) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width) return;
    const boy = Math.min(r.width, r.height, 120);
    let c;
    if (el.tagName === "IMG") { c = el.cloneNode(); c.removeAttribute("id"); c.removeAttribute("style"); c.className = "ucan"; }
    else { c = document.createElement("div"); c.className = "ucan"; c.style.background = renk || "#D8B46A"; c.style.boxShadow = "0 0 24px rgba(246,226,168,.6)"; }
    Object.assign(c.style, { left: r.left + r.width / 2 - boy / 2 + "px", top: r.top + r.height / 2 - boy / 2 + "px", width: boy + "px", height: boy + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 9 + "px", top: h.top + 9 + "px", width: "24px", height: "24px", opacity: ".35" })));
    setTimeout(() => c.remove(), 950);
  }
  const kucuk = (s) => (s.img ? `<img src="${s.img}" alt="">` : Array.isArray(s.sw) ? `<span class="mp">${s.sw.map((c) => `<i style="background:${c}"></i>`).join("")}</span>` : `<span class="sw" style="background:${s.sw}"></span>`);
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bedava!</b> Siparişin ücretsiz gönderilecek.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${kucuk(s)}</div><div>${s.ad}<small>${s.not || ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos"><em>Sepetin boş.</em>Bir ruj tonu dene ya da kendi paletini oluştur.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `${ind > 0.5 ? `<div class="ind"><span>Look ve palet indirimleri</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn kirmizi" id="odeme">Güvenli ödemeye geç</button>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  addEventListener("keydown", (e) => {
    const b = document.body.classList;
    if (b.contains("look-acik")) {
      if (e.key === "Escape") lookKapat();
      if (e.key === "ArrowRight") lookGit(lAktif + 1);
      if (e.key === "ArrowLeft") lookGit(lAktif - 1);
      return;
    }
    if (e.key !== "Escape") return;
    if (b.contains("pen-acik")) penKapat();
    else if (b.contains("sepet-acik")) sepetKapat();
  });

  // ---------- SAHNE: ışık huzmesi ----------
  const sahne = $("#sahne"), shSahne = $("#sh-sahne"), kartlar = $$(".sk", shSahne), shIsik = $("#sh-isik");
  let spot = null, hedef = null, sonHareket = -1e9, shGorunur = true;
  function spotKoy(x, y) {
    const olc = kartlar.map((k) => { const tf = getComputedStyle(k).transform; return [k.getBoundingClientRect(), k.offsetWidth, k.offsetHeight, tf === "none" ? undefined : tf]; });
    const sr = sahne.getBoundingClientRect();
    kartlar.forEach((k, i) => {
      const [r, w, h, tf] = olc[i];
      const m = new DOMMatrixReadOnly(tf);
      const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
      const det = m.a * m.d - m.b * m.c || 1;
      const lx = (m.d * dx - m.c * dy) / det + w / 2, ly = (-m.b * dx + m.a * dy) / det + h / 2;
      k.style.setProperty("--mx", lx.toFixed(1) + "px"); k.style.setProperty("--my", ly.toFixed(1) + "px");
    });
    shIsik.style.setProperty("--gx", x - sr.left + "px"); shIsik.style.setProperty("--gy", y - sr.top + "px");
  }
  sahne.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" && !e.target.closest(".sh-sahne")) return;
    hedef = { x: e.clientX, y: e.clientY }; sonHareket = performance.now();
    $("#sh-ipucu").style.opacity = 0;
  });
  sahne.addEventListener("pointerdown", (e) => { if (e.target.closest(".sh-sahne")) { hedef = { x: e.clientX, y: e.clientY }; sonHareket = performance.now(); } });
  let shRaf = 0;
  const shBaslat = () => { if (!shRaf && shGorunur && !document.hidden) shRaf = requestAnimationFrame(shDongu); };
  new IntersectionObserver((es) => es.forEach((e) => { shGorunur = e.isIntersecting; shBaslat(); })).observe(sahne);
  document.addEventListener("visibilitychange", shBaslat);
  function shDongu(t) {
    shRaf = 0;
    if (!shGorunur || document.hidden) return; // görünmüyorken döngü uyur; görününce yeniden başlar
    {
      const r = shSahne.getBoundingClientRect();
      if (t - sonHareket > 2600) {
        const s = t / 1000;
        hedef = { x: r.left + r.width * (0.5 + Math.sin(s * 0.5) * 0.36), y: r.top + r.height * (0.42 + Math.sin(s * 0.83 + 1.2) * 0.24) };
      }
      if (!spot) spot = { ...hedef };
      const k = azHareket ? 1 : 0.075;
      spot.x += (hedef.x - spot.x) * k; spot.y += (hedef.y - spot.y) * k;
      spotKoy(spot.x, spot.y);
    }
    shRaf = requestAnimationFrame(shDongu);
  }
  shBaslat();

  // ---------- RENK DENE ----------
  const maskeURL = (d, r) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='1250' viewBox='0 0 1000 1250'><filter id='f' x='-10%' y='-10%' width='120%' height='120%'><feGaussianBlur stdDeviation='${r}'/></filter><path d='${d}' fill='#fff' filter='url(#f)'/></svg>`)}")`;
  const mDar = maskeURL(DUDAK_DAR, 6), mGenis = maskeURL(DUDAK_GENIS, 9);
  [["#d-lum", mDar], ["#d-parla", mDar], ["#d-renk", mGenis], ["#d-isilti", mGenis]].forEach(([s, m]) => { const el = $(s); el.style.webkitMaskImage = m; el.style.maskImage = m; });
  let rSec = 3, rBitis = "saten";
  $("#yelpaze").innerHTML = RUJ.map((r, i) => `<button class="ruj" data-i="${i}" style="--r:${r.r};--n:${((i / (RUJ.length - 1)) * 2 - 1).toFixed(3)};--d:${i};z-index:${i + 1}" aria-label="${r.ad} (${r.k})" title="${r.ad}"><span class="ruj-ic"><i class="uc"></i><i class="bilezik"></i><i class="govde"></i></span></button>`).join("");
  function rujUygula(ilk) {
    const r = RUJ[rSec], b = BITIS[rBitis];
    const k = Math.max(0.4, ((parlaklik(r.r) * b.k - 0.5) / b.c + 0.5) / G0); // kontrast sonrası ortalama parlaklık hedef tona otursun
    $("#d-lum").style.filter = `grayscale(1) brightness(${k.toFixed(2)}) contrast(${b.c}) blur(${b.bl}px)`;
    $("#d-renk").style.backgroundColor = r.r;
    $("#d-parla").style.opacity = b.p;
    if (!ilk) { const s = $("#d-isilti"); s.classList.remove("akis"); void s.offsetWidth; s.classList.add("akis"); }
    $("#d-kod").textContent = `${r.k} · ${b.ad}`;
    $("#d-ad").textContent = r.ad;
    $("#sw-kod").textContent = `Shade Ruj · ${r.k}`;
    $("#sw-ad").textContent = r.ad;
    $("#sw-not").textContent = r.not;
    $("#sw-fiyat").textContent = tl(RUJ_F);
    const sm = $("#sw-smear"); sm.className = "sw-smear " + rBitis; sm.style.setProperty("--r", r.r); $("span", sm).textContent = `${r.k} · ${b.ad}`;
    $$("#yelpaze .ruj").forEach((x, i) => x.classList.toggle("on", i === rSec));
    $("#bitis").style.setProperty("--i", BITIS_SIRA.indexOf(rBitis));
    $$("#bitis button").forEach((x) => x.classList.toggle("on", x.dataset.b === rBitis));
  }
  $("#yelpaze").addEventListener("click", (e) => {
    const b = e.target.closest(".ruj"); if (!b) return;
    rSec = +b.dataset.i; rujUygula();
    if (ayir > 60) ayirAnim(30, 900);
  });
  $("#bitis").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; rBitis = b.dataset.b; rujUygula(); });
  $("#sw-ekle").onclick = () => {
    const r = RUJ[rSec], b = BITIS[rBitis];
    sepeteEkle({ key: `ruj-${r.k}-${rBitis}`, ad: `Shade Ruj · ${r.ad}`, not: `${r.k} · ${b.ad}`, f: RUJ_F, liste: RUJ_F, sw: r.r }, $("#yelpaze .ruj.on .uc"), r.r);
    bildir(`${r.ad} · ${b.ad} sepette`);
  };
  // önce / sonra çizgisi
  const dudak = $("#dudak");
  let ayir = 100, dSur = false, dAnim = 0;
  function ayirKoy(v) {
    ayir = sinir(v, 0, 100);
    dudak.style.setProperty("--ayir", ayir + "%");
    $(".d-et.once").style.opacity = ayir > 12 ? 1 : 0;
    $(".d-et.sonra").style.opacity = ayir < 88 ? 1 : 0;
  }
  function ayirAnim(h, sure = 1600) {
    cancelAnimationFrame(dAnim);
    const bas = ayir, t0 = performance.now();
    const ad = (t) => { const p = Math.min(1, (t - t0) / sure), e = 1 - Math.pow(1 - p, 4); ayirKoy(bas + (h - bas) * e); if (p < 1) dAnim = requestAnimationFrame(ad); };
    dAnim = requestAnimationFrame(ad);
  }
  const dTasi = (e) => { const r = dudak.getBoundingClientRect(); ayirKoy(((e.clientX - r.left) / r.width) * 100); };
  dudak.addEventListener("pointerdown", (e) => {
    dSur = true; cancelAnimationFrame(dAnim); dudak.classList.add("surukle");
    try { dudak.setPointerCapture(e.pointerId); } catch (_) {}
    if (e.pointerType === "mouse") dTasi(e);
  });
  dudak.addEventListener("pointermove", (e) => { if (dSur) dTasi(e); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => dudak.addEventListener(ev, () => { dSur = false; dudak.classList.remove("surukle"); }));
  $("#ayirac").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { ayirKoy(ayir - 5); e.preventDefault(); }
    if (e.key === "ArrowRight") { ayirKoy(ayir + 5); e.preventDefault(); }
  });
  ayirKoy(100);
  rujUygula(true);
  gorunce($("#renk"), () => { $("#yelpaze").classList.add("acik"); setTimeout(() => ayirAnim(30), 350); }, 0.35);

  // ---------- TEN TONU ----------
  const serit = $("#serit"), secici = $("#secici"), ayna = $("#ayna");
  const PAD = 29;
  let tT = 0.44, tU = "N", aynaAktif = null;
  // ayna ampulleri
  const amp = [];
  [12, 27.2, 42.4, 57.6, 72.8, 88].forEach((x) => amp.push(`left:${x}%;top:calc(var(--pad) / 2)`));
  [14, 28.4, 42.8, 57.2, 71.6, 86].forEach((y) => { amp.push(`left:calc(var(--pad) / 2);top:${y}%`); amp.push(`left:calc(100% - var(--pad) / 2);top:${y}%`); });
  $("#ampuller").innerHTML = amp.map((s, i) => `<i class="ampul" style="${s};--d:${i}"></i>`).join("");
  const seritBoya = () => { $("#serit-renk").style.background = `linear-gradient(90deg,${Array.from({ length: 13 }, (_, i) => `${tenRenk(i / 12, tU)} ${((i / 12) * 100).toFixed(1)}%`).join(",")})`; };
  function aynaGuncelle() {
    let en = PORTRE[0], enS = 9;
    PORTRE.forEach((p) => { const s = Math.abs(p.t - tT) + (p.u === tU ? 0 : 0.07); if (s < enS) { enS = s; en = p; } });
    const uyum = Math.round(sinir(99 - Math.abs(en.t - tT) * 160 - (en.u === tU ? 0 : 4), 82, 99));
    $("#ayna-model").textContent = `${en.ad} · ${tonKod(en.t, en.u)}`;
    $("#ayna-uyum").textContent = `%${uyum} eşleşme`;
    if (en === aynaAktif) return;
    aynaAktif = en;
    const imgs = $$(".ay-img"), on = imgs.find((i) => i.classList.contains("on")) || imgs[0], arka = imgs.find((i) => i !== on);
    arka.style.setProperty("--o", en.o); arka.style.setProperty("--z", en.z);
    const goster = () => { if (aynaAktif !== en) return; arka.classList.add("on"); on.classList.remove("on"); };
    const yol = `f/${en.m}.webp`;
    arka.alt = `${en.ad}: ${tonKod(en.t, en.u)} tonuna yakın ten`; on.alt = "";
    if (arka.getAttribute("src") === yol && arka.complete) goster();
    else { arka.onload = goster; arka.src = yol; }
  }
  function tenGuncelle() {
    const renk = tenRenk(tT, tU), kod = tonKod(tT, tU), ad = tonAd(tT);
    secici.style.left = `calc(${tT.toFixed(4)} * (100% - ${PAD * 2}px) + ${PAD}px)`;
    secici.style.setProperty("--ton", renk);
    secici.setAttribute("aria-valuenow", Math.round(tT * 100));
    secici.setAttribute("aria-valuetext", `${kod} ${ad}`);
    $("#secici-kod").textContent = kod;
    const sise = $("#sise"); sise.style.setProperty("--ton", renk); sise.style.setProperty("--sk", parlaklik(renk) > 0.52 ? "rgba(26,14,21,.72)" : "rgba(255,244,236,.88)");
    $("#sise-kod").textContent = kod;
    $("#ton-kod").textContent = kod;
    $("#ton-ad").textContent = ad;
    $("#ton-not").textContent = `${derinlik(tT)} ten, ${ALT_TON[tU]}. Orta-tam kapatıcılık, doğal saten bitiş; 24 saate kadar kalıcı.`;
    const ks = [[-0.07, "Bir ton açık"], [0, "Seçili"], [0.07, "Bir ton koyu"]].map(([d, l]) => { const t = sinir(tT + d); return `<button data-t="${t.toFixed(3)}" class="${d === 0 ? "on" : ""}"><i style="background:${tenRenk(t, tU)}"></i>${l} · ${tonKod(t, tU)}</button>`; });
    $("#komsu").innerHTML = ks.join("");
    $("#ton-ekle").textContent = `${kod} sepete ekle · ${tl(FON_F)}`;
    aynaGuncelle();
  }
  const tAyarla = (e) => { const r = serit.getBoundingClientRect(); tT = sinir((e.clientX - r.left - PAD) / (r.width - PAD * 2)); tenGuncelle(); };
  let tSur = false;
  serit.addEventListener("pointerdown", (e) => { tSur = true; try { serit.setPointerCapture(e.pointerId); } catch (_) {} serit.classList.add("surukle"); tAyarla(e); });
  serit.addEventListener("pointermove", (e) => { if (tSur) tAyarla(e); });
  ["pointerup", "pointercancel"].forEach((ev) => serit.addEventListener(ev, () => { tSur = false; serit.classList.remove("surukle"); }));
  secici.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -0.02, ArrowDown: -0.02, ArrowRight: 0.02, ArrowUp: 0.02, PageDown: -0.1, PageUp: 0.1 }[e.key];
    if (d != null) { tT = sinir(tT + d * (e.shiftKey ? 3 : 1)); tenGuncelle(); e.preventDefault(); }
    if (e.key === "Home" || e.key === "End") { tT = e.key === "Home" ? 0 : 1; tenGuncelle(); e.preventDefault(); }
  });
  $("#alt-ton").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tU = b.dataset.u;
    $$("#alt-ton button").forEach((x) => x.classList.toggle("on", x === b));
    $("#alt-ton").style.setProperty("--i", "WNC".indexOf(tU));
    ayna.dataset.u = tU;
    seritBoya(); tenGuncelle();
  });
  $("#komsu").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { tT = +b.dataset.t; tenGuncelle(); } });
  $("#ton-ekle").onclick = () => {
    const renk = tenRenk(tT, tU), kod = tonKod(tT, tU);
    sepeteEkle({ key: "fon-" + kod, ad: "Kusursuz Likit Fondöten", not: `${kod} ${tonAd(tT)} · 30 ml`, f: FON_F, liste: FON_F, sw: renk }, $("#sise-sivi"), renk);
    bildir(`${kod} ${tonAd(tT)} fondöten sepette`);
  };
  ayna.dataset.u = tU;
  seritBoya(); tenGuncelle();
  gorunce(ayna, () => ayna.classList.add("yandi"), 0.35);

  // ---------- LOOK'U AL ----------
  const lookTop = (l) => l.a.reduce((t, a) => t + a.u.f, 0);
  $("#galeri").innerHTML = LOOK.map((l, i) => `<button class="gk${i === 0 ? " b" : i === 5 ? " g" : ""}" data-i="${i}" aria-label="${l.ad} look'unu incele">
    <img ${SS(l.m, i === 0 || i === 5 ? "(max-width:820px) 94vw, (max-width:1400px) 47vw, 660px" : "(max-width:820px) 46vw, (max-width:1400px) 23vw, 330px")} alt="${l.ad}: ${l.alt}" loading="lazy" decoding="async" style="object-position:${l.op || "50% 40%"}">
    ${i === 5 ? "" : l.a.map((a) => `<i class="gk-nokta" style="left:${a.x}%;top:${a.y}%"></i>`).join("")}
    <span class="gk-no">${iki(i + 1)}</span>
    <span class="gk-bilgi"><b>${l.ad}</b><small>${l.alt}</small><span class="etiket"><i>Look'u al · </i>${tl(lookTop(l) * 0.9)}</span></span>
  </button>`).join("");
  $("#galeri").addEventListener("click", (e) => { const g = e.target.closest(".gk"); if (g) lookAc(+g.dataset.i); });
  let lAktif = 0, lAdim = -1, lOto = 0, lDur = false;
  function lookAc(i) {
    lAktif = i; lookCiz();
    document.body.classList.add("look-acik", "kilit");
    $("#look-pen").setAttribute("aria-hidden", "false");
    $("#look-pen").scrollTop = 0;
    lookOto();
  }
  function lookKapat() {
    document.body.classList.remove("look-acik", "kilit");
    $("#look-pen").setAttribute("aria-hidden", "true");
    clearTimeout(lOto);
  }
  const lookGit = (i) => { lAktif = (i + LOOK.length) % LOOK.length; lookCiz(); lookOto(); };
  function lookCiz() {
    const l = LOOK[lAktif], top = lookTop(l);
    $("#lp-foto").innerHTML = `<div class="lp-zoom" id="lp-zoom"><img src="f/${l.m}.webp" alt="${l.ad} look'u">${l.a.map((a, j) => `<button class="lp-nokta" data-j="${j}" style="left:${a.x}%;top:${a.y}%" aria-label="${j + 1}. adım: ${a.t}">${j + 1}</button>`).join("")}</div>`;
    $("#lp-no").textContent = `Look ${iki(lAktif + 1)} · Model: ${l.model}`;
    $("#lp-ad").textContent = l.ad;
    $("#lp-alt").textContent = l.alt;
    $("#adimlar").innerHTML = l.a.map((a, j) => `<li class="adim-k" data-j="${j}"><span class="no">${j + 1}</span><div><h4>${a.t}</h4><p>${a.d}</p>
      <div class="adim-u"><span class="r"><img src="${fotoK(a.u.img)}" alt=""><i style="background:${a.u.r}"></i></span><span><b>${a.u.ad}</b><small>${a.u.ton}</small></span><span class="f">${tl(a.u.f)}<button class="ekle" data-ekle="${j}" aria-label="${a.u.ad} sepete ekle">+</button></span></div></div></li>`).join("");
    $("#lp-son").innerHTML = `<div class="t"><span>Look'un tamamı <span class="rozet">%10</span></span><span><s>${tl(top)}</s><b>${tl(top * 0.9)}</b></span></div><button class="btn kirmizi tam" id="lp-hepsi">Look'un tamamını al</button>`;
    $("#lp-sira").textContent = `${iki(lAktif + 1)} / ${iki(LOOK.length)}`;
    adimGit(-1);
  }
  function adimGit(j) {
    lAdim = j;
    const l = LOOK[lAktif], z = $("#lp-zoom"); if (!z) return;
    let tr = "translateX(-50%)", zz = 1;
    if (j >= 0) {
      const a = l.a[j]; zz = a.z;
      const pay = (zz - 1) * 50;
      const tx = sinir((50 - a.x) * zz, -pay, pay), ty = sinir((50 - a.y) * zz, -pay, pay);
      tr += ` translate(${tx.toFixed(2)}%,${ty.toFixed(2)}%) scale(${zz})`;
    }
    z.style.transform = tr; z.style.setProperty("--z", zz);
    $$(".lp-nokta").forEach((n) => n.classList.toggle("on", +n.dataset.j === j));
    $$(".adim-k").forEach((n) => n.classList.toggle("on", +n.dataset.j === j));
  }
  function lookOto() {
    clearTimeout(lOto); lDur = false;
    const adim = () => { if (lDur || !document.body.classList.contains("look-acik")) return; adimGit(lAdim >= 2 ? -1 : lAdim + 1); lOto = setTimeout(adim, lAdim === -1 ? 1800 : 3400); };
    lOto = setTimeout(adim, 1100);
  }
  const lookDurdur = () => { lDur = true; clearTimeout(lOto); };
  $("#adimlar").addEventListener("mouseover", (e) => { const k = e.target.closest(".adim-k"); if (k && +k.dataset.j !== lAdim) { lookDurdur(); adimGit(+k.dataset.j); } });
  $("#adimlar").addEventListener("click", (e) => {
    const ek = e.target.closest("[data-ekle]");
    const l = LOOK[lAktif];
    if (ek) {
      const j = +ek.dataset.ekle, a = l.a[j];
      sepeteEkle({ key: `look-${l.m}-${j}`, ad: a.u.ad, not: a.u.ton, f: a.u.f, liste: a.u.f, img: fotoK(a.u.img) }, $(`.adim-k[data-j="${j}"] .r img`));
      ek.textContent = "✓"; setTimeout(() => (ek.textContent = "+"), 1300);
      bildir(`${a.u.ad} · ${a.u.ton} sepette`);
      return;
    }
    const k = e.target.closest(".adim-k"); if (k) { lookDurdur(); adimGit(+k.dataset.j === lAdim ? -1 : +k.dataset.j); }
  });
  $("#lp-foto").addEventListener("click", (e) => { const n = e.target.closest(".lp-nokta"); lookDurdur(); if (n) adimGit(+n.dataset.j === lAdim ? -1 : +n.dataset.j); else adimGit(-1); });
  $("#lp-son").addEventListener("click", (e) => {
    if (e.target.id !== "lp-hepsi") return;
    const l = LOOK[lAktif];
    l.a.forEach((a, j) => setTimeout(() => sepeteEkle({ key: `look-${l.m}-${j}-set`, ad: a.u.ad, not: `${a.u.ton} · Look %10`, f: a.u.f * 0.9, liste: a.u.f, img: fotoK(a.u.img) }, $(`.adim-k[data-j="${j}"] .r img`)), j * 180));
    setTimeout(() => bildir(`${l.ad} look'u %10 indirimle sepette`), l.a.length * 180 + 200);
  });
  $("#lp-kapat").onclick = lookKapat;
  $("#lp-geri").onclick = () => lookGit(lAktif - 1);
  $("#lp-ileri").onclick = () => lookGit(lAktif + 1);

  // ---------- PALET ----------
  let panlar = Array(6).fill(null), hedefPan = null, plSekme = "hepsi";
  const panStil = (f) => `--c:${f.r};--c1:${acik(f.r, f.t === "simli" ? 0.45 : 0.2)};--c2:${koyu(f.r, f.t === "simli" ? 0.42 : 0.3)}`;
  function farlarCiz() {
    const liste = FAR.map((f, i) => [f, i]).filter(([f]) => plSekme === "hepsi" || plSekme === f.t);
    $("#farlar").innerHTML = liste.map(([f, i], n) => `<button class="far${panlar.includes(i) ? " kullanildi" : ""}" data-f="${i}" draggable="true" style="animation-delay:${n * 22}ms" aria-label="${f.ad} (${f.t === "simli" ? "simli" : "mat"})"><span class="pan ${f.t}" style="${panStil(f)}"></span>${f.ad}</button>`).join("");
  }
  function yuvalarCiz(oturan = -1) {
    $("#yuvalar").innerHTML = panlar.map((fi, j) => {
      const f = fi == null ? null : FAR[fi];
      return `<div class="yuva${f ? " dolu" : ""}${hedefPan === j ? " hedef" : ""}${oturan === j ? " oturdu" : ""}" data-y="${j}" role="button" tabindex="0" aria-label="${f ? `${j + 1}. yuva: ${f.ad}` : `${j + 1}. yuva boş`}">${f ? `<span class="pan ${f.t}" style="${panStil(f)}"></span><button class="sil" data-sil="${j}" aria-label="${f.ad} rengini kaldır">✕</button>` : `<small>${iki(j + 1)}</small>`}</div>`;
    }).join("");
    ozetCiz();
  }
  function ozetCiz() {
    const n = panlar.filter((x) => x != null).length, ara = KASA_F + n * PAN_F, tam = n === 6, ind = tam ? ara * TAM_IND : 0;
    $("#pl-ozet").innerHTML = `<div class="s"><span>Mıknatıslı kasa</span><span>${tl(KASA_F)}</span></div><div class="s"><span>${n} / 6 far × ${tl(PAN_F)}</span><span>${tl(n * PAN_F)}</span></div>${tam ? `<div class="s ind"><span>Tam palet indirimi %20</span><span>−${tl(ind)}</span></div>` : ""}<div class="pl-bar">${panlar.map((x) => `<i class="${x != null ? "on" : ""}"></i>`).join("")}</div><div class="ipucu">${tam ? "Palet tamam, %20 indirim uygulandı ✦" : `${6 - n} far daha ekle, %20 indirim kazan`}</div><div class="s t"><span>Toplam</span><span>${tam ? `<s>${tl(ara)}</s>` : ""}${tl(ara - ind)}</span></div>`;
    $("#pl-ekle").textContent = n ? `Paleti sepete ekle · ${tl(ara - ind)}` : "Önce bir far seç";
  }
  function farKoy(fi, j) {
    if (j == null) j = hedefPan != null ? hedefPan : panlar.indexOf(null);
    if (j < 0) { bildir("Palet dolu. Değiştirmek için bir yuvaya dokun."); return; }
    panlar[j] = fi; hedefPan = null;
    yuvalarCiz(j); farlarCiz();
    if (panlar.every((x) => x != null)) bildir("Palet tamamlandı, %20 indirim kazandın");
  }
  $("#farlar").addEventListener("click", (e) => { const b = e.target.closest(".far"); if (b) farKoy(+b.dataset.f); });
  $("#farlar").addEventListener("dragstart", (e) => { const b = e.target.closest(".far"); if (b) { e.dataTransfer.setData("text/plain", b.dataset.f); e.dataTransfer.effectAllowed = "copy"; } });
  const yuvalar = $("#yuvalar");
  yuvalar.addEventListener("dragover", (e) => { const y = e.target.closest(".yuva"); if (!y) return; e.preventDefault(); $$(".yuva", yuvalar).forEach((x) => x.classList.toggle("surukle-ust", x === y)); });
  yuvalar.addEventListener("dragleave", (e) => { if (!yuvalar.contains(e.relatedTarget)) $$(".yuva", yuvalar).forEach((x) => x.classList.remove("surukle-ust")); });
  yuvalar.addEventListener("drop", (e) => { const y = e.target.closest(".yuva"); if (!y) return; e.preventDefault(); const fi = +e.dataTransfer.getData("text/plain"); if (!isNaN(fi) && FAR[fi]) farKoy(fi, +y.dataset.y); });
  yuvalar.addEventListener("click", (e) => {
    const s = e.target.closest("[data-sil]");
    if (s) { panlar[+s.dataset.sil] = null; hedefPan = null; yuvalarCiz(); farlarCiz(); return; }
    const y = e.target.closest(".yuva"); if (!y) return;
    const j = +y.dataset.y;
    hedefPan = hedefPan === j ? null : j;
    yuvalarCiz();
    if (hedefPan != null) bildir(panlar[j] != null ? "Yeni rengi seç, bu yuvadakiyle değişsin" : `${j + 1}. yuva için bir renk seç`);
  });
  yuvalar.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("yuva")) { e.preventDefault(); e.target.click(); } });
  $("#pl-sekme").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; plSekme = b.dataset.t; $$("#pl-sekme button").forEach((x) => x.classList.toggle("on", x === b)); farlarCiz(); });
  $("#pl-rastgele").onclick = () => {
    const bos = panlar.map((x, j) => (x == null ? j : -1)).filter((j) => j >= 0);
    if (!bos.length) { panlar = Array(6).fill(null); }
    const hedefler = bos.length ? bos : [0, 1, 2, 3, 4, 5];
    const havuz = FAR.map((_, i) => i).filter((i) => !panlar.includes(i)).sort(() => Math.random() - 0.5);
    hedefPan = null;
    hedefler.forEach((j, n) => setTimeout(() => { panlar[j] = havuz[n]; yuvalarCiz(j); farlarCiz(); }, n * 140));
  };
  $("#pl-temizle").onclick = () => { panlar = Array(6).fill(null); hedefPan = null; yuvalarCiz(); farlarCiz(); };
  const isimAl = () => $("#pl-isim").value.trim() || "Shade";
  $("#pl-isim").addEventListener("input", () => ($("#plaka-ad").textContent = isimAl()));
  $("#pl-ekle").onclick = () => {
    const secili = panlar.filter((x) => x != null), n = secili.length;
    if (!n) { bildir("Önce paletine bir far ekle"); return; }
    const ara = KASA_F + n * PAN_F, tam = n === 6, f = tam ? ara * (1 - TAM_IND) : ara;
    sepeteEkle({ key: `palet-${panlar.join("-")}-${isimAl()}`, ad: `Shade Palet "${isimAl()}"`, not: `${n} far${tam ? " · tam palet %20" : ""}: ${secili.map((i) => FAR[i].ad).join(", ")}`, f, liste: ara, sw: secili.map((i) => FAR[i].r) }, $("#kasa"), FAR[secili[0]].r);
    bildir(`"${isimAl()}" paleti sepette`);
  };
  panlar = [9, 12, 0, null, null, null];
  yuvalarCiz(); farlarCiz();

  // ---------- ÜRÜNLER ----------
  const uSec = {};
  $("#izgara").innerHTML = URUN.map((u, i) => {
    const t = u.ton[0];
    return `<article class="uk" data-id="${u.id}" data-k="${u.k}">
      <div class="uk-g"><img class="on-g" ${SS(u.img, KART_S)} alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${u.op || "50% 50%"}">${u.h ? `<img class="arka" ${fareVar ? SS(u.h, KART_S) : `data-ss="${u.h}"`} alt="" loading="lazy" decoding="async">` : ""}
        ${u.e ? `<span class="rz ind">%${Math.round((1 - u.f / u.e) * 100)}</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <span class="cip"><i style="background:${t[1]}"></i><span>${t[0]}</span></span>
        <button class="hizli" data-hizli aria-label="${u.ad} hızlı ekle">+</button></div>
      <div class="uk-b"><span class="etiket">${u.tur}</span><div class="ust"><b>${u.ad}</b><span>${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
        <div class="noktalar">${u.ton.map((x, j) => `<button data-t="${j}" class="${j ? "" : "on"}" style="background:${x[1]}" aria-label="${x[0]}" title="${x[0]}"></button>`).join("")}</div></div>
    </article>`;
  }).join("");
  function tonSec(kart, j) {
    const u = URUN.find((x) => x.id === kart.dataset.id), t = u.ton[j];
    uSec[u.id] = j;
    $$(".noktalar button", kart).forEach((b, i) => b.classList.toggle("on", i === j));
    $(".cip i", kart).style.background = t[1];
    $(".cip span", kart).textContent = t[0];
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id);
    const nb = e.target.closest("[data-t]"); if (nb) { tonSec(kart, +nb.dataset.t); return; }
    const hz = e.target.closest("[data-hizli]");
    if (hz) {
      const j = uSec[u.id] || 0, t = u.ton[j];
      sepeteEkle({ key: `${u.id}-${j}`, ad: u.ad, not: t[0], f: u.f, liste: u.f, img: fotoK(u.img) }, $(".on-g", kart));
      hz.classList.add("tik"); hz.textContent = "✓"; setTimeout(() => { hz.classList.remove("tik"); hz.textContent = "+"; }, 1300);
      bildir(`${u.ad} · ${t[0]} sepette`);
      return;
    }
    penAc(u);
  });
  $("#izgara").addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const i = e.target.closest(".uk-g")?.querySelector("img[data-ss]"); if (!i) return;
    i.sizes = KART_S; i.srcset = `f/kk/${i.dataset.ss}.webp 320w, f/k/${i.dataset.ss}.webp 640w, f/${i.dataset.ss}.webp 1000w`; i.src = `f/${i.dataset.ss}.webp`; i.removeAttribute("data-ss");
  });
  $("#izgara").addEventListener("mouseover", (e) => { const nb = e.target.closest("[data-t]"); if (nb && !nb.classList.contains("on")) tonSec(nb.closest(".uk"), +nb.dataset.t); });
  $("#filtre").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("#filtre button").forEach((x) => x.classList.toggle("on", x === b));
    $$("#izgara .uk").forEach((k) => k.classList.toggle("gizli", b.dataset.k !== "hepsi" && k.dataset.k !== b.dataset.k));
  });

  // ürün penceresi
  let penU = null, penT = 0;
  function penAc(u) { penU = u; penT = uSec[u.id] || 0; penCiz(); document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false"); }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, t = u.ton[penT];
    $("#urun-pen").innerHTML = `<div class="up-g"><img src="f/${u.img}.webp" alt="${u.ad}" style="object-position:${u.op || "50% 50%"}"><span class="cip"><i style="background:${t[1]}"></i><span>${t[0]}</span></span></div>
      <div class="up-b"><button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="etiket">Shade · ${u.tur}</span><h3>${u.ad}</h3>
        <span class="yildiz"><b>★ 4.${6 + (u.f % 4)}</b> · ${60 + (u.f % 140)} değerlendirme</span>
        <div class="fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        <span class="etiket">Ton seç · ${u.ton.length} seçenek</span>
        <div class="up-tonlar">${u.ton.map((x, j) => `<button data-pt="${j}" class="${j === penT ? "on" : ""}" style="background:${x[1]}" aria-label="${x[0]}" title="${x[0]}"></button>`).join("")}</div>
        <div class="up-secili">Seçili ton: <b>${t[0]}</b></div>
        ${u.fon ? `<button class="up-link" data-git="#ton">Tonumu bilmiyorum → ten tonu bulucu</button>` : u.k === "dudak" ? `<button class="up-link" data-git="#renk">Önce fotoğrafta dene → Renk dene</button>` : ""}
        <button class="btn kirmizi tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        <details open><summary>Formül</summary><p>${u.d}</p></details>
        <details><summary>Kullanım</summary><p>${KUL[u.k]}</p></details>
        <details><summary>Kargo ve iade</summary><p>1 iş gününde kargoda. 750 TL üzeri ücretsiz kargo, 14 gün içinde kolay iade.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const pt = e.target.closest("[data-pt]");
    if (pt) {
      penT = +pt.dataset.pt; const t = penU.ton[penT];
      $$(".up-tonlar button").forEach((b) => b.classList.toggle("on", b === pt));
      $(".up-secili b").textContent = t[0]; $(".up-g .cip i").style.background = t[1]; $(".up-g .cip span").textContent = t[0];
      return;
    }
    const g = e.target.closest("[data-git]"); if (g) { penKapat(); $(g.dataset.git).scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) {
      const u = penU, t = u.ton[penT];
      const kart = $(`.uk[data-id="${u.id}"]`); if (kart) tonSec(kart, penT);
      sepeteEkle({ key: `${u.id}-${penT}`, ad: u.ad, not: t[0], f: u.f, liste: u.f, img: fotoK(u.img) }, $(".up-g img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 520);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-g"); if (!g) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.7)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-g"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // ---------- GÖRÜNÜRLÜK ----------
  const gorIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); gorIO.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".bb, .sw-kart, .sonuc-kart, .galeri, .filtre, .kasa-kutu, .pl-panel").forEach((el) => { el.setAttribute("data-gor", ""); gorIO.observe(el); });
})();
