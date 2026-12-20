(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const ond = (n) => (+n).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const virg = (v) => String(v).replace(".", ",");
  const pad = (n) => String(n).padStart(2, "0");
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const mobil = () => innerWidth <= 820;
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Telefonda bellek: f/k/ altında 640 px kopyalar; tarayıcı srcset ile ekrana uygun olanı seçer
  const KYOK = new Set(["p10k"]);
  const K = (x) => (KYOK.has(x) ? `f/${x}.webp` : `f/k/${x}.webp`);
  const SET = (x) => (KYOK.has(x) ? "" : `f/k/${x}.webp 640w, f/${x}.webp ${x[0] === "l" ? 1100 : 1000}w`);
  const resim = (x, sz) => (KYOK.has(x) ? `src="f/${x}.webp"` : `src="${K(x)}" srcset="${SET(x)}" sizes="${sz}"`);
  const DT_S = "(max-width:820px) 100vw, 1000px";
  const KART_S = "(max-width:820px) 47vw, (max-width:1240px) 31vw, (max-width:1400px) 24vw, 330px";
  const FARE = matchMedia("(hover:hover) and (pointer:fine)").matches;

  // ---------- VERİ ----------
  const KB = { KOSU: "KOŞU", SOKAK: "SOKAK", KLASIK: "KLASİK", TOPUK: "TOPUK" };
  const CINS = { E: "Erkek", K: "Kadın", U: "Unisex" };
  const ARALIK = { E: [39, 46], K: [35, 41], U: [36, 45] };
  const GEN = { dar: "Dar", normal: "Normal", genis: "Geniş" };
  const URUN = [
    { id: "tas", ad: "Taş Low", kat: "SOKAK", cins: "U", f: 2890, img: ["p2", "p4", "p3", "p5"], seri: "Taş serisi", renk: "Kum · Beyaz · Turuncu topuk", rz: "Yeni", genis: true, d: { yas: 6, haf: 6, sik: 7, day: 8 }, uy: { kosu: 0.2, sehir: 1, ofis: 0.6, davet: 0.25, yuruyus: 0.6 }, oz: { 38: 0, 41: 0, 42: 2, 43: 6, 44: 1 } },
    { id: "hiz", ad: "Hız 3 Koşu", kat: "KOSU", cins: "U", f: 3490, e: 3990, img: ["p7", "p8", "p9"], seri: "Hız serisi", renk: "Grafit · Volt taban", genis: true, d: { yas: 9, haf: 9, sik: 3, day: 7 }, uy: { kosu: 1, sehir: 0.6, ofis: 0.1, davet: 0, yuruyus: 0.8 }, oz: { 41: 8, 42: 5, 43: 1, 45: 0 } },
    { id: "dalga", ad: "Dalga Knit", kat: "KOSU", cins: "U", f: 2690, img: ["p16"], renk: "Elektrik mavi · Örgü", rz: "210 g", d: { yas: 8, haf: 10, sik: 4, day: 5 }, uy: { kosu: 0.9, sehir: 0.7, ofis: 0.1, davet: 0, yuruyus: 0.6 } },
    { id: "orgu", ad: "Örgü Slip-on", kat: "SOKAK", cins: "U", f: 2290, img: ["p6"], renk: "Haki · Kırık beyaz taban", genis: true, d: { yas: 8, haf: 8, sik: 4, day: 6 }, uy: { kosu: 0.4, sehir: 0.95, ofis: 0.2, davet: 0, yuruyus: 0.8 } },
    { id: "kolaj", ad: "Kolaj Chunky", kat: "SOKAK", cins: "U", f: 3190, img: ["p1"], renk: "Çok renkli · Kırmızı bağcık", rz: "Çok satan", d: { yas: 7, haf: 5, sik: 6, day: 7 }, uy: { kosu: 0.2, sehir: 1, ofis: 0.1, davet: 0.1, yuruyus: 0.5 } },
    { id: "wing", ad: "Wingtip Brogue", kat: "KLASIK", cins: "E", f: 3990, img: ["p11"], renk: "Taba deri · Kösele taban", d: { yas: 4, haf: 4, sik: 10, day: 9 }, uy: { kosu: 0, sehir: 0.5, ofis: 1, davet: 0.9, yuruyus: 0.3 } },
    { id: "derby", ad: "Konyak Derby", kat: "KLASIK", cins: "E", f: 3590, img: ["p15"], renk: "Konyak · Delikli burun", genis: true, d: { yas: 5, haf: 4, sik: 9, day: 8 }, uy: { kosu: 0, sehir: 0.5, ofis: 1, davet: 0.8, yuruyus: 0.35 } },
    { id: "turkuaz", ad: "Turkuaz Oxford", kat: "KLASIK", cins: "U", f: 3290, e: 3790, img: ["p12"], renk: "Turkuaz deri · Doğal taban", d: { yas: 4, haf: 5, sik: 9, day: 7 }, uy: { kosu: 0, sehir: 0.7, ofis: 0.7, davet: 0.9, yuruyus: 0.2 } },
    { id: "chukka", ad: "Denim Chukka Bot", kat: "KLASIK", cins: "E", f: 3390, img: ["p18"], renk: "İndigo denim · Krep taban", d: { yas: 6, haf: 5, sik: 7, day: 9 }, uy: { kosu: 0, sehir: 0.9, ofis: 0.6, davet: 0.3, yuruyus: 0.7 } },
    { id: "loafer", ad: "Süet Tokalı Loafer", kat: "KLASIK", cins: "K", f: 2490, img: ["p14"], renk: "Buz mavisi süet", d: { yas: 6, haf: 7, sik: 8, day: 6 }, uy: { kosu: 0, sehir: 0.8, ofis: 0.9, davet: 0.5, yuruyus: 0.4 } },
    { id: "cicek", ad: "Çiçek Stiletto", kat: "TOPUK", cins: "K", f: 2790, img: ["p10"], renk: "Mavi saten · 10 cm", rz: "Yeni", d: { yas: 2, haf: 6, sik: 10, day: 4 }, uy: { kosu: 0, sehir: 0.2, ofis: 0.4, davet: 1, yuruyus: 0 } },
    { id: "inci", ad: "İnci Bantlı Topuklu", kat: "TOPUK", cins: "K", f: 2990, img: ["p17"], renk: "Ekru · 7 cm · İnci bant", d: { yas: 4, haf: 6, sik: 10, day: 5 }, uy: { kosu: 0, sehir: 0.3, ofis: 0.5, davet: 1, yuruyus: 0 } },
    { id: "dolgu", ad: "Desenli Dolgu Sandalet", kat: "TOPUK", cins: "K", f: 1990, e: 2490, img: ["p13"], renk: "Çiçek desen · Mantar dolgu", d: { yas: 6, haf: 5, sik: 7, day: 6 }, uy: { kosu: 0, sehir: 0.6, ofis: 0.2, davet: 0.7, yuruyus: 0.3 } },
  ];
  const LOOK = [
    { id: "gece", ad: "Gece Sivri Stiletto", kat: "TOPUK", cins: "K", f: 2590, img: ["l2"], pos: "45% 88%", renk: "Siyah süet · 9 cm", x: 38, y: 90, b: "Gece" },
    { id: "sling", ad: "File Slingback", kat: "TOPUK", cins: "K", f: 2290, img: ["l3"], pos: "62% 70%", renk: "Siyah file · 5 cm topuk", x: 70, y: 64, b: "Ofis çıkışı" },
    { id: "kare", ad: "Kare Topuk Sandalet", kat: "TOPUK", cins: "K", f: 2190, img: ["l5"], pos: "25% 32%", renk: "Beyaz · 6 cm blok topuk", x: 16, y: 25, b: "Pazar" },
    { id: "bilek", ad: "Bilekten Bağlı Sandalet", kat: "TOPUK", cins: "K", f: 2390, img: ["l6"], pos: "55% 82%", renk: "Siyah · 8 cm", x: 55, y: 85, b: "Monokrom" },
    { id: "spot", ad: "Spot Işığı Stiletto", kat: "TOPUK", cins: "K", f: 2690, img: ["l7"], pos: "75% 88%", renk: "Siyah rugan · 10 cm", x: 84, y: 94, b: "Sahne" },
  ];
  const TUM = [...URUN, ...LOOK];
  function stokUret(u) {
    let h = 7;
    for (const c of u.id) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
    const r = () => ((h = (Math.imul(h, 1664525) + 1013904223) >>> 0) / 4294967296);
    const s = {};
    u.numaralar.forEach((n) => { const x = r(); s[n] = x < 0.15 ? 0 : x < 0.33 ? 1 + Math.floor(r() * 2) : 3 + Math.floor(r() * 10); });
    return Object.assign(s, u.oz || {});
  }
  TUM.forEach((u) => {
    const [a, b] = ARALIK[u.cins];
    u.numaralar = [];
    for (let n = a; n <= b; n++) u.numaralar.push(n);
    u.stok = stokUret(u);
    u.puan = virg((4.5 + ((u.f / 10) % 5) / 10).toFixed(1));
    u.yorum = 40 + (u.f % 260);
  });
  const bul = (id) => TUM.find((u) => u.id === id);

  const IKON = {
    sprey: '<svg viewBox="0 0 24 24"><path d="M8 9h7v12H8z"/><path d="M9.5 9V6h4v3M13.5 6H16"/><path d="M18 4.5h.01M20 6.5h.01M18 8.5h.01"/></svg>',
    bagcik: '<svg viewBox="0 0 24 24"><path d="M3 17c3-7 6 1 9-5s6 2 9-5"/><path d="M2 19.5l2.2-2.7M19.8 7.2L22 4.5"/></svg>',
    corap: '<svg viewBox="0 0 24 24"><path d="M8 2h7v9.5l3.2 3.2a3.2 3.2 0 0 1-4.5 4.5L8 13.5z"/><path d="M8 6h7"/></svg>',
    ped: '<svg viewBox="0 0 24 24"><path d="M12 3c3.2 4.2 6 7.4 6 11a6 6 0 0 1-12 0c0-3.6 2.8-6.8 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  };
  const KIT = {
    spor: [{ id: "sprey", ad: "Su itici bakım spreyi", f: 249, ik: "sprey" }, { id: "bagcik", ad: "Yedek bağcık · 2 çift", f: 99, ik: "bagcik" }, { id: "corap", ad: "Performans çorabı · 3'lü", f: 179, ik: "corap" }],
    klasik: [{ id: "sprey", ad: "Deri bakım spreyi", f: 279, ik: "sprey" }, { id: "bagcik", ad: "Mumlu yedek bağcık", f: 89, ik: "bagcik" }, { id: "corap", ad: "Takım çorabı · 3'lü", f: 199, ik: "corap" }],
    topuk: [{ id: "sprey", ad: "Süet ve saten bakım spreyi", f: 249, ik: "sprey" }, { id: "ped", ad: "Jel topuk pedi · 2 çift", f: 129, ik: "ped" }, { id: "corap", ad: "Babet çorap · 3'lü", f: 149, ik: "corap" }],
  };
  const kitGrubu = (u) => (u.kat === "TOPUK" ? "topuk" : u.kat === "KLASIK" ? "klasik" : "spor");
  const KULLANIM = [
    { k: "kosu", ad: "Koşu", alt: "Asfalt · tempo", ik: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5M18.5 6.5l1.6-1.6"/></svg>' },
    { k: "sehir", ad: "Şehir", alt: "Gün boyu ayakta", ik: '<svg viewBox="0 0 24 24"><path d="M2.5 21h19M4.5 21V9l6-3.5V21M10.5 21V10.5h9V21M13.5 13.5h.01M16.5 13.5h.01M13.5 17h.01M16.5 17h.01"/></svg>' },
    { k: "ofis", ad: "Ofis", alt: "Masa · toplantı", ik: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18"/></svg>' },
    { k: "davet", ad: "Düğün / davet", alt: "Gece · tören", ik: '<svg viewBox="0 0 24 24"><path d="M2.5 7l7.5 5-7.5 5zM21.5 7L14 12l7.5 5z"/><rect x="10" y="10" width="4" height="4" rx="1"/></svg>' },
    { k: "yuruyus", ad: "Uzun yürüyüş", alt: "10.000+ adım", ik: '<svg viewBox="0 0 24 24"><path d="M7.5 2.5c2 0 3 2 3 5s-1.2 5-3 5-3-2-3-5 1-5 3-5zM5.5 15h4v1.5a2 2 0 0 1-4 0zM16.5 7c2 0 3 2 3 5s-1.2 5-3 5-3-2-3-5 1-5 3-5zM14.5 19.5h4V20a2 2 0 0 1-4 0z"/></svg>' },
  ];
  const TABLO = [
    [35, 22.0, 3.5, 5, 2.5], [36, 22.7, 4.5, 6, 3.5], [37, 23.3, 5, 6.5, 4], [38, 24.0, 6, 7.5, 5], [39, 24.7, 6.5, 8, 5.5], [40, 25.3, 7, 9, 6.5],
    [41, 26.0, 8, 9.5, 7], [42, 26.7, 8.5, 10.5, 8], [43, 27.3, 9.5, 11, 9], [44, 28.0, 10, 12, 9.5], [45, 28.7, 11, 12.5, 10.5], [46, 29.3, 12, 13.5, 11],
  ].map(([eu, cm, usm, usw, uk]) => ({ eu, cm, usm, usw, uk }));
  const SIS = { eu: "EU", usm: "US Erkek", usw: "US Kadın", uk: "UK" };

  // ---------- GENEL ----------
  let bt;
  function bildir(m) { const b = $("#bildirim"); b.innerHTML = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); }
  function say(el, a, b, fmt = (x) => Math.round(x)) {
    if (!el) return;
    cancelAnimationFrame(el._r);
    if (sakin || a === b) { el.textContent = fmt(b); return; }
    const t0 = performance.now(), d = 520;
    const f = (t) => { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(a + (b - a) * e); if (p < 1) el._r = requestAnimationFrame(f); };
    el._r = requestAnimationFrame(f);
  }
  const zipla = (el) => { el.classList.remove("zipla"); void el.offsetWidth; el.classList.add("zipla"); };

  let kayit = null;
  try { const k = JSON.parse(localStorage.getItem("adim-numara") || "null"); if (k && k.eu >= 35 && k.eu <= 46 && GEN[k.gen]) kayit = k; } catch (e) { kayit = null; }
  const kayitUygun = (u) => (kayit && u.stok[kayit.eu] > 0 ? kayit.eu : null);
  function numaramCiz() {
    $("#numaram-d").textContent = kayit ? `EU ${kayit.eu}` : "Bul →";
    $("#numaram-g").textContent = kayit ? `Numaram · ${GEN[kayit.gen]}` : "Numaram";
    $("#numaram").classList.toggle("dolu", !!kayit);
  }
  $("#numaram").onclick = () => $("#olcer").scrollIntoView({ behavior: "smooth" });

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 2000;
  function sepeteEkle(k, kaynak) {
    if (k.uid) {
      const u = bul(k.uid);
      if (!(u.stok[k.n] > 0)) { bildir(`EU ${k.n} bu modelde tükendi`); return false; }
      u.stok[k.n]--;
    }
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak);
    sepetCiz();
    zipla($("#sepet-btn"));
    if (k.uid) stokDegisti();
    return true;
  }
  function ucur(el) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width) return;
    let c;
    if (el.tagName === "IMG") { c = el.cloneNode(); c.removeAttribute("style"); }
    else { c = document.createElement("div"); c.style.background = "var(--tur)"; }
    c.className = "ucan";
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 11 + "px", top: h.top + 11 + "px", width: "20px", height: "20px", opacity: ".25", borderRadius: "50%" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0), adet = sepet.reduce((t, s) => t + s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste ? (s.liste - s.f) * s.adet : 0), 0);
    $("#sepet-say").textContent = adet;
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = `<div class="ck-k-ust"><span>${kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bedava!</b> Çiftin yola hazır.`}</span><span class="etiket">${tl(UCRETSIZ)}</span></div><div class="ck-pist"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-s"><div class="ck-r">${s.img ? `<img src="${K(s.img)}" alt="" style="object-position:${s.pos || "50% 50%"}">` : `<span class="ck-ik">${IKON[s.ik] || ""}</span>`}</div><div class="ck-orta"><b>${s.ad}</b><small>${s.alt || ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b class="ck-f">${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos"><svg viewBox="0 0 30 20" aria-hidden="true"><path d="M7 1h7L8 19H1zM18 1h7l-6 18h-7z"/></svg><p>Sepetin boş</p><span class="etiket">Yörüngeden bir çift seç</span></div>`;
    $("#ck-alt").innerHTML = sepet.length ? `${ind > 0 ? `<div class="ind"><span>Kit indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn tur tam" id="odeme">Güvenli ödemeye geç <span>→</span></button><p class="etiket ck-not">Ücretsiz numara değişimi · 30 gün iade</p>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a, s = sepet[i], d = +b.dataset.d;
    if (s.uid) {
      const u = bul(s.uid);
      if (d > 0 && !(u.stok[s.n] > 0)) { bildir(`EU ${s.n} için stokta başka çift kalmadı`); return; }
      u.stok[s.n] -= d;
    }
    s.adet += d;
    if (s.adet < 1) sepet.splice(i, 1);
    sepetCiz();
    if (s.uid) stokDegisti();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.closest("#odeme")) bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const penAcik = () => document.body.classList.contains("pen-acik");
  const sepetAcik = () => document.body.classList.contains("sepet-acik");
  function sepetAc() { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); }
  function sepetKapat() { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); }
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ---------- ÜRÜN DETAYI + BAKIM KİTİ ÇİFTİ ----------
  function kitHesap(st) {
    const kitler = KIT[kitGrubu(st.u)].filter((k) => st.kit.has(k.id));
    const kitTop = kitler.reduce((t, k) => t + k.f, 0);
    const ind = kitler.length >= 2 ? Math.round(kitTop * 0.15) : 0;
    return { kitler, kitTop, ind, top: st.u.f + kitTop - ind };
  }
  const kitIpucu = (t) => (t.kitler.length >= 2 ? `Kit indirimi açıldı · <b>−${tl(t.ind)}</b>` : t.kitler.length === 1 ? "Bir ürün daha ekle, <b>%15</b> indirim açılsın" : "İki ürün seç, kitte <b>%15</b> indirim açılsın");
  const kitToplamHTML = (u, t) => `<div><span>Ayakkabı</span><span>${tl(u.f)}</span></div><div class="${t.kitler.length ? "" : "sonuk"}"><span>Bakım kiti · ${t.kitler.length} ürün</span><span>${tl(t.kitTop)}</span></div>${t.ind ? `<div class="ind"><span>Kit indirimi %15</span><span>−${tl(t.ind)}</span></div>` : ""}<div class="top"><span>Toplam</span><b data-sayac>${tl(t.top)}</b></div>`;
  const olcerMetin = () => (kayit ? `Kayıtlı numaran <b>EU ${kayit.eu}</b> · değiştir` : "Numaranı bilmiyor musun? Ölç →");
  const numaraHTML = (u, sec) => u.numaralar.map((n) => {
    const s = u.stok[n] || 0, az = s > 0 && s <= 2;
    return `<button data-n="${n}" class="${n === sec ? "on " : ""}${az ? "az " : ""}${kayit && kayit.eu === n ? "benim" : ""}" ${s ? "" : "disabled"} aria-label="EU ${n}${s ? (az ? ", son " + s + " çift" : "") : ", tükendi"}">${n}${az ? `<i>son ${s}</i>` : ""}</button>`;
  }).join("");
  function stokMesaj(u, n) {
    if (!n && kayit && !u.numaralar.includes(kayit.eu)) return `<span class="uyari">Kayıtlı numaran (EU ${kayit.eu}) bu modelde üretilmiyor.</span>`;
    if (!n && kayit && !u.stok[kayit.eu]) return `<span class="uyari">EU ${kayit.eu} tükendi · <button data-haber="${kayit.eu}">Gelince haber ver</button></span>`;
    if (!n) return `<span class="uyari">Numara seç · üstü çizili numaralar tükendi</span>`;
    const s = u.stok[n];
    if (s <= 2) return `<span class="son"><i></i>Son ${s} çift! EU ${n} hızla tükeniyor.</span>`;
    if (s <= 5) return `<span class="ok">Stokta · EU ${n} için ${s} çift kaldı</span>`;
    return `<span class="ok">Stokta · bugün kargoda</span>`;
  }
  function dtHTML(st) {
    const u = st.u, t = kitHesap(st), cok = u.img.length > 1;
    return `<div class="dt-galeri${cok ? "" : " tek"}">
      <div class="dt-buyuk">${u.img.map((x, j) => `<img ${j === st.gi ? resim(x, DT_S) : `data-s="${x}"`} decoding="async" alt="${j ? "" : u.ad}" class="${j === st.gi ? "on" : ""}" style="object-position:${u.pos || "50% 50%"}" draggable="false">`).join("")}
        <span class="dt-say etiket">${u.seri ? u.seri + " · " : ""}<b data-gs>${pad(st.gi + 1)}</b> / ${pad(u.img.length)}</span>${u.genis ? `<span class="dt-genis etiket">Geniş kalıp mevcut</span>` : ""}</div>
      ${cok ? `<div class="dt-kucuk">${u.img.map((x, j) => `<button data-g="${j}" class="${j === st.gi ? "on" : ""}" aria-label="Görsel ${j + 1}"><img src="${K(x)}" alt=""></button>`).join("")}</div>` : ""}
    </div>
    <div class="dt-bilgi">
      <span class="etiket">${KB[u.kat]} · ${CINS[u.cins]}${u.seri ? " · " + u.seri : ""}</span>
      <h3 class="disp">${u.ad}</h3>
      <div class="dt-satir"><span class="dt-yildiz">★ ${u.puan}<small>${u.yorum} değerlendirme</small></span><span class="etiket">${u.renk}</span></div>
      <div class="dt-fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s><em>−%${Math.round((1 - u.f / u.e) * 100)}</em>` : ""}</div>
      <div class="dt-num-ust"><span class="etiket">Numara · EU</span><button class="dt-olcer" data-olcer>${olcerMetin()}</button></div>
      <div class="dt-numaralar" data-nums>${numaraHTML(u, st.n)}</div>
      <div class="dt-stok" data-stok>${stokMesaj(u, st.n)}</div>
      <div class="kit">
        <div class="kit-ust"><div><b>Bakım kiti çifti</b><span>Bu çiftle iyi gider · 2+ üründe %15</span></div><span class="kit-rozet disp${t.kitler.length >= 2 ? " on" : ""}">%15</span></div>
        <div class="kit-cipler">${KIT[kitGrubu(u)].map((k) => `<button class="cip${st.kit.has(k.id) ? " on" : ""}" data-kit="${k.id}" aria-pressed="${st.kit.has(k.id)}"><span class="cip-ik">${IKON[k.ik]}</span><span class="cip-ad">${k.ad}</span><span class="cip-f etiket">+${tl(k.f)}</span><span class="cip-tik"></span></button>`).join("")}</div>
        <div class="kit-ilerleme"><i style="width:${Math.min(100, t.kitler.length * 50)}%"></i></div>
        <div class="kit-ipucu etiket" data-ipucu>${kitIpucu(t)}</div>
        <div class="kit-toplam" data-toplam>${kitToplamHTML(u, t)}</div>
      </div>
      <button class="btn tur tam dt-ekle" data-ekle>Sepete ekle · <b data-cta>${tl(t.top)}</b></button>
      <ul class="dt-guven"><li>Ücretsiz numara değişimi</li><li>30 gün iade</li><li>Bugün kargoda</li></ul>
    </div>`;
  }
  function detayKur(root, penMi) {
    const st = { u: null, gi: 0, n: null, kit: new Set() };
    let oncekiTop = 0;
    function ac(u) { st.u = u; st.gi = 0; st.kit = new Set(); st.n = kayitUygun(u); ciz(); }
    function ciz() { root.innerHTML = dtHTML(st); oncekiTop = kitHesap(st).top; }
    function numara() {
      if (!st.u) return;
      if (st.n && !(st.u.stok[st.n] > 0)) st.n = null;
      if (!st.n) st.n = kayitUygun(st.u);
      $("[data-nums]", root).innerHTML = numaraHTML(st.u, st.n);
      $("[data-stok]", root).innerHTML = stokMesaj(st.u, st.n);
      $("[data-olcer]", root).innerHTML = olcerMetin();
    }
    function galeri(j) {
      st.gi = j;
      // seçilmeyen büyük görseller ilk seçilişte yüklenir (telefonda 4 tam boy görsel ~20 MB)
      const im = $$(".dt-buyuk img", root)[j];
      if (im && im.dataset.s) { const x = im.dataset.s; im.removeAttribute("data-s"); if (SET(x)) { im.sizes = DT_S; im.srcset = SET(x); } im.src = K(x); }
      $$(".dt-buyuk img", root).forEach((x, k) => x.classList.toggle("on", k === j));
      $$("[data-g]", root).forEach((x, k) => x.classList.toggle("on", k === j));
      $("[data-gs]", root).textContent = pad(j + 1);
    }
    function kitGuncelle() {
      const t = kitHesap(st);
      $$("[data-kit]", root).forEach((b) => { const on = st.kit.has(b.dataset.kit); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      const rz = $(".kit-rozet", root), acik = t.kitler.length >= 2;
      if (acik && !rz.classList.contains("on")) { rz.classList.add("on"); } else if (!acik) rz.classList.remove("on");
      $(".kit-ilerleme i", root).style.width = Math.min(100, t.kitler.length * 50) + "%";
      $("[data-ipucu]", root).innerHTML = kitIpucu(t);
      $("[data-toplam]", root).innerHTML = kitToplamHTML(st.u, t);
      say($("[data-sayac]", root), oncekiTop, t.top, tl);
      say($("[data-cta]", root), oncekiTop, t.top, tl);
      oncekiTop = t.top;
    }
    function ekle() {
      const u = st.u;
      if (!st.n) {
        bildir("Önce numara seç");
        const w = $("[data-nums]", root); w.classList.remove("titre"); void w.offsetWidth; w.classList.add("titre");
        return;
      }
      const t = kitHesap(st), img = $(".dt-buyuk img.on", root), cipler = $$("[data-kit].on", root), n = st.n;
      if (!sepeteEkle({ key: `${u.id}-${n}`, uid: u.id, n, ad: u.ad, alt: `EU ${n} · ${u.renk}`, f: u.f, img: u.img[st.gi], pos: u.pos }, img)) return;
      t.kitler.forEach((k, i) => setTimeout(() => sepeteEkle({ key: `kit-${kitGrubu(u)}-${k.id}-${t.ind ? "i" : "n"}`, ad: k.ad, alt: t.ind ? "Bakım kiti · %15 indirimli" : "Bakım kiti", f: t.ind ? k.f * 0.85 : k.f, liste: t.ind ? k.f : 0, ik: k.ik }, cipler[i]), 170 * (i + 1)));
      bildir(t.kitler.length ? `<b>${u.ad}</b> + ${t.kitler.length} kit ürünü sepette` : `<b>${u.ad}</b> · EU ${n} sepette`);
      if (penMi) setTimeout(() => { penKapat(); sepetAc(); }, 620 + t.kitler.length * 170);
    }
    root.addEventListener("click", (e) => {
      if (!st.u) return;
      const g = e.target.closest("[data-g]"); if (g) { galeri(+g.dataset.g); return; }
      const nb = e.target.closest("[data-n]");
      if (nb) {
        if (nb.disabled) return;
        st.n = +nb.dataset.n;
        $$("[data-n]", root).forEach((b) => b.classList.toggle("on", b === nb));
        $("[data-stok]", root).innerHTML = stokMesaj(st.u, st.n);
        return;
      }
      const kb = e.target.closest("[data-kit]");
      if (kb) { const id = kb.dataset.kit; st.kit.has(id) ? st.kit.delete(id) : st.kit.add(id); kitGuncelle(); return; }
      if (e.target.closest("[data-olcer]")) { penKapat(); $("#olcer").scrollIntoView({ behavior: "smooth" }); return; }
      const hb = e.target.closest("[data-haber]"); if (hb) { bildir(`EU ${hb.dataset.haber} gelince haber vereceğiz (demo)`); return; }
      if (e.target.closest("[data-ekle]")) ekle();
    });
    root.addEventListener("mousemove", (e) => {
      const g = e.target.closest(".dt-buyuk"); if (!g || mobil()) return;
      const r = g.getBoundingClientRect(), im = $("img.on", g); if (!im) return;
      im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      im.style.transform = "scale(1.7)";
    });
    root.addEventListener("mouseout", (e) => { const g = e.target.closest(".dt-buyuk"); if (g && !g.contains(e.relatedTarget)) $$("img", g).forEach((x) => (x.style.transform = "")); });
    return { ac, numara, st };
  }
  const dtSayfa = detayKur($("#dt-sayfa"), false);
  const dtPen = detayKur($("#dt-pen"), true);
  function urunAc(u) {
    dtPen.ac(u);
    document.body.classList.add("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "false");
    $("#urun-pen").scrollTop = 0;
    const b = $("#dt-pen .dt-bilgi"); if (b) b.scrollTop = 0;
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  $("#pen-kapat").onclick = penKapat;
  function hizliEkle(u, n, img) { if (sepeteEkle({ key: `${u.id}-${n}`, uid: u.id, n, ad: u.ad, alt: `EU ${n} · ${u.renk}`, f: u.f, img: u.img[0], pos: u.pos }, img)) bildir(`<b>${u.ad}</b> · EU ${n} sepette`); }

  // ---------- 1. YÖRÜNGE ----------
  const yr = $("#yorunge"), pin = $("#yr-pin"), sahne = $("#yr-sahne");
  const OR = ["tas", "hiz", "cicek", "wing", "kolaj", "dalga", "inci", "turkuaz", "orgu", "chukka", "dolgu", "derby", "loafer"].map(bul);
  const N = OR.length;
  sahne.insertAdjacentHTML("beforeend", OR.map((u, i) => `<div class="yr-kart" data-i="${i}"><img ${resim(u.img[0], "(max-width:820px) 270px, 300px")} alt="${u.ad}" draggable="false" decoding="async"><span class="yr-et">${KB[u.kat]}</span><span class="yr-f">${tl(u.f)}</span></div>`).join(""));
  const kartlar = $$(".yr-kart", sahne);
  $("#yr-kat").innerHTML = Object.keys(KB).map((k) => `<button data-k="${k}"><sup>${pad(OR.filter((u) => u.kat === k).length)}</sup>${KB[k]}<i></i></button>`).join("");
  let poz = 1, hedef = 1, mod = "bekle", hiz = 0, sonEtk = performance.now() - 2600, kaydirTur = 0, sonKT = 0, kaydirZaman = 0, onde = -1, sonP = null, yrGorunur = true, uzerinde = false, geo = {}, bas = 60;
  function olc() {
    const W = sahne.clientWidth, H = sahne.clientHeight, mb = mobil();
    const kw = mb ? Math.min(W * 0.56, (H * 0.82) / 1.25, 270) : Math.min(W * 0.2, (H * 0.76) / 1.25, 300);
    const kh = kw * 1.25;
    sahne.style.setProperty("--kw", kw + "px");
    geo = { W, H, kw, kh, rx: mb ? W * 0.46 : Math.min(W * 0.37, 640), ry: Math.max(10, ((H - kh) / 2) * 0.85) };
    const yc = geo.ry * 0 + kh * 0.345, ryt = geo.ry + kh * 0.155, p = $("#yr-pist");
    Object.assign(p.style, { left: W / 2 - geo.rx + "px", top: H / 2 + yc - ryt + "px", width: geo.rx * 2 + "px", height: ryt * 2 + "px" });
    const isik = $("#yr-isik");
    Object.assign(isik.style, { top: H / 2 + geo.ry + kh / 2 - 34 + "px", width: kw * 1.5 + "px", marginLeft: -kw * 0.75 + "px" });
    bas = $("#bas").offsetHeight;
    sonP = null;
    if (geo.kh) kelimeOlc();
  }
  function ciz() {
    const P = poz + kaydirTur;
    if (sonP !== null && Math.abs(P - sonP) < 1e-5) return;
    sonP = P;
    const yakin = Math.abs(P - Math.round(P)) < 0.12;
    const yeni = ((Math.round(P) % N) + N) % N;
    kartlar.forEach((el, i) => {
      let d = (((i - P) % N) + N) % N;
      if (d > N / 2) d -= N;
      const th = (d / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), t = (c + 1) / 2;
      const sc = 0.38 + 0.62 * Math.pow(t, 1.6);
      const bl = Math.max(0, (1 - t) * 8 - 0.5);
      el.style.transform = `translate3d(${(s * geo.rx).toFixed(1)}px,${(c * geo.ry).toFixed(1)}px,0) rotateY(${(-s * 30).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      el.style.filter = bl > 0.15 ? (FARE ? `blur(${bl.toFixed(1)}px) brightness(${(0.42 + 0.58 * t).toFixed(2)})` : `brightness(${(0.42 + 0.58 * t).toFixed(2)})`) : "none";
      el.style.zIndex = 10 + Math.round(t * 100);
      el.style.opacity = (0.28 + 0.72 * t).toFixed(2);
      el.style.setProperty("--g", s.toFixed(3));
      el.classList.toggle("on", i === yeni && yakin);
    });
    if (yeni !== onde) { onde = yeni; hudCiz(true); }
  }
  let sonKat = null;
  function kelime(k) {
    if (k === sonKat) return;
    sonKat = k;
    const el = $("#yr-kelime");
    $$(".kl", el).forEach((s) => { if (s.classList.contains("cik")) return; s.classList.add("cik"); setTimeout(() => s.remove(), 800); });
    const yeni = document.createElement("span");
    yeni.className = "kl";
    yeni.innerHTML = [...KB[k]].map((h, i) => `<b style="--d:${i * 55}ms">${h}</b>`).join("");
    el.appendChild(yeni);
    kelimeOlc(yeni);
  }
  // arka plan kelimesi: genişliğe sığdır, ön kartın üst kenarına ortala (yarısı kartların üstünde görünür)
  function kelimeOlc(tek) {
    const W = pin.clientWidth, H = pin.clientHeight, mb = mobil();
    (tek ? [tek] : $$(".kl", $("#yr-kelime"))).forEach((s) => {
      s.style.fontSize = "100px";
      const w = s.offsetWidth || 200;
      const fs = Math.min(((W * (mb ? 0.94 : 0.74)) / w) * 100, (H * (mb ? 0.3 : 0.5)) / 0.8);
      const onUst = sahne.offsetTop + geo.H / 2 + geo.ry - geo.kh / 2;
      s.style.fontSize = fs.toFixed(1) + "px";
      s.style.marginTop = Math.max(H * 0.05, onUst - fs * (mb ? 0.5 : 0.44)).toFixed(1) + "px";
    });
  }
  function hudCiz(anim) {
    const u = OR[onde]; if (!u) return;
    const ks = kayit ? u.stok[kayit.eu] : undefined;
    const stokT = !kayit ? "" : ks === undefined ? `EU ${kayit.eu} bu modelde yok` : ks === 0 ? `EU ${kayit.eu} tükendi` : ks <= 2 ? `EU ${kayit.eu} · son ${ks} çift` : `EU ${kayit.eu} stokta`;
    $("#yr-bilgi").innerHTML = `<div class="yr-b-ic${anim ? "" : " sabit"}">
      <div class="yr-b-sol"><span class="yr-tag">${KB[u.kat]}<i></i>${CINS[u.cins]}${stokT ? `<i></i><em class="${ks ? (ks <= 2 ? "az" : "") : "yok"}">${stokT}</em>` : ""}</span>
        <b class="disp">${u.ad}</b>
        <div class="yr-meta"><span class="yr-fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span><span class="etiket">${u.renk}</span></div></div>
      <div class="yr-btn"><button class="btn tur" data-incele>İncele <span>→</span></button><button class="btn hat-a" data-yr-hizli>${kayit && ks ? `Hızlı ekle · EU ${kayit.eu}` : "Numara seç"}</button></div></div>`;
    $("#yr-sayac").innerHTML = `<b>${pad(onde + 1)}</b> / ${pad(N)}`;
    $$("#yr-kat button").forEach((b) => b.classList.toggle("on", b.dataset.k === u.kat));
    kelime(u.kat);
  }
  function git(adim) { const P = poz + kaydirTur; hedef = Math.round(P) + adim - kaydirTur; mod = "hedef"; sonEtk = performance.now(); uyan(); }
  function gitKart(i) { const P = poz + kaydirTur; let d = (((i - P) % N) + N) % N; if (d > N / 2) d -= N; hedef = poz + d; mod = "hedef"; sonEtk = performance.now(); uyan(); }
  function kaydirOku() {
    let p = 0;
    if (!mobil()) {
      const r = yr.getBoundingClientRect(), max = yr.offsetHeight - pin.offsetHeight;
      p = max > 0 ? kis((bas - r.top) / max, 0, 1) : 0;
    }
    kaydirTur = p * 4;
    $("#yr-cubuk").style.width = p * 100 + "%";
    if (Math.abs(kaydirTur - sonKT) > 0.0005) {
      sonKT = kaydirTur; kaydirZaman = performance.now();
      if (mod !== "surukle" && mod !== "atalet") mod = "kaydir";
    }
  }
  let sonT = performance.now(), dRaf = 0, otoT = 0;
  // Döngü yalnızca yörünge ekrandayken ve bir şey hareket ederken döner; durunca uyur
  function uyan() {
    if (dRaf || !yrGorunur || document.hidden) return;
    sonT = performance.now(); dRaf = requestAnimationFrame(dongu);
  }
  function dongu(t) {
    dRaf = 0;
    const dt = Math.min(0.05, Math.max(0, (t - sonT) / 1000));
    sonT = t;
    kaydirOku();
    if (mod === "atalet") {
      poz += hiz * dt;
      hiz *= Math.pow(0.04, dt);
      if (Math.abs(hiz) < 0.6) { hedef = Math.round(poz + kaydirTur + hiz * 0.25) - kaydirTur; mod = "hedef"; }
    } else if (mod === "hedef") {
      poz += (hedef - poz) * (1 - Math.exp(-dt * 8));
      if (Math.abs(hedef - poz) < 0.002) { poz = hedef; mod = "bekle"; }
    } else if (mod === "kaydir") {
      if (t - kaydirZaman > 170) { hedef = Math.round(poz + kaydirTur) - kaydirTur; mod = "hedef"; sonEtk = t; }
    } else if (mod === "bekle") {
      if (t - sonEtk > 4500 && !uzerinde && !sakin) mod = "oto";
    } else if (mod === "oto") {
      if (yrGorunur && !uzerinde && !document.hidden && !penAcik() && !sepetAcik()) {
        const fr = poz + kaydirTur - Math.floor(poz + kaydirTur);
        poz += dt * 0.6 * (0.2 + 0.8 * Math.pow(Math.sin(Math.PI * fr), 2));
      }
    }
    if (yrGorunur) ciz();
    let devam = yrGorunur && !document.hidden;
    if (devam && mod === "bekle") {
      devam = false; clearTimeout(otoT);
      if (!uzerinde && !sakin) otoT = setTimeout(uyan, Math.max(40, 4520 - (t - sonEtk)));
    } else if (devam && mod === "oto" && (uzerinde || penAcik() || sepetAcik())) devam = false;
    if (devam) dRaf = requestAnimationFrame(dongu);
  }
  // sürükleme
  let px0 = 0, poz0 = 0, sonX = 0, sonXT = 0, tasindi = false, basKart = null;
  sahne.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    px0 = sonX = e.clientX; sonXT = performance.now(); poz0 = poz; tasindi = false; hiz = 0;
    basKart = e.target.closest(".yr-kart");
    mod = "surukle"; uyan();
    try { sahne.setPointerCapture(e.pointerId); } catch (er) { /* yok */ }
    sahne.classList.add("tut");
  });
  sahne.addEventListener("pointermove", (e) => {
    if (mod !== "surukle") return;
    const dx = e.clientX - px0;
    if (Math.abs(dx) > 6) tasindi = true;
    const birim = Math.max(140, geo.rx * 0.85);
    poz = poz0 - dx / birim;
    const now = performance.now(), ddt = (now - sonXT) / 1000;
    if (ddt > 0.004) { hiz = hiz * 0.5 + (-(e.clientX - sonX) / birim / ddt) * 0.5; sonX = e.clientX; sonXT = now; }
  });
  function birak(iptal) {
    if (mod !== "surukle") return;
    sahne.classList.remove("tut");
    sonEtk = performance.now(); uyan();
    if (!tasindi) {
      mod = "hedef"; hedef = poz;
      if (!iptal && basKart) {
        const i = +basKart.dataset.i, P = poz + kaydirTur;
        let d = (((i - P) % N) + N) % N; if (d > N / 2) d -= N;
        if (Math.abs(d) < 0.5) urunAc(OR[i]); else gitKart(i);
      } else hedef = Math.round(poz + kaydirTur) - kaydirTur;
      return;
    }
    if (performance.now() - sonXT > 120) hiz = 0;
    hiz = kis(hiz, -14, 14);
    mod = "atalet";
  }
  sahne.addEventListener("pointerup", () => birak(false));
  sahne.addEventListener("pointercancel", () => birak(true));
  sahne.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
      e.preventDefault();
      poz += e.deltaX / 360;
      mod = "kaydir"; kaydirZaman = performance.now(); sonEtk = kaydirZaman; uyan();
    }
  }, { passive: false });
  sahne.addEventListener("mouseover", (e) => { uzerinde = !!e.target.closest(".yr-kart.on"); if (!uzerinde) uyan(); });
  sahne.addEventListener("mouseleave", () => { uzerinde = false; uyan(); });
  $(".yr-hud").addEventListener("mouseenter", () => { uzerinde = true; });
  $(".yr-hud").addEventListener("mouseleave", () => { uzerinde = false; sonEtk = performance.now(); uyan(); });
  $("#yr-geri").onclick = () => git(-1);
  $("#yr-ileri").onclick = () => git(1);
  $("#yr-kat").onclick = (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    for (let j = 1; j < N; j++) { const i = (onde + j) % N; if (OR[i].kat === b.dataset.k) { gitKart(i); return; } }
  };
  $("#yr-bilgi").addEventListener("click", (e) => {
    const u = OR[onde]; if (!u) return;
    if (e.target.closest("[data-incele]")) { urunAc(u); return; }
    if (e.target.closest("[data-yr-hizli]")) {
      if (kayit && u.stok[kayit.eu] > 0) hizliEkle(u, kayit.eu, $(`.yr-kart[data-i="${onde}"] img`));
      else urunAc(u);
    }
  });
  new IntersectionObserver((es) => es.forEach((e) => { yrGorunur = e.isIntersecting; if (yrGorunur) { sonP = null; uyan(); } })).observe(pin);
  addEventListener("resize", () => { olc(); kuGuncelle(); tabloIsik(olHesap()); uyan(); });
  // masaüstünde kaydırma yörüngeyi döndürür; pencere/sepet kapanınca otomatik dönüş sürer
  addEventListener("scroll", uyan, { passive: true });
  document.addEventListener("visibilitychange", uyan);
  new MutationObserver(uyan).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  olc();
  ciz();
  uyan();

  // ---------- ŞERİTLER ----------
  const T1 = ["Ücretsiz numara değişimi", "2.000 TL üzeri kargo bedava", "30 gün iade", "Ayak ölçer ile doğru numara", "Kapıda ödeme", "Bugün kargoda"];
  const T2 = ["Koşu", "Sokak", "Klasik", "Topuk", "Yeni sezon", "Bakım kiti %15"];
  $("#kayan1").innerHTML = [...T1, ...T1].map((s) => `<span>${s}</span>`).join("");
  $("#kayan2").innerHTML = [...T2, ...T2, ...T2, ...T2].map((s) => `<span>${s}</span>`).join("");

  // ---------- 2. AYAK ÖLÇER ----------
  const ol = { mod: "cm", L: kayit && kayit.cm ? kis(+kayit.cm, 20, 31) : 26.5, gen: kayit ? kayit.gen : "normal", sis: "usm", deger: 8.5, his: "tam" };
  const cmIn = $("#ol-cm"), kay = $("#ol-kay"), svg = $("#ol-svg"), OLC = 11;
  $("#ol-tablo").insertAdjacentHTML("beforeend", TABLO.map((r) => `<div class="tb" data-eu="${r.eu}"><span>${r.eu}</span><span>${ond(r.cm)}</span><span>${virg(r.usm)}</span><span>${virg(r.usw)}</span><span>${virg(r.uk)}</span><span data-m>0</span></div>`).join(""));
  function tabloStok() { $$("#ol-tablo .tb").forEach((r) => { const eu = +r.dataset.eu; $("[data-m]", r).textContent = URUN.filter((u) => u.stok[eu] > 0).length; }); }
  function olHesap() {
    let L = ol.L;
    if (ol.mod === "marka") {
      const r = TABLO.find((t) => t[ol.sis] === ol.deger) || TABLO[7];
      L = r.cm + (ol.his === "dar" ? 0.4 : ol.his === "bol" ? -0.4 : 0);
    }
    const ham = 1.5 * (L + 1.33) + { dar: -0.25, normal: 0, genis: 0.45 }[ol.gen] + 0.15;
    const eu = kis(Math.round(ham), 35, 46), fark = ham - eu;
    let guven = 97 - Math.abs(fark) * 34 - (ol.gen === "genis" ? 3 : 0) - (ol.mod === "marka" ? 5 : 0) - (ham < 34.5 || ham > 46.5 ? 18 : 0);
    guven = kis(Math.round(guven), 61, 97);
    const komsu = Math.abs(fark) > 0.28 ? kis(eu + Math.sign(fark), 35, 46) : null;
    return { L, eu, guven, komsu: komsu === eu ? null : komsu };
  }
  function tabloIsik(h) {
    const row = $(`#ol-tablo .tb[data-eu="${h.eu}"]`), isik = $("#ol-isik");
    $$("#ol-tablo .tb").forEach((r) => { r.classList.toggle("on", r === row); r.classList.toggle("komsu", !!h.komsu && +r.dataset.eu === h.komsu); });
    if (row) { isik.style.transform = `translateY(${row.offsetTop}px)`; isik.style.height = row.offsetHeight + "px"; }
  }
  function sahneGuncelle(L) {
    const sy = (L * OLC) / 262, sx = sy * { dar: 0.88, normal: 1, genis: 1.14 }[ol.gen], ucY = 40 + 262 * sy;
    $("#ol-ayak").style.transform = `translate(${(200 - 50 * sx).toFixed(2)}px,${(40 - 4 * sy).toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
    $("#ol-isaret-g").style.transform = `translateY(${ucY.toFixed(2)}px)`;
    $("#ol-olcu-g").style.transform = `translateY(40px) scaleY(${(ucY - 40).toFixed(2)})`;
    const et = $("#ol-etiket"); cancelAnimationFrame(et._r); et.textContent = ond(L) + " cm";
    let s = "";
    for (let i = 0; i <= Math.floor(L); i++) { const y = 40 + i * OLC; s += `<line x1="${i % 5 ? 362 : 357}" x2="368" y1="${y}" y2="${y}"/>`; }
    $("#ol-cetvel").innerHTML = s;
  }
  let sonEU = null;
  function olGuncelle() {
    const h = olHesap();
    if (document.activeElement !== cmIn) cmIn.value = ond(ol.L);
    kay.value = ol.L;
    kay.style.setProperty("--p", ((ol.L - 20) / 11) * 100 + "%");
    const euEl = $("#ol-eu");
    if (h.eu !== sonEU) { euEl.textContent = h.eu; euEl.classList.remove("zip"); void euEl.offsetWidth; euEl.classList.add("zip"); sonEU = h.eu; }
    $("#ol-guven").textContent = "%" + h.guven;
    $("#ol-guven-bar").style.width = h.guven + "%";
    let not = ol.mod === "cm"
      ? `<b>${ond(h.L)} cm</b> ayak ve ${GEN[ol.gen].toLocaleLowerCase("tr")} genişlik için Adım kalıbında <b>EU ${h.eu}</b>.`
      : `${SIS[ol.sis]} ${virg(ol.deger)} ≈ <b>${ond(h.L)} cm</b> ayak. Adım kalıbında <b>EU ${h.eu}</b>.`;
    if (h.komsu > h.eu) not += ` Arada kalıyorsun; kalın çorap ya da koşu için EU ${h.komsu} numarayı da deneyebilirsin.`;
    else if (h.komsu) not += ` Arada kalıyorsun; ince çorapla EU ${h.komsu} numara da olur.`;
    else not += " Aralığın tam ortasındasın.";
    if (ol.gen === "genis") not += " Geniş kalıp modeller işaretlenir.";
    $("#ol-not").innerHTML = not;
    tabloIsik(h);
    sahneGuncelle(h.L);
    kaydetDurum(h);
    olEslesen(h.eu);
  }
  function olEslesen(eu) {
    const es = URUN.filter((u) => u.stok[eu] > 0), en = 6;
    $("#ol-eslesen").innerHTML = `<div class="es-ust"><span class="etiket">EU ${eu} numarada stokta</span><b>${es.length} model</b></div><div class="es-liste">${es.slice(0, en).map((u) => `<button data-es="${u.id}" aria-label="${u.ad} incele"><img src="${K(u.img[0])}" alt="" decoding="async"></button>`).join("")}${es.length > en ? `<span class="es-fazla etiket">+${es.length - en}</span>` : ""}</div>`;
  }
  $("#ol-eslesen").addEventListener("click", (e) => { const b = e.target.closest("[data-es]"); if (b) urunAc(bul(b.dataset.es)); });
  function kaydetDurum(h) {
    const b = $("#ol-kaydet"), ayni = kayit && kayit.eu === h.eu && kayit.gen === ol.gen;
    b.classList.toggle("kayitli", !!ayni);
    b.innerHTML = ayni ? `Kayıtlı: EU ${h.eu} · Koleksiyona git <span>→</span>` : `EU ${h.eu} numaramı kaydet`;
  }
  function cmAyarla(v) { ol.L = kis(Math.round(v * 10) / 10, 20, 31); olGuncelle(); }
  kay.addEventListener("input", () => cmAyarla(+kay.value));
  const cmOku = () => parseFloat(String(cmIn.value).replace(",", ".").replace(/[^\d.]/g, ""));
  cmIn.addEventListener("input", () => { const v = cmOku(); if (!isNaN(v) && v >= 20 && v <= 31) cmAyarla(v); });
  cmIn.addEventListener("change", () => { const v = cmOku(); cmAyarla(isNaN(v) ? ol.L : v); cmIn.value = ond(ol.L); });
  cmIn.addEventListener("blur", () => { cmIn.value = ond(ol.L); });
  cmIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") cmIn.blur();
    if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); cmAyarla(ol.L + (e.key === "ArrowUp" ? 0.1 : -0.1)); cmIn.value = ond(ol.L); }
  });
  $("#ol-eksi").onclick = () => cmAyarla(ol.L - 0.1);
  $("#ol-arti").onclick = () => cmAyarla(ol.L + 0.1);
  const segSec = (kap, b) => $$("button", kap).forEach((x) => x.classList.toggle("on", x === b));
  $("#ol-sekme").onclick = (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    ol.mod = b.dataset.s;
    segSec($("#ol-sekme"), b);
    $("#ol-sekme").classList.toggle("s2", ol.mod === "marka");
    $$(".ol-s").forEach((p) => (p.hidden = p.dataset.s !== ol.mod));
    olGuncelle();
  };
  function cipCiz() {
    const vals = TABLO.map((r) => r[ol.sis]);
    if (!vals.includes(ol.deger)) ol.deger = vals[7];
    $("#ol-cipler").innerHTML = vals.map((v) => `<button data-v="${v}" class="${v === ol.deger ? "on" : ""}">${virg(v)}</button>`).join("");
  }
  $("#ol-sis").onclick = (e) => {
    const b = e.target.closest("[data-v]"); if (!b) return;
    const eski = TABLO.find((r) => r[ol.sis] === ol.deger);
    ol.sis = b.dataset.v;
    ol.deger = (eski || TABLO[7])[ol.sis];
    segSec($("#ol-sis"), b); cipCiz(); olGuncelle();
  };
  $("#ol-cipler").onclick = (e) => { const b = e.target.closest("[data-v]"); if (!b) return; ol.deger = +b.dataset.v; segSec($("#ol-cipler"), b); olGuncelle(); };
  $("#ol-his").onclick = (e) => { const b = e.target.closest("[data-v]"); if (!b) return; ol.his = b.dataset.v; segSec($("#ol-his"), b); olGuncelle(); };
  $("#ol-gen").onclick = (e) => { const b = e.target.closest("[data-v]"); if (!b) return; ol.gen = b.dataset.v; segSec($("#ol-gen"), b); olGuncelle(); };
  segSec($("#ol-gen"), $(`#ol-gen [data-v="${ol.gen}"]`));
  $("#ol-kaydet").onclick = () => {
    const h = olHesap();
    if (kayit && kayit.eu === h.eu && kayit.gen === ol.gen) { $("#koleksiyon").scrollIntoView({ behavior: "smooth" }); return; }
    kayit = { eu: h.eu, gen: ol.gen, cm: h.L };
    try { localStorage.setItem("adim-numara", JSON.stringify(kayit)); } catch (er) { /* özel mod */ }
    kayitDegisti();
    zipla($("#numaram"));
    bildir(`<b>EU ${h.eu}</b> kaydedildi · tüm ürünlerde seçili gelir`);
    kaydetDurum(h);
  };
  let olZ = [];
  function oynat() {
    olZ.forEach(clearTimeout); olZ = [];
    svg.classList.remove("oyna"); void svg.getBoundingClientRect(); svg.classList.add("oyna");
    const li = $$("#ol-adimlar li");
    [0, 650, 1700, 2750].forEach((t, i) => olZ.push(setTimeout(() => li.forEach((x, j) => x.classList.toggle("on", j === i)), t)));
    olZ.push(setTimeout(() => li.forEach((x) => x.classList.add("on")), 4300));
    olZ.push(setTimeout(() => say($("#ol-etiket"), 0, olHesap().L, (x) => ond(x) + " cm"), 3450));
  }
  $("#ol-oynat").onclick = oynat;
  new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { oynat(); o.disconnect(); } }), { threshold: 0.45 }).observe(svg);
  cipCiz();
  tabloStok();
  olGuncelle();

  // ---------- 3. KULLANIM ÖLÇER ----------
  const secili = new Set(["sehir", "ofis"]);
  let stil = 45;
  const liste = $("#ku-liste");
  const OZ = [["yas", "Yastık"], ["haf", "Hafiflik"], ["sik", "Şıklık"], ["day", "Dayanım"]];
  $("#ku-karolar").innerHTML = KULLANIM.map((k) => `<button class="ku-karo${secili.has(k.k) ? " on" : ""}" data-k="${k.k}" aria-pressed="${secili.has(k.k)}"><span class="tik"></span>${k.ik}<small>${k.alt}</small><b>${k.ad}</b></button>`).join("");
  liste.innerHTML = URUN.map((u) => `<div class="ku-s gizli" data-id="${u.id}" data-sira="99" role="button" tabindex="0" aria-label="${u.ad} incele">
      <span class="ku-sira disp">--</span>
      <div class="ku-r"><img src="${K(u.img[0])}" alt="" loading="lazy" decoding="async"></div>
      <div class="ku-orta"><b>${u.ad}</b><small class="etiket">${KB[u.kat]} · ${tl(u.f)}</small>
        <div class="ku-barlar">${OZ.map(([k, a]) => `<div class="b-${k}"><em>${a}<b>${u.d[k]}</b></em><span><i></i></span></div>`).join("")}</div></div>
      <div class="ku-yuzde"><b class="disp">0</b><small class="etiket">% uyum</small><em class="ku-oy etiket"></em></div>
    </div>`).join("");
  const kuSatirH = () => parseFloat(getComputedStyle(liste).getPropertyValue("--kh")) || 106;
  function kuGuncelle() {
    const w = 1 - stil / 100;
    const sk = URUN.map((u) => {
      const uy = secili.size ? [...secili].reduce((t, k) => t + u.uy[k], 0) / secili.size : 0.5;
      const konfor = (u.d.yas * 0.6 + u.d.haf * 0.4) / 10, sik = u.d.sik / 10;
      const day = secili.has("yuruyus") || secili.has("sehir") ? (u.d.day / 10) * 0.08 : 0;
      return { u, p: kis(Math.round((0.6 * uy + 0.36 * (w * konfor + (1 - w) * sik) + day) * 100), 4, 99) };
    }).sort((a, b) => b.p - a.p || a.u.f - b.u.f);
    const h = kuSatirH();
    sk.forEach((s, sira) => {
      const el = $(`.ku-s[data-id="${s.u.id}"]`, liste);
      const once = +el.dataset.sira, gor = sira < 5, oncedenGor = once < 5;
      el.dataset.sira = sira;
      el.style.transform = `translateY(${(gor ? sira : 4.4) * h}px)${gor ? "" : " scale(.94)"}`;
      el.style.zIndex = gor ? 10 - sira : 0;
      el.classList.toggle("gizli", !gor);
      $(".ku-sira", el).textContent = pad(sira + 1);
      const eskiP = +el.dataset.p || 0;
      el.dataset.p = s.p;
      if (gor) say($(".ku-yuzde b", el), oncedenGor ? eskiP : 0, s.p);
      const oy = $(".ku-oy", el);
      const rozet = (txt, sinif) => { oy.textContent = txt; oy.className = "ku-oy etiket " + sinif; clearTimeout(el._t); el._t = setTimeout(() => (oy.className = "ku-oy etiket"), 1700); };
      if (gor && oncedenGor && once !== sira) rozet(once > sira ? `▲${once - sira}` : `▼${sira - once}`, once > sira ? "yukari" : "asagi");
      else if (gor && !oncedenGor && once !== 99) rozet("Yeni", "yeni");
      if (gor && !oncedenGor) {
        const ii = $$(".ku-barlar i", el);
        ii.forEach((i) => { i.style.setProperty("--gec", "0s"); i.style.setProperty("--w", "0%"); });
        requestAnimationFrame(() => requestAnimationFrame(() => ii.forEach((i, j) => { i.style.setProperty("--gec", 120 + j * 80 + sira * 50 + "ms"); i.style.setProperty("--w", s.u.d[OZ[j][0]] * 10 + "%"); })));
      }
    });
    const L = liste.classList;
    L.toggle("o-yas", secili.has("kosu") || secili.has("yuruyus") || w > 0.62);
    L.toggle("o-haf", secili.has("kosu") || secili.has("sehir") || w > 0.75);
    L.toggle("o-sik", secili.has("ofis") || secili.has("davet") || w < 0.38);
    L.toggle("o-day", secili.has("yuruyus") || secili.has("sehir"));
    $("#ku-oran").textContent = `%${100 - stil} konfor · %${stil} stil`;
    $("#ku-stil").style.setProperty("--p", stil + "%");
    const adlar = KULLANIM.filter((k) => secili.has(k.k)).map((k) => k.ad);
    $("#ku-ozet").innerHTML = adlar.length ? `Profil: <b>${adlar.join(" + ")}</b>. Lider: <b>${sk[0].u.ad}</b>, %${sk[0].p} uyum. Öne çıkan özellikler parlak, diğerleri soluk.` : "Bir kullanım seç, sıralama ona göre değişsin.";
  }
  $("#ku-karolar").onclick = (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    const k = b.dataset.k;
    secili.has(k) ? secili.delete(k) : secili.add(k);
    b.classList.toggle("on", secili.has(k)); b.setAttribute("aria-pressed", secili.has(k));
    kuGuncelle();
  };
  $("#ku-stil").addEventListener("input", (e) => { stil = +e.target.value; kuGuncelle(); });
  liste.addEventListener("click", (e) => { const s = e.target.closest(".ku-s"); if (s && !s.classList.contains("gizli")) urunAc(bul(s.dataset.id)); });
  liste.addEventListener("keydown", (e) => { const s = e.target.closest(".ku-s"); if (s && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); urunAc(bul(s.dataset.id)); } });
  let kuIlk = false;
  new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting && !kuIlk) { kuIlk = true; kuGuncelle(); o.disconnect(); } }), { threshold: 0.2 }).observe(liste);

  // ---------- 4. DETAY (sayfa) ----------
  dtSayfa.ac(bul("tas"));

  // ---------- 5. KOLEKSİYON ----------
  let filtre = "HEPSI", sadeceBenim = false;
  $("#filtre").innerHTML = `<button data-f="HEPSI" class="on">Tümü<sup>${pad(URUN.length)}</sup></button>` + Object.keys(KB).map((k) => `<button data-f="${k}">${KB[k]}<sup>${pad(URUN.filter((u) => u.kat === k).length)}</sup></button>`).join("");
  const numNoktaHTML = (u) => u.numaralar.map((n) => { const s = u.stok[n] || 0; return `<span class="${s ? (s <= 2 ? "az" : "") : "yok"}${kayit && kayit.eu === n ? " benim" : ""}" title="EU ${n}: ${s ? (s <= 2 ? "son " + s + " çift" : "stokta") : "tükendi"}">${n}</span>`; }).join("");
  function hizliHTML(u) {
    if (kayit && u.stok[kayit.eu] > 0) return `<button class="k-hk" data-hk><span>Hızlı ekle</span><b>EU ${kayit.eu}</b></button>`;
    return `<div class="k-hn"><span class="etiket">Hızlı ekle · numara seç</span><div>${u.numaralar.map((n) => `<button data-hn="${n}" ${u.stok[n] ? "" : "disabled"} aria-label="EU ${n}">${n}</button>`).join("")}</div></div>`;
  }
  function kartHTML(u, i) {
    const rz = [];
    if (u.e) rz.push(`<span class="ind">−%${Math.round((1 - u.f / u.e) * 100)}</span>`);
    else if (u.rz) rz.push(`<span>${u.rz}</span>`);
    if (u.genis && kayit && kayit.gen === "genis") rz.push(`<span class="gen">Geniş kalıp</span>`);
    return `<article class="kart" data-id="${u.id}" style="--i:${i}">
      <div class="k-gorsel" data-n="${u.img.length}">${u.img.map((x, j) => (j && !FARE ? `<img data-s="${x}" alt="" draggable="false">` : `<img ${resim(x, KART_S)} alt="${j ? "" : u.ad}" class="${j ? "" : "on"}" loading="lazy" decoding="async" draggable="false">`)).join("")}
        ${u.img.length > 1 ? `<div class="k-seri">${u.img.map((_, j) => `<i class="${j ? "" : "on"}"></i>`).join("")}</div>` : ""}
        ${rz.length ? `<div class="k-rozet">${rz.join("")}</div>` : ""}
        <div class="k-hizli" data-hizli>${hizliHTML(u)}</div>
        <button class="k-arti" data-hk aria-label="Hızlı ekle">+</button>
      </div>
      <div class="k-bilgi"><div><b>${u.ad}</b><span class="etiket">${KB[u.kat]} · ${CINS[u.cins]}</span></div><span class="k-fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
      <div class="k-num" data-num aria-label="Stoktaki numaralar">${numNoktaHTML(u)}</div>
    </article>`;
  }
  function izgaraCiz() {
    const l = URUN.filter((u) => (filtre === "HEPSI" || u.kat === filtre) && (!sadeceBenim || !kayit || u.stok[kayit.eu] > 0));
    $("#izgara").innerHTML = l.length ? l.map(kartHTML).join("") : `<p class="bos">Bu filtrede EU ${kayit ? kayit.eu : ""} stokta model yok.</p>`;
    $$("#izgara .k-gorsel").forEach((g) => {
      const n = +g.dataset.n; if (n < 2) return;
      g.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        $$("img[data-s]", g).forEach((im) => { const x = im.dataset.s; delete im.dataset.s; if (SET(x)) { im.sizes = KART_S; im.srcset = SET(x); } im.src = K(x); });
        seriGoster(g, 1);
        clearInterval(g._t);
        g._t = setInterval(() => seriGoster(g, (+g.dataset.j + 1) % n), 1100);
      });
      g.addEventListener("pointerleave", () => { clearInterval(g._t); seriGoster(g, 0); });
    });
  }
  function seriGoster(g, j) {
    g.dataset.j = j;
    $$("img", g).forEach((x, k) => x.classList.toggle("on", k === j));
    $$(".k-seri i", g).forEach((x, k) => x.classList.toggle("on", k === j));
  }
  function izgaraNumara() {
    $$("#izgara .kart").forEach((k) => { const u = bul(k.dataset.id); $("[data-num]", k).innerHTML = numNoktaHTML(u); $("[data-hizli]", k).innerHTML = hizliHTML(u); });
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".kart"); if (!kart) return;
    const u = bul(kart.dataset.id), img = $(".k-gorsel img.on", kart);
    const hn = e.target.closest("[data-hn]");
    if (hn) { if (!hn.disabled) hizliEkle(u, +hn.dataset.hn, img); return; }
    if (e.target.closest("[data-hk]")) { if (kayit && u.stok[kayit.eu] > 0) hizliEkle(u, kayit.eu, img); else urunAc(u); return; }
    if (e.target.closest("[data-hizli]")) return;
    urunAc(u);
  });
  $("#filtre").onclick = (e) => { const b = e.target.closest("[data-f]"); if (!b) return; filtre = b.dataset.f; segSec($("#filtre"), b); izgaraCiz(); };
  $("#ko-benim").onchange = (e) => {
    if (!kayit && e.target.checked) { e.target.checked = false; bildir("Önce Ayak ölçer ile numaranı kaydet"); $("#olcer").scrollIntoView({ behavior: "smooth" }); return; }
    sadeceBenim = e.target.checked; izgaraCiz();
  };
  izgaraCiz();

  // ---------- 6. SAHNEDE ----------
  $("#lb-serit").innerHTML = LOOK.map((u, i) => `<figure class="lb-k">
      <div class="lb-g"><img ${resim(u.img[0], "(max-width:820px) 72vw, (max-width:1360px) 25vw, 340px")} alt="${u.b}: ${u.ad}" loading="lazy" decoding="async" draggable="false"><span class="lb-no disp">${pad(i + 1)}</span>
        <button class="lb-nokta${u.x > 55 ? " sol" : ""}" data-lb="${u.id}" style="left:${u.x}%;top:${u.y}%" aria-label="${u.ad}, ${tl(u.f)}"><span class="lb-et"><b>${u.ad}</b><em>${tl(u.f)}</em></span></button></div>
      <figcaption><span class="etiket">${u.b}</span><button data-lb="${u.id}">${u.ad}<b>${tl(u.f)} →</b></button></figcaption>
    </figure>`).join("");
  $("#lb-serit").addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (b) urunAc(bul(b.dataset.lb)); });
  const lbKaydir = (y) => { const s = $("#lb-serit"), k = $(".lb-k", s); s.scrollBy({ left: y * (k ? k.offsetWidth + 16 : 300), behavior: "smooth" }); };
  $("#lb-geri").onclick = () => lbKaydir(-1);
  $("#lb-ileri").onclick = () => lbKaydir(1);

  // ---------- ORTAK GÜNCELLEMELER ----------
  function stokDegisti() { izgaraNumara(); dtSayfa.numara(); dtPen.numara(); hudCiz(false); tabloStok(); olEslesen(olHesap().eu); }
  function kayitDegisti() { numaramCiz(); izgaraCiz(); hudCiz(false); dtSayfa.numara(); dtPen.numara(); }

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (penAcik()) penKapat(); else if (sepetAcik()) sepetKapat(); return; }
    if (penAcik() || sepetAcik()) return;
    const a = document.activeElement, tag = a ? a.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const r = pin.getBoundingClientRect();
    if (r.bottom < 140 || r.top > innerHeight - 140) return;
    if (e.key === "ArrowRight") { e.preventDefault(); git(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); git(-1); }
    else if (e.key === "Enter" && a === sahne) { e.preventDefault(); urunAc(OR[onde]); }
  });

  numaramCiz();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { olc(); tabloIsik(olHesap()); uyan(); });
})();
