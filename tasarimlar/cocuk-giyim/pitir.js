(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const dar = () => innerWidth <= 1000;
  const mobil = () => innerWidth <= 820;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
  const yeniden = (el, s) => { if (!el) return; el.classList.remove(s); void el.getBoundingClientRect(); el.classList.add(s); };
  const kac = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const kisalt = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

  // ---------- VERİ ----------
  const BEDEN_YAS = { 50: "Yenidoğan", 56: "1–3 ay", 62: "3–4 ay", 68: "4–6 ay", 74: "6–9 ay", 80: "9–12 ay", 86: "12–18 ay", 92: "18–24 ay", 98: "2–3 yaş", 104: "3–4 yaş", 110: "4–5 yaş", 116: "5–6 yaş", 122: "6–7 yaş", 128: "7–8 yaş", 134: "8–9 yaş", 140: "9–10 yaş", 146: "10–11 yaş", 152: "11–12 yaş" };
  const BEDENLER = Object.keys(BEDEN_YAS).map(Number).sort((a, b) => a - b);
  const kisa = (b) => BEDEN_YAS[b].replace(" yaş", " y");

  const YAS = [
    { ad: "0–3 ay", a: [0, "ay"], b: [3, "ay"], cm: [50, 56], img: "p8", op: "50% 50%", bg: "#D3F0E3", alt: "Yenidoğan hastane çıkışı seti", ipucu: "İlk 3 ayda bebekler ayda ~3 cm uzar. Önden çıtçıtlı modeller giydirmeyi kolaylaştırır." },
    { ad: "3–6 ay", a: [3, "ay"], b: [6, "ay"], cm: [62, 68], img: "l16", op: "50% 58%", bg: "#FFDCD2", alt: "Gri triko tulumlu gülen bebek", ipucu: "Başını dik tutmaya başladı: zarf yaka bodyler başından rahatça geçer." },
    { ad: "6–12 ay", a: [6, "ay"], b: [12, "ay"], cm: [74, 80], img: "l8", op: "50% 66%", bg: "#D3EAFA", alt: "Lacivert tulumlu oturan bebek", ipucu: "Emekleme dönemi: dizde esneyen, sık dokulu kumaşlar uzun ömürlü olur." },
    { ad: "1–2 yaş", a: [1, "yaş"], b: [2, "yaş"], cm: [86, 92], img: "l9", op: "50% 32%", bg: "#FFEAB0", alt: "Ayıcık baskılı sweatshirtlü bebek", ipucu: "İlk adımlar! Beli lastikli altlar bez değişimini hızlandırır." },
    { ad: "2–4 yaş", a: [2, "yaş"], b: [4, "yaş"], cm: [98, 104], img: "l1", op: "50% 62%", bg: "#FFD45E", alt: "Tül elbiseli kız çocuğu", ipucu: "Yılda ~8 cm büyür. Kendi giyinmeyi seven yaş: cırtlı ayakkabılar kurtarıcı." },
    { ad: "4–6 yaş", a: [4, "yaş"], b: [6, "yaş"], cm: [110, 116], img: "l10", op: "50% 45%", bg: "#FFBFB2", alt: "Kollarını kaldırmış neşeli kız", ipucu: "Okul öncesi: sık yıkanacak, renk atmayan kumaşları tercih et." },
    { ad: "6–8 yaş", a: [6, "yaş"], b: [8, "yaş"], cm: [122, 128], img: "l7", op: "50% 50%", bg: "#ABE3CD", alt: "Mürdüm saten elbiseli kız çocuğu", ipucu: "Yılda ~6 cm uzar. Paçası katlanabilen modeller bir sezon daha gider." },
    { ad: "8–10 yaş", a: [8, "yaş"], b: [10, "yaş"], cm: [134, 140], img: "l13", op: "50% 88%", bg: "#FFD3A1", alt: "Renkli sweatshirtlü gülen kız", ipucu: "Kendi tarzı oluşuyor: kombinleri birlikte seçmek alışverişi keyfe çevirir." },
    { ad: "10–12 yaş", a: [10, "yaş"], b: [12, "yaş"], cm: [146, 152], img: "l3", op: "50% 45%", bg: "#B9DEF6", alt: "Kargo pantolonlu genç kız", ipucu: "Büyüme atağı yaklaşıyor: altlarda bir beden büyüğü güvenli seçim." },
  ];
  const stopOf = (b) => YAS.findIndex((y) => y.cm.includes(b));
  const aralik = (y) => (y.cm[0] === 50 ? `${y.cm[1]} cm'e kadar` : `${y.cm[0] - 6}–${y.cm[1]} cm`);
  const yasAraligi = (s) => { const a = YAS[s[0]].a, b = YAS[s[s.length - 1]].b; return a[1] === b[1] ? `${a[0]}–${b[0]} ${b[1]}` : `${a[0]} ${a[1]} – ${b[0]} ${b[1]}`; };

  const URUN = [
    { id: "tul", ad: "Yıldız tozu tül elbise", f: 1290, e: 1590, kat: "elbise", s: [3, 4, 5], yok: [110], kumas: "Astar %100 organik pamuk", d: "Kat kat yumuşak tül etek, içi organik pamuk astarlı; parıltılar yıkamada dökülmez. Arkadan gizli fermuar.", r: [{ ad: "Gece mavisi", k: "#2E3A6B", i: "l1", h: "l2", op: "50% 62%" }] },
    { id: "tulum", ad: "Organik pamuk tulum", f: 549, kat: "bebek", s: [0, 1, 2], rz: "Organik", kumas: "%100 organik pamuk", d: "Ayak ucuna kadar fermuarlı, gece bez değişimine uygun. Fermuar ucunda çene koruması var.", r: [{ ad: "Lacivert", k: "#22345C", i: "l8", op: "50% 70%" }, { ad: "Gri melanj", k: "#B9B5AE", i: "l16", op: "50% 60%" }] },
    { id: "ayi", ad: "Ayıcık nakışlı sweat takım", f: 749, kat: "takim", s: [2, 3, 4], kumas: "%95 pamuk, %5 elastan", d: "İçi şardonlu yumuşak sweatshirt ve beli lastikli eşofman altı. Ayıcık nakışı elde işlendi.", r: [{ ad: "Lacivert", k: "#1F2D4A", i: "l9", op: "50% 35%" }] },
    { id: "harf", ad: "Harf desenli poplin takım", f: 699, kat: "takim", s: [3, 4], kumas: "%100 pamuk poplin", d: "Kısa kollu gömlek ve şort; harf desenli, nefes alan poplin. Hindistan cevizi düğmeler.", r: [{ ad: "Siyah", k: "#1B1B1F", i: "l14", op: "50% 60%" }] },
    { id: "cizgili", ad: "Çizgili tişört & şort takımı", f: 459, e: 599, kat: "takim", s: [3, 4, 5], kumas: "%100 organik pamuk", d: "Yazın vazgeçilmezi: çizgili süprem tişört ve beli ipli petrol şort.", r: [{ ad: "Petrol", k: "#1F6B63", i: "l15", op: "50% 60%" }] },
    { id: "yelek", ad: "Kruvaze kumaş yelek takımı", f: 1190, kat: "takim", s: [4, 5, 6], rz: "Bayramlık", kumas: "Astar %100 pamuk", d: "Yelek, gömlek, pantolon ve papyon: bayram ve düğünler için dört parça. Gömlek ütü istemez.", r: [{ ad: "Bordo", k: "#5A2E35", i: "l5", op: "50% 45%" }, { ad: "Taş gri", k: "#8B8178", i: "l6", op: "50% 55%" }] },
    { id: "saten", ad: "Saten parti elbisesi", f: 1090, kat: "elbise", s: [6, 7, 8], yok: [146], kumas: "Astar %100 pamuk", d: "Parlak saten yüzey, kloş etek ve içi pamuk astar; bütün gün kaşındırmaz.", r: [{ ad: "Mürdüm", k: "#6D2C45", i: "l7", op: "50% 60%" }] },
    { id: "polo", ad: "Çapa desenli polo tişört", f: 389, kat: "ust", s: [5, 6, 7, 8], kumas: "%100 organik pamuk pike", d: "Mini çapa desenli pike polo; yaka formunu yıkamada korur.", r: [{ ad: "Lacivert", k: "#1D2C55", i: "l11", op: "50% 45%" }] },
    { id: "kazak", ad: "Örgü kazak & chino", f: 899, kat: "takim", s: [3, 4], kumas: "%100 pamuk triko", d: "Gömlek yakalı triko kazak ve bej chino pantolon; dizlerde esnek.", r: [{ ad: "İndigo", k: "#4F6F9E", i: "l12", op: "50% 45%" }] },
    { id: "dalga", ad: "Dalga desenli sweatshirt", f: 649, kat: "ust", s: [6, 7, 8], rz: "Çok satan", kumas: "%100 organik pamuk", d: "Renkli dalga desenli oversize sweatshirt; ribanalı kol ağzı.", r: [{ ad: "Renkli", k: "#E9A23B", i: "l13", op: "50% 88%" }] },
    { id: "kargo", ad: "Kargo paraşüt pantolon", f: 729, kat: "ust", s: [7, 8], kumas: "%100 pamuk gabardin", d: "Bol paça kargo pantolon, paçada büzgü ipi; yan cepli.", r: [{ ad: "Antrasit", k: "#6B6B68", i: "l3", op: "50% 45%" }] },
    { id: "kot", ad: "Papatya nakışlı kot etek & atlet", f: 589, kat: "takim", s: [4, 5, 6], kumas: "%100 pamuk denim", d: "Önden düğmeli papatya nakışlı kot etek ve fitilli pamuk atlet.", r: [{ ad: "Kot mavi", k: "#2F7F8A", i: "l10", op: "50% 50%" }] },
    { id: "pelus", ad: "Peluş kollu yelek & tayt", f: 799, kat: "ust", s: [6, 7, 8], kumas: "%100 geri dönüştürülmüş polar", d: "Peluş kollu yelek ve şeritli tayt; kulak ısıtıcı hediyeli.", r: [{ ad: "Siyah-beyaz", k: "#2A2A2E", i: "l4", op: "50% 40%" }] },
    { id: "doku", ad: "Kabartma dokulu elbise", f: 990, kat: "elbise", s: [2, 3, 4, 5], rz: "Yeni", kumas: "%100 organik pamuk", d: "Kabartma dokulu kumaş, fiyonk detaylı bel; özel günlerin elbisesi.", r: [{ ad: "Ekru", k: "#EFE7DA", i: "p1" }, { ad: "Pudra", k: "#E8BFB3", i: "p6" }] },
    { id: "sort", ad: "Askılı keten şort", f: 479, kat: "ust", s: [2, 3, 4], kumas: "%100 keten", d: "Çapraz askılı keten şort, ahşap düğmeler; askılar ayarlanabilir.", r: [{ ad: "Hardal", k: "#C98A2E", i: "p4" }] },
    { id: "body", ad: "Organik body seti · 3'lü", f: 399, kat: "bebek", s: [0, 1, 2], kumas: "%100 organik pamuk", d: "Zarf yaka, alttan nikelsiz çıtçıtlı üç body. Kaşındırmasın diye etiketler baskılı.", r: [{ ad: "Hayvan desenli", k: "#DCE8EC", i: "p2" }, { ad: "Pastel", k: "#F2A9B5", i: "p3" }] },
    { id: "mont", ad: "Kuzu peluş mont", f: 1490, e: 1890, kat: "ust", s: [3, 4, 5, 6], kumas: "Astar %100 pamuk", d: "Kuzu peluş, aplikeli kapüşonlu mont; çıtçıtlı ön kapama, eldiven askısı.", r: [{ ad: "Krem", k: "#EFE3CF", i: "p5" }] },
    { id: "muslin", ad: "Müslin bebek seti · 5 parça", f: 899, kat: "bebek", s: [0, 1], kumas: "%100 organik pamuk müslin", d: "Body, zıbın, şapka, ağız bezi ve battaniye; her yıkamada daha da yumuşar.", r: [{ ad: "Adaçayı", k: "#A9B79A", i: "p7" }] },
    { id: "hastane", ad: "Hastane çıkışı seti", f: 1190, kat: "bebek", s: [0], rz: "Hediyelik", kumas: "%100 organik pamuk", d: "Triko bere, tulum, battaniye ve aslan uyku arkadaşı; hediye kutusunda gelir.", r: [{ ad: "Bej", k: "#CDBFAE", i: "p8" }] },
    { id: "yaz", ad: "Tüllü yaz elbisesi", f: 749, kat: "elbise", s: [1, 2, 3], kumas: "Astar %100 organik pamuk", d: "Kırmızı fiyonk detaylı, kat kat tül etekli yaz elbisesi.", r: [{ ad: "Beyaz", k: "#F6F3EE", i: "p9" }] },
  ];
  const PASTEL = ["#FFE7A3", "#FFD9D0", "#D6ECFB", "#D5F3E7"];
  const KAT = { hepsi: "Tümü", elbise: "Elbise", takim: "Takım", ust: "Üst & alt", bebek: "Bebek" };
  const urunBedenleri = (u) => u.s.flatMap((i) => YAS[i].cm);

  const SET = [
    { k: "ust", ad: "Üst", renk: "var(--sari)", p: [
      { id: "u1", ad: "Çizgili pamuklu tişört", f: 349, i: "l15", x: 52, y: 51, z: 2.4 },
      { id: "u2", ad: "Çapa desenli polo", f: 389, i: "l11", x: 52, y: 37, z: 2.6 },
      { id: "u3", ad: "Dalga desenli sweatshirt", f: 549, i: "l13", x: 58, y: 72, z: 2.3 },
      { id: "u4", ad: "Ayıcık sweatshirt", f: 499, i: "l9", x: 55, y: 70, z: 1.6 } ] },
    { k: "alt", ad: "Alt", renk: "var(--gok)", p: [
      { id: "a1", ad: "Petrol bermuda şort", f: 329, i: "l15", x: 49, y: 71, z: 2.6 },
      { id: "a2", ad: "Bej keten şort", f: 359, i: "l11", x: 51, y: 59, z: 2.6 },
      { id: "a3", ad: "Papatya nakışlı kot etek", f: 429, i: "l10", x: 51, y: 84, z: 2.4 },
      { id: "a4", ad: "Askılı keten şort", f: 479, i: "p4", x: 64, y: 72, z: 2 } ] },
    { k: "aks", ad: "Aksesuar & ayakkabı", renk: "var(--nane)", p: [
      { id: "k1", ad: "Fiyonklu toka ikilisi", f: 129, i: "l1", x: 47, y: 24, z: 3.2 },
      { id: "k2", ad: "Peluş kulak ısıtıcı", f: 249, i: "l4", x: 30, y: 12, z: 3.2 },
      { id: "k3", ad: "Cırtlı spor sandalet", f: 549, i: "l11", x: 54, y: 85, z: 3 },
      { id: "k4", ad: "Dino sneaker", f: 699, i: "l15", x: 50, y: 92, z: 2.8 } ] },
  ];
  const PAKET = { puan: { ad: "Güneşli puantiye", f: 49 }, cizgi: { ad: "Gökyüzü çizgili", f: 49 }, kraft: { ad: "Doğal kraft", f: 0 } };

  const IK = {
    pamuk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="9" r="3.2"/><circle cx="15" cy="9" r="3.2"/><circle cx="12" cy="13.6" r="3.4"/><path d="M12 17v4M9 20.2l3-1.6 3 1.6"/></svg>',
    kalkan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12.4l2.1 2.1L15.2 10"/></svg>',
    damla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/><path d="M9.4 14.4a2.7 2.7 0 0 0 2.7 2.5"/></svg>',
    cit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="2.8"/><path d="M12 4.4v2M12 17.6v2M4.4 12h2M17.6 12h2"/></svg>',
    buyume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M7 20V4M4 7l3-3 3 3"/><path d="M14 6h6M14 10h4M14 14h6M14 18h4"/></svg>',
    hediye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1.5"/><path d="M5 13v7h14v-7M12 8v12"/><path d="M12 8c-1.6-3.2-5.4-4-5.8-1.6C5.9 8 9.6 8 12 8zm0 0c1.6-3.2 5.4-4 5.8-1.6C18.1 8 14.4 8 12 8z"/></svg>',
  };

  const S = { stop: 4, tumYas: false, kat: "hepsi", beden: null, bdMod: 0, hediye: { acik: false, paket: "puan", kime: "", not: "", kimden: "", fatura: true } };

  // ---------- GENEL ----------
  const kyz = ["Yaşa göre alışveriş", "750 TL üzeri kargo bizden", "Büyüdü mü? 60 gün ücretsiz değişim", "Kendi setini yap, %20 kazan", "Hediye paketi tek dokunuşla", "%100 organik pamuk", "Kapıda ödeme"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span><i>✦</i>`).join("");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  const AR = (i) => (i[0] === "l" ? 1.5 : 1.25);
  // Küçük ekranlarda bellek dostu görsel: f/k/ altında 640 px kopyalar, büyükler yakınlaştırma için
  const KUCUK = (i) => `f/k/${i}.webp`;
  const SET_W = (i) => `f/k/${i}.webp 640w, f/${i}.webp ${i[0] === "l" ? 1100 : 1000}w`;
  const KART_S = "(max-width:820px) 46vw, (max-width:1000px) 31vw, (max-width:1300px) 24vw, 310px";
  const KH_S = "(max-width:820px) min(270px, 70vw), 430px";
  const resim = (i, s) => `src="${KUCUK(i)}" srcset="${SET_W(i)}" sizes="${s}"`;
  // Görselin (x,y) odak noktasını, en-boy oranı A olan kutunun ortasına z yakınlıkla yerleştirir
  function kirp(it, A = 1, kucuk) {
    const ar = AR(it.i), z = it.z, w = z * 100, h = z * ar * A * 100;
    const L = Math.min(0, Math.max(100 - w, 50 - it.x * z));
    const T = Math.min(0, Math.max(100 - h, 50 - it.y * z * ar * A));
    const kay = kucuk ? `src="${KUCUK(it.i)}"` : resim(it.i, `(max-width:820px) 100px, ${Math.round(z * 190)}px`);
    return `<img class="kirp" ${kay} alt="" draggable="false" decoding="async" style="width:${w.toFixed(1)}%;left:${L.toFixed(2)}%;top:${T.toFixed(2)}%">`;
  }
  const gorunur = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= innerHeight; };

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak);
    sepetCiz();
    yeniden($("#sepet-btn"), "zipla");
  }
  function ucur(el) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width || azHareket) return;
    const c = el.cloneNode(true);
    if (el.tagName === "IMG") { c.removeAttribute("class"); c.removeAttribute("style"); c.style.objectPosition = el.style.objectPosition || "50% 50%"; }
    c.classList.add("ucan");
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", transform: "none", animation: "none" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 9 + "px", top: h.top + 9 + "px", width: "24px", height: "24px", opacity: ".3" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const ara = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    const hd = S.hediye, pk = PAKET[hd.paket], paket = hd.acik && sepet.length ? pk.f : 0;
    $("#sepet-say").textContent = adet;
    const kalan = Math.max(0, UCRETSIZ - ara);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bizden!</b> Ücretsiz gönderim kazandın.`) + `<div class="c"><i style="width:${Math.min(100, (ara / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${s.crop ? kirp(s.crop, 64 / 76, true) + `<span class="say">${s.parca} parça</span>` : `<img src="${s.img}" alt="" style="object-position:${s.op || "50% 50%"}">`}</div><div><b class="ad">${s.ad}${s.etk ? `<span class="etk">${s.etk}</span>` : ""}</b><small>${s.beden} cm · ${BEDEN_YAS[s.beden]}${s.not ? "<br>" + s.not : ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Artır">+</button></span></div><div class="ck-fiyat">${tl(s.f * s.adet)}${s.liste > s.f ? `<s>${tl(s.liste * s.adet)}</s>` : ""}</div></div>`).join("")
      : `<div class="ck-bos"><b>Sepetin boş.</b><br>Kadranı çevir, yaşına uygun parçaları keşfet.</div>`;
    let hh = "";
    if (sepet.length) {
      hh = hd.acik
        ? `<div class="ckh"><div class="ust"><i class="sw" data-p="${hd.paket}"></i><div><b>Hediye paketi</b><br><span>${pk.ad} · ${pk.f ? tl(pk.f) : "Ücretsiz"}</span></div></div><button class="ckh-x" data-hd-kapat aria-label="Hediye modunu kapat">✕</button>${hd.not.trim() ? `<div class="ckh-not">Not kartı${hd.kime.trim() ? ` (${kac(hd.kime.trim())})` : ""}: “${kac(kisalt(hd.not.trim(), 70))}”</div>` : `<div class="ckh-not">Not kartı: <button data-hd-duzenle>not ekle</button></div>`}${hd.fatura ? `<div>Hediye faturası · fiyatsız</div>` : ""}<button class="ckh-duz" data-hd-duzenle>Hediyeyi düzenle</button></div>`
        : `<div class="ckh-kapali"><span>Hediye olarak mı gönderiyorsun?</span><button class="anahtar kucuk" data-hd-ac role="switch" aria-checked="false" aria-label="Hediye modu"><i></i></button></div>`;
    }
    $("#ck-hediye").innerHTML = hh;
    $("#ck-alt").innerHTML = sepet.length
      ? `<div class="sat"><span>Ara toplam</span><span>${tl(ara + ind)}</span></div>${ind > 0 ? `<div class="sat ind"><span>Set indirimi</span><span>−${tl(ind)}</span></div>` : ""}${hd.acik ? `<div class="sat"><span>Hediye paketi</span><span>${paket ? tl(paket) : "Ücretsiz"}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(ara + paket)}</span></div><button class="btn koyu tam" id="odeme">Güvenli ödemeye geç</button>`
      : "";
    $("#fis-adet").textContent = adet;
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-hediye").addEventListener("click", (e) => {
    if (e.target.closest("[data-hd-ac]")) return hediyeAc(true);
    if (e.target.closest("[data-hd-kapat]")) return hediyeAc(false);
    if (e.target.closest("[data-hd-duzenle]")) { sepetKapat(); $("#hediye").scrollIntoView({ behavior: "smooth" }); }
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };

  // ---------- 1. YAŞ KADRANI ----------
  const KD = { cx: 260, cy: 250, r: 180, n: YAS.length - 1 };
  const UZ = Math.PI * KD.r;
  const nok = (p, r = KD.r) => { const a = Math.PI * (1 - p / KD.n); return [KD.cx + r * Math.cos(a), KD.cy - r * Math.sin(a)]; };
  const svg = $("#kadran-svg");
  (function kadranKur() {
    const d = `M ${KD.cx - KD.r} ${KD.cy} A ${KD.r} ${KD.r} 0 0 1 ${KD.cx + KD.r} ${KD.cy}`;
    let h = `<path class="kd-iz" d="${d}"/><path class="kd-dolu" id="kd-dolu" d="${d}" style="stroke-dasharray:${UZ.toFixed(1)};stroke-dashoffset:${UZ.toFixed(1)}"/>`;
    for (let i = 1; i < KD.n * 4; i++) {
      if (i % 4 === 0) continue;
      const [x1, y1] = nok(i / 4, KD.r - 6), [x2, y2] = nok(i / 4, KD.r + 6);
      h += `<line class="kd-cz" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    }
    YAS.forEach((y, i) => {
      const [x, yy] = nok(i), [lx, ly] = nok(i, KD.r + 36);
      h += `<circle class="kd-nokta" cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="4.5"/><text class="kd-et" data-i="${i}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}">${y.ad}</text>`;
    });
    h += `<g id="kd-dugme" class="kd-dugme"><g class="kd-ic"><circle class="kd-d1" r="25"/><circle class="kd-d2" id="kd-d2" r="9"/></g></g>`;
    svg.innerHTML = h;
  })();
  const kd = { p: S.stop, v: 0, hedef: S.stop, surukle: false, raf: 0 };
  function kdCiz() {
    const p = sinir(kd.p, -0.18, KD.n + 0.18), [x, y] = nok(p);
    $("#kd-dugme").setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    $("#kd-dolu").style.strokeDashoffset = (UZ * (1 - sinir(p, 0, KD.n) / KD.n)).toFixed(2);
  }
  function kdAnim() {
    if (kd.surukle) { kd.raf = 0; return; }
    kd.v = (kd.v + (kd.hedef - kd.p) * 0.13) * 0.76; kd.p += kd.v;
    if (Math.abs(kd.v) < 0.0008 && Math.abs(kd.hedef - kd.p) < 0.0008) { kd.p = kd.hedef; kdCiz(); kd.raf = 0; return; }
    kdCiz(); kd.raf = requestAnimationFrame(kdAnim);
  }
  function kdGit(i) {
    i = sinir(i, 0, KD.n); kd.hedef = i;
    if (azHareket) { kd.p = i; kdCiz(); } else if (!kd.raf) kd.raf = requestAnimationFrame(kdAnim);
    stopSec(i);
  }
  function kdSurukle(e) {
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    let th = Math.atan2(KD.cy - q.y, q.x - KD.cx);
    if (th < 0) th = q.x < KD.cx ? Math.PI : 0;
    kd.p = (1 - th / Math.PI) * KD.n; kdCiz();
    const i = Math.round(kd.p); if (i !== S.stop) stopSec(i);
  }
  svg.addEventListener("pointerdown", (e) => {
    const et = e.target.closest(".kd-et");
    if (et) { kdGit(+et.dataset.i); return; }
    kd.surukle = true; kd.v = 0; svg.setPointerCapture(e.pointerId); svg.classList.add("tut"); kdSurukle(e);
  });
  svg.addEventListener("pointermove", (e) => { if (kd.surukle) kdSurukle(e); });
  const kdBirak = () => { if (!kd.surukle) return; kd.surukle = false; svg.classList.remove("tut"); kdGit(Math.round(kd.p)); };
  svg.addEventListener("pointerup", kdBirak); svg.addEventListener("pointercancel", kdBirak);
  svg.addEventListener("keydown", (e) => {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 };
    if (m[e.key]) { e.preventDefault(); kdGit(S.stop + m[e.key]); }
    if (e.key === "Home") { e.preventDefault(); kdGit(0); }
    if (e.key === "End") { e.preventDefault(); kdGit(KD.n); }
  });

  let sonImg = YAS[S.stop].img;
  function resimDegis(y) {
    const c = $("#cerceve"), im = new Image();
    im.sizes = KH_S; im.srcset = SET_W(y.img); im.src = KUCUK(y.img); im.alt = y.alt; im.style.objectPosition = y.op; im.className = "yeni";
    c.appendChild(im); yeniden(c, "zipla");
    const temizle = () => { let p = im.previousElementSibling; while (p) { const q = p.previousElementSibling; if (p.tagName === "IMG") p.remove(); p = q; } im.classList.remove("yeni"); };
    im.addEventListener("animationend", temizle, { once: true });
    if (azHareket) temizle();
  }
  function stopSec(i, zorla) {
    if (i === S.stop && !zorla) return;
    S.stop = i; S.tumYas = false;
    kahramanGuncelle(); izgaraCiz(); if (!setBedenElle) bedenSecenek();
  }
  function kahramanGuncelle() {
    const y = YAS[S.stop], n = URUN.filter((u) => u.s.includes(S.stop)).length;
    $("#yas").style.backgroundColor = y.bg;
    $("#kd-d2").style.fill = y.bg;
    svg.setAttribute("aria-valuenow", S.stop); svg.setAttribute("aria-valuetext", y.ad);
    $$(".kd-et", svg).forEach((t) => t.classList.toggle("on", +t.dataset.i === S.stop));
    $("#kd-yas").textContent = y.ad; $("#kd-cm").textContent = `Boy: ${aralik(y)}`;
    yeniden($(".kd-orta"), "pop"); yeniden($(".kd-ic"), "pop");
    $("#kh-bedenler").innerHTML = `<span class="ufak">Bu yaşın bedenleri</span>` + y.cm.map((b, k) => `<span class="hb" style="animation-delay:${k * 80}ms"><b>${b}</b> cm · ${BEDEN_YAS[b]}</span>`).join("");
    $("#kh-cm").textContent = `${n} parça hazır`; yeniden($("#kh-cmet"), "pop");
    $("#kh-ipucu").textContent = y.ipucu; yeniden($("#kh-balon"), "pop");
    $("#kh-say").textContent = `${n} ürünü gör`;
    if (y.img !== sonImg) { sonImg = y.img; resimDegis(y); }
  }

  // ---------- 5. VİTRİN ----------
  const renkSec = {};
  $("#kat").innerHTML = Object.entries(KAT).map(([k, ad]) => `<button data-k="${k}" class="${k === S.kat ? "on" : ""}">${ad}</button>`).join("");
  const katIsaretle = () => $$("#kat button").forEach((x) => x.classList.toggle("on", x.dataset.k === S.kat));
  $("#kat").onclick = (e) => { const b = e.target.closest("[data-k]"); if (!b) return; S.kat = b.dataset.k; katIsaretle(); izgaraCiz(); };
  $("#tum-yas").onclick = () => { S.tumYas = !S.tumYas; izgaraCiz(); };
  $("#bos-sifirla").onclick = () => { S.kat = "hepsi"; katIsaretle(); izgaraCiz(); };
  const suz = () => URUN.filter((u) => (S.tumYas || u.s.includes(S.stop)) && (S.kat === "hepsi" || u.kat === S.kat));
  function kartHTML(u, k) {
    const ri = renkSec[u.id] || 0, r = u.r[ri], bl = S.tumYas ? urunBedenleri(u) : YAS[S.stop].cm, yok = u.yok || [];
    const hazir = S.beden && urunBedenleri(u).includes(S.beden) && !yok.includes(S.beden);
    return `<article class="uk" data-id="${u.id}" style="--bg:${PASTEL[URUN.indexOf(u) % 4]};animation-delay:${Math.min(k, 8) * 45}ms">
      <div class="zem"><img class="on-g" ${resim(r.i, KART_S)} alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${r.op || "50% 50%"}">${r.h ? `<img class="arka" ${resim(r.h, KART_S)} alt="" loading="lazy" decoding="async" style="object-position:${r.op || "50% 50%"}">` : ""}
        <span class="yas-et">${yasAraligi(u.s)}</span>
        ${u.e ? `<span class="rz ind">%${Math.round((1 - u.f / u.e) * 100)}</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        ${hazir ? `<button class="ekle-btn hazir" data-hizli="${S.beden}" aria-label="${S.beden} beden hızlı ekle">+ ${S.beden}</button>` : `<button class="ekle-btn" data-ac aria-label="${u.ad} hızlı ekle">+</button>`}
        <div class="hizli"><span class="ufak">Beden seç · hızlı ekle</span><div class="hz-b${bl.length > 4 ? " cok" : ""}">${bl.map((b) => `<button data-hb="${b}" class="${S.beden === b ? "tercih" : ""}" ${yok.includes(b) ? "disabled" : ""}><b>${b}</b><small>${kisa(b)}</small></button>`).join("")}</div></div>
      </div>
      <div class="bilgi"><div><b>${u.ad}</b><div class="renk-n">${u.r.map((x, i) => `<button data-ri="${i}" class="${i === ri ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}"></button>`).join("")}</div></div><span class="fy">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
    </article>`;
  }
  function izgaraCiz() {
    const liste = suz(), y = YAS[S.stop];
    $("#vt-baslik").innerHTML = `${S.tumYas ? "Tüm yaşlar" : y.ad} için <em>${liste.length} parça</em>`;
    $("#izgara").innerHTML = liste.map(kartHTML).join("");
    $("#izgara-bos").hidden = liste.length > 0;
    $("#tum-yas").classList.toggle("on", S.tumYas);
  }
  function renkDegis(kart, i) {
    const u = URUN.find((x) => x.id === kart.dataset.id), r = u.r[i], img = $(".zem .on-g", kart);
    if ((renkSec[u.id] || 0) === i) return;
    renkSec[u.id] = i;
    $$(".renk-n button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    img.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => img.classList.remove("gecis");
      img.onload = bitti; img.srcset = SET_W(r.i); img.src = KUCUK(r.i); img.style.objectPosition = r.op || "50% 50%"; if (img.complete) bitti();
      const eski = $(".zem .arka", kart); if (eski) eski.remove();
      if (r.h) img.insertAdjacentHTML("afterend", `<img class="arka" ${resim(r.h, KART_S)} alt="" decoding="async">`);
    }, 220);
  }
  const kapatHizli = () => $$(".uk.acik").forEach((k) => k.classList.remove("acik"));
  function hizliEkle(u, ri, b, kart) {
    const r = u.r[ri];
    sepeteEkle({ key: u.id + ri, ad: u.ad, beden: b, f: u.f, liste: u.f, img: KUCUK(r.i), op: r.op, not: r.ad }, $(".zem .on-g", kart));
    kart.classList.remove("acik");
    bildir(`${u.ad} · ${b} cm sepette`);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    const hz = e.target.closest("[data-hizli]"); if (hz) { hizliEkle(u, ri, +hz.dataset.hizli, kart); return; }
    if (e.target.closest("[data-ac]")) { const acik = kart.classList.contains("acik"); kapatHizli(); if (!acik) kart.classList.add("acik"); return; }
    const hb = e.target.closest("[data-hb]"); if (hb) { if (!hb.disabled) hizliEkle(u, ri, +hb.dataset.hb, kart); return; }
    if (e.target.closest(".hizli")) return;
    penAc(u, ri);
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb && !rb.classList.contains("on")) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".uk.acik")) kapatHizli(); });

  // ürün penceresi
  let penU = null, penR = 0, penB = null;
  function penAc(u, ri) {
    penU = u; penR = ri;
    penB = S.beden && urunBedenleri(u).includes(S.beden) && !(u.yok || []).includes(S.beden) ? S.beden : null;
    penCiz(); $("#urun-pen").scrollTop = 0; body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false");
  }
  function penKapat() { body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function rozetler(u) {
    const l = [[IK.pamuk, `Kumaş: ${u.kumas}`], [IK.kalkan, "Zararlı madde testli"], [IK.damla, "Ten dostu boya"]];
    l.push(u.kat === "bebek" ? [IK.cit, "Nikelsiz çıtçıt"] : [IK.buyume, "3 cm büyüme payı"]);
    return l.map(([i, t]) => `<span>${i}${t}</span>`).join("");
  }
  function penCiz() {
    const u = penU, r = u.r[penR], yok = u.yok || [];
    $("#urun-pen").innerHTML = `<div class="up-gorsel" style="--bg:${PASTEL[URUN.indexOf(u) % 4]}"><div class="ic"><img src="f/${r.i}.webp" alt="${u.ad}" style="object-position:${r.op || "50% 50%"}"></div></div>
      <div class="up-bilgi"><button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="ufak">Pıtır · ${yasAraligi(u.s)} · ${r.ad}</span><h3>${u.ad}</h3>
        <span class="yildiz"><i>★</i> <b>4,${7 + (u.f % 3)}</b> · ${40 + (u.f % 90)} ebeveyn yorumu</span>
        <div class="fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        ${u.r.length > 1 ? `<div class="renk-n" style="margin:0 0 18px">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === penR ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}"></button>`).join("")}</div>` : ""}
        <div class="up-bas"><span class="ufak">Yaş · beden (boy cm)</span>${S.beden ? `<span class="oneri">Rehber önerisi: <b>${S.beden} cm</b></span>` : ""}</div>
        <div class="up-bedenler">${urunBedenleri(u).map((b) => `<button data-b="${b}" class="${b === penB ? "on" : ""}${b === S.beden ? " tercih" : ""}" ${yok.includes(b) ? "disabled" : ""}><b>${b} cm</b><small>${BEDEN_YAS[b]}</small></button>`).join("")}</div>
        <button class="link" data-rehber>Bedenini bilmiyor musun? Boyunu gir →</button>
        <button class="btn koyu tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        ${S.hediye.acik ? `<div class="up-hediye">${IK.hediye}<span>Hediye modu açık: ${PAKET[S.hediye.paket].ad.toLocaleLowerCase("tr-TR")} kâğıtla paketlenip notunla gönderilir.</span></div>` : ""}
        <div class="rozetler">${rozetler(u)}</div>
        <details open><summary>Ürün detayı</summary><p>${u.d}</p></details>
        <details><summary>Kumaş ve bakım</summary><p>${u.kumas}. 30°C'de ters yüz yıkayın, düşük ısıda ütüleyin. Kurutma makinesi önerilmez.</p></details>
        <details><summary>Kargo, iade, değişim</summary><p>1 iş gününde kargoda. 30 gün kolay iade; küçük gelirse 60 gün içinde ücretsiz beden değişimi.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const pr = e.target.closest("[data-pr]"); if (pr) { penR = +pr.dataset.pr; penCiz(); return; }
    const b = e.target.closest(".up-bedenler button"); if (b) { penB = +b.dataset.b; $$(".up-bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("[data-rehber]")) { penKapat(); $("#beden").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce yaş/beden seç"); yeniden($(".up-bedenler"), "titre"); return; }
      const r = penU.r[penR];
      sepeteEkle({ key: penU.id + penR, ad: penU.ad, beden: penB, f: penU.f, liste: penU.f, img: KUCUK(r.i), op: r.op, not: r.ad }, $(".up-gorsel img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 500);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g || mobil()) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.8)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // ---------- 2. BÜYÜDÜKÇE BEDEN ----------
  const MED = [[0, 49.5], [3, 60.5], [6, 66.5], [9, 71], [12, 74.8], [18, 81.5], [24, 86.8], [36, 95.6], [48, 102.7], [60, 109.6], [72, 115.8], [84, 121.7], [96, 127.3], [108, 132.6], [120, 137.8], [132, 143.4], [144, 149.5], [156, 155.6]];
  const medyan = (a) => { for (let i = 1; i < MED.length; i++) if (a <= MED[i][0]) { const [a0, h0] = MED[i - 1], [a1, h1] = MED[i]; return h0 + ((h1 - h0) * (a - a0)) / (a1 - a0); } return MED[MED.length - 1][1]; };
  const bedenBul = (h) => BEDENLER.find((b) => b >= Math.round(h)) || null;
  const yasYazi = (m) => { const y = Math.floor(m / 12), a = m % 12; return !m ? "Yenidoğan" : y ? (a ? `${y} yaş ${a} ay` : `${y} yaş`) : `${a} aylık`; };
  const virgul = (n) => n.toFixed(1).replace(".", ",");
  const boy = $("#boy"), yasAy = $("#yas-ay");
  const CM_UST = 165;
  let boyElle = false, pxcm = 3, zeminPx = 56;
  function cetvelKur() {
    const d = $("#duvar");
    zeminPx = parseFloat(getComputedStyle(d).getPropertyValue("--zemin")) || 56;
    pxcm = (d.clientHeight - zeminPx - 24) / CM_UST;
    $("#cetvel").style.height = CM_UST * pxcm + "px";
    let h = "";
    for (let cm = 1; cm <= CM_UST; cm++) {
      const by = (cm * pxcm).toFixed(1);
      if (cm % 10 === 0) h += `<i class="u" style="bottom:${by}px"><b>${cm}</b></i>`;
      else if (cm % 5 === 0) h += `<i class="o" style="bottom:${by}px"></i>`;
      else if (pxcm >= 2.8) h += `<i class="k" style="bottom:${by}px"></i>`;
    }
    $("#cetvel").innerHTML = h;
    $("#bantlar").innerHTML = BEDENLER.map((b) => `<div class="bant" data-b="${b}" style="bottom:${((b - 6) * pxcm).toFixed(1)}px;height:${(6 * pxcm - 2).toFixed(1)}px">${b}</div>`).join("");
  }
  const dolgu = (r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");
  function bdHesap() {
    const h = +boy.value, a = +yasAy.value, med = medyan(a), buyume = medyan(a + 6) - med, h6 = h + buyume;
    return { h, a, med, buyume, h6, simdi: bedenBul(h), sonra: bedenBul(h6), fark: h - med };
  }
  function bdGuncelle() {
    const r = bdHesap();
    $("#boy-d").textContent = r.h; $("#yas-d").textContent = yasYazi(r.a);
    [boy, yasAy].forEach(dolgu);
    const yaz = (sel, kart, v) => { const t = v ? String(v) : "152+"; if ($(sel).textContent !== t) { $(sel).textContent = t; yeniden($(kart), "pop"); } };
    yaz("#bd-simdi", ".sk-simdi", r.simdi); yaz("#bd-sonra", ".sk-sonra", r.sonra);
    $("#bd-simdi-yas").textContent = r.simdi ? `${BEDEN_YAS[r.simdi]} · ${r.simdi - 6}–${r.simdi} cm` : "Genç beden";
    $("#bd-sonra-yas").textContent = r.sonra ? `${BEDEN_YAS[r.sonra]} · tahmini ${Math.round(r.h6)} cm` : "Genç beden";
    const f = Math.round(r.fark);
    let not = Math.abs(f) <= 3 ? "Boyu yaşıtlarıyla uyumlu." : f > 0 ? `Yaşıtlarının ortalamasından ~${f} cm uzun; bedeni yaşa değil boya göre seçtik.` : `Yaşıtlarına göre ~${-f} cm minyon; etiketteki yaşa değil cm'ye bakmak doğru karar.`;
    not += ` Bu yaşta 6 ayda ortalama ${virgul(r.buyume)} cm uzar.`;
    if (r.simdi && r.simdi - r.h < 1.5) not += ` Boyu ${r.simdi} bedenin üst sınırında; bir büyüğü daha uzun gider.`;
    $("#bd-not").textContent = not;
    // duvar cetveli ve büyüyen figür
    const H = r.h * pxcm, t = sinir((r.h - 50) / 100, 0, 1), kafa = H * (0.27 - 0.11 * t), gen = H * (0.4 - 0.12 * t);
    const fg = $("#figur"), kf = $("#fg-kafa");
    fg.style.height = H + "px"; fg.style.width = gen + "px";
    kf.style.width = kf.style.height = kafa + "px"; kf.style.fontSize = kafa / 10 + "px";
    const govde = (H - kafa) * (0.58 - 0.1 * t);
    $("#fg-govde").style.height = govde + "px"; $("#fg-bacak").style.height = H - kafa - govde + kafa * 0.05 + "px";
    $("#cz-simdi").style.bottom = zeminPx + H + "px";
    $("#cz-sonra").style.bottom = zeminPx + r.h6 * pxcm + "px";
    $("#cz-simdi-et").textContent = mobil() ? `${r.h} cm` : `Şimdi ${r.h} cm`;
    $("#cz-sonra-et").textContent = mobil() ? `+6 ay ~${Math.round(r.h6)} cm` : `6 ay sonra ~${Math.round(r.h6)} cm`;
    $$(".bant").forEach((b) => { const v = +b.dataset.b; b.classList.toggle("on", v === r.simdi); b.classList.toggle("sonra", v === r.sonra && r.sonra !== r.simdi); });
    const hedef = S.bdMod ? r.sonra : r.simdi;
    $("#bd-uygula").textContent = hedef ? `${hedef} bedeni vitrine uygula` : "152 cm üzeri: genç koleksiyonu";
  }
  boy.addEventListener("input", () => { boyElle = true; bdGuncelle(); });
  yasAy.addEventListener("input", () => { if (!boyElle) boy.value = Math.round(medyan(+yasAy.value)); bdGuncelle(); });
  $$("[data-boy]").forEach((b) => (b.onclick = () => { boy.value = +boy.value + +b.dataset.boy; boyElle = true; bdGuncelle(); }));
  $("#bd-mod").onclick = (e) => { const b = e.target.closest("[data-m]"); if (!b) return; S.bdMod = +b.dataset.m; $$("#bd-mod button").forEach((x) => x.classList.toggle("on", x === b)); bdGuncelle(); };
  $("#bd-uygula").onclick = () => {
    const r = bdHesap(), b = S.bdMod ? r.sonra : r.simdi;
    if (!b) { bildir("152 cm üzeri için genç koleksiyonu yakında"); return; }
    bedenUygula(b);
    $("#urunler").scrollIntoView({ behavior: "smooth" });
  };
  function bedenUygula(b) {
    S.beden = b; setBedenElle = false;
    const st = stopOf(b);
    $("#beden-hap").classList.add("dolu"); $("#beden-hap-yazi").textContent = `Beden ${b}`; yeniden($("#beden-hap"), "zipla");
    S.kat = "hepsi"; katIsaretle();
    if (st !== S.stop) kdGit(st); else stopSec(st, true);
    bedenSecenek();
    bildir(`${b} beden kaydedildi · vitrin ${YAS[st].ad} için süzüldü`);
  }
  $("#beden-hap").onclick = () => $("#beden").scrollIntoView({ behavior: "smooth" });

  // ---------- 3. KENDİ SETİNİ YAP ----------
  const setSec = { ust: null, alt: null, aks: null };
  let setBedenElle = false, oncekiN = 0, kapakT = 0;
  $("#set-sec").innerHTML = SET.map((g, gi) => `<div class="set-sira" data-g="${g.k}"><h4><i style="background:${g.renk}">${gi + 1}</i>${g.ad}<small data-durum>Seçilmedi</small></h4><div class="karolar">${g.p.map((p) => `<button class="karo" data-g="${g.k}" data-sp="${p.id}" aria-pressed="false"><span class="kr">${kirp(p)}</span><span class="tik"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span><b>${p.ad}</b><span class="fy">${tl(p.f)}</span></button>`).join("")}</div></div>`).join("");
  function bedenSecenek() {
    const v = S.beden || YAS[S.stop].cm[0];
    $("#set-beden").innerHTML = BEDENLER.map((b) => `<option value="${b}" ${b === v ? "selected" : ""}>${b} cm · ${BEDEN_YAS[b]}</option>`).join("");
  }
  $("#set-beden").onchange = () => (setBedenElle = true);
  const secilenler = () => SET.map((g) => ({ g, p: g.p.find((p) => p.id === setSec[g.k]) }));
  function karoDurum() {
    $$(".karo").forEach((k) => { const on = setSec[k.dataset.g] === k.dataset.sp; k.classList.toggle("on", on); k.setAttribute("aria-pressed", on); });
    $$(".set-sira").forEach((s) => { const p = SET.find((g) => g.k === s.dataset.g).p.find((x) => x.id === setSec[s.dataset.g]); s.classList.toggle("tamam", !!p); $("[data-durum]", s).textContent = p ? "✓ Kutuda" : "Seçilmedi"; });
  }
  function kutuHedef() { const k = $("#set-kutu"); return dar() && !gorunur(k) ? $("#sm-kutu") : k; }
  function ucurKutuya(el, bitti) {
    const hedef = kutuHedef(), r = el.getBoundingClientRect(), h = hedef.getBoundingClientRect();
    if (azHareket || !r.width) { bitti(); return; }
    const c = el.cloneNode(true); c.className = "ucan-karo";
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    const kutuMu = hedef.id === "set-kutu";
    const dx = h.left + h.width / 2 - (r.left + r.width / 2), dy = h.top + (kutuMu ? h.height * 0.3 : h.height / 2) - (r.top + r.height / 2);
    const son = (kutuMu ? 94 : 40) / r.width, tepe = Math.min(180, 80 + Math.abs(dx) * 0.25);
    const kare = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8; kare.push({ transform: `translate(${(dx * t).toFixed(1)}px,${(dy * t - 4 * tepe * t * (1 - t)).toFixed(1)}px) scale(${(1 + (son - 1) * t).toFixed(3)}) rotate(${(-16 * Math.sin(Math.PI * t) + 10 * t).toFixed(1)}deg)` }); }
    const a = c.animate(kare, { duration: 760, easing: "cubic-bezier(.45,.05,.55,.95)" });
    a.onfinish = () => { c.remove(); bitti(); };
  }
  function setGuncelle(yeniG) {
    const sec = secilenler(), dolu = sec.filter((x) => x.p), n = dolu.length, oran = n >= 3 ? 0.2 : n === 2 ? 0.1 : 0;
    karoDurum();
    const kutu = $("#set-kutu");
    $("#sk-ic").innerHTML = dolu.map(({ g, p }) => `<div class="kp${g.k === yeniG ? " dus" : ""}" data-g="${g.k}">${kirp(p, 1, true)}</div>`).join("");
    if (yeniG) yeniden(kutu, "ezil");
    clearTimeout(kapakT);
    if (n === 3 && yeniG) { kutu.classList.remove("kapali"); kapakT = setTimeout(() => { if (secilenler().every((x) => x.p)) kutu.classList.add("kapali"); }, 800); }
    else kutu.classList.toggle("kapali", n === 3);
    $("#il-dolu").style.width = (n / 3) * 100 + "%";
    $$(".il-bar span, #il-adim span").forEach((s) => s.classList.toggle("on", +s.dataset.s <= n));
    $("#il-mesaj").innerHTML = ["İlk parçayı seç, kutu seni bekliyor.", "Bir parça daha ekle, <b>%10</b> indirim kap.", "Son parça! <b>%20</b> indirim ve kutu kapanıyor.", "Harika! <b>%20 set indirimi</b> kazandın."][n];
    $("#set-liste").innerHTML = sec.map(({ g, p }) => (p ? `<li><span class="m">${kirp(p, 1, true)}</span><span><small>${g.ad}</small>${p.ad}</span><b>${tl(p.f)}</b><button class="x" data-sil="${g.k}" aria-label="${p.ad} çıkar">✕</button></li>` : `<li class="bos"><span class="m">+</span><span><small>${g.ad}</small>Henüz seçilmedi</span></li>`)).join("");
    const liste = dolu.reduce((t, x) => t + x.p.f, 0), son = Math.round(liste * (1 - oran));
    $("#set-toplam").innerHTML = `<span>Set toplamı${oran ? `<span class="rozet">%${oran * 100}</span>` : ""}</span><span>${oran ? `<s>${tl(liste)}</s>` : ""}<b>${tl(son)}</b></span>`;
    $("#set-ekle").disabled = $("#sm-ekle").disabled = n < 2;
    $("#set-ekle").textContent = n < 2 ? "En az 2 parça seç" : `Seti sepete ekle · ${tl(son)}`;
    $("#sm-kutu").innerHTML = sec.map(({ p }) => `<span class="sm-k${p ? " dolu" : ""}">${p ? kirp(p, 1, true) : ""}</span>`).join("");
    $("#sm-yazi").innerHTML = `${n}/3 parça${oran ? ` · <b>%${oran * 100}</b>` : ""}`;
    if (n === 3 && oncekiN < 3 && yeniG) {
      setTimeout(() => {
        const k = gorunur(kutu) || !dar() ? kutu.getBoundingClientRect() : $("#set-mini").getBoundingClientRect();
        konfeti(k.left + k.width / 2, k.top + 20);
        bildir("Kutu tamam! %20 set indirimi kazandın");
      }, gorunur(kutu) ? 1250 : 150);
    }
    oncekiN = n;
  }
  $("#set-sec").addEventListener("click", (e) => {
    const t = e.target.closest("[data-sp]"); if (!t) return;
    const g = t.dataset.g, id = t.dataset.sp;
    if (setSec[g] === id) { setSec[g] = null; setGuncelle(); return; }
    setSec[g] = id; karoDurum();
    ucurKutuya($(".kr", t), () => { if (setSec[g] === id) setGuncelle(g); });
  });
  $("#set-liste").addEventListener("click", (e) => { const x = e.target.closest("[data-sil]"); if (x) { setSec[x.dataset.sil] = null; setGuncelle(); } });
  function setSepete() {
    const dolu = secilenler().filter((x) => x.p).map((x) => x.p);
    if (dolu.length < 2) { bildir("Set için en az 2 parça seç"); return; }
    const oran = dolu.length === 3 ? 0.2 : 0.1, liste = dolu.reduce((t, p) => t + p.f, 0), b = +$("#set-beden").value;
    const kaynak = gorunur($("#set-kutu")) ? $("#sk-ic .kp") : $("#sm-kutu .sm-k.dolu");
    sepeteEkle({ key: "set-" + dolu.map((p) => p.id).join("-"), ad: `Kendi setin`, beden: b, f: Math.round(liste * (1 - oran)), liste, crop: dolu[0], parca: dolu.length, not: dolu.map((p) => p.ad).join(" + "), etk: `%${oran * 100}` }, kaynak);
    bildir(`Set %${oran * 100} indirimle sepette`);
    setTimeout(() => { setSec.ust = setSec.alt = setSec.aks = null; setGuncelle(); sepetAc(); }, 650);
  }
  $("#set-ekle").onclick = setSepete; $("#sm-ekle").onclick = setSepete;
  let secGor = false, alanGor = false;
  const miniGuncelle = () => body.classList.toggle("set-gorunur", secGor && !alanGor);
  new IntersectionObserver((es) => es.forEach((e) => { secGor = e.isIntersecting; miniGuncelle(); }), { rootMargin: "-20% 0px -20% 0px" }).observe($("#set-sec"));
  new IntersectionObserver((es) => es.forEach((e) => { alanGor = e.isIntersecting; miniGuncelle(); }), { threshold: 0.3 }).observe($(".set-alan"));

  // ---------- 4. HEDİYE MODU ----------
  $("#hd-paket").innerHTML = Object.entries(PAKET).map(([k, p]) => `<button data-p="${k}"><i class="sw" data-p="${k}"></i>${p.ad}<small>${p.f ? tl(p.f) : "Ücretsiz"}</small></button>`).join("");
  function hediyeCiz() {
    const h = S.hediye, p = PAKET[h.paket];
    body.classList.toggle("hediye-acik", h.acik);
    $("#hd-anahtar").setAttribute("aria-checked", h.acik); $("#hediye-btn").setAttribute("aria-pressed", h.acik);
    $("#hd-kutu").dataset.p = h.paket;
    $$("#hd-paket button").forEach((b) => b.classList.toggle("on", b.dataset.p === h.paket));
    $("#nk-kime").textContent = `Sevgili ${h.kime.trim() || "minik"},`;
    const m = $("#nk-metin"); m.textContent = h.not.trim() || "Notun burada görünecek. İyi ki doğdun!"; m.classList.toggle("bos", !h.not.trim());
    $("#nk-kimden").textContent = `— ${h.kimden.trim() || "seni sevenler"}`;
    $("#hd-say").textContent = h.not.length;
    $("#fis").classList.toggle("gizli", !h.fatura);
    $("#hd-ozet").innerHTML = `<span class="ufak">Sepete eklenecek</span><div><span>Hediye paketi · ${p.ad}</span><b>${p.f ? tl(p.f) : "Ücretsiz"}</b></div><div><span>Not kartı${h.not.trim() ? "" : " (boş)"}</span><b>Ücretsiz</b></div><div><span>Hediye faturası</span><b>${h.fatura ? "Fiyatsız" : "Yok"}</b></div>${h.acik ? "" : "<em>Hediye modunu açınca bu ekler sepete düşer.</em>"}`;
    sepetCiz();
  }
  function hediyeAc(on) {
    if (S.hediye.acik === on) return hediyeCiz();
    S.hediye.acik = on; hediyeCiz();
    if (on) {
      const k = $("#hd-kutu"); yeniden(k, "zipla");
      const r = k.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) setTimeout(() => konfeti(r.left + r.width / 2, r.top + 10, 70), 250);
      bildir("Hediye modu açık · paket ve not sepete eklenecek");
    } else bildir("Hediye modu kapatıldı");
  }
  $("#hd-anahtar").onclick = () => hediyeAc(!S.hediye.acik);
  $("#hediye-btn").onclick = () => hediyeAc(!S.hediye.acik);
  $("#hd-paket").onclick = (e) => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    S.hediye.paket = b.dataset.p; yeniden($("#hd-kutu"), "zipla");
    S.hediye.acik ? hediyeCiz() : hediyeAc(true);
  };
  ["kime", "not", "kimden"].forEach((k) => $("#hd-" + k).addEventListener("input", (e) => {
    S.hediye[k] = e.target.value;
    if (!S.hediye.acik && e.target.value.trim()) { S.hediye.acik = true; bildir("Not yazdığın için hediye modu açıldı"); }
    hediyeCiz();
  }));
  $("#hd-fatura").onchange = (e) => { S.hediye.fatura = e.target.checked; hediyeCiz(); };
  $("#hd-sepet").onclick = () => { sepetAc(); if (!sepet.length) bildir("Sepetin boş; hediye ekleri ilk üründe görünür"); };

  // ---------- KONFETİ ----------
  const kv = $("#konfeti"), kc = kv.getContext("2d");
  let parca = [], kRaf = 0;
  function kvBoyut() { const d = Math.min(2, devicePixelRatio || 1); kv.width = innerWidth * d; kv.height = innerHeight * d; kc.setTransform(d, 0, 0, d, 0, 0); }
  function konfeti(x, y, n = 150) {
    if (azHareket) return;
    if (!kRaf) kvBoyut();
    const renk = ["#FFC93C", "#FF7A6B", "#7CC4F0", "#8FDDC0", "#2A2340", "#FFFFFF"];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1, v = 5 + Math.random() * 9;
      parca.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.22 + Math.random() * 0.1, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, c: renk[i % renk.length], s: i % 3, om: 1 });
    }
    if (!kRaf) kRaf = requestAnimationFrame(konfetiAdim);
  }
  function konfetiAdim() {
    kc.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parca) {
      p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.vy > 0) p.om -= 0.007;
      kc.save(); kc.translate(p.x, p.y); kc.rotate(p.r); kc.globalAlpha = Math.max(0, p.om); kc.fillStyle = p.c;
      if (p.s === 0) kc.fillRect(-p.w / 2, -p.h / 2 * Math.cos(p.r * 2), p.w, p.h * Math.cos(p.r * 2));
      else if (p.s === 1) { kc.beginPath(); kc.arc(0, 0, p.w / 2, 0, 6.28); kc.fill(); }
      else { kc.beginPath(); kc.moveTo(0, -p.h / 2); kc.lineTo(p.w / 2, p.h / 2); kc.lineTo(-p.w / 2, p.h / 2); kc.closePath(); kc.fill(); }
      kc.restore();
    }
    parca = parca.filter((p) => p.y < innerHeight + 40 && p.om > 0);
    if (parca.length) kRaf = requestAnimationFrame(konfetiAdim); else { kv.width = kv.height = 0; kRaf = 0; }
  }

  // ---------- KULÜP ----------
  $("#kulup-form").addEventListener("submit", (e) => { e.preventDefault(); $("#kulup-eposta").value = ""; yeniden($("#kl-karolar"), "salla"); bildir("Demo: kayıt bu tasarımda gönderilmiyor"); });

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (body.classList.contains("pen-acik")) return penKapat();
    if (body.classList.contains("sepet-acik")) return sepetKapat();
    kapatHizli();
  });
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { cetvelKur(); bdGuncelle(); if (kRaf) kvBoyut(); }, 120); });
  // Kadran görsellerini yalnızca kullanıcı kadrana dokununca önceden yükle (telefonda bellek)
  let onYuklendi = false;
  const onYukle = () => { if (onYuklendi) return; onYuklendi = true; YAS.forEach((y) => { const i = new Image(); i.sizes = KH_S; i.srcset = SET_W(y.img); i.src = KUCUK(y.img); }); };
  ["pointerenter", "pointerdown", "focus"].forEach((t) => svg.addEventListener(t, onYukle, { once: true }));

  // ---------- BAŞLANGIÇ ----------
  kdCiz(); kahramanGuncelle(); izgaraCiz(); bedenSecenek();
  cetvelKur(); bdGuncelle(); setGuncelle(); hediyeCiz();
})();
