(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const f = (n) => `f/${n}.webp`;
  // Küçük görünen görseller için hafif kopyalar (f/kk 320px, f/k 640px); büyük kullanımlar f/ aslını alır
  const GEN = {"n-ada-d":500,"n-bulut-d":556,"n-dalga":869,"n-duman-d":527,"n-gece-lac-d":467,"n-gece-mur-d":500,"n-gunes-baklava":714,"n-gunes":769,"n-hasat-fume-d":384,"n-hasat-fume":588,"n-hasat-tas-d":455,"n-hasat-tas":800,"n-kiremit":820,"n-liman-bahar":526,"n-liman":740,"n-oda-tile":966,"n-pastel-hardal":527,"n-pastel-mavi":667,"n-pastel-pudra":667,"n-ruzgar-d":800,"n-ruzgar":588,"n-sabah-kar-d":455,"n-sabah-krem-d":435,"n-yulaf-d":746,"n-yulaf":497};
  const fK = (n) => `f/kk/${n}.webp`;
  const ssK = (n) => { const w = GEN[n] || (n[0] === "r" ? 1400 : n[0] === "t" ? 700 : 1000); return [w > 320 ? `f/kk/${n}.webp 320w` : "", w > 640 ? `f/k/${n}.webp 640w` : "", `f/${n}.webp ${w}w`].filter(Boolean).join(", "); };
  const SS = (n, sizes) => `src="${f(n)}" srcset="${ssK(n)}" sizes="${sizes}"`;
  const KART_S = "(max-width:820px) 48vw, 24vw";
  const fareVar = matchMedia("(hover: hover)").matches; // dokunmatikte üzerine gelme görseli hiç görünmez, yüklenmez
  const mobil = () => innerWidth <= 820;
  const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const yuvarla = (n) => Math.round(n / 10) * 10;
  const ARTI = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M7 2v10M2 7h10"/></svg>`;
  const CARPI = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg>`;

  // ---------- VERİ ----------
  const OLCU = {
    nev: [
      { ad: "Tek", cm: "160×220", d: 0, ic: "Nevresim 160×220 · Düz çarşaf 160×240 · 1 yastık kılıfı 50×70" },
      { ad: "Çift", cm: "200×220", d: 400, ic: "Nevresim 200×220 · Düz çarşaf 240×260 · 2 yastık kılıfı 50×70" },
      { ad: "King", cm: "240×220", d: 800, ic: "Nevresim 240×220 · Düz çarşaf 260×280 · 2 yastık kılıfı 50×70 ve 2 adet 65×65" },
    ],
    kir: [{ ad: "30×50", d: -60 }, { ad: "45×45", d: 0 }, { ad: "50×50", d: 60 }],
    yuv: [{ ad: "Ø 40", d: 0 }],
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
      r: [{ ad: "Kar beyazı", k: "#F3F1EC", i: "p1", h: "n-sabah-kar-d" }, { ad: "Krem", k: "#E9DFCC", i: "p3", h: "n-sabah-krem-d" }],
      kumas: "%100 Ege pamuğu, 300 TC pamuk saten. İpeksi yüzey, mat parlaklık; her yıkamada biraz daha yumuşar." },
    { id: "gece", ad: "Gece kadife kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1,
      r: [{ ad: "Lacivert", k: "#22344A", i: "p6", h: "n-gece-lac-d" }, { ad: "Mürekkep", k: "#1F2B3A", i: "p5", h: "n-gece-mur-d" }],
      kumas: "Pamuk kadife ön yüz, keten arka yüz. Gizli fermuar, kaz tüyü karışımlı iç yastık." },
    { id: "dalga", ad: "Dalga jakarlı havlu", kat: "Havlu", f: 290, o: "hav", v: 1, kt: 2,
      r: [{ ad: "Petrol", k: "#14A0A8", i: "n-dalga", h: "t3" }],
      kumas: "%100 Ege pamuğu, 600 GSM jakarlı bukle. Dalga deseni baskı değil, dokumanın içinde." },
    { id: "kiremit", ad: "Kiremit çizgili kırlent", kat: "Kırlent", f: 390, o: "kir", v: 1, rz: "Yeni",
      r: [{ ad: "Kiremit", k: "#B9644A", i: "n-kiremit", h: "p8" }],
      kumas: "Pamuk-keten karışım, ince mavi çizgili dokuma. Yeşil ve bej koltuklarla doğal bir uyum." },
    { id: "duman", ad: "Duman yıkanmış pamuk nevresim", kat: "Nevresim", f: 1690, o: "nev", v: 1,
      r: [{ ad: "Duman gri", k: "#A9A8A3", i: "p7", h: "n-duman-d" }],
      kumas: "Taş yıkamalı %100 pamuk. İlk günden yumuşak, ütü istemeyen doğal kırışık görünüm." },
    { id: "yulaf", ad: "Yulaf örgü şal", kat: "Örtü & perde", f: 1290, o: "sal", v: 0, rz: "Yeni",
      r: [{ ad: "Yulaf", k: "#D9C7AC", i: "n-yulaf", h: "n-yulaf-d" }],
      kumas: "Yün-akrilik iri örgü, püsküllü kenar. Yatak ucunda da koltukta da aynı sıcaklık." },
    { id: "ada", ad: "Ada ince çizgili nevresim", kat: "Nevresim", f: 1390, o: "nev", v: 1, rz: "Yeni",
      r: [{ ad: "Beyaz çizgi", k: "#EEEDE6", i: "p4", h: "n-ada-d" }],
      kumas: "250 TC pamuk saten, iplik boyalı ince çizgi dokuma. Otel yatağı dokunuşu." },
    { id: "pastel", ad: "Pastel düğmeli yün kırlent", kat: "Kırlent", f: 540, o: "kir", v: 1,
      r: [{ ad: "Gece mavisi", k: "#59677A", i: "n-pastel-mavi", h: "p10" }, { ad: "Pudra", k: "#D4B8C2", i: "n-pastel-pudra", h: "p10" }, { ad: "Hardal", k: "#D9B13B", i: "n-pastel-hardal", h: "p10" }],
      kumas: "Yün-pamuk keçe dokuma, ortada kumaş kaplı düğme. Yumuşak ama formunu korur." },
    { id: "nar", ad: "Nar petek havlu", kat: "Havlu", f: 260, ind: 20, o: "hav", v: 1, kt: 3,
      r: [{ ad: "Nar", k: "#D8283A", i: "p12", h: "t4" }],
      kumas: "Petek dokulu bukle, 520 GSM. Hafif ve çabuk kurur; mutfakta ve plajda da kullanılır." },
    { id: "hasat", ad: "Hasat çizgili keten kırlent", kat: "Kırlent", f: 460, o: "kir", v: 2,
      r: [{ ad: "Taş çizgi", k: "#BDB3A3", i: "n-hasat-tas", h: "n-hasat-tas-d" }, { ad: "Füme tüvit", k: "#55534F", i: "n-hasat-fume", h: "n-hasat-fume-d" }],
      kumas: "%100 yıkanmış keten, iplik boyalı çizgi. Kenarları ince biye ile bitirilmiş." },
    { id: "gunes", ad: "Güneş dokuma kırlent", kat: "Kırlent", f: 440, o: "kir", v: 1,
      r: [{ ad: "Hardal", k: "#D9A520", i: "n-gunes", h: "p15" }, { ad: "Baklava desen", k: "#D8B680", i: "n-gunes-baklava", h: "p15" }],
      kumas: "Pamuk dobby dokuma, kabarık doku. Baklava desenli jakarlı örgü." },
    { id: "liman", ad: "Liman çizgili pamuk kırlent", kat: "Kırlent", f: 360, o: "kir", v: 1,
      r: [{ ad: "Krem-antrasit", k: "#E8E2D4", i: "n-liman", h: "p9" }, { ad: "Bahar çiçekli", k: "#E9C6C8", i: "n-liman-bahar", h: "p9" }],
      kumas: "%100 pamuk kanvas, iplik boyalı çizgi. Çıkarılabilir kılıf, 30°C'de yıkanabilir." },
    { id: "bulut", ad: "Bulut bukle havlu", kat: "Havlu", f: 320, o: "hav", v: 1, rz: "Çok satan", kt: 1,
      r: [{ ad: "Kül gri", k: "#A6A7A9", i: "p14", h: "n-bulut-d" }],
      kumas: "Bükümsüz pamuk, 650 GSM. İlk yıkamadan itibaren bulut gibi yumuşak." },
    { id: "ruzgar", ad: "Rüzgâr keten fon perde", kat: "Örtü & perde", f: 1190, o: "per", v: 1,
      r: [{ ad: "Kum bej", k: "#D6CCBC", i: "n-ruzgar", h: "n-ruzgar-d" }],
      kumas: "%55 keten, %45 pamuk; yarı geçirgen. Pileli bant, korniş ve ray ile uyumlu." },
  ];
  const fiyat = (u, j) => u.f + OLCU[u.o][j].d;
  const eski = (u, j) => yuvarla(fiyat(u, j) / (1 - u.ind / 100));
  const KATLAR = ["Tümü", "Nevresim", "Kırlent", "Havlu", "Örtü & perde"];
  const BAKIM = {
    Nevresim: "40°C'de yıkayın, ağartıcı kullanmayın. Düşük ısıda kurutun, orta ısıda ütüleyin.",
    "Kırlent": "Kılıfı 30°C'de ters yüz yıkayın. Asarak kurutun, düşük ısıda ütüleyin.",
    Havlu: "40°C'de yıkayın, yumuşatıcı kullanmayın. Orta ısıda kurutun; ütü gerekmez.",
    "Örtü & perde": "30°C hassas programda yıkayın. Asarak kurutun, nemliyken ütüleyin.",
  };

  const ODA = [
    { id: "yulaf-oda", ad: "Yulaf yatak odası", img: "r4", p: [
      { ad: "Ekose yün kırlent", kat: "Kırlent", f: 490, o: "kir", v: 1, renk: "Kahve ekose", x: 29, y: 32, z: 3.2 },
      { ad: "Petek dokulu pike", kat: "Pike", f: 1390, o: "pike", v: 1, renk: "Kırık beyaz", x: 14, y: 61, z: 2.6 },
      { ad: "Yulaf örgü şal", kat: "Şal", f: 1290, o: "sal", v: 0, renk: "Yulaf", x: 39, y: 72, z: 2.4, u: "yulaf" },
      { ad: "Jüt örgü kilim", kat: "Kilim", f: 1690, o: "kilim", v: 0, renk: "Doğal jüt", x: 54, y: 88, z: 3.4 } ] },
    { id: "lacivert-oda", ad: "Lacivert yatak odası", img: "r2", p: [
      { ad: "Kobalt keten kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1, renk: "Kobalt", x: 28, y: 54, z: 3.4 },
      { ad: "Ay kadife yuvarlak kırlent", kat: "Kırlent", f: 460, o: "yuv", v: 0, renk: "Gece mavisi", x: 36, y: 60, z: 3.6 },
      { ad: "Sabah pamuk saten nevresim", kat: "Nevresim", f: 1490, o: "nev", v: 1, renk: "Kar beyazı", x: 50, y: 79, z: 2.2, u: "sabah" },
      { ad: "Rüzgâr keten fon perde", kat: "Perde", f: 1190, o: "per", v: 1, renk: "Krem", x: 95, y: 50, z: 2.8, u: "ruzgar" } ] },
    { id: "adacayi-oda", ad: "Adaçayı salon", img: "r5", p: [
      { ad: "Bukle kırlent", kat: "Kırlent", f: 450, o: "kir", v: 2, renk: "Krem", x: 35, y: 55, z: 3.4 },
      { ad: "Kadife kırlent", kat: "Kırlent", f: 420, o: "kir", v: 1, renk: "Bronz", x: 45, y: 57, z: 3.6 },
      { ad: "Saten kırlent", kat: "Kırlent", f: 480, o: "kir", v: 1, renk: "Şampanya", x: 58, y: 56, z: 3.6 },
      { ad: "Jakarlı yaprak kırlent", kat: "Kırlent", f: 520, o: "kir", v: 2, renk: "Krem yaprak", x: 74, y: 52, z: 3.4 } ] },
    { id: "kum-oda", ad: "Kum salon", img: "r6", p: [
      { ad: "Keten kırlent", kat: "Kırlent", f: 390, o: "kir", v: 2, renk: "Kül gri", x: 21, y: 64, z: 3 },
      { ad: "Püsküllü desenli şal", kat: "Şal", f: 990, o: "sal", v: 0, renk: "Krem-bal", x: 64, y: 56, z: 3 },
      { ad: "Beyaz keten kırlent", kat: "Kırlent", f: 390, o: "kir", v: 1, renk: "Kırık beyaz", x: 55, y: 69, z: 3.4 },
      { ad: "Yarım ay baskılı kırlent", kat: "Kırlent", f: 440, o: "kir", v: 1, renk: "Beyaz-siyah", x: 70, y: 71, z: 3.4 } ] },
  ];

  const KUMAS = [
    { t: "t1", ad: "Gül kurusu", tur: "Bukle havlu", iplik: "%100 Ege pamuğu, penye 20/1", gsm: 550 },
    { t: "t2", ad: "Kar", tur: "Bükümsüz havlu", iplik: "%100 pamuk, bükümsüz iplik", gsm: 650 },
    { t: "t3", ad: "Petrol", tur: "Jakarlı havlu", iplik: "%100 Ege pamuğu, penye 16/1", gsm: 600 },
    { t: "t4", ad: "Mercan", tur: "Bukle havlu", iplik: "%100 pamuk, penye 20/1", gsm: 520 },
    { t: "t5", ad: "Liman", tur: "Çizgili havlu", iplik: "%100 pamuk, iplik boyalı", gsm: 480 },
    { t: "t6", ad: "Zümrüt", tur: "Bambu havlu", iplik: "%60 bambu viskon, %40 pamuk", gsm: 700 },
    { t: "t7", ad: "Kobalt", tur: "Kadife havlu", iplik: "%100 pamuk, traşlı yüzey", gsm: 520 },
    { t: "t8", ad: "Deniz", tur: "Fitilli peştemal", iplik: "%100 pamuk", gsm: 380 },
    { t: "t9", ad: "Bahçe", tur: "Pötikare müslin", iplik: "%100 organik pamuk", gsm: 220 },
    { t: "t10", ad: "Nane", tur: "Keten karışım", iplik: "%55 keten, %45 pamuk", gsm: 260 },
  ];

  // ---------- YARDIMCILAR ----------
  // Oda fotoğrafından küçük kırpım (arka plan konumu ile)
  const kirp = (src, x, y, z = 3, cA = 1, iA = 1.5) => {
    const zy = (z * cA) / iA;
    const p = Math.max(0, Math.min(100, (((x / 100) * z - 0.5) / (z - 1)) * 100));
    const q = zy > 1 ? Math.max(0, Math.min(100, (((y / 100) * zy - 0.5) / (zy - 1)) * 100)) : 50;
    return `background-image:url(${src});background-size:${z * 100}% auto;background-position:${p.toFixed(1)}% ${q.toFixed(1)}%`;
  };
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const yeniden = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  // Kaydırınca beliren görseller ve metinler
  const gozcu = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); gozcu.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv,.yuk").forEach((el) => gozcu.observe(el));

  // ---------- MENÜ ----------
  const menuKapat = () => { document.body.classList.remove("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", "false"); $("#menu-btn").textContent = "Menü"; };
  $("#menu-btn").onclick = () => {
    const acik = document.body.classList.toggle("menu-acik");
    document.documentElement.style.setProperty("--ust", $("#bas").getBoundingClientRect().bottom + "px");
    $("#menu-btn").setAttribute("aria-expanded", acik);
    $("#menu-btn").textContent = acik ? "Kapat" : "Menü";
  };
  $$("#menu a").forEach((a) => a.addEventListener("click", menuKapat));
  $$("[data-demo]").forEach((b) => b.addEventListener("click", () => bildir(`${b.dataset.demo} bu demo tasarımda kapalı`)));
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); bildir("Teşekkürler. Bu bir demo, kayıt alınmadı."); });

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 1250;
  const numuneler = () => sepet.filter((s) => s.numune);
  function ucur(el, hedef) {
    if (!el || az) return;
    const r = el.getBoundingClientRect(), h = (hedef || $("#sepet-btn")).getBoundingClientRect();
    if (!r.width) return;
    const c = document.createElement("i");
    c.className = "ucan";
    const kaynak = el.tagName === "IMG" ? `url(${el.currentSrc || el.src})` : getComputedStyle(el).backgroundImage;
    c.style.backgroundImage = kaynak;
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    const w = hedef ? h.width : 20, y = hedef ? h.height : 25;
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + (hedef ? 0 : h.width / 2 - 10) + "px", top: h.top + (hedef ? 0 : 4) + "px", width: w + "px", height: y + "px", opacity: hedef ? "1" : ".2" })));
    setTimeout(() => c.remove(), 850);
  }
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key);
    v ? (v.adet += k.adet || 1) : sepet.push({ ...k, adet: k.adet || 1 });
    if (kaynak) ucur(kaynak);
    sepetCiz();
    setTimeout(() => yeniden($("#sepet-btn"), "zipla"), az ? 0 : 650);
  }
  function sepetCiz() {
    const urunler = sepet.filter((s) => !s.numune);
    const top = urunler.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = urunler.reduce((t, s) => t + (s.ind ? (s.liste - s.f) * s.adet : 0), 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    const mesaj = !sepet.length ? "1.250 TL üzeri siparişlerde kargo ücretsiz" : !urunler.length ? "Numuneler ücretsiz kargoyla gönderilir" : kalan ? `Ücretsiz kargo için <b>${tl(kalan)}</b> kaldı` : "<b>Kargo ücretsiz.</b> Siparişin keten bir torbada gelir.";
    $("#ck-kargo").innerHTML = `${mesaj}<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${s.th}</div><div>${s.ad}<small>${s.not}</small>${s.numune ? `<button class="kaldir" data-sil="${i}">Kaldır</button>` : `<span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Artır">+</button></span>`}</div><div class="sag-f">${s.numune ? "Ücretsiz" : `${tl(s.f * s.adet)}${s.ind ? `<s>${tl(s.liste * s.adet)}</s>` : ""}`}</div></div>`).join("")
      : `<div class="ck-bos">Sepetin boş.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `${ind > 0 ? `<div class="ind"><span>Oda indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn koyu tam" id="odeme">Ödemeye geç</button>` : "";
    numuneCiz();
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const sil = e.target.closest("[data-sil]");
    if (sil) { sepet.splice(+sil.dataset.sil, 1); sepetCiz(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d;
    if (s.adet < 1) sepet.splice(+b.dataset.a, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Ödeme adımı bu demo tasarımda gösterilmiyor"); });
  const sepetAc = () => { menuKapat(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); menuKapat(); };

  // ---------- KOLEKSİYON ----------
  let filtre = "Tümü";
  const renkSec = {};
  const OZEL = `<a class="uk-ozel" href="#oda"><div class="uk-g"><img ${SS("n-oda-tile", "(max-width:820px) 96vw, 49vw")} decoding="async" alt="Beyaz nevresim ve kırlentlerle yatak odası" loading="lazy" draggable="false"></div><div class="uk-b"><h3>Yatak odası</h3><span class="alt-cizgi">Odaları gör</span></div></a>`;
  function filtreCiz() {
    $("#filtre").innerHTML = KATLAR.map((k) => `<button role="tab" data-k="${k}" class="${k === filtre ? "on" : ""}" aria-selected="${k === filtre}">${k}</button>`).join("");
  }
  function kartHTML(u, i) {
    const ri = renkSec[u.id] || 0, v = u.r[ri], O = OLCU[u.o];
    const et = u.ind ? `<span class="etiket ind">%${u.ind} indirim</span>` : u.rz ? `<span class="etiket">${u.rz}</span>` : "";
    return `<article class="uk" data-id="${u.id}" style="animation-delay:${(i % 4) * 70}ms">
      <div class="uk-g"><img class="a" ${SS(v.i, KART_S)} alt="${u.ad}, ${v.ad}" loading="lazy" decoding="async" draggable="false"><img class="b" ${fareVar ? SS(v.h, KART_S) : `data-ss="${v.h}"`} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable="false">${et}
        <button class="uk-ekle" data-hizli aria-label="${u.ad}, ${etiket(O[u.v])} sepete ekle">${ARTI}<span>Hızlı ekle · ${etiket(O[u.v])}</span></button></div>
      <div class="uk-b"><h3>${u.ad}</h3><span class="f${u.ind ? " ind" : ""}">${tl(fiyat(u, u.v))}${u.ind ? `<s>${tl(eski(u, u.v))}</s>` : ""}</span></div>
      ${u.r.length > 1 ? `<div class="renkler">${u.r.map((r, j) => `<button data-ri="${j}" class="${j === ri ? "on" : ""}" style="background:${r.k}" aria-label="${r.ad}"></button>`).join("")}</div>` : ""}
    </article>`;
  }
  $("#izgara").addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const i = e.target.closest(".uk-g")?.querySelector("img[data-ss]"); if (!i) return;
    i.sizes = KART_S; i.srcset = ssK(i.dataset.ss); i.src = f(i.dataset.ss); i.removeAttribute("data-ss");
  });
  function izgaraCiz() {
    const liste = URUN.filter((u) => filtre === "Tümü" || u.kat === filtre);
    const kartlar = liste.map(kartHTML);
    if (filtre === "Tümü") kartlar.splice(4, 0, OZEL);
    $("#izgara").innerHTML = kartlar.join("");
    $("#urun-say").textContent = `${liste.length} ürün`;
  }
  function filtreGit(k) {
    if (!KATLAR.includes(k) || k === filtre) return;
    filtre = k; filtreCiz();
    const g = $("#izgara"); g.classList.add("sol");
    setTimeout(() => { izgaraCiz(); g.classList.remove("sol"); }, az ? 0 : 300);
  }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) filtreGit(b.dataset.k); });
  $$("[data-git]").forEach((a) => a.addEventListener("click", () => filtreGit(a.dataset.git)));
  function renkDegis(kart, i) {
    const u = URUN.find((x) => x.id === kart.dataset.id), v = u.r[i], a = $("img.a", kart), b = $("img.b", kart);
    renkSec[u.id] = i;
    $$(".renkler button", kart).forEach((x, j) => x.classList.toggle("on", j === i));
    a.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => a.classList.remove("gecis");
      a.onload = bitti;
      a.sizes = KART_S; a.srcset = ssK(v.i); a.src = f(v.i); a.alt = `${u.ad}, ${v.ad}`;
      if (b.dataset.ss) b.dataset.ss = v.h; else { b.sizes = KART_S; b.srcset = ssK(v.h); b.src = f(v.h); }
      if (a.complete) setTimeout(bitti, 30);
    }, 220);
  }
  function hizliEkle(u, ri, kaynak) {
    const v = u.r[ri], O = OLCU[u.o];
    sepeteEkle({ key: `${u.id}-${ri}-${u.v}`, ad: u.ad, not: `${etiket(O[u.v])} · ${v.ad}`, f: fiyat(u, u.v), liste: fiyat(u, u.v), th: `<img src="${fK(v.i)}" alt="">` }, kaynak);
    bildir(`${u.ad} sepete eklendi`);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { if (+rb.dataset.ri !== ri) renkDegis(kart, +rb.dataset.ri); return; }
    if (e.target.closest("[data-hizli]")) { hizliEkle(u, ri, $("img.a", kart)); return; }
    penAc(u, ri);
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb && !rb.classList.contains("on") && matchMedia("(hover:hover)").matches) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });
  filtreCiz(); izgaraCiz();

  // ---------- ÜRÜN PENCERESİ ----------
  const pm = { u: null, r: 0, o: 0, adet: 1, tablo: false };
  function penAc(u, ri) {
    Object.assign(pm, { u, r: ri, o: u.v, adet: 1, tablo: false });
    penCiz();
    odaKartKapat();
    document.body.classList.add("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "false");
    $(".up-b", $("#urun-pen")).scrollTop = 0;
    setTimeout(() => { const k = $("#urun-pen [data-kapat]"); if (k) k.focus({ preventScroll: true }); }, 80);
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = pm.u, v = u.r[pm.r], O = OLCU[u.o], fy = fiyat(u, pm.o);
    const tablo = O.length > 1 ? `<table class="olcu-tablo${pm.tablo ? " on" : ""}"><tr><th>Ölçü</th><th>Ebat (cm)</th><th>Fiyat</th></tr>${O.map((o, j) => `<tr><td>${o.ad}</td><td>${o.cm || o.ad}</td><td>${tl(fiyat(u, j))}</td></tr>`).join("")}</table>` : "";
    $("#urun-pen").innerHTML = `<div class="up-g"><img src="${f(v.i)}" alt="${u.ad}, ${v.ad}"></div>
      <div class="up-b"><button class="kapat" data-kapat aria-label="Pencereyi kapat">Kapat</button>
        <span class="kat">${u.kat}</span><h3>${u.ad}</h3>
        <div class="fiyat${u.ind ? " ind" : ""}">${tl(fy * pm.adet)}${u.ind ? `<s>${tl(eski(u, pm.o) * pm.adet)}</s>` : ""}</div>
        <div class="renkler">${u.r.length > 1 ? u.r.map((x, i) => `<button data-pr="${i}" class="${i === pm.r ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}"></button>`).join("") : `<span class="n" style="background:${v.k}"></span>`}<small>${v.ad}</small></div>
        <div class="etk"><span>Ölçü</span>${tablo ? `<button data-tablo>${pm.tablo ? "Tabloyu gizle" : "Ölçü tablosu"}</button>` : ""}</div>
        <div class="olcu-sec">${O.map((o, j) => `<button data-o="${j}" class="${j === pm.o ? "on" : ""}">${o.ad}${o.cm ? `<small>${o.cm}</small>` : ""}</button>`).join("")}</div>
        ${tablo}
        ${O[pm.o].ic ? `<p class="takim-ic">${O[pm.o].ic}</p>` : ""}
        <div class="up-al"><div class="adet"><button data-adet="-1" aria-label="Azalt">−</button><span>${pm.adet}</span><button data-adet="1" aria-label="Artır">+</button></div><button class="btn koyu" data-pekle>Sepete ekle · ${tl(fy * pm.adet)}</button></div>
        ${u.kt != null ? `<button class="numune-lnk" data-numune>Önce kumaşa dokun: ücretsiz numune iste</button>` : ""}
        <details open><summary>Kumaş</summary><p>${u.kumas}</p></details>
        <details><summary>Yıkama ve bakım</summary><p>${BAKIM[u.kat]}</p></details>
        <details><summary>Kargo ve iade</summary><p>1 iş gününde kargoda. 30 gece boyunca kullan, beğenmezsen ücretsiz iade et. Kapıda ödeme seçeneği var.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const pr = e.target.closest("[data-pr]"); if (pr) { pm.r = +pr.dataset.pr; penCiz(); return; }
    const o = e.target.closest("[data-o]"); if (o) { pm.o = +o.dataset.o; penCiz(); return; }
    if (e.target.closest("[data-tablo]")) { pm.tablo = !pm.tablo; penCiz(); return; }
    const a = e.target.closest("[data-adet]"); if (a) { pm.adet = Math.max(1, Math.min(9, pm.adet + +a.dataset.adet)); penCiz(); return; }
    if (e.target.closest("[data-numune]")) {
      penKapat();
      ktGit(pm.u.kt);
      $("#kartela").scrollIntoView({ behavior: az ? "auto" : "smooth" });
      return;
    }
    if (e.target.closest("[data-pekle]")) {
      const u = pm.u, v = u.r[pm.r], O = OLCU[u.o];
      sepeteEkle({ key: `${u.id}-${pm.r}-${pm.o}`, ad: u.ad, not: `${etiket(O[pm.o])} · ${v.ad}`, f: fiyat(u, pm.o), liste: fiyat(u, pm.o), th: `<img src="${fK(v.i)}" alt="">`, adet: pm.adet });
      penKapat(); setTimeout(sepetAc, 250);
    }
  });
  const inceImlec = matchMedia("(hover:hover) and (pointer:fine)");
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-g"); if (!g || !inceImlec.matches) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.7)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => {
    const g = e.target.closest(".up-g"); if (!g || g.contains(e.relatedTarget)) return;
    $("img", g).style.transform = "";
  });

  // ---------- ODALAR ----------
  let odaI = 0, odaAcik = -1;
  const odaFiyat = (j) => { const p = ODA[odaI].p[j]; return p.f + OLCU[p.o][p.v || 0].d; };
  const odaKirp = (j, cA = 1) => { const o = ODA[odaI], p = o.p[j]; return kirp(f(o.img), p.x, p.y, (p.z || 3) * 1.6, cA); };
  $("#oda-sekme").innerHTML = ODA.map((o, i) => `<button role="tab" data-i="${i}" aria-selected="${i === 0}">${o.ad}</button>`).join("");
  $("#oda-sahne").insertAdjacentHTML("afterbegin", ODA.map((o, i) => `<img src="${f(o.img)}" alt="${o.ad}" data-i="${i}" draggable="false"${i ? ' loading="lazy"' : ""}>`).join(""));
  function odaGit(i) {
    odaI = i; odaKartKapat();
    $$("#oda-sekme button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
    $$("#oda-sahne img").forEach((im) => im.classList.toggle("on", +im.dataset.i === i));
    const o = ODA[i];
    $("#oda-noktalar").innerHTML = o.p.map((p, j) => `<button class="nokta" data-j="${j}" style="left:${p.x}%;top:${p.y}%;--d:${300 + j * 120}ms" aria-label="${p.ad}, ${tl(odaFiyat(j))}"><i></i></button>`).join("");
    $("#oda-ad").textContent = o.ad;
    $("#oda-liste").innerHTML = o.p.map((p, j) => `<li data-j="${j}" style="animation-delay:${j * 70}ms"><span>${p.ad}</span><span>${tl(odaFiyat(j))}</span></li>`).join("");
    const top = o.p.reduce((t, p, j) => t + odaFiyat(j), 0);
    $("#oda-alt").innerHTML = `<div class="toplam"><span>${o.p.length} ürün, %10 indirimli</span><span><s>${tl(top)}</s>${tl(top * 0.9)}</span></div><button class="btn koyu tam" id="oda-hepsi">Odadaki her şeyi al</button>`;
  }
  function odaKartAc(j) {
    const p = ODA[odaI].p[j], O = OLCU[p.o], kart = $("#oda-kart");
    odaAcik = j;
    $$("#oda-noktalar .nokta").forEach((n) => n.classList.toggle("on", +n.dataset.j === j));
    $$("#oda-liste li").forEach((r) => r.classList.toggle("isik", +r.dataset.j === j));
    kart.innerHTML = `<button class="kapat-k" data-okapat aria-label="Kartı kapat">${CARPI}</button>
      <div class="ok-ic"><i class="kr" style="${odaKirp(j, 0.8)}"></i><div><b>${p.ad}</b><small>${p.renk} · ${etiket(O[p.v || 0])}</small><span class="f">${tl(odaFiyat(j))}</span></div></div>
      <div class="ok-al"><button class="btn koyu" data-oekle>Sepete ekle</button>${p.u ? `<button class="lnk alt-cizgi" data-oincele>İncele</button>` : ""}</div>`;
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
    let left = px + 26;
    if (left + kw > W - 12) left = px - 26 - kw;
    left = Math.max(12, Math.min(W - kw - 12, left));
    const top = Math.max(12, Math.min(H - kh - 12, py - kh / 2));
    kart.style.left = left + "px"; kart.style.top = top + "px";
  }
  function odaKartKapat() {
    odaAcik = -1;
    $("#oda-kart").classList.remove("on");
    $$("#oda-noktalar .nokta").forEach((n) => n.classList.remove("on"));
    $$("#oda-liste li").forEach((r) => r.classList.remove("isik"));
  }
  function odaEkle(j, set, kaynak) {
    const o = ODA[odaI], p = o.p[j], O = OLCU[p.o], si = p.v || 0, fy = odaFiyat(j);
    sepeteEkle({ key: `oda-${o.id}-${j}${set ? "-set" : ""}`, ad: p.ad, not: `${etiket(O[si])} · ${p.renk}${set ? " · Oda seti" : ""}`, f: set ? fy * 0.9 : fy, liste: fy, ind: set, th: `<i class="kr" style="${odaKirp(j, 0.8)}"></i>` }, kaynak);
  }
  $("#oda-sekme").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && +b.dataset.i !== odaI) odaGit(+b.dataset.i); });
  $("#oda-noktalar").addEventListener("click", (e) => { const n = e.target.closest(".nokta"); if (!n) return; +n.dataset.j === odaAcik ? odaKartKapat() : odaKartAc(+n.dataset.j); });
  $("#oda-kart").addEventListener("click", (e) => {
    if (e.target.closest("[data-okapat]")) return odaKartKapat();
    if (e.target.closest("[data-oekle]")) {
      const j = odaAcik, p = ODA[odaI].p[j];
      odaEkle(j, false, $("#oda-kart .kr"));
      bildir(`${p.ad} sepete eklendi`);
      const b = $("#oda-kart [data-oekle]"); b.textContent = "Eklendi"; setTimeout(() => { if (b.isConnected) b.textContent = "Sepete ekle"; }, 1400);
      return;
    }
    if (e.target.closest("[data-oincele]")) { const u = URUN.find((x) => x.id === ODA[odaI].p[odaAcik].u); if (u) penAc(u, 0); }
  });
  $("#oda-liste").addEventListener("click", (e) => { const r = e.target.closest("li"); if (r) +r.dataset.j === odaAcik ? odaKartKapat() : odaKartAc(+r.dataset.j); });
  $("#oda-liste").addEventListener("mouseover", (e) => { const r = e.target.closest("li"); $$("#oda-noktalar .nokta").forEach((n) => n.classList.toggle("isik", !!r && +n.dataset.j === +r.dataset.j)); });
  $("#oda-liste").addEventListener("mouseleave", () => $$("#oda-noktalar .nokta").forEach((n) => n.classList.remove("isik")));
  $("#oda-alt").addEventListener("click", (e) => {
    if (e.target.id !== "oda-hepsi") return;
    const o = ODA[odaI];
    o.p.forEach((p, j) => setTimeout(() => odaEkle(j, true, j === 0 ? $(`#oda-sahne img[data-i="${odaI}"]`) : null), j * 120));
    setTimeout(() => bildir(`${o.ad}: ${o.p.length} ürün %10 indirimle sepette`), o.p.length * 120 + 200);
  });
  document.addEventListener("click", (e) => { if (odaAcik >= 0 && e.target.isConnected && !e.target.closest(".oda-kart,.nokta,.oda-liste,.urun-pen,.cekmece")) odaKartKapat(); });
  odaGit(0);

  // ---------- KARTELA ----------
  let ktSec = 2;
  $("#kt-dizi").innerHTML = KUMAS.map((k, i) => `<button role="radio" data-i="${i}" aria-checked="${i === ktSec}" aria-label="${k.ad}, ${k.tur}"><i style="background-image:url(${fK(k.t)})"></i><span>${k.ad}<span class="ok"></span></span></button>`).join("");
  function ktCiz(ilk) {
    const k = KUMAS[ktSec];
    $$("#kt-dizi button").forEach((b, i) => { b.classList.toggle("on", i === ktSec); b.setAttribute("aria-checked", i === ktSec); b.tabIndex = i === ktSec ? 0 : -1; });
    if (!ilk) {
      const on = $("#kt-buyuk img.on"), off = on.id === "kt-a" ? $("#kt-b") : $("#kt-a"), hedef = f(k.t);
      const degis = () => { off.classList.add("on"); on.classList.remove("on"); off.setAttribute("aria-hidden", "false"); on.setAttribute("aria-hidden", "true"); };
      off.alt = `${k.ad} kumaş dokusu`;
      if (off.getAttribute("src") === hedef && off.complete) degis();
      else { off.onload = degis; off.src = hedef; }
    } else $("#kt-a").alt = `${k.ad} kumaş dokusu`;
    $("#kt-bilgi").innerHTML = `<h3>${k.ad}<span>${k.tur}</span></h3><dl><div><dt>İplik</dt><dd>${k.iplik}</dd></div><div><dt>Gramaj</dt><dd>${k.gsm} g/m²</dd></div></dl>`;
    if (!ilk && !az) yeniden($("#kt-bilgi"), "tazele");
    numuneCiz();
  }
  function ktGit(i, odak) {
    i = (i + KUMAS.length) % KUMAS.length;
    if (i === ktSec) return;
    ktSec = i; ktCiz();
    if (odak) $$("#kt-dizi button")[i].focus({ preventScroll: true });
  }
  $("#kt-dizi").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ktGit(+b.dataset.i); });
  $("#kt-dizi").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); ktGit(ktSec + 1, true); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); ktGit(ktSec - 1, true); }
  });
  function numuneCiz() {
    const n = numuneler(), k = KUMAS[ktSec], var_ = n.some((s) => s.t === k.t), btn = $("#numune-btn");
    $("#kt-slot").innerHTML = [0, 1, 2].map((i) => {
      const s = n[i];
      return s ? `<span class="dolu" style="background-image:url(${fK(s.t)})" title="${s.kumasAd}"><button data-nsil="${s.key}" aria-label="${s.kumasAd} numunesini çıkar">${CARPI}</button></span>` : "<span></span>";
    }).join("") + `<small>${n.length}/3</small>`;
    $$("#kt-dizi button").forEach((b, i) => b.classList.toggle("secildi", n.some((s) => s.t === KUMAS[i].t)));
    btn.textContent = var_ ? "Numunelerde · Çıkar" : n.length >= 3 ? "3 numune seçildi" : "Ücretsiz numune iste";
    btn.classList.toggle("pasif", !var_ && n.length >= 3);
    btn.classList.toggle("koyu", !var_);
    btn.classList.toggle("acik", var_);
  }
  $("#kt-slot").addEventListener("click", (e) => {
    const b = e.target.closest("[data-nsil]"); if (!b) return;
    const i = sepet.findIndex((s) => s.key === b.dataset.nsil);
    if (i > -1) { const ad = sepet[i].kumasAd; sepet.splice(i, 1); sepetCiz(); bildir(`${ad} numunesi çıkarıldı`); }
  });
  $("#numune-btn").onclick = () => {
    const k = KUMAS[ktSec], n = numuneler(), mevcut = n.find((s) => s.t === k.t);
    if (mevcut) { sepet.splice(sepet.indexOf(mevcut), 1); sepetCiz(); bildir(`${k.ad} numunesi çıkarıldı`); return; }
    if (n.length >= 3) { bildir("En fazla 3 numune seçebilirsin"); return; }
    const hedef = $$("#kt-slot span")[n.length];
    ucur($("#kt-buyuk img.on"), hedef);
    sepet.push({ key: "n-" + k.t, ad: `Kumaş numunesi · ${k.ad}`, kumasAd: k.ad, t: k.t, not: `10×10 cm · ${k.tur}`, f: 0, liste: 0, adet: 1, numune: true, th: `<i style="background-image:url(${fK(k.t)})"></i>` });
    sepetCiz();
    bildir(`${k.ad} numunesi eklendi · ${n.length + 1}/3`);
  };
  ktCiz(true);

  // ---------- KLAVYE VE BOYUT ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) return penKapat();
    if (document.body.classList.contains("sepet-acik")) return sepetKapat();
    if (document.body.classList.contains("menu-acik")) return menuKapat();
    if (odaAcik >= 0) odaKartKapat();
  });
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { odaKartKonum(); if (!mobil()) menuKapat(); }, 120); });
  sepetCiz();
})();
