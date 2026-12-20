/* ZEMİN · sokak giyim demo · E-Ticaret Lab */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const KOK = document.documentElement;
  const AZ = KOK.classList.contains("az-hareket");
  const TL = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
  const cikis = (t) => 1 - Math.pow(1 - t, 3);
  const girisCikis = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const mod = (n, m) => ((n % m) + m) % m;
  const SVG_ARTI = '<svg class="arti-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><svg class="ok-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';

  /* ---------------- veri ---------------- */
  const R = {
    siyah: ["Siyah", "#161618"], kemik: ["Kemik", "#E8E2D7"], antrasit: ["Antrasit", "#3B3C40"], haki: ["Haki", "#63634B"],
    tas: ["Taş", "#BEB4A5"], lacivert: ["Lacivert", "#1E2436"], kahve: ["Kahve", "#4A2F26"], bej: ["Bej", "#CDB79E"],
    kum: ["Kum", "#CBB396"], gumus: ["Gümüş", "#C6C8CB"], altin: ["Altın", "#C8A35A"], kiremit: ["Kiremit", "#A54C35"],
    bordo: ["Bordo", "#5A2723"], deve: ["Deve tüyü", "#AF8C66"], gri: ["Gri melanj", "#B8BABD"], beyaz: ["Beyaz", "#F4F4F2"],
    desen: ["Desenli", "linear-gradient(135deg,#F1F1F1 0 30%,#3B414A 30% 45%,#F1F1F1 45% 62%,#7F8791 62% 76%,#F1F1F1 76%)"],
  };
  const GIYIM = ["S", "M", "L", "XL"], AYAK = ["38", "39", "40", "41", "42", "43"], STD = ["Standart"];

  const KOMBIN = [
    { id: "k1", ad: "Siyah geniş paça seti", cins: "Kadın", renk: "Siyah", grup: "a", src: "f/k1.webp", ir: 1.5,
      acik: "Kırpık kolsuz bluz, pileli geniş paça pantolon ve kalın topuklu bot. Gündüzden geceye aynı rahatlıkla.",
      parca: [
        { ad: "Kırpık kolsuz bluz", fiyat: 690, renk: [R.siyah, R.kemik, R.haki], beden: GIYIM, yok: "XL", x: 45, y: 31, z: 2.6 },
        { ad: "Pileli geniş paça pantolon", fiyat: 1490, renk: [R.siyah, R.tas, R.lacivert], beden: GIYIM, yok: "S", x: 62, y: 62, z: 1.7 },
        { ad: "Kalın topuklu bot", fiyat: 2290, renk: [R.siyah, R.kahve], beden: AYAK, yok: "43", x: 60, y: 92, z: 3.2 },
        { ad: "Gümüş halka küpe", fiyat: 290, renk: [R.gumus, R.altin], beden: STD, x: 51, y: 13, z: 3.4 },
      ] },
    { id: "k2", ad: "Kahve katman kombini", cins: "Erkek", renk: "Kahve", grup: "b", src: "f/k2.webp", ir: 1.5,
      acik: "Omuza atılan gabardin overshirt, fitilli tişört ve keten şort. Şehirde uzun bir gün için hafif katmanlar.",
      parca: [
        { ad: "Gabardin overshirt", fiyat: 1690, renk: [R.bej, R.haki, R.siyah], beden: GIYIM, yok: "S", x: 34, y: 33, z: 2.4 },
        { ad: "Fitilli basic tişört", fiyat: 590, renk: [R.kahve, R.kemik, R.siyah], beden: GIYIM, x: 46, y: 41, z: 2.4 },
        { ad: "Pileli keten şort", fiyat: 890, renk: [R.bej, R.tas, R.siyah], beden: GIYIM, yok: "XL", x: 51, y: 56, z: 2.6 },
        { ad: "Süet detaylı sneaker", fiyat: 2190, renk: [R.kum, R.siyah], beden: AYAK, yok: "38", x: 41, y: 80, z: 3.2 },
      ] },
    { id: "k3", ad: "Desenli ikili takım", cins: "Kadın", renk: "Desenli", grup: "a", src: "f/k3.webp", ir: 1.404,
      acik: "Yaprak desenli kısa kollu gömlek ve aynı kumaştan geniş paça. Tek başına ya da ayrı ayrı giyilir.",
      parca: [
        { ad: "Desenli kısa kollu gömlek", fiyat: 990, renk: [R.desen, R.siyah], beden: GIYIM, x: 41, y: 30, z: 2.4 },
        { ad: "Desenli geniş paça", fiyat: 1290, renk: [R.desen, R.siyah], beden: GIYIM, yok: "XL", x: 73, y: 79, z: 2 },
        { ad: "Halka bilezik", fiyat: 390, renk: [R.gumus, R.altin], beden: STD, x: 50, y: 61, z: 3.6 },
        { ad: "Bilekten bağlı sandalet", fiyat: 1490, renk: [R.siyah, R.kemik], beden: AYAK, yok: "42", x: 85, y: 94, z: 3.4 },
      ] },
    { id: "k4", ad: "Kiremit kaban kombini", cins: "Erkek", renk: "Kiremit", grup: "b", src: "f/k4.webp", ir: 1.5,
      acik: "Oversize yün kaban, ağır gramaj tişört ve havuç kesim pantolon. Kalın tabanlı botla kışa hazır.",
      parca: [
        { ad: "Oversize yün kaban", fiyat: 4290, renk: [R.kiremit, R.antrasit, R.deve], beden: GIYIM, yok: "S", x: 71, y: 43, z: 1.9 },
        { ad: "Ağır gramaj tişört", fiyat: 690, renk: [R.kemik, R.siyah, R.gri], beden: GIYIM, x: 55, y: 31, z: 2.8 },
        { ad: "Havuç kesim kumaş pantolon", fiyat: 1390, renk: [R.bordo, R.siyah], beden: GIYIM, yok: "XL", x: 41, y: 56, z: 2.2 },
        { ad: "Kalın taban deri bot", fiyat: 2990, renk: [R.siyah], beden: AYAK, x: 57, y: 86, z: 3 },
      ] },
    { id: "k5", ad: "Gri jogger seti", cins: "Kadın", renk: "Gri melanj", grup: "a", src: "f/k5.webp", ir: 1.5,
      acik: "Fitilli kolsuz body, lastik paçalı jogger ve beyaz deri sneaker. Hafta sonunun en çok giyilen üçlüsü.",
      parca: [
        { ad: "Fitilli kolsuz body", fiyat: 590, renk: [R.siyah, R.kemik], beden: GIYIM, x: 62, y: 31, z: 2.6 },
        { ad: "Lastik paçalı jogger", fiyat: 990, renk: [R.gri, R.siyah, R.antrasit], beden: GIYIM, yok: "S", x: 49, y: 58, z: 1.8 },
        { ad: "Beyaz deri sneaker", fiyat: 1990, renk: [R.beyaz], beden: AYAK, yok: "43", x: 55, y: 92, z: 3.2 },
        { ad: "Kalın saç tokası", fiyat: 190, renk: [R.kahve, R.siyah], beden: STD, x: 46, y: 11, z: 3.2 },
      ] },
    { id: "k6", ad: "Gece siyahı takım", cins: "Erkek", renk: "Siyah", grup: "b", src: "f/k6.webp", ir: 1.5,
      acik: "Tek düğmeli blazer ve dar paça kumaş pantolon. İçine bir şey giymeden, ince bir zincirle.",
      parca: [
        { ad: "Tek düğmeli blazer", fiyat: 3490, renk: [R.siyah, R.antrasit], beden: GIYIM, yok: "XL", x: 47, y: 37, z: 2.2 },
        { ad: "Dar paça kumaş pantolon", fiyat: 1590, renk: [R.siyah, R.antrasit], beden: GIYIM, x: 56, y: 72, z: 2 },
        { ad: "Deri loafer", fiyat: 2490, renk: [R.siyah], beden: AYAK, yok: "38", x: 61, y: 93, z: 3.4 },
        { ad: "İnce zincir kolye", fiyat: 490, renk: [R.gumus, R.altin], beden: STD, x: 52, y: 25, z: 3.6 },
      ] },
    { id: "k7", ad: "Kiremit keten takım", cins: "Kadın", renk: "Kiremit", grup: "a", src: "f/k7.webp", ir: 1.5,
      acik: "Kırınkılı kısa gömlek ve bağcıklı geniş pantolon. Nefes alan keten karışımı, yazdan kışa katmanla.",
      parca: [
        { ad: "Kırınkılı kısa gömlek", fiyat: 1190, renk: [R.kiremit, R.kemik, R.siyah], beden: GIYIM, x: 38, y: 31, z: 2.4 },
        { ad: "Bağcıklı geniş pantolon", fiyat: 1390, renk: [R.kiremit, R.kemik], beden: GIYIM, yok: "S", x: 46, y: 63, z: 1.8 },
        { ad: "Halka küpe", fiyat: 290, renk: [R.altin, R.gumus], beden: STD, x: 36, y: 17, z: 3.4 },
        { ad: "Örgü bileklik", fiyat: 250, renk: [R.kiremit, R.siyah], beden: STD, x: 63, y: 24, z: 3.4 },
      ] },
  ];
  KOMBIN.forEach((k, i) => {
    k.i = i;
    k.fiyat = k.parca.reduce((t, p) => t + p.fiyat, 0);
    k.parca.forEach((p, j) => { p.k = k; p.j = j; p.id = k.id + "-" + (j + 1); });
  });
  const N = KOMBIN.length;
  const parcaBul = (id) => { const [k, j] = id.split("-"); const kk = KOMBIN.find((x) => x.id === k); return kk && kk.parca[+j - 1]; };

  /* Fotoğraftan kırpılmış görsel: odak noktası ortada kalacak şekilde arka plan ayarı */
  function kirp(src, ir, fx, fy, z, ea) {
    z = Math.max(z, ea / ir + 0.001);
    const bw = z, bh = z * ir;
    const px = bw > 1 ? sinirla((fx / 100 * bw - 0.5) / (bw - 1), 0, 1) : 0.5;
    const py = bh > ea ? sinirla((fy / 100 * bh - ea / 2) / (bh - ea), 0, 1) : 0.5;
    return `background-image:url(${src});background-size:${(z * 100).toFixed(1)}% auto;background-position:${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%`;
  }
  const parcaKirp = (p, ea = 1, zc = 1) => kirp(p.k.src, p.k.ir, p.x, p.y, p.z * zc, ea);
  const kombinKirp = (k, ea = 1.33, z = 1.1) => kirp(k.src, k.ir, 50, 34, z, ea);
  // küçük kırpımlar (64–120 px) için 640 px'lik f/k/ varyantı yeter; telefonda çözülen görsel belleği düşer
  const kk = (src) => src.replace(/^f\//, "f/k/");
  const parcaKirpK = (p, ea = 1, zc = 1) => kirp(kk(p.k.src), p.k.ir, p.x, p.y, p.z * zc, ea);
  const kombinKirpK = (k, ea = 1.33, z = 1.1) => kirp(kk(k.src), k.ir, 50, 34, z, ea);
  const varsayilanBeden = (p) => { const b = p.beden; const t = b === AYAK ? "40" : b === STD ? "Standart" : "M"; return b.includes(t) && t !== p.yok ? t : b.find((x) => x !== p.yok); };

  /* ---------------- bildirim ---------------- */
  const tost = $("#tost");
  let tostZ = 0;
  function bildir(m) {
    tost.textContent = m;
    tost.classList.add("acik");
    clearTimeout(tostZ);
    tostZ = setTimeout(() => tost.classList.remove("acik"), 2600);
  }
  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-demo]");
    if (d) { e.preventDefault(); bildir(d.dataset.demo); }
  });

  /* görseller: yörünge kartlarının <img>'leri aynı dosyaları zaten hemen istiyor, ayrı ön yükleme gereksiz */

  /* ---------------- karo geçişli görsel (vitrin ve ürün sayfası) ---------------- */
  const ORJ = ["0 0", "100% 0", "0 100%", "100% 100%", "50% 50%", "50% 0", "0 50%"];
  function KaroGorsel(el, kolon, satir) {
    el.classList.add("kd");
    const taban = document.createElement("div"); taban.className = "kd-taban";
    const kat = document.createElement("div"); kat.className = "kd-karolar sifir";
    el.append(taban, kat);
    let karolar = [], suan = null, zaman = 0, W = 0, H = 0, c = kolon, r = satir;
    function kur() {
      kat.innerHTML = "";
      kat.style.gridTemplateColumns = `repeat(${c},1fr)`;
      kat.style.gridTemplateRows = `repeat(${r},1fr)`;
      karolar = [];
      for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
        const t = document.createElement("i");
        t.style.transformOrigin = ORJ[(Math.random() * ORJ.length) | 0];
        kat.appendChild(t); karolar.push({ el: t, x, y });
      }
    }
    function geo(v) {
      const s = Math.max(W, H / v.ir) * (v.z || 1);
      const bw = s, bh = s * v.ir;
      const ox = sinirla(W / 2 - (v.fx / 100) * bw, W - bw, 0);
      const oy = sinirla(H / 2 - (v.fy / 100) * bh, H - bh, 0);
      return { bw, bh, ox, oy };
    }
    function boya(n, v, g, tx = 0, ty = 0) {
      n.style.backgroundImage = `url(${v.src})`;
      n.style.backgroundSize = `${g.bw.toFixed(1)}px ${g.bh.toFixed(1)}px`;
      n.style.backgroundPosition = `${(g.ox - tx).toFixed(1)}px ${(g.oy - ty).toFixed(1)}px`;
    }
    function olc() {
      const b = el.getBoundingClientRect(); W = b.width; H = b.height;
      if (suan && W) boya(taban, suan, geo(suan));
    }
    function goster(v, anim = true) {
      clearTimeout(zaman);
      if (!W) olc();
      if (!anim || AZ || !suan || !W) {
        suan = v; boya(taban, v, geo(v));
        kat.classList.add("sifir"); kat.classList.remove("oynat");
        return;
      }
      if (kat.classList.contains("oynat") && suan) boya(taban, suan, geo(suan));
      const g = geo(v), tw = W / c, th = H / r;
      kat.classList.add("sifir"); kat.classList.remove("oynat");
      karolar.forEach((k) => {
        boya(k.el, v, g, k.x * tw, k.y * th);
        k.el.style.setProperty("--gec", (Math.random() * 0.46).toFixed(3) + "s");
      });
      void kat.offsetWidth;
      kat.classList.remove("sifir"); kat.classList.add("oynat");
      suan = v;
      zaman = setTimeout(() => {
        boya(taban, v, g);
        requestAnimationFrame(() => { kat.classList.add("sifir"); kat.classList.remove("oynat"); });
      }, 1180);
    }
    kur();
    return { goster, olc, get suan() { return suan; } };
  }

  /* ================= BAŞLIK ve MENÜ ================= */
  const bas = $("#bas");
  const mmenu = $("#mmenu"), menuBtn = $("#menu-btn");
  function menuAc(ac) {
    mmenu.classList.toggle("acik", ac);
    mmenu.setAttribute("aria-hidden", String(!ac));
    menuBtn.setAttribute("aria-expanded", String(ac));
    KOK.classList.toggle("kilit", ac || acikKatman() !== null);
    if (ac) $("#mm-kapat").focus(); else menuBtn.focus({ preventScroll: true });
  }
  menuBtn.addEventListener("click", () => menuAc(true));
  $("#mm-kapat").addEventListener("click", () => menuAc(false));

  /* ================= GEÇİŞ SAHNESİ: giriş + karo perdesi + yörünge ================= */
  const gecis = $("#gecis"), giris = $("#giris"), karoEl = $("#karo"), bosluk = $("#gecis-bosluk"), kolEl = $("#koleksiyon");
  const gMedya = $("#g-medya"), gMetin = $("#g-metin");
  let gecisUst = 0, D = 1, karolar = [];
  let hedefP = 0, p = 0, pDongu = false, sonPT = 0, oncekiP = 0;

  function karoKur() {
    const W = innerWidth, H = giris.offsetHeight || innerHeight;
    const c = W < 600 ? 5 : W < 1000 ? 7 : 10;
    const kenar = W / c;
    const r = Math.ceil(H / kenar);
    karoEl.style.gridTemplateColumns = `repeat(${c},1fr)`;
    karoEl.style.gridTemplateRows = `repeat(${r},1fr)`;
    karoEl.innerHTML = "";
    karolar = [];
    for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
      const t = document.createElement("i");
      const koyu = Math.random() < 0.14;
      if (koyu) t.className = "koyu";
      t.style.transformOrigin = ORJ[(Math.random() * 5) | 0];
      karoEl.appendChild(t);
      // 1. evre: perde kapanır (giriş kaybolur), 2. evre: perde açılır (koleksiyon görünür)
      const a1 = 0.03 + Math.random() * 0.24;
      const a2 = 0.35 + Math.random() * 0.29;
      karolar.push({ el: t, a1, a2, s: -1, koyu, kd: koyu });
    }
  }
  function gecisOlc() {
    gecisUst = gecis.getBoundingClientRect().top + scrollY;
    D = Math.max(1, bosluk.offsetHeight);
  }

  function gecisCiz(dt) {
    const hiz = (p - oncekiP) / Math.max(dt, 0.001);
    oncekiP = p;
    // karolar
    const aktif = p > 0.004 && p < 0.996;
    karoEl.classList.toggle("aktif", aktif);
    if (aktif) {
      for (const k of karolar) {
        let e1 = cikis(sinirla((p - k.a1) / 0.14, 0, 1));
        let e2 = cikis(sinirla((p - k.a2) / 0.15, 0, 1));
        if (e1 > 0.86) e1 = 1;
        if (e2 < 0.08) e2 = 0;
        // koyu karolar biraz önce açılır, perdeye ritim katar
        if (k.koyu) { const kd = p < k.a1 + 0.12; if (kd !== k.kd) { k.kd = kd; k.el.classList.toggle("koyu", kd); } }
        let s = e1 * (1 - e2);
        s = Math.round(s * 1000) / 1000;
        if (s !== k.s) { k.s = s; k.el.style.transform = s >= 1 ? "none" : `scale(${s})`; }
      }
    }
    // giriş katmanı
    const gizle = p >= 0.35;
    // giriş (opak) görünürken altındaki koleksiyon zaten tamamen örtülü: boyanmasın diye opaklığı 0
    // (WebKit'te duman/gren her karede bulanık kartları da yeniden boyatıyordu); erişilebilirlik ağacında kalır
    if (giris.style.visibility !== (gizle ? "hidden" : "visible")) { giris.style.visibility = gizle ? "hidden" : "visible"; giris.classList.toggle("uyu", gizle); kolEl.style.opacity = gizle ? "" : "0"; }
    if (!gizle) {
      const q = p / 0.35;
      gMedya.style.transform = `scale(${(1 + q * 0.16).toFixed(4)}) translate3d(${(fare.x * -10).toFixed(2)}px,${(fare.y * -8).toFixed(2)}px,0)`;
      const bul = Math.min(Math.abs(hiz) * 9, 7);
      gMetin.style.transform = `translateY(calc(-50% - ${(q * 140).toFixed(1)}px)) scaleY(${(1 + Math.min(Math.abs(hiz) * 0.25, 0.12)).toFixed(3)})`;
      gMetin.style.opacity = String(sinirla(1 - q * 1.5, 0, 1).toFixed(3));
      gMetin.style.filter = bul > 0.3 ? `blur(${bul.toFixed(2)}px)` : "";
    }
    // başlık rengi
    const koyu = p < 0.22;
    bas.classList.toggle("koyu-uzeri", koyu);
    bas.classList.toggle("dolu", !koyu);
    // yörünge girişi: perde açılırken kombinler yerine döner
    const q2 = sinirla((p - 0.35) / 0.5, 0, 1);
    const g = (1 - cikis(q2)) * 2.6;
    if (Math.abs(g - ORB.giris) > 0.0005) { ORB.giris = g; orbBaslat(); }
    duman.durum(!gizle);
  }

  function pAdim(t) {
    const dt = Math.min(0.05, (t - sonPT) / 1000 || 0.016);
    sonPT = t;
    const k = 1 - Math.pow(1 - 0.17, dt * 60);
    p += (hedefP - p) * k;
    if (Math.abs(hedefP - p) < 0.0004) p = hedefP;
    gecisCiz(dt);
    if (p !== hedefP) requestAnimationFrame(pAdim);
    else { pDongu = false; gecisCiz(1); }
  }
  function kaydirmaOku() {
    if (AZ) {
      const koyu = scrollY < giris.offsetHeight - 70;
      bas.classList.toggle("koyu-uzeri", koyu);
      bas.classList.toggle("dolu", !koyu);
      duman.durum(scrollY < giris.offsetHeight);
      return;
    }
    hedefP = sinirla((scrollY - gecisUst) / D, 0, 1);
    if (!pDongu && hedefP !== p) { pDongu = true; sonPT = performance.now(); requestAnimationFrame(pAdim); }
  }
  addEventListener("scroll", kaydirmaOku, { passive: true });

  /* fare ile hafif derinlik (yalnızca masaüstü) */
  const fare = { x: 0, y: 0, hx: 0, hy: 0, calis: false };
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !AZ) {
    giris.addEventListener("pointermove", (e) => {
      fare.hx = e.clientX / innerWidth - 0.5; fare.hy = e.clientY / innerHeight - 0.5;
      if (!fare.calis) { fare.calis = true; requestAnimationFrame(fareAdim); }
    });
  }
  function fareAdim() {
    fare.x += (fare.hx - fare.x) * 0.08; fare.y += (fare.hy - fare.y) * 0.08;
    if (p < 0.35) {
      const q = p / 0.35;
      gMedya.style.transform = `scale(${(1 + q * 0.16).toFixed(4)}) translate3d(${(fare.x * -10).toFixed(2)}px,${(fare.y * -8).toFixed(2)}px,0)`;
    }
    if (Math.abs(fare.hx - fare.x) + Math.abs(fare.hy - fare.y) > 0.001) requestAnimationFrame(fareAdim);
    else fare.calis = false;
  }

  /* yumuşak kaydırma (giriş perdesi kaydırmayla oynar) */
  let kaydirAnim = 0;
  function kaydirGit(y, sure) {
    cancelAnimationFrame(kaydirAnim);
    const bas0 = scrollY, fark = y - bas0;
    if (AZ || Math.abs(fark) < 2) { scrollTo(0, y); return; }
    sure = sure || sinirla(Math.abs(fark) * 0.6, 650, 1500);
    const t0 = performance.now();
    const adim = (t) => {
      const q = sinirla((t - t0) / sure, 0, 1);
      scrollTo(0, bas0 + fark * girisCikis(q));
      if (q < 1) kaydirAnim = requestAnimationFrame(adim);
    };
    kaydirAnim = requestAnimationFrame(adim);
  }
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, (e) => {
    if (ev === "keydown" && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) return;
    cancelAnimationFrame(kaydirAnim);
  }, { passive: true }));
  const koleksiyonY = () => (AZ ? $("#koleksiyon").getBoundingClientRect().top + scrollY : gecisUst + D);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-demo")) return;
    const id = a.getAttribute("href").slice(1);
    let y = null;
    if (id === "koleksiyon") y = koleksiyonY();
    else if (id === "ust" || id === "") y = 0;
    else { const h = document.getElementById(id); if (h) y = h.getBoundingClientRect().top + scrollY - (id === "alt" ? 0 : 0); }
    if (y === null) return;
    e.preventDefault();
    if (mmenu.classList.contains("acik")) menuAc(false);
    kaydirGit(y, a.id === "kesfet" ? 2000 : 0);
    if (a.dataset.git !== undefined) setTimeout(() => git(+a.dataset.git), 400);
  });

  /* ---------------- duman (canvas) ---------------- */
  const duman = (() => {
    const cv = $("#duman"), ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, pufler = [], spr = [], calis = false, son = 0, istek = false;
    function rastgele(seed) {
      return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    function sprite(seed) {
      // alan bükmeli (domain warp) gürültü: kıvrımlı, kat kat duman dokusu
      const S = 160, G = 32, c = document.createElement("canvas"); c.width = c.height = S;
      const g = c.getContext("2d"), r = rastgele(seed);
      const L = new Float32Array(G * G); for (let i = 0; i < L.length; i++) L[i] = r();
      const n2 = (x, y) => {
        const ix = Math.floor(x), iy = Math.floor(y);
        let tx = x - ix, ty = y - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        const x0 = ((ix % G) + G) % G, y0 = ((iy % G) + G) % G, x1 = (x0 + 1) % G, y1 = (y0 + 1) % G;
        const a = L[y0 * G + x0], b = L[y0 * G + x1], cc = L[y1 * G + x0], dd = L[y1 * G + x1];
        const u = a + (b - a) * tx, v = cc + (dd - cc) * tx;
        return u + (v - u) * ty;
      };
      const fbm = (x, y) => { let v = 0, a = 0.5, f = 1; for (let o = 0; o < 4; o++) { v += a * n2(x * f, y * f); f *= 2.03; a *= 0.5; } return v / 0.9375; };
      const im = g.createImageData(S, S), d = im.data;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const u = (x / S) * 3.2, w = (y / S) * 3.2;
        const qx = fbm(u + 1.7, w + 9.2), qy = fbm(u + 8.3, w + 2.8);
        const v = fbm(u + 2.4 * qx, w + 2.4 * qy);
        const dx = x / S - 0.5, dy = y / S - 0.5, rr = Math.sqrt(dx * dx + dy * dy) * 2;
        const f0 = sinirla((1 - rr) / 0.85, 0, 1), f = f0 * f0 * (3 - 2 * f0);
        const t = sinirla((v - 0.4) / 0.36, 0, 1), al = t * t * (3 - 2 * t) * f;
        const isik = 205 + 40 * t;
        const k = (y * S + x) * 4;
        d[k] = isik; d[k + 1] = isik; d[k + 2] = isik + 6; d[k + 3] = Math.min(255, al * 255);
      }
      g.putImageData(im, 0, 0);
      return c;
    }
    // duman 160 px'lik yumuşak dokudan büyütülüyor: CSS piksel çözünürlüğü (dpr en çok 1) aynı görüntüyü verir,
    // eski dpr 2 sınırına göre doldurma maliyeti ve bellek 4 kat düşer (tablet/iPhone takılması)
    function boyut() {
      const b = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 1);
      if (Math.abs(b.width - W) < 1 && Math.abs(b.height - H) < 1 && cv.width) return;
      W = b.width; H = b.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    function yeni(p, ilk) {
      p.x = Math.random() * 1.3 - 0.15;
      p.y = 0.5 + Math.random() * 0.6;
      p.s = 0.42 + Math.random() * 0.6;
      p.r = Math.random() * 6.283; p.vr = (Math.random() - 0.5) * 0.05;
      p.vx = (0.008 + Math.random() * 0.018) * (Math.random() < 0.5 ? -1 : 1);
      p.vy = -(0.008 + Math.random() * 0.014);
      p.vr = (Math.random() - 0.5) * 0.09;
      p.a = 0.26 + Math.random() * 0.28;
      p.omur = 16 + Math.random() * 14; p.yas = ilk ? Math.random() * p.omur : 0;
      p.sp = spr[(Math.random() * spr.length) | 0];
      return p;
    }
    function kur() {
      if (!spr.length) spr = [sprite(11), sprite(29), sprite(47)];
      boyut();
      const n = W < 700 ? 9 : 16;
      pufler = Array.from({ length: n }, () => yeni({}, true));
    }
    function ciz(dt) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      const B = Math.max(W, H * 0.9);
      for (const p of pufler) {
        p.yas += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        if (p.yas > p.omur) yeni(p, false);
        const hayat = Math.sin(Math.PI * sinirla(p.yas / p.omur, 0, 1));
        const sz = B * p.s * (0.9 + 0.25 * (p.yas / p.omur));
        ctx.globalAlpha = p.a * hayat * sinirla((p.y - 0.12) / 0.55, 0.2, 1);
        const c = Math.cos(p.r) * dpr, s = Math.sin(p.r) * dpr;
        ctx.setTransform(c, s, -s, c, p.x * W * dpr, p.y * H * dpr);
        ctx.drawImage(p.sp, -sz / 2, -sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }
    // duman yavaş süzülüyor (karede 1 px'ten az): saniyede ~30 çizim yeterli, işin yarısı kalkar
    function adim(t) {
      if (!calis) { istek = false; return; }
      if (t - son >= 30) { const dt = Math.min(0.05, (t - son) / 1000 || 0.016); son = t; ciz(dt); }
      requestAnimationFrame(adim);
    }
    let gorunur = true, sekme = !document.hidden, ekranda = true;
    document.addEventListener("visibilitychange", () => { sekme = !document.hidden; durum(gorunur); });
    // giriş ekran dışındayken (ör. ana sayfadaki önizleme çerçevesi kaydırılınca) duman ve gren uyusun
    new IntersectionObserver((e) => { ekranda = e[0].isIntersecting; $("#giris").classList.toggle("disarida", !ekranda); durum(gorunur); }).observe($("#giris"));
    function durum(g) {
      gorunur = g;
      const olmali = g && sekme && ekranda && !AZ && spr.length;
      if (olmali && !calis) { calis = true; son = performance.now(); if (!istek) { istek = true; requestAnimationFrame(adim); } }
      else if (!olmali) calis = false;
    }
    function baslat() {
      kur();
      if (AZ) { for (let i = 0; i < 40; i++) pufler.forEach((p) => { p.yas += 0.3; }); ciz(0.016); }
      durum(gorunur);
    }
    return { baslat, boyut: () => { if (spr.length) { boyut(); } }, durum };
  })();

  /* film greni */
  (() => {
    // CPU tuvali + toBlob: açılışta GPU'dan geri okuma beklemesi (uzun görev) olmasın
    const c = document.createElement("canvas"); c.width = c.height = 160;
    const g = c.getContext("2d", { willReadFrequently: true }), im = g.createImageData(160, 160), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 18 + Math.random() * 26; }
    g.putImageData(im, 0, 0);
    const koy = (u) => ($(".gren").style.backgroundImage = `url(${u})`);
    if (c.toBlob) c.toBlob((bl) => koy(bl ? URL.createObjectURL(bl) : c.toDataURL())); else koy(c.toDataURL());
  })();

  /* ================= YÖRÜNGE GALERİ ================= */
  const yorunge = $("#yorunge"), iz = $("#y-iz"), kBas = $("#k-bas");
  const kAd = $("#k-ad"), kFiyat = $("#k-fiyat"), ray = $("#ray"), sayac = $("#sayac");
  const ORB = { pos: 0, hiz: 0, hedef: 0, surukle: false, calis: false, giris: AZ ? 0 : 2.6, girisOnce: 0, son: 0 };
  let kw = 300, S = 300, aktif = -1, bilgiAktif = -1;

  function noktaYeri(k, x, y) {
    // kart 2:3; görsel daha genişse yanlardan, daha uzunsa üstten-alttan kırpılır (object-position 50% 30%)
    let cx = x / 100, cy = y / 100;
    if (k.ir < 1.5) { const s = 1.5 / k.ir; cx = cx * s - (s - 1) * 0.5; }
    else if (k.ir > 1.5) { const s = k.ir / 1.5; cy = cy * s - (s - 1) * 0.3; }
    return [cx * 100, cy * 100];
  }
  // kart genişliği × dpr 740 px'i aşmıyorsa (telefonlar, 1x masaüstü) 640 px'lik varyant yeter
  const kartSrc = (() => { const b = yorunge.getBoundingClientRect(), mob = b.width < 640; const w = Math.min((b.height * (mob ? 0.84 : 0.9)) / 1.5, mob ? b.width * 0.54 : 410); return w * (devicePixelRatio || 1) <= 740 ? kk : (x) => x; })();
  const kartlar = KOMBIN.map((k, i) => {
    const f = document.createElement("figure");
    f.className = "kart"; f.dataset.i = i;
    const noktalar = k.parca.map((pc, j) => {
      const [x, y] = noktaYeri(k, pc.x, pc.y);
      return `<button class="nokta" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--n:${j}" data-p="${pc.id}" aria-label="${j + 1}. parça: ${pc.ad}" tabindex="-1"><b>${j + 1}</b></button>`;
    }).join("");
    f.innerHTML = `<div class="kart-ic"><img src="${kartSrc(k.src)}" decoding="async" alt="${k.ad} kombini, ${k.cins.toLocaleLowerCase("tr")} model" draggable="false"><div class="parilti"></div><div class="sis"></div></div>${noktalar}`;
    iz.appendChild(f);
    return { el: f, sis: f.querySelector(".sis"), nk: $$(".nokta", f), son: "" };
  });
  sayac.innerHTML = KOMBIN.map((k, i) => `<button role="tab" aria-label="${i + 1}. kombin: ${k.ad}" data-i="${i}"><i></i></button>`).join("");

  function orbOlc() {
    const b = yorunge.getBoundingClientRect();
    const mob = b.width < 640;
    kw = Math.min((b.height * (mob ? 0.84 : 0.9)) / 1.5, mob ? b.width * 0.54 : 410);
    S = mob ? kw * 0.8 : kw * 1.06;
    yorunge.style.setProperty("--kw", kw.toFixed(1) + "px");
    kartlar.forEach((k) => k.el.style.setProperty("--kw", kw.toFixed(1) + "px"));
  }

  function orbCiz(pos, v) {
    const av = Math.abs(v);
    const ek = Math.min(av * 1.5, 10);
    const ger = 1 + Math.min(av * 0.05, 0.3);
    for (let i = 0; i < N; i++) {
      const k = kartlar[i];
      let d = i - pos; d -= N * Math.round(d / N);
      const ad = Math.abs(d);
      const x = Math.sign(d) * S * (ad - 0.11 * ad * ad);
      const s = 1 / (1 + 0.56 * ad);
      const y = ad * kw * 0.02;
      const op = sinirla(1 - ad * 0.17, 0, 1) * sinirla((3.55 - ad) / 0.55, 0, 1);
      const bl = Math.min(ad, 3.2) * 2.1 + ek * (0.7 + Math.min(ad, 1) * 0.3);
      const tr = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(s * ger).toFixed(4)},${s.toFixed(4)})`;
      const f = bl > 0.25 ? `blur(${bl.toFixed(2)}px)` : "none";
      const st = tr + f + op.toFixed(3);
      if (st !== k.son) {
        k.son = st;
        k.el.style.transform = tr;
        k.el.style.filter = f;
        k.el.style.opacity = op.toFixed(3);
        k.el.style.zIndex = String(100 - Math.round(ad * 10));
        k.el.style.visibility = op < 0.01 ? "hidden" : "visible";
        k.sis.style.opacity = Math.min(ad * 0.2, 0.55).toFixed(3);
      }
    }
    const kb = Math.min(av * 0.9, 6);
    kBas.style.filter = kb > 0.3 ? `blur(${kb.toFixed(2)}px)` : "";
  }

  function orbAdim(t) {
    const dt = Math.min(0.04, (t - ORB.son) / 1000 || 0.016);
    ORB.son = t;
    if (!ORB.surukle && AZ) { ORB.pos = ORB.hedef; ORB.hiz = 0; }
    else if (!ORB.surukle) {
      const K = 175, C = 2 * Math.sqrt(K) * 0.72;
      const a = K * (ORB.hedef - ORB.pos) - C * ORB.hiz;
      ORB.hiz += a * dt; ORB.pos += ORB.hiz * dt;
    }
    const gHiz = (ORB.giris - ORB.girisOnce) / dt;
    ORB.girisOnce = ORB.giris;
    orbCiz(ORB.pos + ORB.giris, ORB.hiz + gHiz * 0.8);
    const durdu = !ORB.surukle && Math.abs(ORB.hedef - ORB.pos) < 0.0015 && Math.abs(ORB.hiz) < 0.02 && Math.abs(gHiz) < 0.01;
    if (durdu) {
      ORB.pos = ORB.hedef; ORB.hiz = 0;
      orbCiz(ORB.pos + ORB.giris, 0);
      ORB.calis = false; yorunge.classList.remove("hareket");
      if (ORB.giris < 0.001) yerlesti();
      return;
    }
    requestAnimationFrame(orbAdim);
  }
  function orbBaslat() {
    if (ORB.calis) return;
    ORB.calis = true; ORB.son = performance.now(); yorunge.classList.add("hareket");
    kartlar.forEach((k) => { k.el.classList.remove("on"); k.nk.forEach((n) => (n.tabIndex = -1)); });
    requestAnimationFrame(orbAdim);
  }
  function yerlesti() {
    const i = mod(Math.round(ORB.hedef), N);
    kartlar.forEach((k, j) => {
      const on = j === i;
      k.el.classList.toggle("on", on);
      k.nk.forEach((n) => (n.tabIndex = on ? 0 : -1));
    });
  }

  function bilgi(i, ilk) {
    if (i === bilgiAktif) return;
    bilgiAktif = i;
    const k = KOMBIN[i];
    kAd.textContent = k.ad;
    kFiyat.textContent = TL(k.fiyat);
    kFiyat.setAttribute("aria-label", `${k.ad} kombinini incele, ${TL(k.fiyat)}`);
    if (!ilk && !AZ) [kAd, kFiyat].forEach((e) => { e.classList.remove("yaz-gel"); void e.offsetWidth; e.classList.add("yaz-gel"); });
    $("#k-say").textContent = k.parca.length;
    ray.innerHTML = k.parca.map((pc, j) => `
      <article class="parca${ilk ? "" : " gel"}" style="--n:${j}" data-p="${pc.id}" tabindex="0" aria-label="${pc.ad}, ${TL(pc.fiyat)}">
        <div class="p-gorsel" style="${parcaKirpK(pc)}"><span class="p-no">${j + 1}</span></div>
        <div class="p-bilgi"><h4>${pc.ad}</h4><p>${TL(pc.fiyat)}</p></div>
        <button class="arti" data-ekle="${pc.id}" aria-label="${pc.ad} sepete ekle">${SVG_ARTI}</button>
      </article>`).join("");
    ray.scrollLeft = 0;
    $$("button", sayac).forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", String(j === i)); });
  }
  function git(i) {
    let fark = i - mod(Math.round(ORB.hedef), N);
    fark -= N * Math.round(fark / N);
    ORB.hedef = Math.round(ORB.hedef) + fark;
    aktif = i; bilgi(i);
    orbBaslat();
  }
  const ileri = () => git(mod(Math.round(ORB.hedef) + 1, N));
  const geri = () => git(mod(Math.round(ORB.hedef) - 1, N));
  $("#y-ileri").addEventListener("click", ileri);
  $("#y-geri").addEventListener("click", geri);
  sayac.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) git(+b.dataset.i); });
  kFiyat.addEventListener("click", () => urunAc(mod(Math.round(ORB.hedef), N)));
  yorunge.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); ileri(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); geri(); }
    else if ((e.key === "Enter" || e.key === " ") && e.target === yorunge) { e.preventDefault(); urunAc(mod(Math.round(ORB.hedef), N)); }
  });
  iz.addEventListener("click", (e) => {
    const n = e.target.closest(".nokta");
    if (n) { e.stopPropagation(); pencereAc(n.dataset.p, n); }
  });

  /* sürükleme / kaydırma */
  let ptr = null;
  yorunge.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".nokta,.y-ok")) return;
    ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t: performance.now(), pos0: ORB.pos, yon: null, v: 0, kart: e.target.closest(".kart") };
  });
  addEventListener("pointermove", (e) => {
    if (!ptr || e.pointerId !== ptr.id) return;
    const dx = e.clientX - ptr.x0, dy = e.clientY - ptr.y0;
    if (ptr.yon === null) {
      if (Math.hypot(dx, dy) < 7) return;
      ptr.yon = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (ptr.yon === "y") { ptr = null; return; }
      ORB.surukle = true;
      try { yorunge.setPointerCapture(e.pointerId); } catch (_) {}
      yorunge.classList.add("tutuldu");
      orbBaslat();
    }
    const now = performance.now(), dtt = Math.max(8, now - ptr.t) / 1000;
    const yeni = ptr.pos0 - dx / (S * 0.95);
    const anlik = (yeni - ORB.pos) / dtt;
    ptr.v = ptr.v * 0.55 + anlik * 0.45;
    ORB.pos = yeni; ORB.hiz = ptr.v; ptr.t = now;
    bilgi(mod(Math.round(ORB.pos), N));
  });
  function birak(e) {
    if (!ptr || e.pointerId !== ptr.id) return;
    if (ptr.yon === "x") {
      const sonHiz = performance.now() - ptr.t > 90 ? 0 : ptr.v;
      const h = Math.round(ORB.pos + sinirla(sonHiz * 0.12, -2, 2));
      ORB.surukle = false; ORB.hedef = h; ORB.hiz = sonHiz;
      yorunge.classList.remove("tutuldu");
      aktif = mod(h, N); bilgi(aktif);
      orbBaslat();
    } else if (e.type === "pointerup" && ptr.kart) {
      const i = +ptr.kart.dataset.i;
      if (i === mod(Math.round(ORB.hedef), N)) urunAc(i); else git(i);
    }
    ptr = null;
  }
  addEventListener("pointerup", birak);
  addEventListener("pointercancel", (e) => {
    if (ptr && ptr.yon === "x") { birak(e); return; }
    ptr = null;
  });

  /* görünürken ok tuşları */
  let orbGorunur = false;
  new IntersectionObserver((g) => { orbGorunur = g[0].isIntersecting && g[0].intersectionRatio > 0.35; }, { threshold: [0, 0.35, 0.6] }).observe(yorunge);

  /* parça rayı */
  function sepetDugme(b, id) {
    const pc = parcaBul(id);
    sepeteEkle(pc, pc.renk[0][0], varsayilanBeden(pc));
    b.classList.add("tamam");
    setTimeout(() => b.classList.remove("tamam"), 1400);
    bildir(`${pc.ad} sepete eklendi`);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ekle]");
    if (b) { e.stopPropagation(); sepetDugme(b, b.dataset.ekle); return; }
    const kart = e.target.closest(".parca[data-p], .urun-kart[data-p]");
    if (kart) pencereAc(kart.dataset.p, kart);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".parca[data-p], .urun-kart[data-p]")) { e.preventDefault(); pencereAc(e.target.dataset.p, e.target); }
  });

  /* ================= ÖNE ÇIKANLAR ================= */
  const VITRIN = [1, 0, 3, 6];
  const vitrin = $("#vitrin"), vSerit = $("#v-serit");
  const vKd = KaroGorsel($("#vitrin-kd"), innerWidth < 640 ? 5 : 6, innerWidth < 640 ? 6 : 7);
  let vi = 0, vZaman = 0, vGorunur = false;
  const SURE = 4800;
  vSerit.innerHTML = VITRIN.map(() => "<span><i></i></span>").join("");
  vSerit.style.setProperty("--sure", SURE + "ms");
  function vitrinGoster(i, anim) {
    vi = mod(i, VITRIN.length);
    const k = KOMBIN[VITRIN[vi]];
    vKd.goster({ src: k.src, ir: k.ir, fx: 50, fy: 30, z: 1 }, anim);
    $("#v-etiket").textContent = `Kombin ${vi + 1} / ${VITRIN.length}`;
    $("#v-ad").textContent = k.ad;
    $("#v-fiyat").textContent = TL(k.fiyat);
    $("#vitrin-kd").setAttribute("aria-label", k.ad + " kombini");
    $$("span", vSerit).forEach((s, j) => { s.classList.toggle("dolu", j < vi); s.classList.remove("akiyor"); });
    void vSerit.offsetWidth;
    if (!AZ && vGorunur) vSerit.children[vi].classList.add("akiyor");
    vPlanla();
  }
  function vPlanla() {
    clearTimeout(vZaman);
    if (AZ || !vGorunur || document.hidden || acikKatman()) return;
    vZaman = setTimeout(() => vitrinGoster(vi + 1, true), SURE);
  }
  new IntersectionObserver((g) => {
    const once = vGorunur;
    vGorunur = g[0].isIntersecting;
    if (vGorunur && !once) vitrinGoster(vi, false);
    if (!vGorunur) { clearTimeout(vZaman); $$("span", vSerit).forEach((s) => s.classList.remove("akiyor")); }
  }, { threshold: 0.3 }).observe(vitrin);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && vGorunur) vitrinGoster(vi, false); else clearTimeout(vZaman); });
  $("#v-ileri").addEventListener("click", (e) => { e.stopPropagation(); vitrinGoster(vi + 1, true); });
  $("#v-geri").addEventListener("click", (e) => { e.stopPropagation(); vitrinGoster(vi - 1, true); });
  $("#v-incele").addEventListener("click", (e) => { e.stopPropagation(); urunAc(VITRIN[vi]); });
  vitrin.addEventListener("click", () => urunAc(VITRIN[vi]));

  const URUNLER = ["k4-1", "k1-2", "k2-4", "k7-1"];
  const ETIKET = { "k4-1": "Yeni", "k2-4": "Çok satan" };
  $("#urunler").innerHTML = URUNLER.map((id) => {
    const pc = parcaBul(id);
    return `<article class="urun-kart" data-p="${id}" tabindex="0" aria-label="${pc.ad}, ${TL(pc.fiyat)}">
      <div class="uk-gorsel"><i style="${parcaKirp(pc, 1.25, 0.85)}"></i>${ETIKET[id] ? `<span class="uk-etiket">${ETIKET[id]}</span>` : ""}<button class="uk-arti" data-ekle="${id}" aria-label="${pc.ad} sepete ekle">${SVG_ARTI}</button></div>
      <div class="uk-alt"><div><h3>${pc.ad}</h3><div class="uk-renk">${pc.renk.map((r) => `<i style="background:${r[1]}" title="${r[0]}"></i>`).join("")}</div></div><p>${TL(pc.fiyat)}</p></div>
    </article>`;
  }).join("");

  /* ================= KATEGORİLER ================= */
  const KAT = [["Üst giyim", 48, "k2-2"], ["Alt giyim", 36, "k1-2"], ["Dış giyim", 22, "k4-1"], ["Ayakkabı", 18, "k2-4"], ["Aksesuar", 31, "k3-3"]];
  $("#kt-liste").innerHTML = KAT.map(([ad, n, id]) => {
    const pc = parcaBul(id);
    return `<li><a href="#one-cikan"><span class="kt-ad">${ad}</span><span class="kt-say">${n} ürün</span><span class="kt-gorsel" style="${parcaKirpK(pc, 1.333)}" aria-hidden="true"></span></a></li>`;
  }).join("");

  /* ================= KATMAN YÖNETİMİ ================= */
  const perde = $("#perde");
  const pencere = $("#pencere"), urun = $("#urun"), sepetEl = $("#sepet");
  const yigin = [];
  function acikKatman() { return yigin.length ? yigin[yigin.length - 1] : null; }
  function katmanAc(el, odak, donus) {
    if (yigin.some((y) => y.el === el)) return;
    yigin.push({ el, donus: donus || document.activeElement });
    el.classList.add("acik"); el.setAttribute("aria-hidden", "false");
    if (el !== urun) perde.classList.add("acik");
    KOK.classList.add("kilit");
    clearTimeout(vZaman);
    setTimeout(() => (odak || el).focus({ preventScroll: true }), 60);
  }
  function katmanKapat(el) {
    const i = yigin.findIndex((y) => y.el === el);
    if (i < 0) return;
    const [y] = yigin.splice(i, 1);
    el.classList.remove("acik"); el.setAttribute("aria-hidden", "true");
    if (!yigin.some((k) => k.el !== urun)) perde.classList.remove("acik");
    if (!yigin.length && !mmenu.classList.contains("acik")) KOK.classList.remove("kilit");
    if (y.donus && y.donus.focus && document.contains(y.donus)) y.donus.focus({ preventScroll: true });
    if (!yigin.length) vPlanla();
  }
  perde.addEventListener("click", () => { const k = acikKatman(); if (k && k.el !== urun) katmanKapat(k.el); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (mmenu.classList.contains("acik")) { menuAc(false); return; }
      const k = acikKatman(); if (k) katmanKapat(k.el);
      return;
    }
    if (e.key === "Tab") {
      const k = acikKatman();
      const kap = k ? k.el : mmenu.classList.contains("acik") ? mmenu : null;
      if (!kap) return;
      const od = $$('button:not([disabled]),a[href],input,summary,[tabindex="0"]', kap).filter((x) => x.offsetParent !== null);
      if (!od.length) return;
      const ilk = od[0], son = od[od.length - 1];
      if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
      else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
      else if (!kap.contains(document.activeElement)) { e.preventDefault(); ilk.focus(); }
      return;
    }
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !acikKatman() && orbGorunur && (AZ || p > 0.5) && !e.target.closest("input,textarea,.yorunge,.ray")) {
      e.preventDefault();
      e.key === "ArrowRight" ? ileri() : geri();
    }
  });

  /* ---------------- parça penceresi ---------------- */
  const P = { pc: null, renk: 0, beden: null };
  function pencereAc(id, donus) {
    const pc = parcaBul(id); if (!pc) return;
    P.pc = pc; P.renk = 0; P.beden = varsayilanBeden(pc);
    $("#p-gorsel").setAttribute("style", parcaKirp(pc, 1, 1.15));
    $("#p-ad").textContent = pc.ad;
    $("#p-fiyat").textContent = TL(pc.fiyat);
    $("#p-renkler").innerHTML = pc.renk.map((r, i) => `<button role="radio" aria-label="${r[0]}" aria-checked="${i === 0}" class="${i === 0 ? "on" : ""}" data-r="${i}"><i style="background:${r[1]}"></i></button>`).join("");
    $("#p-bedenler").innerHTML = pc.beden.map((b) => `<button role="radio" aria-checked="${b === P.beden}" class="${b === P.beden ? "on" : ""}" data-b="${b}" ${b === pc.yok ? 'disabled aria-label="' + b + ', tükendi"' : ""}>${b}</button>`).join("");
    $("#p-renk-ad").textContent = pc.renk[0][0];
    $("#p-beden-ad").textContent = P.beden;
    $("#p-ekle").classList.remove("tamam");
    pencere.style.transform = "";
    katmanAc(pencere, $("#p-kapat"), donus);
  }
  $("#p-renkler").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    P.renk = +b.dataset.r;
    $$("button", $("#p-renkler")).forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(on)); });
    $("#p-renk-ad").textContent = P.pc.renk[P.renk][0];
  });
  $("#p-bedenler").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    P.beden = b.dataset.b;
    $$("button", $("#p-bedenler")).forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(on)); });
    $("#p-beden-ad").textContent = P.beden;
  });
  let pEkleZ = 0;
  $("#p-ekle").addEventListener("click", () => {
    const b = $("#p-ekle");
    sepeteEkle(P.pc, P.pc.renk[P.renk][0], P.beden);
    b.classList.add("tamam");
    clearTimeout(pEkleZ);
    pEkleZ = setTimeout(() => b.classList.remove("tamam"), 1800);
  });
  $("#p-kapat").addEventListener("click", () => katmanKapat(pencere));
  $("#p-detay").addEventListener("click", () => { const k = P.pc.k; katmanKapat(pencere); urunAc(k.i); });

  /* mobilde aşağı çekerek kapat */
  (() => {
    let y0 = null, dy = 0, idp = null;
    const tut = $("#kp-tutamak");
    const bas0 = (e) => { if (innerWidth > 760) return; y0 = e.clientY; dy = 0; idp = e.pointerId; pencere.classList.add("surukle"); try { tut.setPointerCapture(e.pointerId); } catch (_) {} };
    tut.addEventListener("pointerdown", bas0);
    tut.addEventListener("pointermove", (e) => {
      if (y0 === null || e.pointerId !== idp) return;
      dy = Math.max(0, e.clientY - y0);
      pencere.style.transform = `translateY(${dy}px)`;
    });
    const bit = () => {
      if (y0 === null) return;
      y0 = null; pencere.classList.remove("surukle"); pencere.style.transform = "";
      if (dy > 90) katmanKapat(pencere);
    };
    tut.addEventListener("pointerup", bit); tut.addEventListener("pointercancel", bit);
  })();

  /* ---------------- ürün sayfası ---------------- */
  const U = { k: null, gor: 0, beden: "M" };
  const uKd = KaroGorsel($("#u-kd"), 5, 7);
  function uGorunumler(k) {
    return [{ src: k.src, ir: k.ir, fx: 50, fy: 30, z: 1 }].concat(k.parca.slice(0, 3).map((pc) => ({ src: k.src, ir: k.ir, fx: pc.x, fy: pc.y, z: Math.min(pc.z * 0.85, 2.6) })));
  }
  function urunCiz(i, anim) {
    const k = KOMBIN[i]; U.k = k; U.gor = 0;
    const gor = uGorunumler(k);
    uKd.goster(gor[0], anim);
    $("#u-kd").setAttribute("aria-label", k.ad + " kombini");
    $("#u-kucuk").innerHTML = gor.map((g, j) => `<button role="tab" aria-selected="${j === 0}" class="${j === 0 ? "on" : ""}" data-g="${j}" aria-label="${j === 0 ? "Tüm kombin" : k.parca[j - 1].ad + " detayı"}" style="${kirp(g.src, g.ir, g.fx, g.fy, j === 0 ? 1 : g.z * 1.1, 1.27)}"></button>`).join("");
    $("#u-yol").textContent = `Kombinler · ${k.cins}`;
    $("#u-ad").textContent = k.ad;
    $("#u-fiyat").textContent = TL(k.fiyat);
    $("#u-ekle-fiyat").textContent = TL(k.fiyat);
    $("#u-acik").textContent = k.acik;
    $("#u-renk-ad").textContent = k.renk;
    const grup = KOMBIN.filter((x) => x.grup === k.grup);
    $("#u-varyant").innerHTML = grup.map((x) => `<button role="radio" aria-checked="${x === k}" class="${x === k ? "on" : ""}" data-k="${x.i}"><i style="${kombinKirpK(x, 1.3125, 1.05)}"></i>${x.renk}</button>`).join("");
    if (i % 3 === 2 && U.beden === "XL") U.beden = "L";
    $("#u-bedenler").innerHTML = GIYIM.map((b) => `<button role="radio" aria-checked="${b === U.beden}" class="${b === U.beden ? "on" : ""}" data-b="${b}" ${i % 3 === 2 && b === "XL" ? 'disabled aria-label="XL, tükendi"' : ""}>${b}</button>`).join("");
    $("#u-beden-ad").textContent = U.beden;
    $("#u-secim").textContent = `${k.renk} / ${U.beden}`;
    $("#u-parcalar").innerHTML = k.parca.map((pc) => `<li><span class="up-g" style="${parcaKirpK(pc)}"></span><span>${pc.ad}</span><span class="up-f">${TL(pc.fiyat)}</span><button class="arti" data-ekle="${pc.id}" aria-label="${pc.ad} sepete ekle">${SVG_ARTI}</button></li>`).join("");
    $("#u-ekle").classList.remove("tamam");
  }
  function urunAc(i) {
    if (yigin.some((y) => y.el === urun)) { urunCiz(i, true); return; }
    U.beden = "M";
    katmanAc(urun, $("#u-kapat"));
    $("#u-kaydir").scrollTop = 0;
    requestAnimationFrame(() => { uKd.olc(); urunCiz(i, false); });
  }
  $("#u-kucuk").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const j = +b.dataset.g; if (j === U.gor) return;
    U.gor = j;
    uKd.goster(uGorunumler(U.k)[j], true);
    $$("button", $("#u-kucuk")).forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); });
  });
  $("#u-varyant").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const i = +b.dataset.k; if (i === U.k.i) return;
    urunCiz(i, true);
  });
  $("#u-bedenler").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    U.beden = b.dataset.b;
    $$("button", $("#u-bedenler")).forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", String(on)); });
    $("#u-beden-ad").textContent = U.beden;
    $("#u-secim").textContent = `${U.k.renk} / ${U.beden}`;
  });
  let uEkleZ = 0;
  $("#u-ekle").addEventListener("click", () => {
    const k = U.k, b = $("#u-ekle");
    sepeteEkle({ id: k.id, ad: k.ad + " (4 parça)", fiyat: k.fiyat, k, x: 50, y: 34, z: 1.1, set: true }, k.renk, U.beden);
    b.classList.add("tamam");
    clearTimeout(uEkleZ);
    uEkleZ = setTimeout(() => b.classList.remove("tamam"), 1800);
  });
  $("#u-kapat").addEventListener("click", () => katmanKapat(urun));
  $("#u-sepet").addEventListener("click", () => { katmanKapat(urun); sepetAc(); });

  /* ================= SEPET ================= */
  const sepet = [];
  let kodVar = false;
  const ESIK = 2000, KARGO = 79;
  function sepeteEkle(pc, renk, beden) {
    const key = `${pc.id}|${renk}|${beden}`;
    const v = sepet.find((s) => s.key === key);
    if (v) v.adet++;
    else sepet.push({ key, id: pc.id, ad: pc.ad, fiyat: pc.fiyat, renk, beden, adet: 1, stil: pc.set ? kombinKirpK(pc.k, 1.256, 1.1) : parcaKirpK(pc, 1.256) });
    sepetCiz();
    const say = $("#sepet-say");
    say.classList.remove("zipla"); void say.offsetWidth; say.classList.add("zipla");
  }
  function sepetCiz() {
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    const ara = sepet.reduce((t, s) => t + s.adet * s.fiyat, 0);
    const ind = kodVar ? Math.round(ara * 0.1) : 0;
    const net = ara - ind;
    const kargo = net >= ESIK || !adet ? 0 : KARGO;
    $("#sepet-say").textContent = adet;
    $$(".sepet-say2").forEach((x) => (x.textContent = adet));
    $("#s-adet").textContent = `(${adet} ürün)`;
    sepetEl.classList.toggle("bos", !adet);
    $("#s-liste").innerHTML = sepet.map((s, i) => `
      <li>
        <div class="s-g" style="${s.stil}"></div>
        <div class="s-b"><h4>${s.ad}</h4><p>${s.renk} / ${s.beden}</p>
          <div class="adet"><button data-az="${i}" aria-label="Azalt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button><span aria-live="polite">${s.adet}</span><button data-cok="${i}" aria-label="Artır"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
        </div>
        <div class="s-sag"><span>${TL(s.fiyat * s.adet)}</span><button class="s-kaldir" data-sil="${i}">Kaldır</button></div>
      </li>`).join("");
    const kalan = Math.max(0, ESIK - net);
    $("#s-kargo-yazi").innerHTML = !adet ? `${TL(ESIK)} üzeri siparişlerde kargo ücretsiz` : kalan > 0 ? `Ücretsiz kargoya <b>${TL(kalan)}</b> kaldı` : "<b>Kargo ücretsiz.</b> Siparişin aynı gün yola çıkar.";
    $("#s-bar").style.transform = `scaleX(${sinirla(net / ESIK, 0, 1).toFixed(3)})`;
    $("#s-ara").textContent = TL(ara);
    $("#s-indirim-satir").hidden = !ind;
    $("#s-indirim").textContent = "−" + TL(ind);
    $("#s-kargo-ucret").textContent = kargo ? TL(kargo) : "Ücretsiz";
    $("#s-toplam").textContent = TL(net + kargo);
    // bunu alanlar şunları da aldı
    const varIds = new Set(sepet.map((s) => s.id));
    const oneri = ["k5-3", "k1-4", "k4-2", "k3-3", "k6-4", "k2-1", "k7-4"].filter((id) => !varIds.has(id)).slice(0, 4);
    $("#s-oneri").innerHTML = oneri.map((id) => {
      const pc = parcaBul(id);
      return `<div class="oneri"><div class="o-g" style="${parcaKirpK(pc)}"></div><h5>${pc.ad}</h5><p>${TL(pc.fiyat)}</p><button class="arti" data-ekle="${id}" aria-label="${pc.ad} sepete ekle">${SVG_ARTI}</button></div>`;
    }).join("");
  }
  $("#s-liste").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cok) sepet[+b.dataset.cok].adet++;
    else if (b.dataset.az) { const s = sepet[+b.dataset.az]; s.adet--; if (s.adet < 1) sepet.splice(+b.dataset.az, 1); }
    else if (b.dataset.sil) sepet.splice(+b.dataset.sil, 1);
    sepetCiz();
  });
  function sepetAc() { katmanAc(sepetEl, $("#s-kapat")); }
  $("#sepet-btn").addEventListener("click", sepetAc);
  $("#s-kapat").addEventListener("click", () => katmanKapat(sepetEl));
  $("#s-alisveris").addEventListener("click", () => { katmanKapat(sepetEl); kaydirGit(koleksiyonY()); });
  $("#s-kod").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#s-kod-in").value.trim().toLocaleUpperCase("tr").replace(/İ/g, "I");
    const m = $("#s-kod-mesaj");
    if (!v) { m.className = "s-kod-mesaj hata"; m.textContent = "Bir kod yaz. Demo için ZEMİN10 deneyebilirsin."; return; }
    if (v === "ZEMIN10") { kodVar = true; m.className = "s-kod-mesaj ok"; m.textContent = "ZEMİN10 uygulandı: sepette %10 indirim (demo)."; }
    else { m.className = "s-kod-mesaj hata"; m.textContent = "Bu kod geçerli değil. Demo için ZEMİN10 deneyebilirsin."; }
    sepetCiz();
  });
  $("#s-odeme").addEventListener("click", () => {
    if (!sepet.length) { bildir("Sepetin boş. Önce bir parça ekle."); return; }
    bildir("Demo mağaza: ödeme adımı bu tasarımda kapalı.");
  });

  /* bülten */
  $("#bulten").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#b-eposta").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { bildir("Geçerli bir e-posta adresi yaz."); return; }
    $("#b-eposta").value = "";
    bildir("Bültene kaydoldun. Yeni üretimler önce sana gelecek. (Demo)");
  });

  /* ================= BAŞLAT ================= */
  function boyutla() {
    gecisOlc();
    if (!AZ) karoKur();
    orbOlc();
    kartlar.forEach((k) => (k.son = ""));
    orbCiz(ORB.pos + ORB.giris, 0);
    duman.boyut();
    vKd.olc();
    if (yigin.some((y) => y.el === urun)) uKd.olc();
    if (!AZ) { hedefP = sinirla((scrollY - gecisUst) / D, 0, 1); p = hedefP; gecisCiz(1); }
    else kaydirmaOku();
  }
  let rz = 0, sonG = innerWidth;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      // mobilde adres çubuğu yalnızca yüksekliği değiştirir; karoları yeniden kurmaya gerek yok
      if (innerWidth === sonG && Math.abs(innerHeight - (giris.offsetHeight || 0)) < 140 && DOKUNMATIK) { gecisOlc(); orbOlc(); orbCiz(ORB.pos + ORB.giris, 0); return; }
      sonG = innerWidth;
      boyutla();
    }, 120);
  });
  const DOKUNMATIK = matchMedia("(hover:none)").matches;

  bilgi(0, true);
  aktif = 0;
  sepetCiz();
  boyutla();
  if (AZ) yerlesti();
  requestAnimationFrame(() => duman.baslat());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { gecisOlc(); orbOlc(); orbCiz(ORB.pos + ORB.giris, 0); });
})();
