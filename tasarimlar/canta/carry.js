(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const litre = (n) => (Math.round(n * 100) / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " L";
  const kis = (a, b, c) => Math.max(b, Math.min(c, a));
  const img = (i) => `f/${i}.webp`;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KAT = { el: "El çantası", omuz: "Omuz çantası", capraz: "Çapraz", sirt: "Sırt çantası", laptop: "Laptop" };
  const MONO = 150;

  // ---------- VERİ ----------
  const URUN = [
    { id: "kubbe", ad: "Kubbe deri çanta", kisa: "Kubbe", f: 3490, kat: ["el"], rz: "Çok satan", bv: 1,
      r: [{ ad: "Siyah", k: "#1d1b20", g: ["l1", "l3"] }, { ad: "Kiraz", k: "#a3192c", g: ["l7", "l3"] }],
      b: [{ ad: "Mini", o: [24, 18, 11], d: -500 }, { ad: "Orta", o: [30, 22, 14], d: 0 }],
      dusus: "Sap düşüşü 12 cm · çıkarılabilir kayış 55 cm", deri: "Epi dokulu, preslenmiş dana derisi" },
    { id: "konyak", ad: "Konyak cepli çanta", f: 4290, kat: ["el", "omuz"], rz: "El dikişi",
      r: [{ ad: "Konyak", k: "#a5582a", g: ["p4"] }],
      b: [{ ad: "Orta", o: [32, 24, 14], d: 0 }, { ad: "Büyük", o: [38, 28, 16], d: 450 }],
      dusus: "Sap düşüşü 14 cm · omuz kayışı 110 cm", deri: "Bitkisel tabaklanmış, cilalı dana derisi" },
    { id: "silindir", ad: "Silindir bowling çanta", kisa: "Silindir bowling", f: 2990, kat: ["omuz", "el", "capraz"],
      r: [{ ad: "Bordo", k: "#6b1e2e", g: ["l2", "l6"] }, { ad: "Siyah", k: "#18181b", g: ["p2"] }],
      b: [{ ad: "Orta", o: [28, 18, 16], d: 0 }, { ad: "Büyük", o: [34, 22, 19], d: 400 }],
      dusus: "Sap düşüşü 16 cm · kayış düşüşü 50 cm", deri: "El boyaması antik bordo dana derisi" },
    { id: "zarf", ad: "Zarf kapaklı çanta", f: 2390, kat: ["el"], rz: "Yeni",
      r: [{ ad: "Hardal", k: "#e5b21a", g: ["p8"] }], b: [{ ad: "Orta", o: [27, 21, 11], d: 0 }],
      dusus: "Sap düşüşü 11 cm", deri: "Kroko baskılı rugan dana derisi" },
    { id: "mira", ad: "Mira kare tote", kisa: "Mira tote", f: 3290, kat: ["el", "omuz"], bv: 1,
      r: [{ ad: "Taş", k: "#d8d1c4", g: ["l9", "l4"] }, { ad: "Antrasit", k: "#3a3533", g: ["l8"] }],
      b: [{ ad: "Orta", o: [30, 24, 12], d: 0 }, { ad: "Büyük", o: [34, 27, 14], d: 350 }],
      dusus: "Sap düşüşü 13 cm · kayış düşüşü 32 cm", deri: "Saffiano dokulu dana derisi, siyah deri tırnaklar" },
    { id: "postaci", ad: "Postacı deri çanta", f: 4890, kat: ["capraz", "laptop"], rz: "13 inç laptop",
      r: [{ ad: "Kahve", k: "#4a2b1d", g: ["p6"] }], b: [{ ad: "Büyük", o: [38, 28, 10], d: 0 }],
      dusus: "Kayış düşüşü 48–60 cm, ayarlanabilir", deri: "Yağlı (pull-up) dana derisi" },
    { id: "pebble", ad: "Pebble mini çapraz", f: 1690, kat: ["capraz"],
      r: [{ ad: "Desenli", k: "#e8e5df", g: ["l13"] }, { ad: "Kiraz", k: "#9b1424", g: ["l10"] }], b: [{ ad: "Mini", o: [18, 14, 6], d: 0 }],
      dusus: "Zincir düşüşü 50–56 cm", deri: "Jakarlı kanvas, deri biye ve zincir askı" },
    { id: "sirt", ad: "Kapaklı sırt çantası", f: 2490, kat: ["sirt"],
      r: [{ ad: "Gece mavisi", k: "#1e2433", g: ["p3"] }], b: [{ ad: "Orta", o: [25, 30, 12], d: 0 }],
      dusus: "Askılar 60–80 cm, ayarlanabilir", deri: "Mat dana derisi" },
    { id: "kroko", ad: "Kroko shopper", kisa: "Kroko shopper", f: 3890, kat: ["omuz"], rz: "Yeni",
      r: [{ ad: "Nude", k: "#c7a483", g: ["l5"] }], b: [{ ad: "Büyük", o: [36, 30, 14], d: 0 }],
      dusus: "Kayış düşüşü 30 cm", deri: "Kroko baskılı dana derisi, ekru yan panel" },
    { id: "satchel", ad: "Okul satchel", f: 2690, kat: ["capraz", "el"],
      r: [{ ad: "Gri", k: "#9c9a9d", g: ["p1"] }], b: [{ ad: "Orta", o: [26, 20, 10], d: 0 }],
      dusus: "Kayış düşüşü 55 cm · üst sap", deri: "Kabartılı dana derisi, pirinç tokalar" },
    { id: "kapakli", ad: "Kroko kapaklı çapraz", f: 2290, kat: ["capraz", "omuz"],
      r: [{ ad: "Siyah", k: "#141414", g: ["l14"] }], b: [{ ad: "Mini", o: [22, 17, 8], d: 0 }],
      dusus: "Kayış düşüşü 52 cm · üst sap", deri: "Kroko baskılı dana derisi" },
    { id: "percin", ad: "Perçinli shopper", f: 4590, e: 5390, kat: ["omuz"],
      r: [{ ad: "Taba", k: "#b06a35", g: ["p5"] }], b: [{ ad: "Büyük", o: [40, 30, 15], d: 0 }],
      dusus: "Sap düşüşü 22 cm", deri: "Eskitme taba dana derisi, pirinç perçinler" },
    { id: "krom", ad: "Krom halka çanta", f: 3190, kat: ["el"],
      r: [{ ad: "Gümüş", k: "#c9cbcf", g: ["l11"] }], b: [{ ad: "Mini", o: [22, 16, 7], d: 0 }],
      dusus: "Halka sap, elde taşınır", deri: "Metalik kaplamalı kuzu derisi" },
    { id: "ciftcep", ad: "Çift cepli omuz çantası", f: 2190, e: 2590, kat: ["omuz", "capraz"],
      r: [{ ad: "Taba", k: "#97522a", g: ["p9"] }], b: [{ ad: "Orta", o: [28, 19, 8], d: 0 }],
      dusus: "Kayış düşüşü 55 cm", deri: "Bitkisel tabaklanmış dana derisi" },
    { id: "kapitone", ad: "Kapitone zincir askılı", f: 2890, kat: ["omuz"], rz: "Renk serisi",
      r: [{ ad: "Petrol", k: "#2f6e73", g: ["p10"] }], b: [{ ad: "Mini", o: [20, 13, 7], d: 0 }],
      dusus: "Zincir düşüşü 48 cm", deri: "Kapitone kuzu derisi, zincir askı" },
    { id: "kutu", ad: "Kutu makyaj çantası", f: 1990, kat: ["el"],
      r: [{ ad: "Mercan", k: "#e9876a", g: ["l12"] }], b: [{ ad: "Orta", o: [26, 18, 12], d: 0 }],
      dusus: "Sap düşüşü 9 cm", deri: "Sert kabuk, çizgili kaplama" },
  ];
  const U = (id) => URUN.find((u) => u.id === id);

  const LOOK = [
    { i: "l1", u: "kubbe", r: 0 }, { i: "l2", u: "silindir", r: 0 }, { i: "l3", u: "kubbe", r: 1, ad: "Kubbe ikilisi" },
    { i: "l4", u: "mira", r: 0 }, { i: "l5", u: "kroko", r: 0 }, { i: "l6", u: "silindir", r: 0 },
    { i: "l7", u: "kubbe", r: 1 }, { i: "l8", u: "mira", r: 1 }, { i: "l9", u: "mira", r: 0 },
  ];
  const ASKI_BOY = [0.13, 0.27, 0.18, 0.31, 0.15, 0.24, 0.2, 0.11, 0.28];

  // Nasıl taşınır: k = çantanın fotoğraftaki kutusu [sol, üst, en, boy] %, a = omuz/el noktası %
  const TASI = [
    { u: "pebble", boy: "Mini", o: [18, 14, 6], thumb: ["l13", 43, 62, 1.9],
      m: {
        omuz: { i: "l14", a: [66, 1.5], k: [26, 62.5, 45.3, 24.3], dusus: 52, kayis: 110, ad: "Kayış", not: "Uzun kayış tek omuzda; çanta kalça hizasında durur, iki elin serbest kalır." },
        elde: { i: "l10", a: [38.7, 55.3], k: [41.5, 70, 6.5, 8.8], dusus: 24, kayis: 60, ad: "Zincir · iki kat", not: "Zinciri iki kat sarıp elde taşı; akşam davetleri için en zarif hâli." },
        capraz: { i: "l13", a: [73.5, 1], k: [23.7, 51.3, 39.9, 21.7], dusus: 50, kayis: 125, ad: "Kayış", not: "Kayış gövdeden çapraz geçer; kalabalıkta ve seyahatte en güvenli taşıma." } } },
    { u: "silindir", boy: "Orta", o: [28, 18, 16], thumb: ["l2", 46, 57, 1.8],
      m: {
        omuz: { i: "l2", a: [47, 33.5], k: [20.7, 48.4, 51.3, 17.6], dusus: 16, kayis: 46, ad: "Saplar", not: "Saplar omuzda, çanta koltuk altında; gündelik şehir kullanımı için ideal." },
        elde: { i: "l6", a: [43.3, 21.7], k: [32.4, 27.4, 29.3, 18], dusus: 12, kayis: 46, ad: "Saplar", not: "Kısa saplardan tut; bowling formu dolu olsa da dik durur, şekli bozulmaz." },
        capraz: { i: "l13", a: [73.5, 1], k: [12.6, 48.2, 62.1, 27.9], dusus: 50, kayis: 120, ad: "Kayış", not: "Çıkarılabilir kayışla çapraz; çerçeve, bu çantanın aynı model üzerindeki gerçek boyutunu gösterir." } } },
    { u: "mira", boy: "Büyük", o: [34, 27, 14], thumb: ["l9", 67, 56, 2.5],
      m: {
        omuz: { i: "l5", a: [31, 35], k: [11, 67.5, 37, 26.2], dusus: 32, kayis: 95, ad: "Kayış", not: "Kayış omuzda, çanta belin hemen altında; laptop ve ajanda rahatça taşınır." },
        elde: { i: "l8", a: [44, 56], k: [34.2, 65.4, 20.7, 12], dusus: 13, kayis: 52, ad: "Saplar", not: "Sert form ve kısa saplar: toplantıya elde, düz ve şık." },
        capraz: null } },
  ];

  // Ne sığar
  const ESYA = [
    { id: "telefon", ad: "Telefon", v: 0.25, w: 7.2, h: 14.6, s: '<rect x="1" y="1" width="70" height="144" rx="12" fill="#1E1A2C"/><rect x="5" y="9" width="62" height="127" rx="7" fill="#3A3350"/><path d="M5 9h62L5 78z" fill="#fff" opacity=".08"/><rect x="27" y="3.5" width="18" height="2.6" rx="1.3" fill="#4B4563"/><rect x="29" y="139.5" width="14" height="2" rx="1" fill="#4B4563"/>' },
    { id: "cuzdan", ad: "Cüzdan", v: 0.35, w: 11, h: 9, s: '<rect x="1" y="10" width="108" height="79" rx="10" fill="#9A5A2E"/><rect x="7" y="16" width="96" height="67" rx="6" fill="none" stroke="#EBC394" stroke-width="1.4" stroke-dasharray="4 3" opacity=".75"/><path d="M1 20c0-6 4-10 10-10h88c6 0 10 4 10 10v22H1z" fill="#B26C3D"/><path d="M62 38h47v18H62a9 9 0 0 1 0-18z" fill="#6D3B1D"/><circle cx="68" cy="47" r="4.5" fill="#D9B46A"/>' },
    { id: "anahtar", ad: "Anahtarlık", v: 0.1, w: 5.5, h: 8.5, s: '<rect x="4" y="34" width="17" height="34" rx="6" fill="#9A5A2E" transform="rotate(-12 12 51)"/><circle cx="29" cy="15" r="11.5" fill="none" stroke="#C9A063" stroke-width="4"/><rect x="24" y="25" width="10" height="10" rx="2" fill="#C9A063"/><path d="M25.5 35h7v41l-3.5 6-3.5-6v-6h-5v-5h5v-5h-4v-5h4z" fill="#B8BCC4"/>' },
    { id: "gozluk", ad: "Güneş gözlüğü", v: 0.4, w: 14.5, h: 5.5, s: '<path d="M4 9h56c2 0 4 2 4 4v9c0 16-10 28-30 28S4 38 4 22z" fill="#2A2438"/><path d="M81 13c0-2 2-4 4-4h56v13c0 16-10 28-30 28s-30-12-30-28z" fill="#2A2438"/><path d="M62 19c6-6 15-6 21 0" stroke="#C9A063" stroke-width="3.5" fill="none"/><path d="M12 15h17L16 37c-4-4-6-10-4-22z" fill="#fff" opacity=".14"/><path d="M89 15h17L93 37c-4-4-6-10-4-22z" fill="#fff" opacity=".14"/>' },
    { id: "sise", ad: "Su şişesi", v: 0.75, w: 7, h: 21, min: 1, neden: "Su şişesi 21 cm boyunda; Mini boyda fermuar kapanmaz", s: '<rect x="20" y="1" width="30" height="20" rx="4" fill="#2F4A3E"/><path d="M23 21h24v13c0 7 21 12 21 30v134a11 11 0 0 1-11 11H13A11 11 0 0 1 2 198V64c0-18 21-23 21-30z" fill="#8FA89B"/><rect x="2" y="96" width="66" height="48" fill="#EFE3D6"/><path d="M11 72v118" stroke="#fff" stroke-width="5" opacity=".28" stroke-linecap="round"/>' },
    { id: "kozmetik", ad: "Kozmetik çantası", v: 1.2, w: 17, h: 10, s: '<path d="M10 20C10 9 18 4 28 4h114c10 0 18 5 18 16l7 64c1 9-5 15-14 15H17c-9 0-15-6-14-15z" fill="#E2A792"/><path d="M16 15h138" stroke="#8C4A33" stroke-width="3" stroke-dasharray="3 2.5"/><rect x="121" y="10" width="9" height="21" rx="3" fill="#C9A063"/><path d="M12 44c40 8 106 8 146 0" stroke="#fff" stroke-width="2.4" opacity=".35" fill="none"/>' },
    { id: "ajanda", ad: "A5 ajanda", v: 0.9, w: 14.8, h: 21, min: 1, neden: "A5 ajanda 21 cm; Mini boyun içine girmez", s: '<rect x="1" y="1" width="146" height="208" rx="9" fill="#2F4A3E"/><rect x="1" y="1" width="18" height="208" rx="7" fill="#263D33"/><rect x="117" y="1" width="9" height="208" fill="#C9A063"/><rect x="42" y="70" width="58" height="26" rx="3" fill="none" stroke="#EFE3D6" stroke-width="1.6" opacity=".6"/>' },
    { id: "laptop", ad: '13" laptop', v: 2.8, w: 30.4, h: 21.5, min: 2, neden: "13 inç laptop 30,4 cm en ister; yalnızca Büyük boya sığar", s: '<rect x="1" y="1" width="302" height="213" rx="14" fill="#B9BDC5"/><rect x="8" y="8" width="288" height="199" rx="9" fill="#CDD0D6"/><path d="M8 8h288L8 168z" fill="#fff" opacity=".2"/><circle cx="152" cy="107" r="12" fill="#B3B7BF"/>' },
  ];
  const E = (id) => ESYA.find((e) => e.id === id);
  const BOY = [
    { ad: "Mini", o: [19, 15, 6], kap: 1.6, u: "pebble" },
    { ad: "Orta", o: [29, 21, 10], kap: 4.5, u: "silindir" },
    { ad: "Büyük", o: [38, 28, 13], kap: 10, u: "mira" },
  ];

  // Deri atölyesi
  const DETAY = [
    { i: "d1", ad: "Sap ve <em>donanım</em>",
      s: { dikis: "<b>8</b> dikiş / 2,5 cm · saraç dikişi", deri: "Tam tahıl dana, doğal kabartılı", astar: "%100 pamuk kanvas, bej" },
      pin: [{ x: 50, y: 30, b: "Elde dikilen sap", t: "Çift kat deri, 1,1 mm mumlu keten iplikle saraç dikişi." },
        { x: 68, y: 63, b: "Pirinç bağlantı", t: "Dökme pirinç, elde cilalanır; zamanla kararmaz." },
        { x: 35, y: 77, b: "Doğal kabartı", t: "Yüzey preslenmez; gördüğün doku dananın kendi derisi." },
        { x: 17, y: 86, b: "D halka", t: "Kayış bağlantısı; 40 kg çekme testinden geçer." }] },
    { i: "d2", ad: "Kenar ve <em>dikiş</em>",
      s: { dikis: "<b>10</b> dikiş / 2,5 cm · çift sıra", deri: "Bitkisel tabaklanmış dana", astar: "Astarsız, iç yüzey perdahlı" },
      pin: [{ x: 33, y: 57, b: "Boyalı kenar", t: "Kenarlar üç kat boyanıp zımparalanır; lif açmaz." },
        { x: 55, y: 27, b: "Kayış dikişi", t: "İki sıra paralel dikiş, 3 mm aralıkla atılır." },
        { x: 68, y: 62, b: "Körük katı", t: "Çanta doldukça körük açılır, form bozulmaz." },
        { x: 86, y: 84, b: "Bitkisel tabaklama", t: "Mimoza ve kestane özüyle 40 günde tabaklanır." }] },
    { i: "d3", ad: "Yüzey ve <em>patina</em>", k: { s: 2.083, x: 0, y: 100 }, maxZ: 1.6,
      s: { dikis: "Çanta başına <b>1.240</b> el dikişi", deri: "Yağlı (pull-up) dana derisi", astar: "Süet dokulu mikrofiber" },
      pin: [{ x: 30, y: 28, b: "Açık gözenek", t: "Tam tahıl yüzey zımparalanmaz; gözenekler nefes alır." },
        { x: 68, y: 66, b: "Pull-up etkisi", t: "Büküldüğü yerde ton açılır; kullandıkça patina kazanır." }] },
  ];

  // ---------- GENEL ----------
  const kyz = ["El dikişi deri", "bitkisel tabaklama", "Monogram +150 TL", "2.000 TL üzeri ücretsiz kargo", "ömür boyu dikiş onarımı", "14 gün kolay iade", "Kapıda ödeme", "Bursa atölyesinden"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span>`).join("");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  const kirp = (src, x, y, z, ca = 1, ia = 2 / 3) => `<img class="kirp" src="${img(src)}" alt="" draggable="false" style="width:${z * 100}%;left:calc(50% - ${(z * x).toFixed(2)}%);top:calc(50% - ${((z * ca / ia) * y).toFixed(2)}%)">`;
  const harfTemizle = (s) => s.toLocaleUpperCase("tr-TR").replace(/[^A-ZÇĞİÖŞÜ]/g, "").slice(0, 3);
  function sayac(el, hedef) {
    const bas = parseFloat(el.dataset.n || "0"), t0 = performance.now(), tok = {};
    el.dataset.n = hedef; el._tok = tok;
    if (azHareket) { el.textContent = hedef; return; }
    const adim = (t) => {
      if (el._tok !== tok) return;
      const p = Math.min(1, (t - t0) / 750), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(bas + (hedef - bas) * e);
      if (p < 1) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  }

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 2000;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak, k.img);
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(el, src) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width || azHareket) return;
    const c = document.createElement("img");
    c.src = el.tagName === "IMG" ? el.currentSrc || el.src : src; c.className = "ucan"; c.alt = "";
    const w = Math.min(r.width, 240), hh = Math.min(r.height, 300);
    Object.assign(c.style, { left: r.left + (r.width - w) / 2 + "px", top: r.top + (r.height - hh) / 2 + "px", width: w + "px", height: hh + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 9 + "px", top: h.top + 9 + "px", width: "24px", height: "24px", opacity: ".35", borderRadius: "50%" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bizden!</b> Siparişin ücretsiz gönderilecek.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r"><img src="${s.img}" alt=""></div><div><b>${s.ad}</b><small>${s.not}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><span>${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos"><svg viewBox="0 0 80 70" fill="none" stroke-width="2"><path d="M27 24v-7a13 13 0 0 1 26 0v7"/><path d="M10 24h60l-5 42H15z" stroke-dasharray="4 4"/></svg>Sepetin şimdilik boş.<br>Askıdan bir çanta seç.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn koyu tam" id="odeme">Güvenli ödemeye geç</button>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a, s = sepet[i]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(i, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
  });
  sepetCiz();

  // ---------- 1. ASKI RAFI ----------
  const pist = $("#raf-pist"), ray = $("#ray"), thumb = $("#raf-thumb");
  ray.innerHTML = `<div class="cubuk"></div>` + LOOK.map((l, i) => {
    const u = U(l.u), r = u.r[l.r], no = String(i + 1).padStart(2, "0");
    return `<div class="aski" style="--l:${ASKI_BOY[i]};--i:${i}">
      <svg class="kanca" viewBox="0 0 24 46" aria-hidden="true"><path d="M6.5 12.5A6.6 6.6 0 1 1 18 8.6"/><path d="M18 8.6c.6 7-6 8.2-6 15.4V31"/><circle cx="12" cy="37" r="5.6"/></svg>
      <div class="sarkac">
        <svg class="kayis" aria-hidden="true"></svg>
        <button class="kart" data-i="${i}" aria-label="Look ${no}: ${u.ad}, ${r.ad}. İncele">
          <img src="${img(l.i)}" alt="" draggable="false" ${i > 3 ? 'loading="lazy"' : ""}>
          <span class="kart-yazi"><span class="mono">Look ${no}</span><b>${l.ad || u.kisa || u.ad}</b><small>${r.ad} · ${u.b[u.bv || 0].ad}</small></span>
          <span class="kart-incele">İncele +</span>
        </button>
        <span class="fe"><b>${tl(u.f)}</b></span>
      </div>
    </div>`;
  }).join("");
  $("#raf-top").textContent = String(LOOK.length).padStart(2, "0");
  const askilar = $$(".aski", ray).map((el, i) => ({ el, s: $(".sarkac", el), k: $(".kart", el), fe: $(".fe", el), sv: $(".kayis", el), th: (i % 2 ? 1 : -1) * (5 + (i % 3) * 2), om: 0, t2: 0, o2: 0, ph: i * 1.7 }));
  let off = 0, v = 0, hedef = null, sur = null, son = performance.now(), oncekiOff = 0, vRaf = 0, rafAcc = 0, rafGorunur = true;
  let minOff = 0, pistW = 1, rayW = 1, adimPx = 300, sonNo = -1, hoverKart = null;
  function kayisCiz() {
    askilar.forEach((a) => {
      const W = a.k.offsetWidth, L = a.k.offsetTop + 1, x1 = W * 0.17, x2 = W * 0.83, cx = W / 2;
      a.sv.setAttribute("viewBox", `0 0 ${W} ${L + 8}`); a.sv.setAttribute("width", W); a.sv.setAttribute("height", L + 8);
      a.sv.innerHTML = `<path class="ks" d="M${cx} 2L${x1} ${L}M${cx} 2L${x2} ${L}"/><path class="kd" d="M${cx} 7L${x1 + 2} ${L - 4}M${cx} 7L${x2 - 2} ${L - 4}"/><path class="dr" d="M${x1 - 7} ${L + 5}a7 7 0 0 1 14 0M${x2 - 7} ${L + 5}a7 7 0 0 1 14 0"/>`;
    });
  }
  function rafOlc() {
    pistW = pist.clientWidth; rayW = ray.offsetWidth; minOff = Math.min(0, pistW - rayW);
    adimPx = askilar.length > 1 ? askilar[1].el.offsetLeft - askilar[0].el.offsetLeft : 300;
    kayisCiz();
    $$(".konsol", ray).forEach((k) => k.remove());
    [1, 4, 7].forEach((i) => {
      if (!askilar[i + 1]) return;
      const a = askilar[i].el, b = askilar[i + 1].el;
      ray.insertAdjacentHTML("afterbegin", `<i class="konsol" style="left:${((a.offsetLeft + a.offsetWidth + b.offsetLeft) / 2).toFixed(1)}px"></i>`);
    });
    off = kis(off, minOff, 0); if (hedef !== null) hedef = kis(hedef, minOff, 0);
    thumb.style.width = Math.min(100, (pistW / rayW) * 100) + "%";
  }
  function ilerlemeCiz() {
    const tw = Math.min(100, (pistW / rayW) * 100), oran = minOff ? kis(off / minOff, 0, 1) : 0;
    thumb.style.left = (oran * (100 - tw)).toFixed(2) + "%";
    const no = Math.round(oran * (LOOK.length - 1));
    if (no !== sonNo) { sonNo = no; $("#raf-no").textContent = String(no + 1).padStart(2, "0"); }
  }
  const K = 26, C = 1.5, RUZGAR = azHareket ? 0 : 22;
  function dongu(t) {
    const dt = Math.min(0.034, Math.max(0.001, (t - son) / 1000)); son = t;
    if (rafGorunur) {
      if (!sur) {
        if (hedef !== null) { off += (hedef - off) * (1 - Math.exp(-dt * 7)); if (Math.abs(hedef - off) < 0.4) { off = hedef; hedef = null; } }
        else if (Math.abs(v) > 2) { off += v * dt; v *= Math.pow(0.035, dt); }
        else v = 0;
        if (off > 0) { off += -off * (1 - Math.exp(-dt * 12)); v *= 0.5; if (off < 0.3) off = 0; }
        else if (off < minOff) { off += (minOff - off) * (1 - Math.exp(-dt * 12)); v *= 0.5; if (minOff - off < 0.3) off = minOff; }
      }
      const hiz = (off - oncekiOff) / dt; oncekiOff = off;
      const ivme = (hiz - vRaf) / dt; vRaf = hiz; rafAcc += (ivme - rafAcc) * 0.25;
      ray.style.transform = `translate3d(${off.toFixed(2)}px,0,0)`;
      const tt = t / 1000, itki = kis(rafAcc * 0.006, -170, 170);
      for (const a of askilar) {
        const al = -K * a.th - C * a.om + RUZGAR * Math.sin(tt * 1.25 + a.ph) + itki;
        a.om += al * dt; a.th += a.om * dt;
        if (a.th > 22) { a.th = 22; a.om *= -0.4; } else if (a.th < -22) { a.th = -22; a.om *= -0.4; }
        const al2 = -38 * a.t2 - 3.2 * a.o2 - al * 0.85;
        a.o2 += al2 * dt; a.t2 = kis(a.t2 + a.o2 * dt, -38, 38);
        a.s.style.transform = `rotate(${a.th.toFixed(3)}deg)`;
        a.fe.style.transform = `translateX(-50%) rotate(${a.t2.toFixed(2)}deg)`;
      }
      ilerlemeCiz();
    }
    requestAnimationFrame(dongu);
  }
  function egimBirak(k) { k.classList.remove("ust"); k.style.setProperty("--rx", "0deg"); k.style.setProperty("--ry", "0deg"); }
  function hoverIsle(e) {
    if (e.pointerType === "touch") return;
    const k = e.target.closest(".kart");
    if (k !== hoverKart) { if (hoverKart) egimBirak(hoverKart); hoverKart = k; }
    if (!k) return;
    const r = k.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    k.style.setProperty("--ry", ((px - 0.5) * 18).toFixed(2) + "deg");
    k.style.setProperty("--rx", ((0.5 - py) * 14).toFixed(2) + "deg");
    k.style.setProperty("--mx", (px * 100).toFixed(1) + "%"); k.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    k.classList.add("ust");
    const a = askilar[+k.dataset.i];
    if (!azHareket) a.om = kis(a.om - kis(e.movementX || 0, -30, 30) * 1.7, -95, 95);
  }
  pist.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    sur = { x0: e.clientX, o0: off, m: 0, id: e.pointerId, yakala: false, ornek: [{ x: e.clientX, t: performance.now() }] };
    hedef = null; v = 0;
  });
  pist.addEventListener("pointermove", (e) => {
    if (sur && e.pointerId === sur.id) {
      const dx = e.clientX - sur.x0; sur.m = Math.max(sur.m, Math.abs(dx));
      if (sur.m > 4 && !sur.yakala) { sur.yakala = true; try { pist.setPointerCapture(e.pointerId); } catch (_) {} pist.classList.add("tut"); if (hoverKart) { egimBirak(hoverKart); hoverKart = null; } }
      if (sur.yakala) {
        let n = sur.o0 + dx;
        if (n > 0) n *= 0.35; else if (n < minOff) n = minOff + (n - minOff) * 0.35;
        off = n;
      }
      sur.ornek.push({ x: e.clientX, t: performance.now() }); if (sur.ornek.length > 6) sur.ornek.shift();
      return;
    }
    hoverIsle(e);
  });
  const birak = (e, iptal) => {
    if (!sur || e.pointerId !== sur.id) return;
    const o = sur.ornek, a = o[0], b = o[o.length - 1], sure = (b.t - a.t) / 1000;
    v = !iptal && sur.yakala && sure > 0.008 && performance.now() - b.t < 90 ? kis((b.x - a.x) / sure, -4200, 4200) : 0;
    pist.classList.remove("tut"); sur = null;
  };
  pist.addEventListener("pointerup", (e) => birak(e, false));
  pist.addEventListener("pointercancel", (e) => birak(e, true));
  pist.addEventListener("pointerleave", () => { if (hoverKart) egimBirak(hoverKart); hoverKart = null; });
  pist.addEventListener("scroll", () => { pist.scrollLeft = 0; pist.scrollTop = 0; });
  $("#raf").addEventListener("scroll", (e) => { e.currentTarget.scrollTop = 0; e.currentTarget.scrollLeft = 0; });
  pist.addEventListener("wheel", (e) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!d) return;
    e.preventDefault();
    hedef = kis((hedef ?? off) - d * 1.1, minOff, 0); v = 0;
  }, { passive: false });
  const rafGit = (yon) => { const i = Math.round(-(hedef ?? off) / adimPx) + yon; hedef = kis(-i * adimPx, minOff, 0); v = 0; };
  $("#raf-geri").onclick = () => rafGit(-1);
  $("#raf-ileri").onclick = () => rafGit(1);
  pist.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); rafGit(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); rafGit(-1); }
  });
  ray.addEventListener("focusin", (e) => {
    const a = e.target.closest(".aski"); if (!a || sur) return;
    const l = a.offsetLeft, w = a.offsetWidth;
    if (l + off < 16 || l + w + off > pistW - 16) { hedef = kis(-(l - (pistW - w) / 2), minOff, 0); v = 0; }
  });
  ray.addEventListener("click", (e) => {
    const k = e.target.closest(".kart"); if (!k) return;
    const l = LOOK[+k.dataset.i];
    const a = askilar[+k.dataset.i]; a.om += 60;
    penAc(U(l.u), l.r, { gorsel: l.i, kaynak: $("img", k) });
  });
  new IntersectionObserver((es) => es.forEach((en) => { rafGorunur = en.isIntersecting; }), { threshold: 0 }).observe($("#raf"));
  rafOlc();
  requestAnimationFrame(dongu);

  // ---------- 2. NASIL TAŞINIR ----------
  let tsC = 1, tsM = "omuz", tsTok = 0;
  const MODAD = { omuz: "Omuzda", elde: "Elde", capraz: "Çapraz" };
  $("#ts-cantalar").innerHTML = TASI.map((t, i) => {
    const u = U(t.u);
    return `<button data-c="${i}"><span class="k">${kirp(...t.thumb)}<span class="boy-r">${t.boy}</span></span><b>${u.ad}</b><small>${t.o.join(" × ")} cm</small></button>`;
  }).join("");
  const dususAd = (m) => (m.ad === "Kayış" ? "Kayış düşüşü" : m.ad.startsWith("Zincir") ? "Zincir düşüşü" : "Sap düşüşü");
  function katmanYerlestir(m, t, aninda) {
    const K2 = $("#ts-katman"); if (aninda) K2.classList.add("aninda");
    const [x, y, w, h] = m.k, kutu = $("#ts-kutu");
    Object.assign(kutu.style, { left: x + "%", top: y + "%", width: w + "%", height: h + "%" });
    kutu.classList.toggle("sol", x > 100 - x - w);
    kutu.classList.toggle("ust", y + h > 85);
    kutu.classList.toggle("genis", w > 30);
    $("#ts-olc-en").textContent = `en ${t.o[0]} cm`;
    $("#ts-olc-boy").textContent = `boy ${t.o[1]} cm`;
    $("#ts-olc-der").textContent = `derinlik ${t.o[2]} cm`;
    const [ax, ay] = m.a, c = $("#ts-cetvel");
    Object.assign(c.style, { left: ax + "%", top: ay + "%", height: Math.max(2, y - ay) + "%" });
    c.classList.toggle("sol", ax > 62);
    $("#ts-cetvel-et").textContent = `${dususAd(m).toLocaleLowerCase("tr-TR")} ${m.dusus} cm`;
    const n = $("#ts-nokta"); n.style.left = ax + "%"; n.style.top = ay + "%"; n.classList.toggle("kenar", ay < 4);
    $("#ts-nokta-et").textContent = tsM === "elde" ? "el" : ay < 4 ? "omuz ↑" : "omuz";
    $("#ts-rozet").textContent = MODAD[tsM] + " · örnek görünüm";
    if (aninda) { void K2.offsetWidth; K2.classList.remove("aninda"); }
  }
  function katmanCiz() { const K2 = $("#ts-katman"); K2.classList.remove("ciz"); void K2.offsetWidth; K2.classList.add("ciz"); }
  function tsCiz() {
    const t = TASI[tsC], u = U(t.u);
    if (!t.m[tsM]) tsM = "omuz";
    const m = t.m[tsM];
    $$("#ts-cantalar button").forEach((b, i) => b.classList.toggle("on", i === tsC));
    $$("#ts-modlar button").forEach((b) => {
      const var_ = !!t.m[b.dataset.m];
      b.disabled = !var_; b.classList.toggle("on", b.dataset.m === tsM);
      b.title = var_ ? "" : `${u.kisa || u.ad} modelinde ${MODAD[b.dataset.m].toLocaleLowerCase("tr-TR")} taşıma yok`;
    });
    $("#ts-kayar").style.transform = `translateX(${["omuz", "elde", "capraz"].indexOf(tsM) * 100}%)`;
    const aImg = $("#ts-img-a"), bImg = $("#ts-img-b"), K2 = $("#ts-katman");
    const on = aImg.classList.contains("on") ? aImg : bImg.classList.contains("on") ? bImg : null;
    const yeni = img(m.i);
    if (!on) { aImg.src = yeni; aImg.classList.add("on"); katmanYerlestir(m, t, true); katmanCiz(); }
    else if (on.getAttribute("src") !== yeni) {
      const tok = ++tsTok, arka = on === aImg ? bImg : aImg;
      K2.classList.add("gizle");
      arka.src = yeni;
      const goster = () => {
        if (tok !== tsTok) return;
        arka.classList.add("on"); on.classList.remove("on");
        setTimeout(() => { if (tok !== tsTok) return; katmanYerlestir(m, t, true); K2.classList.remove("gizle"); katmanCiz(); }, 420);
      };
      (arka.decode ? arka.decode() : Promise.resolve()).then(goster, goster);
    } else { tsTok++; K2.classList.remove("gizle"); katmanYerlestir(m, t, false); }
    sayac($("#ts-en"), t.o[0]); sayac($("#ts-boy"), t.o[1]); sayac($("#ts-der"), t.o[2]); sayac($("#ts-dusus"), m.dusus); sayac($("#ky-cm"), m.kayis);
    $("#ts-dusus-ad").textContent = dususAd(m);
    $("#ky-ad").textContent = m.ad;
    const ks = $("#ky-serit"); ks.style.width = (m.kayis / 140) * 100 + "%"; ks.classList.toggle("sap", m.ad === "Saplar");
    const nt = $("#ts-not"); nt.classList.add("sol");
    setTimeout(() => { nt.textContent = m.not; nt.classList.remove("sol"); }, 220);
  }
  $("#ts-cantalar").addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]"); if (!b) return;
    const yeni = +b.dataset.c;
    if (!TASI[yeni].m[tsM]) bildir(`${U(TASI[yeni].u).kisa} modelinde ${MODAD[tsM].toLocaleLowerCase("tr-TR")} taşıma yok; omuzda gösteriyoruz`);
    tsC = yeni; tsCiz();
  });
  $("#ts-modlar").addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b || b.disabled) return; tsM = b.dataset.m; tsCiz(); });
  $("#ts-incele").onclick = () => { const t = TASI[tsC]; penAc(U(t.u), 0, { boy: t.boy, kaynak: $("#ts-sahne .ts-img.on") }); };
  tsCiz();

  // ---------- 3. NE SIĞAR ----------
  const nsIc = $("#ns-ic"), nsGovde = $("#ns-govde"), nsCanta = $("#ns-canta"), nsSahne = $("#ns-sahne");
  let nsBoy = 1, nsSecili = ["telefon", "cuzdan", "anahtar"], ppc = 9, nsKotuOnce = false;
  const parcaEl = {};
  const ikon = (e, mw, mh) => {
    let boyut = "";
    if (mw) { const s = Math.min(mw / e.w, mh / e.h); boyut = ` width="${(e.w * s).toFixed(1)}" height="${(e.h * s).toFixed(1)}"`; }
    return `<svg viewBox="0 0 ${Math.round(e.w * 10)} ${Math.round(e.h * 10)}"${boyut} aria-hidden="true">${e.s}</svg>`;
  };
  $("#ns-esyalar").innerHTML = ESYA.map((e) => `<button class="ns-esya" data-e="${e.id}" aria-label="${e.ad} (${litre(e.v)}), çantaya ekle"><span class="ik">${ikon(e, 58, 44)}</span><b>${e.ad}</b><small>${litre(e.v)}</small></button>`).join("");
  function yerlesim(B) {
    const [W, H] = B.o; let x = 0.5, y = 0, satirH = 0, hacim = 0;
    return nsSecili.map((id, n) => {
      const e = E(id); hacim += e.v;
      const sigmaz = (e.min || 0) > nsBoy, tasti = hacim > B.kap + 1e-6;
      let px, py, r = ((n * 37) % 9) - 4;
      if (e.w > W - 0.6) { px = (W - e.w) / 2; py = 0; r = sigmaz ? -5 : r; }
      else {
        if (x + e.w > W - 0.4) { x = 0.5; y += satirH * 0.5; satirH = 0; }
        px = x; py = y; x += e.w + 0.3; satirH = Math.max(satirH, e.h);
      }
      if (!sigmaz && !tasti) py = Math.min(py, Math.max(0, H - e.h));
      if (tasti && !sigmaz) { py = Math.max(py, H - e.h * 0.42); r = (n % 2 ? 1 : -1) * 11; }
      return { id, e, x: px, y: py, r, kotu: sigmaz || tasti };
    });
  }
  function nsOlc() {
    const w = nsSahne.clientWidth;
    ppc = kis((w - 60) / 40, 4.4, 9.5);
    nsSahne.style.height = Math.round(28 * ppc + 20 + Math.max(40, 38 * ppc * 0.32) + 92) + "px";
    nsCiz();
  }
  function nsCiz(yeniId) {
    const B = BOY[nsBoy], [en, by, der] = B.o, duvar = 10;
    const W = en * ppc, H = by * ppc, sapH = Math.max(40, W * 0.32);
    nsCanta.style.width = W + duvar * 2 + "px"; nsCanta.style.height = H + duvar * 2 + sapH + "px";
    nsGovde.style.height = H + duvar * 2 + "px"; nsCanta.style.setProperty("--sap", sapH + "px");
    $("#ns-olcu-et").textContent = `${B.ad} · ${en} × ${by} × ${der} cm · ${litre(B.kap)}`;
    Object.keys(parcaEl).forEach((id) => {
      if (nsSecili.includes(id)) return;
      const el = parcaEl[id]; delete parcaEl[id];
      el.classList.remove("dus"); el.classList.add("cik"); setTimeout(() => el.remove(), 420);
    });
    yerlesim(B).forEach((p, n) => {
      let el = parcaEl[p.id];
      if (!el) {
        el = document.createElement("button");
        el.className = "ns-parca"; el.dataset.e = p.id; el.setAttribute("aria-label", `${p.e.ad}: çantadan çıkar`);
        el.innerHTML = ikon(p.e); nsIc.appendChild(el); parcaEl[p.id] = el;
        if (p.id === yeniId && !azHareket) { el.classList.add("dus"); el.addEventListener("animationend", () => el.classList.remove("dus"), { once: true }); }
      }
      Object.assign(el.style, { left: p.x * ppc + "px", bottom: p.y * ppc + "px", width: p.e.w * ppc + "px", height: p.e.h * ppc + "px", zIndex: n + 1 });
      el.style.setProperty("--r", p.r + "deg");
      el.classList.toggle("kotu", p.kotu);
    });
    $$(".ns-esya").forEach((b) => b.classList.toggle("icinde", nsSecili.includes(b.dataset.e)));
    nsSonuc();
  }
  function nsSonuc() {
    const B = BOY[nsBoy], esyalar = nsSecili.map(E), top = esyalar.reduce((t, e) => t + e.v, 0);
    const uygun = (bi) => top <= BOY[bi].kap + 1e-6 && esyalar.every((e) => (e.min || 0) <= bi);
    const oneri = [0, 1, 2].find(uygun) ?? 2;
    const oran = top / B.kap, sigmaz = esyalar.filter((e) => (e.min || 0) > nsBoy), tasti = oran > 1 + 1e-6, kotu = tasti || sigmaz.length > 0;
    $("#ns-dolu").style.width = Math.min(100, oran * 100) + "%";
    const ol = $("#ns-olcer"); ol.classList.toggle("tasti", kotu); ol.classList.toggle("dolu", !kotu && oran > 0.85);
    $("#ns-yuzde").textContent = "%" + Math.round(oran * 100);
    $("#ns-litre").textContent = `${litre(top)} / ${litre(B.kap)}`;
    $("#ns-durum").textContent = !esyalar.length ? "Boş" : tasti ? `+${litre(top - B.kap)} taşıyor` : sigmaz.length ? "Sığmayan eşya var" : oran > 0.85 ? "Ağzına kadar" : oran > 0.55 ? "Dolu sayılır" : "Rahat";
    nsGovde.classList.toggle("tasti", kotu);
    $("#ns-boylar").innerHTML = BOY.map((b, i) => `<button data-b="${i}" class="${i === nsBoy ? "on" : ""}">${b.ad}<small>${litre(b.kap)}</small>${esyalar.length ? `<i class="${uygun(i) ? "e" : "h"}">${uygun(i) ? "✓" : "✕"}</i>` : ""}</button>`).join("");
    const uy = $("#ns-uyari");
    if (kotu) {
      const satir = [];
      if (tasti) satir.push(`${B.ad} boy ${litre(B.kap)} alır; eşyaların ${litre(top)} tutuyor.`);
      sigmaz.forEach((e) => satir.push(e.neden + "."));
      uy.innerHTML = `<i>!</i><div><b>${tasti ? "Taştı, fermuar kapanmıyor!" : "Bu boya sığmıyor"}</b>${satir.map((s) => `<p>${s}</p>`).join("")}<p>Önerimiz: <strong>${BOY[oneri].ad} boy</strong>.</p></div>`;
      uy.hidden = false;
    } else uy.hidden = true;
    if (kotu && !nsKotuOnce && !azHareket) { nsCanta.classList.remove("salla"); void nsCanta.offsetWidth; nsCanta.classList.add("salla"); }
    nsKotuOnce = kotu;
    const on = $("#ns-oneri");
    if (!esyalar.length) {
      on.innerHTML = `<div class="ns-bos"><svg viewBox="0 0 80 70" fill="none" stroke-width="2"><path d="M27 24v-7a13 13 0 0 1 26 0v7"/><path d="M10 24h60l-5 42H15z" stroke-dasharray="4 4"/></svg><p>Masandakileri çantaya sürükle; doluluğu ölçelim, sana doğru boyu söyleyelim.</p></div>`;
      return;
    }
    const O = BOY[oneri], uid = oneri === 2 && nsSecili.includes("laptop") ? "postaci" : O.u, u = U(uid);
    const bi = Math.max(0, u.b.findIndex((b) => b.ad === O.ad)), b = u.b[bi];
    const cumle = oneri < nsBoy ? `${O.ad} boy da yeter, daha hafif taşırsın.` : oneri === nsBoy ? "Bu boy tam sana göre." : `${B.ad} boy yetmiyor.`;
    on.innerHTML = `<span class="mono">Senin için önerimiz</span>
      <div class="ob"><b>${O.ad}</b><small>${O.o.join(" × ")} cm · ${litre(O.kap)}</small></div>
      <p class="oneri-p">${esyalar.length} eşya, toplam ${litre(top)}. ${cumle}</p>
      <div class="ns-u" data-ns-urun="${uid}" data-boy="${b.ad}"><div class="r"><img src="${img(u.r[0].g[0])}" alt=""></div><div><b>${u.ad}</b><small>${b.ad} · ${tl(u.f + b.d)}</small></div></div>
      <div class="ns-btnlar"><button class="btn koyu" data-ns-urun="${uid}" data-boy="${b.ad}">Ürünü gör</button>${oneri !== nsBoy ? `<button class="btn cizgi" data-ns-boy="${oneri}">Çantayı ${O.ad} yap</button>` : ""}</div>`;
  }
  function ekleNs(id) {
    if (nsSecili.includes(id)) { bildir("Bu eşya zaten çantada"); return; }
    nsSecili.push(id); nsCiz(id);
  }
  function cikarNs(id) { nsSecili = nsSecili.filter((x) => x !== id); nsCiz(); }
  $("#ns-boylar").addEventListener("click", (e) => { const b = e.target.closest("[data-b]"); if (b) { nsBoy = +b.dataset.b; nsKotuOnce = false; nsCiz(); } });
  $("#ns-oneri").addEventListener("click", (e) => {
    const bb = e.target.closest("[data-ns-boy]"); if (bb) { nsBoy = +bb.dataset.nsBoy; nsKotuOnce = false; nsCiz(); return; }
    const ub = e.target.closest("[data-ns-urun]"); if (ub) penAc(U(ub.dataset.nsUrun), 0, { boy: ub.dataset.boy, kaynak: $("#ns-oneri .ns-u img") });
  });
  nsIc.addEventListener("click", (e) => { const p = e.target.closest(".ns-parca"); if (p) cikarNs(p.dataset.e); });
  $("#ns-bosalt").onclick = () => { if (!nsSecili.length) return; nsSecili = []; nsCiz(); };
  // sürükle-bırak
  const tepsi = $("#ns-esyalar");
  let nsD = null;
  const cantaUstunde = (x, y) => { const r = nsGovde.getBoundingClientRect(), p = 34; return x > r.left - p && x < r.right + p && y > r.top - p - 70 && y < r.bottom + p; };
  function hayaletBas() {
    const e = E(nsD.id); nsD.aktif = true; nsD.b.classList.add("surukle");
    const h = document.createElement("div"), s = Math.min(1, 280 / (e.w * ppc));
    h.className = "ns-hayalet"; h.style.width = e.w * ppc * s + "px"; h.style.height = e.h * ppc * s + "px";
    h.innerHTML = ikon(e); document.body.appendChild(h); nsD.h = h;
  }
  function hayaletTasi(x, y) {
    const h = nsD.h, ust = cantaUstunde(x, y);
    h.style.left = x + "px"; h.style.top = y + "px";
    h.classList.toggle("ustte", ust); nsGovde.classList.toggle("hedef", ust);
  }
  tepsi.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".ns-esya"); if (!b || e.button > 0) return;
    e.preventDefault();
    nsD = { id: b.dataset.e, b, x0: e.clientX, y0: e.clientY, pid: e.pointerId, aktif: false, h: null };
    try { b.setPointerCapture(e.pointerId); } catch (_) {}
  });
  tepsi.addEventListener("pointermove", (e) => {
    if (!nsD || e.pointerId !== nsD.pid) return;
    if (!nsD.aktif) { if (Math.hypot(e.clientX - nsD.x0, e.clientY - nsD.y0) < 6) return; hayaletBas(); }
    hayaletTasi(e.clientX, e.clientY);
  });
  const nsBirak = (e, iptal) => {
    if (!nsD || e.pointerId !== nsD.pid) return;
    const d = nsD; nsD = null; nsGovde.classList.remove("hedef");
    if (!d.aktif) { if (!iptal) (nsSecili.includes(d.id) ? cikarNs : ekleNs)(d.id); return; }
    d.b.classList.remove("surukle");
    if (!iptal && cantaUstunde(e.clientX, e.clientY)) { d.h.remove(); ekleNs(d.id); }
    else {
      const r = d.b.getBoundingClientRect(); d.h.classList.add("don");
      Object.assign(d.h.style, { left: r.left + r.width / 2 + "px", top: r.top + r.height / 2 + "px", opacity: "0" });
      setTimeout(() => d.h.remove(), 470);
    }
  };
  tepsi.addEventListener("pointerup", (e) => nsBirak(e, false));
  tepsi.addEventListener("pointercancel", (e) => nsBirak(e, true));
  tepsi.addEventListener("click", (e) => { if (e.detail !== 0) return; const b = e.target.closest(".ns-esya"); if (b) (nsSecili.includes(b.dataset.e) ? cikarNs : ekleNs)(b.dataset.e); });
  nsOlc();

  // ---------- 4. DERİ ATÖLYESİ ----------
  let atI = 0, atZ = 3, atBas = false, atGizleT = 0;
  const atS = $("#at-sahne"), atZemin = $("#at-zemin"), lup = $("#at-lup");
  const kadraj = (d) => d.k || { s: 1, x: 50, y: 50 };
  $("#at-kucuk").innerHTML = DETAY.map((d, i) => { const k = kadraj(d); return `<button data-d="${i}" aria-label="${d.ad.replace(/<[^>]+>/g, "")}" style="background-image:url(${img(d.i)});background-size:${k.s * 100}%;background-position:${k.x}% ${k.y}%"></button>`; }).join("");
  const etkinZ = () => Math.min(atZ, DETAY[atI].maxZ || 4);
  function zoomYaz() {
    $("#at-lup-et").textContent = etkinZ().toLocaleString("tr-TR") + "×";
    $$("#at-zoom button").forEach((b) => b.classList.toggle("on", +b.dataset.z === atZ));
  }
  function notIsik(i) {
    $$("#at-notlar li").forEach((li) => li.classList.toggle("on", +li.dataset.p === i));
    $$("#at-pinler .at-pin").forEach((p) => p.classList.toggle("on", +p.dataset.p === i));
  }
  function lupGizle() { lup.classList.remove("on", "kay"); atS.classList.remove("lupte"); notIsik(-1); }
  function lupKoy(u, vv, ofsetY = 0, kay = false) {
    const d = DETAY[atI], k = kadraj(d), W = atS.clientWidth, L = lup.clientWidth, z = etkinZ();
    const fx = (u - ((1 - k.s) * k.x) / 100) / k.s, fy = (vv - ((1 - k.s) * k.y) / 100) / k.s, S = W * k.s * z;
    lup.classList.toggle("kay", kay);
    lup.style.left = u * 100 + "%"; lup.style.top = `calc(${vv * 100}% + ${ofsetY}px)`;
    lup.style.backgroundSize = `${S}px ${S}px`;
    lup.style.backgroundPosition = `${(-(fx * S - L / 2)).toFixed(1)}px ${(-(fy * S - L / 2)).toFixed(1)}px`;
    lup.classList.add("on"); atS.classList.add("lupte"); $("#at-ipucu").style.opacity = 0;
    let en = -1, ed = 0.09;
    d.pin.forEach((p, i) => { const dd = Math.hypot(p.x / 100 - u, p.y / 100 - vv); if (dd < ed) { ed = dd; en = i; } });
    notIsik(en);
  }
  function atCiz(gecis) {
    const d = DETAY[atI], k = kadraj(d);
    const uygula = () => {
      atZemin.style.backgroundImage = `url(${img(d.i)})`; atZemin.style.backgroundSize = k.s * 100 + "%"; atZemin.style.backgroundPosition = `${k.x}% ${k.y}%`;
      lup.style.backgroundImage = `url(${img(d.i)})`; atZemin.classList.remove("gec");
    };
    if (gecis && !azHareket) { atZemin.classList.add("gec"); setTimeout(uygula, 320); } else uygula();
    $$("#at-kucuk button").forEach((b, i) => b.classList.toggle("on", i === atI));
    $("#at-no").textContent = `0${atI + 1} / 0${DETAY.length}`;
    $("#at-ad").innerHTML = d.ad;
    $("#at-spek").innerHTML = [["Dikiş sayısı", d.s.dikis], ["Deri türü", d.s.deri], ["Astar", d.s.astar]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
    $("#at-pinler").innerHTML = d.pin.map((p, i) => `<button class="at-pin" data-p="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.b}">${i + 1}</button>`).join("");
    $("#at-notlar").innerHTML = d.pin.map((p, i) => `<li data-p="${i}" style="animation-delay:${0.15 + i * 0.06}s"><i>${i + 1}</i><div><b>${p.b}</b><span>${p.t}</span></div></li>`).join("");
    lupGizle(); zoomYaz();
  }
  const pinGit = (i) => { const p = DETAY[atI].pin[i]; if (!p) return; clearTimeout(atGizleT); lupKoy(p.x / 100, p.y / 100, 0, true); notIsik(i); };
  const atNokta = (e) => { const r = atS.getBoundingClientRect(); return [kis((e.clientX - r.left) / r.width, 0, 1), kis((e.clientY - r.top) / r.height, 0, 1)]; };
  atS.addEventListener("pointermove", (e) => {
    if (e.target.closest(".at-pin")) return;
    if (e.pointerType === "touch" && !atBas) return;
    const [u, vv] = atNokta(e); lupKoy(u, vv, e.pointerType === "touch" ? -lup.clientWidth * 0.72 : 0);
  });
  atS.addEventListener("pointerdown", (e) => {
    const pin = e.target.closest(".at-pin"); if (pin) return;
    atBas = true; clearTimeout(atGizleT);
    const [u, vv] = atNokta(e); lupKoy(u, vv, e.pointerType === "touch" ? -lup.clientWidth * 0.72 : 0);
  });
  const atBirak = (e) => { atBas = false; if (e.pointerType === "touch") { clearTimeout(atGizleT); atGizleT = setTimeout(lupGizle, 1800); } };
  atS.addEventListener("pointerup", atBirak);
  atS.addEventListener("pointercancel", (e) => { atBas = false; if (e.pointerType === "touch") lupGizle(); });
  atS.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") lupGizle(); });
  atS.addEventListener("click", (e) => { const p = e.target.closest(".at-pin"); if (p) pinGit(+p.dataset.p); });
  $("#at-notlar").addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) pinGit(+li.dataset.p); });
  $("#at-notlar").addEventListener("mouseover", (e) => { const li = e.target.closest("li"); if (li) notIsik(+li.dataset.p); });
  $("#at-kucuk").addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b && +b.dataset.d !== atI) { atI = +b.dataset.d; atCiz(true); } });
  $("#at-zoom").addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (!b) return; atZ = +b.dataset.z; zoomYaz(); if (atZ > (DETAY[atI].maxZ || 4)) bildir(`Bu görselde en fazla ${DETAY[atI].maxZ.toLocaleString("tr-TR")}× büyütme net kalır`); });
  atCiz(false);

  // ---------- MONOGRAM ----------
  const mg = { harf: "EK", folyo: "altin", stil: "klasik", u: "kubbe", onceki: "" };
  const mgUrun = $("#mg-urun");
  mgUrun.innerHTML = URUN.map((u) => `<option value="${u.id}">${u.ad} · ${tl(u.f + u.b[u.bv || 0].d)}</option>`).join("");
  mgUrun.value = mg.u;
  const mgAsk = $("#mg-ask");
  mgAsk.addEventListener("animationend", (e) => { if (e.animationName === "mgVur") mgAsk.classList.remove("vur"); });
  function mgCiz(vur) {
    const y = $("#mg-yazi"), h = [...mg.harf], o = [...mg.onceki];
    let ortak = 0; while (ortak < h.length && h[ortak] === o[ortak]) ortak++;
    y.className = `mg-yazi ${mg.folyo} ${mg.stil}`;
    const ayrac = mg.stil === "klasik" ? `<span class="nk">·</span>` : "";
    y.innerHTML = h.length ? h.map((c, i) => `<span class="${vur && i >= ortak ? "yeni" : ""}">${c}</span>`).join(ayrac) : `<span class="bos">· ·</span>`;
    mg.onceki = mg.harf;
    if (vur && !azHareket) { void y.offsetWidth; y.classList.add("parla"); mgAsk.classList.remove("vur"); void mgAsk.offsetWidth; mgAsk.classList.add("vur"); }
    const u = U(mg.u), b = u.b[u.bv || 0];
    $("#mg-fiyat").innerHTML = `<span>${u.ad} · ${b.ad}<br>+ Monogram ${MONO} TL</span><b>${tl(u.f + b.d + MONO)}</b>`;
    const tamam = h.length >= 2, eb = $("#mg-ekle");
    eb.disabled = !tamam; eb.textContent = tamam ? `Monogramlı sepete ekle · ${tl(u.f + b.d + MONO)}` : "En az 2 harf yaz";
    $("#mg-not").textContent = `${mg.folyo === "altin" ? "Altın" : "Gümüş"} varak · ${mg.stil === "klasik" ? "Klasik" : "Modern"} · ${h.length ? h.join(".") + "." : "harf bekleniyor"}`;
  }
  $("#mg-harf").addEventListener("input", (e) => {
    const t = harfTemizle(e.target.value);
    if (e.target.value !== t) e.target.value = t;
    if (t === mg.harf) return;
    mg.harf = t; mgCiz(true);
  });
  $("#mg-folyo").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (!b || b.dataset.f === mg.folyo) return; mg.folyo = b.dataset.f; $$("#mg-folyo button").forEach((x) => x.classList.toggle("on", x === b)); mg.onceki = ""; mgCiz(true); });
  $("#mg-stil").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b || b.dataset.s === mg.stil) return; mg.stil = b.dataset.s; $$("#mg-stil button").forEach((x) => x.classList.toggle("on", x === b)); mg.onceki = ""; mgCiz(true); });
  mgUrun.addEventListener("change", () => { mg.u = mgUrun.value; mgCiz(false); });
  $("#mg-ekle").onclick = () => {
    if (mg.harf.length < 2) return;
    const u = U(mg.u), bi = u.bv || 0, b = u.b[bi], r = u.r[0], et = [...mg.harf].join("·");
    sepeteEkle({ key: `${u.id}|0|${bi}|${mg.harf}|${mg.folyo}|${mg.stil}`, ad: u.ad, not: `${r.ad} · ${b.ad} · Monogram ${et} (${mg.folyo === "altin" ? "altın" : "gümüş"} varak, +${MONO} TL)`, f: u.f + b.d + MONO, img: img(r.g[0]) }, $("#mg-etiket"));
    bildir(`${et} monogramlı ${u.ad} sepette`);
  };
  mgCiz(false);
  new IntersectionObserver((es, io) => es.forEach((en) => { if (en.isIntersecting) { mg.onceki = ""; mgCiz(true); io.disconnect(); } }), { threshold: 0.45 }).observe($("#mg-etiket"));

  // ---------- 5. KOLEKSİYON ----------
  const renkSec = {};
  $("#izgara").innerHTML = URUN.map((u) => {
    const r = u.r[0], b = u.b[u.bv || 0];
    return `<article class="uk" data-id="${u.id}">
      <div class="uk-g"><img class="a" src="${img(r.g[0])}" alt="${u.ad}" loading="lazy">${r.g[1] ? `<img class="b" src="${img(r.g[1])}" alt="" loading="lazy">` : ""}
        ${u.e ? `<span class="rz ind">%${Math.round((1 - u.f / u.e) * 100)} indirim</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <button class="uk-hizli" data-hizli aria-label="${u.ad} hızlı ekle"><i>+</i><span>Hızlı ekle · ${b.ad}</span></button>
      </div>
      <div class="uk-bilgi"><div><b>${u.ad}</b><small>${b.o.join(" × ")} cm · ${u.b.length > 1 ? u.b.length + " boy" : b.ad}</small></div><span class="f">${tl(u.f + b.d)}${u.e ? `<s>${tl(u.e + b.d)}</s>` : ""}</span></div>
      <div class="renkler">${u.r.map((x, i) => `<button data-ri="${i}" class="${i ? "" : "on"}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}</div>
    </article>`;
  }).join("");
  function renkDegis(kart, i) {
    const u = U(kart.dataset.id), r = u.r[i], a = $(".uk-g img.a", kart);
    if ((renkSec[u.id] || 0) === i) return;
    renkSec[u.id] = i;
    $$(".renkler button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    a.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => a.classList.remove("gecis");
      a.onload = bitti; a.src = img(r.g[0]); a.alt = `${u.ad} · ${r.ad}`; if (a.complete) bitti();
      const eski = $(".uk-g img.b", kart); if (eski) eski.remove();
      if (r.g[1]) a.insertAdjacentHTML("afterend", `<img class="b" src="${img(r.g[1])}" alt="">`);
    }, 260);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = U(kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    if (e.target.closest("[data-hizli]")) {
      const bi = u.bv || 0, b = u.b[bi], r = u.r[ri];
      sepeteEkle({ key: `${u.id}|${ri}|${bi}`, ad: u.ad, not: `${r.ad} · ${b.ad}`, f: u.f + b.d, img: img(r.g[0]) }, $(".uk-g img.a", kart));
      bildir(`${u.ad} · ${r.ad} · ${b.ad} sepette`);
      return;
    }
    penAc(u, ri, { kaynak: $(".uk-g img.a", kart) });
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });
  $("#filtre").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    $$("#filtre button").forEach((x) => x.classList.toggle("on", x === b));
    const k = b.dataset.k.split(",");
    $$("#izgara .uk").forEach((kart, i) => {
      const u = U(kart.dataset.id), goster = k[0] === "hepsi" || u.kat.some((x) => k.includes(x));
      kart.hidden = !goster;
      if (goster) { kart.style.animation = "none"; void kart.offsetWidth; kart.style.animation = ""; kart.style.animationDelay = (i % 8) * 0.04 + "s"; }
    });
  });

  // ---------- ÜRÜN PENCERESİ ----------
  const pe = $("#urun-pen");
  let pen = null;
  function galeri() {
    const g = [...pen.u.r[pen.r].g];
    if (pen.ilk) { const i = g.indexOf(pen.ilk); if (i > 0) g.splice(i, 1); if (i !== 0) g.unshift(pen.ilk); }
    return g;
  }
  const penFiyat = () => pen.u.f + pen.u.b[pen.b].d + (pen.mg ? MONO : 0);
  function penFiyatYaz() {
    const f = penFiyat(), u = pen.u;
    $("#up-fiyat").innerHTML = tl(f) + (u.e ? `<s>${tl(u.e + u.b[pen.b].d + (pen.mg ? MONO : 0))}</s>` : "");
    $("#up-ekle").textContent = `Sepete ekle · ${tl(f)}`;
  }
  function penCiz() {
    const u = pen.u, r = u.r[pen.r], g = galeri();
    pe.innerHTML = `
      <div class="up-g"><img id="up-img" src="${img(g[pen.gi])}" alt="${u.ad} · ${r.ad}">
        ${u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        ${g.length > 1 ? `<div class="up-kucuk">${g.map((s, i) => `<button data-g="${i}" class="${i === pen.gi ? "on" : ""}" aria-label="Görsel ${i + 1}"><img src="${img(s)}" alt=""></button>`).join("")}</div>` : ""}
      </div>
      <div class="up-b">
        <button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="mono">Carry · ${u.kat.map((k) => KAT[k]).join(" · ")}</span>
        <h3>${u.ad}</h3>
        <div class="up-yildiz"><i>★★★★★</i> <b>4,${7 + (u.f % 3)}</b> · ${38 + (u.f % 120)} değerlendirme</div>
        <div class="up-fiyat" id="up-fiyat"></div>
        <div class="up-sat"><span class="mono">Renk · <b>${r.ad}</b></span><div class="renkler buyuk">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === pen.r ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}</div></div>
        <div class="up-sat"><span class="mono">Boy</span><div class="up-boylar">${u.b.map((b, i) => `<button data-b="${i}" class="${i === pen.b ? "on" : ""}"><b>${b.ad}</b><small>${b.o.join(" × ")} cm</small>${b.d ? `<em>${b.d > 0 ? "+" : "−"}${tl(Math.abs(b.d))}</em>` : ""}</button>`).join("")}</div></div>
        <p class="up-olcu mono">${u.dusus}</p>
        <label class="up-mg"><input type="checkbox" id="up-mg-c" ${pen.mg ? "checked" : ""}><span>Monogram ekle <b>+${MONO} TL</b></span><input type="text" id="up-mg-h" maxlength="3" value="${mg.harf}" placeholder="EK" aria-label="Monogram harfleri" autocomplete="off" ${pen.mg ? "" : "disabled"}></label>
        <button class="btn koyu tam" data-pekle id="up-ekle"></button>
        <div class="up-linkler">${TASI.some((t) => t.u === u.id) ? `<button data-git="tasi">Nasıl taşınır? →</button>` : ""}<button data-git="sigar">Ne sığar? →</button><button data-git="monogram">Monogramı tasarla →</button></div>
        <details open><summary>Malzeme ve işçilik</summary><p>${u.deri}. Kenarlar elde boyanır, mumlu keten iplikle saraç dikişi atılır. Astar %100 pamuk kanvas.</p></details>
        <details><summary>Bakım</summary><p>Yılda iki kez renksiz deri kremi sür. Islanırsa gölgede, içini kâğıtla doldurarak kurut.</p></details>
        <details><summary>Kargo ve iade</summary><p>2 iş gününde kargoda. 14 gün içinde ücretsiz iade; monogramlı ürünler kişiye özel olduğu için iade edilmez.</p></details>
      </div>`;
    penFiyatYaz();
  }
  function flip(kaynak) {
    const hedefImg = $("#up-img"), r0 = kaynak.getBoundingClientRect();
    if (!r0.width || r0.bottom < 0 || r0.top > innerHeight) { document.body.classList.add("pen-acik"); return; }
    pe.style.transition = "none"; document.body.classList.add("pen-acik");
    const r1 = hedefImg.getBoundingClientRect();
    document.body.classList.remove("pen-acik"); void pe.offsetWidth; pe.style.transition = "";
    document.body.classList.add("pen-acik");
    const c = document.createElement("img");
    c.src = kaynak.currentSrc || kaynak.src; c.className = "flip-uc"; c.alt = "";
    Object.assign(c.style, { left: r0.left + "px", top: r0.top + "px", width: r0.width + "px", height: r0.height + "px" });
    document.body.appendChild(c); hedefImg.style.opacity = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: r1.left + "px", top: r1.top + "px", width: r1.width + "px", height: r1.height + "px", borderRadius: "0px" })));
    setTimeout(() => { const h = $("#up-img"); if (h) h.style.opacity = 1; c.style.opacity = 0; setTimeout(() => c.remove(), 260); }, 640);
  }
  function penAc(u, ri = 0, ops = {}) {
    let bi = u.bv || 0;
    if (ops.boy) { const j = u.b.findIndex((b) => b.ad === ops.boy); if (j >= 0) bi = j; }
    pen = { u, r: Math.min(ri, u.r.length - 1), b: Math.min(bi, u.b.length - 1), gi: 0, mg: false, ilk: ops.gorsel || null };
    penCiz();
    pe.setAttribute("aria-hidden", "false");
    sepetKapat();
    if (ops.kaynak && !azHareket) flip(ops.kaynak); else document.body.classList.add("pen-acik");
  }
  function penKapat() { document.body.classList.remove("pen-acik"); pe.setAttribute("aria-hidden", "true"); }
  function penEkle() {
    const u = pen.u, r = u.r[pen.r], b = u.b[pen.b];
    let key = `${u.id}|${pen.r}|${pen.b}`, not = `${r.ad} · ${b.ad}`, f = u.f + b.d;
    if (pen.mg) {
      const h = harfTemizle($("#up-mg-h").value);
      if (h.length < 2) { bildir("Monogram için 2–3 harf yaz"); $("#up-mg-h").focus(); return; }
      key += `|${h}`; not += ` · Monogram ${[...h].join("·")} (+${MONO} TL)`; f += MONO;
      if (h !== mg.harf) { mg.harf = h; $("#mg-harf").value = h; mgCiz(false); }
    }
    sepeteEkle({ key, ad: u.ad, not, f, img: img(galeri()[0]) }, $("#up-img"));
    bildir(`${u.ad} sepete eklendi`);
    setTimeout(() => { penKapat(); sepetAc(); }, 560);
  }
  pe.addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const gb = e.target.closest("[data-g]");
    if (gb) { pen.gi = +gb.dataset.g; $("#up-img").src = img(galeri()[pen.gi]); $$(".up-kucuk button", pe).forEach((b, i) => b.classList.toggle("on", i === pen.gi)); return; }
    const pr = e.target.closest("[data-pr]"); if (pr) { pen.r = +pr.dataset.pr; pen.gi = 0; pen.ilk = null; penCiz(); return; }
    const bb = e.target.closest(".up-boylar [data-b]");
    if (bb) { pen.b = +bb.dataset.b; $$(".up-boylar button", pe).forEach((x) => x.classList.toggle("on", x === bb)); penFiyatYaz(); return; }
    const git = e.target.closest("[data-git]");
    if (git) {
      const h = git.dataset.git;
      if (h === "tasi") { const i = TASI.findIndex((t) => t.u === pen.u.id); if (i >= 0 && i !== tsC) { tsC = i; tsCiz(); } }
      if (h === "monogram") { mg.u = pen.u.id; mgUrun.value = mg.u; mgCiz(false); }
      penKapat(); setTimeout(() => $("#" + h).scrollIntoView({ behavior: azHareket ? "auto" : "smooth" }), 140);
      return;
    }
    if (e.target.closest("[data-pekle]")) penEkle();
  });
  pe.addEventListener("change", (e) => {
    if (e.target.id !== "up-mg-c") return;
    pen.mg = e.target.checked; const h = $("#up-mg-h"); h.disabled = !pen.mg;
    if (pen.mg) h.focus({ preventScroll: true });
    penFiyatYaz();
  });
  pe.addEventListener("input", (e) => { if (e.target.id === "up-mg-h") { const t = harfTemizle(e.target.value); if (e.target.value !== t) e.target.value = t; } });
  pe.addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-g"); if (!g || e.target.closest(".up-kucuk")) return;
    const r = g.getBoundingClientRect(), im = $("#up-img");
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.7)";
  });
  pe.addEventListener("mouseout", (e) => { const g = e.target.closest(".up-g"); if (g && !g.contains(e.relatedTarget)) { const im = $("#up-img"); if (im) im.style.transform = ""; } });

  // ---------- BOYUT ----------
  let rzT = 0;
  addEventListener("resize", () => { cancelAnimationFrame(rzT); rzT = requestAnimationFrame(() => { rafOlc(); nsOlc(); lupGizle(); }); });
  addEventListener("load", () => { rafOlc(); nsOlc(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { rafOlc(); nsOlc(); });
})();
