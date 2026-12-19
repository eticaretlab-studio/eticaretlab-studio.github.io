(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const sayi = (n, d = 1) => n.toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
  const mobil = () => innerWidth <= 820;
  const fareVar = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- VERİ ----------
  const METAL = { sari: { ad: "Sarı altın", k: 1 }, beyaz: { ad: "Beyaz altın", k: 1.05 }, rose: { ad: "Rose altın", k: 1.03 } };
  const METAL_SIRA = ["sari", "beyaz", "rose"];
  const AYAR = { 14: { k: 1, g: 1, ad: "14 ayar · 585" }, 18: { k: 1.24, g: 1.08, ad: "18 ayar · 750" } };
  // Metal tonu: SVG filtresi yalnızca metal piksellerini boyar (taş ve zemin korunur)
  const filtre = (taban, metal) => (!metal || taban === metal ? "none" : `url(#f-${taban === "sari" ? "s" : "b"}-${metal})`);
  const yuvarla = (n) => Math.round(n / 50) * 50;
  const fiyat = (u, metal = u.taban, ayar = 14, ek = 0) => yuvarla((u.f * METAL[metal].k * AYAR[ayar].k) / METAL[u.taban].k) + ek;

  const URUN = [
    { id: "tac", ad: "Taç kolye", kat: "Kolye", img: "p6", m: "m13", taban: "sari", f: 16750, g: 6.4, tas: "Pırlanta + yakut", ct: "0,42 ct", ref: "KR-0612", rz: "Çok satan", fx: 51, fy: 80 },
    { id: "kar", ad: "Kar çiçeği yüzük", kat: "Yüzük", img: "p13", m: "m4", taban: "beyaz", f: 19800, g: 3.1, tas: "Pırlanta + renkli safir", ct: "0,58 ct", ref: "KR-1307", rz: "Yeni", fx: 46, fy: 60 },
    { id: "saray", ad: "Saray madalyon kolye", kat: "Kolye", img: "p9", m: "m16", taban: "sari", f: 42900, g: 18.6, tas: "Yakut, zümrüt, inci", ct: "2,10 ct", ref: "KR-0920", fx: 36, fy: 58 },
    { id: "tavus", ad: "Tavus küpe seti", kat: "Küpe", img: "p10", m: "m3", taban: "sari", f: 24300, g: 7.2, tas: "Pırlanta + turkuaz", ct: "0,86 ct", ref: "KR-1011", fx: 55, fy: 66 },
    { id: "sonsuz", ad: "Sonsuz an yüzük", kat: "Yüzük", img: "p7", m: "m2", taban: "sari", f: 13200, g: 3.6, tas: "Pırlanta", ct: "0,24 ct", ref: "KR-0707", fx: 57, fy: 55 },
    { id: "burgu", ad: "Burgu taşlı bilezik", kat: "Bileklik", img: "p5", m: "m6", taban: "sari", f: 27600, g: 14.2, tas: "Pırlanta", ct: "0,64 ct", ref: "KR-0505", rz: "Sertifikalı", fx: 55, fy: 45 },
    { id: "safir", ad: "Gece mavisi safir yüzük", kat: "Yüzük", img: "p3", m: "m12", taban: "beyaz", f: 34500, g: 4.4, tas: "Safir + pırlanta", ct: "1,20 ct", ref: "KR-0303", fx: 57, fy: 52 },
    { id: "halka", ad: "Halka zincir kolye", kat: "Kolye", img: "p4", m: "m10", taban: "sari", f: 9850, g: 4.85, tas: "Taşsız", ct: "—", ref: "KR-0404", fx: 60, fy: 76 },
    { id: "dugum", ad: "Düğüm küpe", kat: "Küpe", img: "p11", m: "m1", taban: "sari", f: 6900, g: 3.2, tas: "Taşsız", ct: "—", ref: "KR-1111", fx: 63, fy: 57 },
    { id: "dantela", ad: "Dantela bant yüzük", kat: "Yüzük", img: "p2", m: "m7", taban: "beyaz", f: 11400, g: 5.2, tas: "Taşsız · lazer oyma", ct: "—", ref: "KR-0202", fx: 53, fy: 56 },
    { id: "gurmet", ad: "Gurmet zincir kolye", kat: "Kolye", img: "p8", m: "m8", taban: "sari", f: 21400, g: 11.8, tas: "Taşsız", ct: "—", ref: "KR-0808", fx: 50, fy: 32 },
    { id: "lina", ad: "Lina pırlanta set", kat: "Kolye", img: "p1", m: "m14", taban: "sari", f: 18900, g: 5.6, tas: "Pırlanta + zümrüt", ct: "0,38 ct", ref: "KR-0101", fx: 50, fy: 60 },
  ];
  const U = (id) => URUN.find((u) => u.id === id);
  const OLCU = { Kolye: { liste: [40, 45, 50], vars: 45 }, Bileklik: { liste: [16, 17, 18], vars: 17 } };
  const YUZUK_OLCU = Array.from({ length: 19 }, (_, i) => i + 6);

  // Fotoğraflardaki parlak noktalar (yüzde). PIL ile tespit edildi.
  const PARILTI = {
    p6: [[51.5, 79.2], [58, 79.6], [51, 69.2], [45, 79.6], [14.5, 36], [95.5, 35.2], [54, 86.8], [95.5, 38.8], [13, 29.2], [17, 41.6], [94, 42.4], [88, 48.8], [19.5, 45.2], [80.5, 55.2], [70.5, 62], [27.5, 53.2], [24, 49.6], [63.5, 66], [34, 59.2], [41, 64.8]],
    p9: [[71.5, 13.6], [48, 51.2], [59.5, 50.4], [75, 50.4], [56, 54.8], [20, 50], [68, 52.4], [87.5, 47.6], [89.5, 43.6], [76.5, 22], [56.5, 47.6], [17.5, 53.2], [25.5, 48.4], [26.5, 56.8], [32.5, 48], [20.5, 67.2], [69, 45.6], [26.5, 70], [38, 48.4], [81, 49.2], [53, 58], [65.5, 49.2], [28.5, 62.4]],
    p4: [[61, 74.4], [56.5, 70.8], [30, 79.6], [58.5, 86.8], [34, 85.2], [21, 19.2], [61.5, 83.6], [32, 72.8], [35.5, 70.4], [27.5, 10.8], [47, 68], [24, 14.8], [44, 89.2], [17.5, 53.2], [15, 34.4], [51, 89.2], [16, 30.8], [16, 48], [15.5, 38.8], [18.5, 23.6], [20.5, 60], [79.5, 82.8]],
    p2: [[61, 58], [39, 51.2], [53, 57.2], [54, 53.6], [44, 49.2], [42.5, 53.6], [57, 63.2], [49.5, 62.4], [61.5, 47.2], [41.5, 43.6], [48.5, 42.8]],
    p13: [[38, 76.8], [57, 52], [43, 70.4], [47, 78.8], [55.5, 67.6], [51.5, 70.8], [40.5, 52.8], [37, 69.2], [50, 52.8], [54, 54.8], [61.5, 52.4], [54.5, 79.2], [33, 73.2], [46.5, 49.6], [55, 64], [50.5, 59.6], [43.5, 59.6], [42.5, 47.2], [56.5, 48], [59.5, 76.8], [36, 60], [33.5, 54], [51, 46.8], [34.5, 50.4], [36.5, 63.6], [45, 54.8]],
  };

  // ---------- GENEL ----------
  // Odak noktasını kutuya yakınlaştırarak yerleştirir (fotoğraf kesilmez, sadece kadraj)
  const kadraj = (img, fx, fy, s = 2.4, oran = 1) => {
    const sy = s * 1.25 * oran;
    const p = (f, k) => sinir((((f / 100) * k - 0.5) / (k - 1)) * 100, 0, 100);
    return `background-image:url(f/${img}.webp);background-size:${s * 100}% auto;background-position:${p(fx, s).toFixed(1)}% ${p(fy, sy).toFixed(1)}%`;
  };
  let bt;
  function bildir(m) {
    const b = $("#bildirim");
    b.innerHTML = `<svg><use href="#i-elmas"/></svg><span></span>`;
    b.lastChild.textContent = m;
    b.classList.add("on");
    clearTimeout(bt);
    bt = setTimeout(() => b.classList.remove("on"), 2600);
  }
  function parilda(kat, x, y, b) {
    if (!kat || azHareket) return;
    const g = document.createElement("i");
    g.className = "glint";
    g.style.cssText = `left:${x}%;top:${y}%;--r:${Math.round(Math.random() * 50 - 25)}deg${b ? `;--b:${b}` : ""}`;
    kat.appendChild(g);
    setTimeout(() => g.remove(), 1050);
  }
  function segGuncelle(seg) {
    if (!seg) return;
    const on = $("button.on", seg), i = $(":scope > i", seg);
    if (!on || !i) return;
    i.style.width = on.offsetWidth + "px";
    i.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  function sayac(el, hedef, bicim = tl) {
    const bas = el._v == null ? hedef : el._v;
    el._v = hedef;
    const tok = (el._tok = {}), t0 = performance.now();
    const adim = (t) => {
      if (el._tok !== tok) return;
      const k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3);
      el.textContent = bicim(bas + (hedef - bas) * e);
      if (k < 1) requestAnimationFrame(adim);
    };
    if (bas === hedef) el.textContent = bicim(hedef);
    else requestAnimationFrame(adim);
  }
  const aralikBoya = (r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");
  const sallaAnim = (el) => el && el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 360 });
  const gorunurluk = new Map();
  const io = new IntersectionObserver((es) => es.forEach((e) => gorunurluk.set(e.target, e.isIntersecting)), { rootMargin: "80px" });
  const izle = (el) => { gorunurluk.set(el, false); io.observe(el); return () => gorunurluk.get(el) && !document.hidden; };
  const birKez = (el, fn, esik = 0.35) => { const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: esik }); o.observe(el); };

  const kyz = ["Sertifikalı pırlanta", "elde bitirilmiş", "14K · 18K altın", "kişiye özel kazıma", "Ömür boyu ücretsiz bakım", "hediye kutusunda", "Sigortalı ücretsiz kargo", "otuz gün değişim"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span><svg><use href="#i-elmas"/></svg>`).join("");

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 10000, KARGO = 149;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak, k);
    sepetCiz();
    const sb = $("#sepet-btn");
    sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(el, k) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width) return;
    const s = Math.min(r.width, r.height, 130);
    const c = document.createElement("div");
    c.className = "ucan";
    c.style.cssText = kadraj(k.img, k.fx, k.fy, 2, 1) + `;left:${r.left + r.width / 2 - s / 2}px;top:${r.top + r.height / 2 - s / 2}px;width:${s}px;height:${s}px`;
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 9 + "px", top: h.top + 9 + "px", width: "24px", height: "24px", opacity: ".4" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Sigortalı ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Sigortalı kargo ücretsiz</b> · kimlik kontrollü teslimat`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r" style="${kadraj(s.img, s.fx, s.fy, 1.9, 0.8)}"></div><div>${esc(s.ad)}<small>${esc(s.alt)}</small><span class="adet"><button type="button" data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-a="${i}" data-d="1" aria-label="Artır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos"><svg><use href="#i-elmas"/></svg>Sepetin şimdilik boş.<br>Bir parçayı büyüteçle incelemeye ne dersin?</div>`;
    const kargo = top && kalan ? KARGO : 0;
    $("#ck-alt").innerHTML = sepet.length ? `<div class="s"><span>Ara toplam</span><span>${tl(top)}</span></div><div class="s"><span>Sigortalı kargo</span><span>${kargo ? tl(kargo) : "Ücretsiz"}</span></div><div class="t"><span>Toplam</span><span>${tl(top + kargo)}</span></div><button type="button" class="btn altin tam" id="odeme">Güvenli ödemeye geç</button>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a;
    sepet[i].adet += +b.dataset.d;
    if (sepet[i].adet < 1) sepet.splice(i, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ---------- 0. VİTRİN IŞIĞI ----------
  const SLAYT = [
    { id: "gunes", m: "m3", x: 61, y: 41, ad: "Güneş küpe", f: 14600 },
    { id: "kelepce", m: "m5", x: 45, y: 62, ad: "Kelepçe gerdanlık", f: 22800 },
    { id: "halat", m: "m15", x: 46, y: 49, ad: "Halat bilezik seti", f: 18300 },
    { id: "katman", m: "m4", x: 46, y: 40, ad: "Katmanlı uzun kolye", f: 12950 },
  ];
  const isik = $("#isik"), kemerler = $("#kemerler"), orta = $("#kemer-orta"), cip = $("#is-cip");
  orta.innerHTML = SLAYT.map((s, i) => `<img class="slayt${i ? "" : " on"}" src="f/${s.m}.webp" alt="${s.ad}, model üzerinde"${i ? ' loading="lazy"' : ""}>`).join("");
  const isikGor = izle(isik);
  const SLAYT_SURE = 5600;
  let si = 0, siGecen = 0, siSon = performance.now();
  function slayt(i) {
    si = (i + SLAYT.length) % SLAYT.length; siGecen = 0;
    $$(".slayt", orta).forEach((im, j) => im.classList.toggle("on", j === si));
    const s = SLAYT[si];
    cip.classList.add("gizle");
    cip.style.setProperty("--cx", s.x + "%");
    cip.style.setProperty("--cy", s.y + "%");
    setTimeout(() => {
      cip.innerHTML = `<span class="et"><span>${s.ad}<small>${tl(s.f)}</small></span><i>+</i></span>`;
      cip.setAttribute("aria-label", `${s.ad}, ${tl(s.f)}, sepete ekle`);
      requestAnimationFrame(() => cip.classList.remove("gizle"));
    }, 520);
    $("#is-no").textContent = String(si + 1).padStart(2, "0");
  }
  cip.onclick = () => {
    const s = SLAYT[si];
    sepeteEkle({ key: "vitrin-" + s.id, ad: s.ad, alt: "Sarı altın · 14 ayar · vitrinden", f: s.f, img: s.m, fx: s.x, fy: s.y }, cip.parentElement.querySelector(".slayt.on"));
    bildir(`${s.ad} sepete eklendi`);
    siGecen = 0;
  };
  slayt(0);

  // Işık takibi + kemer paralaksı
  let mx = 0.68, my = 0.42, hx = mx, hy = my, fareIc = false, fareSon = 0, kOx = 0, kOy = 0, iW = 1, iH = 1;
  const kemerList = $$(".kemer", kemerler), cubuk = $("#is-cubuk");
  function isikOlc() {
    const ir = isik.getBoundingClientRect(), kr = kemerler.getBoundingClientRect();
    iW = ir.width; iH = ir.height; kOx = kr.left - ir.left; kOy = kr.top - ir.top;
  }
  isik.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = isik.getBoundingClientRect();
    hx = (e.clientX - r.left) / r.width; hy = (e.clientY - r.top) / r.height;
    fareIc = true; fareSon = performance.now();
  });
  isik.addEventListener("pointerleave", () => (fareIc = false));
  function isikKare(t) {
    const dt = t - siSon; siSon = t;
    if (isikGor()) {
      if (!fareIc || t - fareSon > 5000) { hx = 0.64 + Math.sin(t / 2700) * 0.17; hy = 0.46 + Math.cos(t / 3500) * 0.15; }
      mx += (hx - mx) * 0.06; my += (hy - my) * 0.06;
      isik.style.setProperty("--mx", (mx * 100).toFixed(2) + "%");
      isik.style.setProperty("--my", (my * 100).toFixed(2) + "%");
      kemerler.style.setProperty("--lx", (mx * iW - kOx + 40).toFixed(1) + "px");
      kemerler.style.setProperty("--ly", (my * iH - kOy + 40).toFixed(1) + "px");
      const dx = mx - 0.5, dy = my - 0.5;
      kemerList.forEach((k) => { const d = +k.dataset.derin; k.style.setProperty("--px", (-dx * d * 16).toFixed(2)); k.style.setProperty("--py", (-dy * d * 12).toFixed(2)); });
      siGecen += Math.min(dt, 100);
      cubuk.style.transform =`scaleX(${Math.min(1, siGecen / SLAYT_SURE)})`;
      if (siGecen >= SLAYT_SURE) slayt(si + 1);
    }
    requestAnimationFrame(isikKare);
  }
  requestAnimationFrame(isikKare);
  setInterval(() => {
    if (!isikGor()) return;
    const a = PARILTI.p6[Math.floor(Math.random() * PARILTI.p6.length)], b = PARILTI.p13[Math.floor(Math.random() * PARILTI.p13.length)];
    parilda($("#kemer-par-1"), a[0], a[1], 0.7);
    setTimeout(() => parilda($("#kemer-par-2"), b[0], b[1], 0.7), 380);
  }, 1100);

  // Altın tozu
  const toz = $("#toz"), tc = toz.getContext("2d");
  let tozP = [], tW = 0, tH = 0;
  const zerre = (ilk) => ({ x: Math.random() * tW, y: ilk ? Math.random() * tH : tH + 8, r: Math.random() * 1.3 + 0.3, vy: -(Math.random() * 0.22 + 0.04), vx: (Math.random() - 0.5) * 0.1, f: Math.random() * 6.28, hz: Math.random() * 0.02 + 0.006, yildiz: Math.random() < 0.09 });
  function tozBoyut() {
    const r = toz.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    tW = r.width; tH = r.height;
    toz.width = Math.round(tW * d); toz.height = Math.round(tH * d);
    tc.setTransform(d, 0, 0, d, 0, 0);
    const n = azHareket ? 0 : Math.round(Math.min(95, (tW * tH) / 13000));
    tozP = Array.from({ length: n }, () => zerre(true));
  }
  function tozKare() {
    if (isikGor() && tozP.length) {
      tc.clearRect(0, 0, tW, tH);
      const fx = mx * tW, fy = my * tH;
      for (const p of tozP) {
        p.x += p.vx; p.y += p.vy; p.f += p.hz;
        if (p.y < -10) Object.assign(p, zerre(false));
        const a = Math.sin(p.f) * 0.5 + 0.5, yak = Math.max(0, 1 - Math.hypot(p.x - fx, p.y - fy) / 260);
        tc.globalAlpha = Math.min(1, 0.12 + a * 0.5 + yak * 0.45);
        tc.fillStyle = "#EBD29C";
        tc.beginPath(); tc.arc(p.x, p.y, p.r * (1 + yak * 0.6), 0, 6.283); tc.fill();
        if (p.yildiz && a > 0.86) {
          const L = p.r * 8 * ((a - 0.86) / 0.14);
          tc.strokeStyle = "rgba(255,243,214,.85)"; tc.lineWidth = 0.6;
          tc.beginPath(); tc.moveTo(p.x - L, p.y); tc.lineTo(p.x + L, p.y); tc.moveTo(p.x, p.y - L); tc.lineTo(p.x, p.y + L); tc.stroke();
        }
      }
      tc.globalAlpha = 1;
    }
    requestAnimationFrame(tozKare);
  }
  tozBoyut(); requestAnimationFrame(tozKare);

  // ---------- 1. YAKINDAN BAK (büyüteç) ----------
  const LUP = [
    { id: "tac", sp: PARILTI.p6, park: [51, 77] },
    { id: "kar", sp: PARILTI.p13, park: [47, 61] },
    { id: "saray", sp: PARILTI.p9, park: [42, 53] },
    { id: "halka", sp: PARILTI.p4, park: [59, 76] },
    { id: "dantela", sp: PARILTI.p2, park: [52, 55] },
  ];
  const ZOOM = 2.5;
  const lS = $("#lup-sahne"), lup = $("#lup"), lZoom = $("#lup-zoom"), lAna = $("#lup-ana"), lImg = $("#lup-img");
  let lW = 0, lH = 0, lL = 0, lx = 0, ly = 0, ltx = 0, lty = 0, lAktif = false, lSurukle = false, lI = 0, lMetal = "sari", lAyar = 14;
  const lupGor = izle(lS);
  const sonParilti = new Map();
  $("#lup-kucuk").innerHTML = LUP.map((l, i) => { const u = U(l.id); return `<button type="button" data-i="${i}" class="${i ? "" : "on"}" aria-label="${u.ad}"><img src="f/${u.img}.webp" alt=""></button>`; }).join("");
  if (!fareVar) $("#lup-ipucu-m").textContent = "Büyüteci sürükle ya da görsele dokun";
  function lupOlc() {
    lW = lS.clientWidth; lH = lS.clientHeight; lL = lup.offsetWidth;
    lZoom.style.width = lW * ZOOM + "px"; lZoom.style.height = lH * ZOOM + "px";
  }
  function lupYaz() {
    lup.style.transform = `translate3d(${(lx - lL / 2).toFixed(1)}px,${(ly - lL / 2).toFixed(1)}px,0)`;
    lZoom.style.transform = `translate3d(${(lL / 2 - lx * ZOOM).toFixed(1)}px,${(lL / 2 - ly * ZOOM).toFixed(1)}px,0)`;
  }
  function lupPark() { const p = LUP[lI].park; ltx = (p[0] / 100) * lW; lty = (p[1] / 100) * lH; }
  function ciftParilti(s, b = 1) { parilda($("#lup-par"), s[0], s[1], b); parilda($("#lup-par-b"), s[0], s[1], b * ZOOM); }
  function yakinParilti() {
    const now = performance.now(), sp = LUP[lI].sp, r = lL * 0.42;
    for (let i = 0; i < sp.length; i++) {
      const px = (sp[i][0] / 100) * lW, py = (sp[i][1] / 100) * lH;
      if ((px - lx) ** 2 + (py - ly) ** 2 < r * r && now - (sonParilti.get(i) || 0) > 1600) { sonParilti.set(i, now); ciftParilti(sp[i], 0.8); }
    }
  }
  function lupKare() {
    const dx = ltx - lx, dy = lty - ly;
    if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
      const k = lSurukle ? 0.55 : lAktif ? 0.22 : 0.08;
      lx += dx * k; ly += dy * k;
      lupYaz(); yakinParilti();
    }
    requestAnimationFrame(lupKare);
  }
  const yerel = (e) => { const r = lS.getBoundingClientRect(); return [sinir(e.clientX - r.left, 0, lW), sinir(e.clientY - r.top, 0, lH)]; };
  let ipucuGitti = false;
  const ipucuGizle = () => { if (!ipucuGitti) { ipucuGitti = true; $("#lup-ipucu").classList.add("gizle"); } };
  lS.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || lSurukle) { [ltx, lty] = yerel(e); lAktif = true; ipucuGizle(); } });
  lS.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { lAktif = false; lupPark(); } });
  lS.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    [ltx, lty] = yerel(e); lAktif = true; lSurukle = true; ipucuGizle();
    if (e.target.closest("#lup")) { try { lup.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  const birak = () => { lSurukle = false; };
  lS.addEventListener("pointerup", birak);
  lS.addEventListener("pointercancel", birak);
  lS.addEventListener("keydown", (e) => {
    const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!a) return;
    e.preventDefault(); lAktif = true; ipucuGizle();
    ltx = sinir(ltx + a[0] * 18, 0, lW); lty = sinir(lty + a[1] * 18, 0, lH);
  });
  lS.addEventListener("blur", () => { if (!lSurukle) { lAktif = false; } });
  setInterval(() => {
    if (!lupGor()) return;
    const sp = LUP[lI].sp;
    ciftParilti(sp[Math.floor(Math.random() * sp.length)], Math.random() < 0.45 ? 0.55 : 0.9);
  }, 560);
  const flash = (el, txt) => { if (el.textContent === txt) return; el.textContent = txt; el.classList.remove("parla"); void el.offsetWidth; el.classList.add("parla"); };
  function lupPanel(yeni) {
    const u = U(LUP[lI].id);
    if (yeni) {
      $("#lup-ad").textContent = u.ad;
      $("#lup-kat").textContent = `${u.kat} · Ref. ${u.ref}`;
      $("#lup-ref").textContent = "Ref. " + u.ref;
      flash($("#sp-tas"), u.tas);
      flash($("#sp-karat"), u.ct);
    }
    const f = fiyat(u, lMetal, lAyar);
    sayac($("#lup-fiyat"), f);
    $("#lup-taksit").textContent = `veya 6 × ${tl(f / 6)} taksit`;
    $("#lup-metal-ad").textContent = METAL[lMetal].ad;
    $("#lup-ayar-ad").textContent = AYAR[lAyar].ad;
    $$("#lup-metal button").forEach((b) => b.classList.toggle("on", b.dataset.metal === lMetal));
    $$("#lup-ayar button").forEach((b) => b.classList.toggle("on", +b.dataset.ayar === lAyar));
    segGuncelle($("#lup-ayar"));
    flash($("#sp-ayar"), `${lAyar}K · ${lAyar === 14 ? "585" : "750"}`);
    flash($("#sp-gram"), sayi(u.g * AYAR[lAyar].g, 2) + " gr");
    lAna.style.filter = lImg.style.filter = filtre(u.taban, lMetal);
  }
  function lupSec(i) {
    if (i === lI) return;
    lI = i; sonParilti.clear();
    const u = U(LUP[i].id);
    lMetal = u.taban;
    $$("#lup-kucuk button").forEach((b, j) => b.classList.toggle("on", j === i));
    lS.classList.add("yukle");
    setTimeout(() => {
      lAna.src = lImg.src = `f/${u.img}.webp`;
      lAna.alt = u.ad + " yakın çekim";
      lAna.style.filter = lImg.style.filter = "none";
      const bitti = () => lS.classList.remove("yukle");
      if (lAna.decode) lAna.decode().then(bitti, bitti); else lAna.onload = bitti;
    }, 260);
    if (!lAktif) lupPark();
    lupPanel(true);
  }
  $("#lup-kucuk").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) lupSec(+b.dataset.i); });
  $("#lup-metal").addEventListener("click", (e) => {
    const b = e.target.closest("[data-metal]"); if (!b || b.dataset.metal === lMetal) return;
    lMetal = b.dataset.metal; lupPanel();
    const s = $("#lup-isilti"); s.classList.remove("on"); void s.offsetWidth; s.classList.add("on");
    const sp = LUP[lI].sp; [0, 160, 320].forEach((d) => setTimeout(() => ciftParilti(sp[Math.floor(Math.random() * sp.length)]), d));
  });
  $("#lup-ayar").addEventListener("click", (e) => { const b = e.target.closest("[data-ayar]"); if (!b) return; lAyar = +b.dataset.ayar; lupPanel(); });
  $("#lup-ekle").onclick = () => {
    const u = U(LUP[lI].id);
    if (u.kat === "Yüzük" && !tercihOlcu) { penAc(u, { metal: lMetal, ayar: lAyar }); bildir("Yüzük ölçünü seç, sonra sepete ekle"); return; }
    const olcu = u.kat === "Yüzük" ? tercihOlcu : OLCU[u.kat] ? OLCU[u.kat].vars : null;
    sepeteEkle({ key: `${u.id}-${lMetal}-${lAyar}-${olcu || ""}`, ad: u.ad, alt: altYazi(u, lMetal, lAyar, olcu), f: fiyat(u, lMetal, lAyar), img: u.img, fx: u.fx, fy: u.fy }, lup);
    bildir(`${u.ad} · ${METAL[lMetal].ad} sepette`);
  };
  $("#lup-detay").onclick = () => penAc(U(LUP[lI].id), { metal: lMetal, ayar: lAyar });

  // ---------- 2. ÜZERİNDE GÖR ----------
  const CIFT = [
    { id: "lina", m: "m14", x: 41, y: 81, cm: 40, acik: "İnce zincir köprücük kemiğinin hemen üstünde durur. Günlük ve iş için en sevilen boy." },
    { id: "gurmet", m: "m8", x: 54, y: 46, cm: 45, acik: "Kalın halkalar yaka çizgisine oturur. Beyaz gömlek ve tişörtle iddialı bir görünüm." },
    { id: "halka", m: "m10", x: 75, y: 44, cm: 45, acik: "Çift sıra zincir açık yakalarda katmanlı bir etki verir; halka göğüs kemiğine düşer." },
    { id: "saray", m: "m16", x: 48, y: 72, cm: 50, acik: "Madalyon göğüs hizasında durur. Abiye, nişan ve kına gecesi için." },
  ];
  const DERIN = { 40: 176, 45: 204, 50: 236 };
  const uzS = $("#uz-sahne"), zG = $("#zincirler"), eG = $("#cm-etiket");
  const uzGor = izle(uzS);
  let uzI = -1, uzKilit = null, uzCm = 40, uzEtk = false;
  $("#uz-ray").innerHTML = CIFT.map((c, i) => { const u = U(c.id); return `<button type="button" class="uz-k" data-i="${i}"><span class="r"><img src="f/${u.img}.webp" alt="${u.ad}"></span><span class="ad">${u.ad}<small>${c.cm} cm</small></span></button>`; }).join("");
  if (!fareVar) $("#uz-ipucu").textContent = "Ürüne dokun, modelde gör";
  const yol = (yb) => { const w = (yb - 140) * 0.55; return `M127 138C${127 - w} ${yb - 14} ${150 - w * 1.1} ${yb} 150 ${yb}C${150 + w * 1.1} ${yb} ${173 + w} ${yb - 14} 173 138`; };
  zG.innerHTML = Object.entries(DERIN).map(([cm, yb]) => `<path class="zincir" data-cm="${cm}" d="${yol(yb)}"/>`).join("") + `<circle class="zincir-isik" id="zincir-isik" r="2.2" cx="-20" cy="-20"/>`;
  eG.innerHTML = Object.entries(DERIN).map(([cm, yb]) => `<text class="cm-yazi" data-cm="${cm}" x="150" y="${yb - 8}" text-anchor="middle">${cm}</text>`).join("");
  const cmFiyat = (u, cm) => yuvarla(u.f * (1 + ((cm - 40) / 5) * 0.04));
  function uzMod(m) {
    uzS.classList.toggle("model", m === "model");
    $$("#uz-mod button").forEach((b) => b.classList.toggle("on", b.dataset.mod === m));
    segGuncelle($("#uz-mod"));
  }
  function uzSec(i) {
    if (i === uzI) return;
    uzI = i;
    const c = CIFT[i], u = U(c.id);
    $$(".uz-k").forEach((b, j) => b.classList.toggle("on", j === i));
    uzS.classList.add("degis");
    clearTimeout(uzS._t);
    uzS._t = setTimeout(() => {
      $("#uz-urun").src = `f/${u.img}.webp`; $("#uz-urun").alt = u.ad;
      $("#uz-model").src = `f/${c.m}.webp`; $("#uz-model").alt = `${u.ad}, model üzerinde`;
      uzS.style.setProperty("--hx", c.x + "%"); uzS.style.setProperty("--hy", c.y + "%");
      $("#uz-nokta").classList.toggle("sola", c.x > 58);
      uzS.classList.remove("degis");
    }, 230);
    uzCm = c.cm;
    uzPanel();
  }
  let zL = 0, zT0 = 0;
  function zincirCiz() {
    $$(".zincir", zG).forEach((p) => {
      const on = +p.dataset.cm === uzCm;
      p.classList.toggle("on", on);
      p.style.transition = "none";
      if (on) {
        zL = p.getTotalLength();
        p.style.strokeDasharray = zL; p.style.strokeDashoffset = zL;
        p.getBoundingClientRect();
        p.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.65,0,.35,1)";
        p.style.strokeDashoffset = 0;
      } else { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; }
    });
    $$(".cm-yazi", eG).forEach((t) => t.classList.toggle("on", +t.dataset.cm === uzCm));
    $("#kolye-ucu").style.transform = `translate(150px,${DERIN[uzCm]}px)`;
    zT0 = performance.now() + 1150;
  }
  function uzPanel() {
    const c = CIFT[uzI], u = U(c.id), f = cmFiyat(u, uzCm);
    $("#uz-ad").textContent = u.ad;
    $("#uz-acik").textContent = c.acik + (uzCm !== c.cm ? ` Seçtiğin ${uzCm} cm, ${uzCm < c.cm ? "daha yukarıda" : "daha aşağıda"} durur.` : "");
    $$("#uz-cmler button").forEach((b) => b.classList.toggle("on", +b.dataset.cm === uzCm));
    segGuncelle($("#uz-cmler"));
    sayac($("#uz-cm"), uzCm, (n) => String(Math.round(n)));
    sayac($("#uz-fiyat"), f);
    $("#uz-et").innerHTML = `${u.ad}<small>${uzCm} cm · ${tl(f)}</small>`;
    zincirCiz();
  }
  function zKare(t) {
    const zi = $("#zincir-isik"), p = $(".zincir.on", zG);
    if (uzGor() && p && t > zT0 && zL) {
      const k = ((t - zT0) % 3000) / 3000, pt = p.getPointAtLength(k * zL);
      zi.setAttribute("cx", pt.x.toFixed(1)); zi.setAttribute("cy", pt.y.toFixed(1));
      zi.style.opacity = Math.sin(k * Math.PI).toFixed(2);
    } else zi.style.opacity = 0;
    requestAnimationFrame(zKare);
  }
  const uzEtkilesim = () => { uzEtk = true; $("#uz-ipucu").classList.add("gizle"); };
  $("#uz-ray").addEventListener("mouseover", (e) => {
    if (!fareVar) return;
    const b = e.target.closest(".uz-k"); if (!b) return;
    uzEtkilesim(); uzSec(+b.dataset.i); uzMod("model");
  });
  $("#uz-ray").addEventListener("mouseleave", () => { if (fareVar) uzMod(uzKilit || "urun"); });
  $("#uz-ray").addEventListener("click", (e) => {
    const b = e.target.closest(".uz-k"); if (!b) return;
    uzEtkilesim(); uzSec(+b.dataset.i); uzKilit = "model"; uzMod("model");
  });
  $("#uz-mod").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); uzEtkilesim(); uzKilit = b.dataset.mod; uzMod(uzKilit); });
  uzS.addEventListener("click", (e) => {
    if (e.target.closest("#uz-mod")) return;
    uzEtkilesim();
    if (e.target.closest("#uz-nokta")) { penAc(U(CIFT[uzI].id), { cm: uzCm }); return; }
    uzKilit = uzS.classList.contains("model") ? "urun" : "model";
    uzMod(uzKilit);
  });
  $("#uz-cmler").addEventListener("click", (e) => { const b = e.target.closest("[data-cm]"); if (!b) return; uzCm = +b.dataset.cm; uzPanel(); });
  $("#uz-ekle").onclick = () => {
    const u = U(CIFT[uzI].id);
    sepeteEkle({ key: `${u.id}-${u.taban}-14-${uzCm}`, ad: u.ad, alt: altYazi(u, u.taban, 14, uzCm), f: cmFiyat(u, uzCm), img: u.img, fx: u.fx, fy: u.fy }, $("#uz-urun"));
    bildir(`${u.ad} · ${uzCm} cm sepette`);
  };
  uzSec(0);
  requestAnimationFrame(zKare);
  birKez(uzS, () => setTimeout(() => {
    if (uzEtk) return;
    uzMod("model");
    setTimeout(() => { if (!uzEtk) uzMod("urun"); }, 2600);
  }, 900), 0.5);

  // ---------- 3. KOLEKSİYON ----------
  const KATS = ["Tümü", "Kolye", "Yüzük", "Küpe", "Bileklik"];
  const YUZUK_HIZLI = [12, 13, 14, 15, 16, 17];
  let kat = "Tümü", tercihOlcu = null;
  const kartMetal = {}, favori = new Set();
  function altYazi(u, metal, ayar, olcu, yazi) {
    let s = `${METAL[metal].ad} · ${ayar} ayar`;
    if (olcu) s += u.kat === "Yüzük" ? ` · TR ${olcu}` : ` · ${olcu} cm`;
    if (yazi) s += ` · Kazıma: “${yazi}”`;
    return s;
  }
  function filtreCiz() {
    $("#filtre").innerHTML = KATS.map((k) => `<button type="button" data-k="${k}" class="${k === kat ? "on" : ""}">${k}<sup>${k === "Tümü" ? URUN.length : URUN.filter((u) => u.kat === k).length}</sup></button>`).join("") + `<span class="olcu-bilgi">${tercihOlcu ? `Kayıtlı yüzük ölçün · TR ${tercihOlcu}` : "Yüzük ölçünü bilmiyor musun? Aşağıda ölç"}</span>`;
  }
  function kartHTML(u, i) {
    const m = kartMetal[u.id] || u.taban;
    let hizli;
    if (u.kat === "Yüzük") {
      let ol = YUZUK_HIZLI.slice();
      if (tercihOlcu && !ol.includes(tercihOlcu)) ol = (tercihOlcu < 12 ? [tercihOlcu, ...ol.slice(0, 5)] : [...ol.slice(1), tercihOlcu]);
      hizli = `<span>Hızlı ekle · TR ölçü</span><div class="k-olculer">${ol.map((o) => `<button type="button" data-ho="${o}" class="${o === tercihOlcu ? "tercih" : ""}">${o}</button>`).join("")}</div>`;
    } else hizli = `<button type="button" class="k-ekle" data-hizli>Hızlı ekle${OLCU[u.kat] ? ` · ${OLCU[u.kat].vars} cm` : ""}</button>`;
    return `<article class="kart${kat !== "Tümü" && u.kat !== kat ? " gizli" : ""}" data-id="${u.id}" style="animation-delay:${(i % 4) * 70}ms">
      <div class="k-gorsel">
        <img class="k-urun" src="f/${u.img}.webp" alt="${u.ad}" loading="lazy" style="filter:${filtre(u.taban, m)}">
        <img class="k-model" src="f/${u.m}.webp" alt="" loading="lazy">
        ${u.rz ? `<span class="k-rz">${u.rz}</span>` : ""}
        <button type="button" class="k-fav${favori.has(u.id) ? " on" : ""}" data-fav aria-label="Favorilere ekle"><svg><use href="#i-kalp"/></svg></button>
        <div class="k-hizli">${hizli}</div>
        <button type="button" class="k-arti" data-arti aria-label="Hızlı ekle">+</button>
      </div>
      <div class="k-bilgi"><div><span class="etiket">${u.kat}${u.kat === "Yüzük" && tercihOlcu ? ` · ölçün ${tercihOlcu}` : ""}</span><h3>${u.ad}</h3></div><b class="k-fiyat">${tl(fiyat(u, m))}</b></div>
      <div class="k-metal">${METAL_SIRA.map((k) => `<button type="button" data-km="${k}" data-metal="${k}" class="${k === m ? "on" : ""}" aria-label="${METAL[k].ad}"></button>`).join("")}<span>${METAL[m].ad}</span></div>
    </article>`;
  }
  function izgaraCiz() { filtreCiz(); $("#izgara").innerHTML = URUN.map(kartHTML).join(""); }
  function katSec(k) {
    kat = k;
    $$("#filtre [data-k]").forEach((b) => b.classList.toggle("on", b.dataset.k === k));
    let j = 0;
    $$("#izgara .kart").forEach((el) => {
      const u = U(el.dataset.id), gor = k === "Tümü" || u.kat === k;
      el.classList.toggle("gizli", !gor);
      if (gor) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; el.style.animationDelay = (j++ % 4) * 60 + "ms"; }
    });
  }
  function metalDegis(kart, u, m) {
    const eski = kartMetal[u.id] || u.taban;
    if (eski === m) return;
    kartMetal[u.id] = m;
    $(".k-urun", kart).style.filter = filtre(u.taban, m);
    $$("[data-km]", kart).forEach((b) => b.classList.toggle("on", b.dataset.km === m));
    $(".k-metal span", kart).textContent = METAL[m].ad;
    const fe = $(".k-fiyat", kart);
    if (fe._v == null) fe._v = fiyat(u, eski);
    sayac(fe, fiyat(u, m));
  }
  function hizliEkle(u, m, olcu, img) {
    sepeteEkle({ key: `${u.id}-${m}-14-${olcu || ""}`, ad: u.ad, alt: altYazi(u, m, 14, olcu), f: fiyat(u, m), img: u.img, fx: u.fx, fy: u.fy }, img);
    bildir(`${u.ad}${olcu && u.kat === "Yüzük" ? ` · TR ${olcu}` : ""} sepete eklendi`);
  }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) katSec(b.dataset.k); });
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".kart"); if (!kart) return;
    const u = U(kart.dataset.id), m = kartMetal[u.id] || u.taban, img = $(".k-urun", kart);
    const km = e.target.closest("[data-km]");
    if (km) { metalDegis(kart, u, km.dataset.km); return; }
    const fv = e.target.closest("[data-fav]");
    if (fv) { const on = !favori.has(u.id); on ? favori.add(u.id) : favori.delete(u.id); fv.classList.toggle("on", on); bildir(on ? "Favorilere eklendi" : "Favorilerden çıkarıldı"); return; }
    const ho = e.target.closest("[data-ho]");
    if (ho) { hizliEkle(u, m, +ho.dataset.ho, img); return; }
    if (e.target.closest("[data-hizli]")) { hizliEkle(u, m, OLCU[u.kat] ? OLCU[u.kat].vars : null, img); return; }
    if (e.target.closest("[data-arti]")) {
      if (u.kat === "Yüzük" && !tercihOlcu) { penAc(u, { metal: m }); bildir("Yüzük ölçünü seç"); }
      else hizliEkle(u, m, u.kat === "Yüzük" ? tercihOlcu : OLCU[u.kat] ? OLCU[u.kat].vars : null, img);
      return;
    }
    if (e.target.closest(".k-hizli")) return;
    penAc(u, { metal: m });
  });
  izgaraCiz();

  // ---------- ÜRÜN PENCERESİ ----------
  let pen = null;
  function penAc(u, o = {}) {
    pen = { u, metal: o.metal || kartMetal[u.id] || u.taban, ayar: o.ayar || 14, olcu: null, kazima: false, yazi: "" };
    if (u.kat === "Yüzük") pen.olcu = tercihOlcu;
    else if (OLCU[u.kat]) pen.olcu = o.cm || OLCU[u.kat].vars;
    penCiz();
    document.body.classList.add("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      segGuncelle($("#up-ayar"));
      const ray = $("#up-olcu"), on = $("#up-olcu .on, #up-olcu .tercih") || $('#up-olcu [data-o="14"]');
      if (ray && on) ray.scrollLeft = on.offsetLeft - ray.clientWidth / 2 + on.offsetWidth / 2;
      const k = $("#urun-pen .kapat"); k && k.focus({ preventScroll: true });
    });
  }
  function penKapat() {
    if (!document.body.classList.contains("pen-acik")) return;
    document.body.classList.remove("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "true");
  }
  function penCiz() {
    const { u } = pen, yz = u.kat === "Yüzük";
    const olculer = yz ? YUZUK_OLCU : OLCU[u.kat] ? OLCU[u.kat].liste : null;
    const olcuBaslik = yz ? "Yüzük ölçüsü" : u.kat === "Kolye" ? "Zincir boyu" : u.kat === "Bileklik" ? "Bilek ölçüsü" : "Ölçü";
    const tassiz = u.tas.startsWith("Taşsız");
    $("#urun-pen").innerHTML = `
      <div class="up-gorsel"><img id="up-img" src="f/${u.img}.webp" alt="${u.ad}" style="filter:${filtre(u.taban, pen.metal)}">
        <div class="muhur" aria-hidden="true"><svg class="donen" viewBox="0 0 100 100"><defs><path id="muhur-yol" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0"/></defs><text><textPath href="#muhur-yol">SERTİFİKALI · KARAT ATÖLYE · 1987 ·</textPath></text></svg><svg class="orta"><use href="#i-muhur"/></svg></div>
      </div>
      <div class="up-bilgi">
        <button type="button" class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="etiket">${u.kat} · Ref. ${u.ref}</span>
        <h3>${u.ad}</h3>
        <div class="yildiz"><b>★★★★★</b>4,9 · ${60 + (u.f % 140)} değerlendirme</div>
        <div class="up-fiyat" id="up-fiyat"></div>
        <div class="up-satir"><div class="secici-bas"><span class="etiket">Metal</span><span class="secici-deger" id="up-metal-ad"></span></div>
          <div class="metal-sec" id="up-metal">${METAL_SIRA.map((k) => `<button type="button" data-metal="${k}" aria-label="${METAL[k].ad}"></button>`).join("")}</div></div>
        <div class="up-satir"><div class="secici-bas"><span class="etiket">Ayar</span><span class="secici-deger" id="up-ayar-ad"></span></div>
          <div class="seg" id="up-ayar"><i></i><button type="button" data-ayar="14">14K</button><button type="button" data-ayar="18">18K</button></div></div>
        <div class="up-satir"><div class="secici-bas"><span class="etiket">${olcuBaslik}</span><span class="secici-deger" id="up-olcu-ad"></span></div>
          <div class="olcu-ray" id="up-olcu">${olculer ? olculer.map((o) => `<button type="button" data-o="${o}" class="${yz && o === tercihOlcu ? "tercih" : ""}">${o}${yz ? "" : " cm"}</button>`).join("") : `<span class="tek">Tek ölçü · ayarlanabilir kilit</span>`}</div>
          ${yz ? `<button type="button" class="metin-btn" data-olcer style="margin:6px 0 0">Ölçümü bilmiyorum → Yüzük ölçer</button>` : ""}
        </div>
        <label class="kazima"><input type="checkbox" id="up-kazima"><span class="anahtar"></span><span>Kişisel kazıma<small>+200 TL</small></span></label>
        <div class="kazima-alan" id="kazima-alan"><div><input id="up-yazi" maxlength="14" placeholder="Ör. E & D · 14.02" autocomplete="off"><div class="kz-bant" id="kz-bant"><span id="kz-yazi">E & D · 14.02</span></div></div></div>
        <div class="sertifika-satir"><svg><use href="#i-muhur"/></svg><div><b>Sertifikalı ürün</b><small>${tassiz ? "Altın ayar belgesi" : "Taş sertifikası"} ve 2 yıl garanti belgesiyle, mühürlü kutuda gönderilir.</small></div></div>
        <button type="button" class="btn altin tam" id="up-ekle"></button>
        <details open><summary>Ürün detayı</summary><p id="up-detay"></p></details>
        <details><summary>Kargo, değişim ve bakım</summary><p>1–2 iş gününde sigortalı kargoyla, kimlik kontrolüyle teslim edilir. Ölçü uymazsa 30 gün içinde ücretsiz değişim. Ömür boyu ücretsiz temizlik ve parlatma.</p></details>
      </div>`;
    penGuncelle();
  }
  function penGuncelle() {
    const { u, metal, ayar, olcu, kazima } = pen, yz = u.kat === "Yüzük";
    const f = fiyat(u, metal, ayar, kazima ? 200 : 0);
    $("#up-fiyat").textContent = tl(f);
    $("#up-img").style.filter = filtre(u.taban, metal);
    $("#up-metal-ad").textContent = METAL[metal].ad;
    $$("#up-metal button").forEach((b) => b.classList.toggle("on", b.dataset.metal === metal));
    $("#up-ayar-ad").textContent = AYAR[ayar].ad;
    $$("#up-ayar button").forEach((b) => b.classList.toggle("on", +b.dataset.ayar === ayar));
    segGuncelle($("#up-ayar"));
    $$("#up-olcu button").forEach((b) => b.classList.toggle("on", +b.dataset.o === olcu));
    $("#up-olcu-ad").textContent = olcu ? (yz ? `TR ${olcu} · iç çap ${sayi((olcu + 40) / Math.PI)} mm` : `${olcu} cm`) : yz || OLCU[u.kat] ? "Seçilmedi" : "";
    $("#kz-bant").className = "kz-bant " + metal;
    $("#up-ekle").textContent = `Sepete ekle · ${tl(f)}`;
    $("#up-detay").textContent = `${AYAR[ayar].ad.replace(" · ", " (")}) ${METAL[metal].ad.toLocaleLowerCase("tr-TR")}, yaklaşık ${sayi(u.g * AYAR[ayar].g, 2)} gram. Taş: ${u.tas}${u.ct !== "—" ? `, toplam ${u.ct}` : ""}. Atölyede elde bitirilir; rodaj ve parlatma dahildir.`;
  }
  const up = $("#urun-pen");
  up.addEventListener("click", (e) => {
    if (!pen) return;
    if (e.target.closest("[data-kapat]")) return penKapat();
    const mb = e.target.closest("#up-metal button"); if (mb) { pen.metal = mb.dataset.metal; penGuncelle(); return; }
    const ab = e.target.closest("#up-ayar button"); if (ab) { pen.ayar = +ab.dataset.ayar; penGuncelle(); return; }
    const ob = e.target.closest("#up-olcu button"); if (ob) { pen.olcu = +ob.dataset.o; penGuncelle(); return; }
    if (e.target.closest("[data-olcer]")) { penKapat(); $("#olcer").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("#up-ekle")) {
      const { u, metal, ayar, olcu, kazima } = pen, yazi = pen.yazi.trim();
      if ((u.kat === "Yüzük" || OLCU[u.kat]) && !olcu) { bildir("Önce ölçü seç"); sallaAnim($("#up-olcu")); return; }
      if (kazima && !yazi) { bildir("Kazınacak yazıyı gir"); $("#up-yazi").focus(); return; }
      sepeteEkle({ key: `${u.id}-${metal}-${ayar}-${olcu || ""}-${kazima ? yazi : ""}`, ad: u.ad, alt: altYazi(u, metal, ayar, olcu, kazima ? yazi : ""), f: fiyat(u, metal, ayar, kazima ? 200 : 0), img: u.img, fx: u.fx, fy: u.fy }, $("#up-img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 560);
    }
  });
  up.addEventListener("change", (e) => {
    if (e.target.id !== "up-kazima") return;
    pen.kazima = e.target.checked;
    $("#kazima-alan").classList.toggle("acik", pen.kazima);
    penGuncelle();
    if (pen.kazima) setTimeout(() => $("#up-yazi").focus({ preventScroll: true }), 320);
  });
  up.addEventListener("input", (e) => { if (e.target.id === "up-yazi") { pen.yazi = e.target.value; $("#kz-yazi").textContent = pen.yazi || "E & D · 14.02"; } });
  up.addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g) return;
    const r = g.getBoundingClientRect(), im = $("#up-img");
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.9)";
  });
  up.addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("#up-img").style.transform = ""; });

  // ---------- 4. HEDİYE KUTUSU ----------
  const KUTU = { kadife: { ad: "Kadife", f: 0 }, deri: { ad: "Deri", f: 350 }, ahsap: { ad: "Ahşap", f: 450 } };
  const HD_PARCA = ["dugum", "lina", "halka", "sonsuz", "tac", "kar"];
  const YUVA_X = [22, 50, 78];
  const kutu = $("#kutu-3d"), hdS = $("#hd-sahne");
  let hdKutu = "kadife";
  const hdYuva = [null, null, null];
  $("#kutu-sec").innerHTML = Object.entries(KUTU).map(([k, v]) => `<button type="button" data-kutu="${k}" class="${k === hdKutu ? "on" : ""}"><span class="ks-ornek ${k}"></span><b>${v.ad}</b><small>${v.f ? "+" + tl(v.f) : "Hediye"}</small></button>`).join("");
  $("#hd-parcalar").innerHTML = HD_PARCA.map((id) => { const u = U(id); return `<button type="button" class="hp" data-p="${id}"><span class="r" style="${kadraj(u.img, u.fx, u.fy, 2.2, 1)}"></span><span class="ad">${u.ad}<small>${tl(u.f)}</small></span><span class="durum">+</span></button>`; }).join("");
  const kapakAc = () => kutu.classList.remove("kapali");
  $("#kutu-sec").addEventListener("click", (e) => {
    const b = e.target.closest("[data-kutu]"); if (!b || b.dataset.kutu === hdKutu) return;
    hdKutu = b.dataset.kutu;
    $$("#kutu-sec button").forEach((x) => x.classList.toggle("on", x === b));
    kutu.classList.add("kapali");
    clearTimeout(kutu._t);
    kutu._t = setTimeout(() => {
      kutu.classList.remove("kadife", "deri", "ahsap"); kutu.classList.add(hdKutu);
      kutu._t = setTimeout(kapakAc, 160);
    }, 760);
    hdOzet();
  });
  function parcaKoy(i) {
    const u = U(hdYuva[i]), el = document.createElement("span");
    el.className = "k-parca"; el.dataset.y = i;
    el.style.cssText = kadraj(u.img, u.fx, u.fy, 2.4, 1) + `;left:${YUVA_X[i]}%`;
    el.title = `${u.ad} · çıkarmak için dokun`;
    $("#k-parcalar").appendChild(el);
    kapakAc();
    setTimeout(() => {
      const r = el.getBoundingClientRect(), s = hdS.getBoundingClientRect();
      const x = ((r.left + r.width / 2 - s.left) / s.width) * 100, y = ((r.top + r.height / 2 - s.top) / s.height) * 100;
      parilda($("#hd-par"), x - 1.5, y - 1.5, 0.9);
      setTimeout(() => parilda($("#hd-par"), x + 2, y + 1, 0.6), 220);
    }, 760);
  }
  function parcaCikar(i) {
    const el = $(`.k-parca[data-y="${i}"]`, kutu);
    hdYuva[i] = null;
    if (el) { el.classList.add("cik"); el.removeAttribute("data-y"); setTimeout(() => el.remove(), 460); }
  }
  const hdIndirim = (n) => (n >= 3 ? 0.15 : n === 2 ? 0.08 : 0);
  function hdHesap() {
    const ps = hdYuva.filter(Boolean).map(U), ara = ps.reduce((t, u) => t + u.f, 0), ind = Math.round(ara * hdIndirim(ps.length)), k = KUTU[hdKutu].f;
    return { ps, ara, ind, k, top: ara - ind + k };
  }
  function hdOzet() {
    const h = hdHesap(), oran = Math.round(hdIndirim(h.ps.length) * 100);
    $("#hd-ozet").innerHTML = `<div><span>Parçalar (${h.ps.length})</span><span>${tl(h.ara)}</span></div>${h.ind ? `<div class="ind"><span>Set indirimi · %${oran}</span><span>−${tl(h.ind)}</span></div>` : ""}<div><span>${KUTU[hdKutu].ad} kutu</span><span>${h.k ? tl(h.k) : "Hediye"}</span></div><div><span>El yazısı not kartı</span><span>Hediye</span></div><div class="top"><span>Toplam</span><span>${h.ind ? `<s>${tl(h.ara + h.k)}</s>` : ""}${tl(h.top)}</span></div>`;
    $("#hd-ekle").textContent = h.ps.length ? `Hepsini sepete ekle · ${tl(h.top)}` : "Önce kutuya parça ekle";
  }
  function hdGuncelle() {
    const n = hdYuva.filter(Boolean).length;
    $$("#hd-parcalar .hp").forEach((b) => {
      const on = hdYuva.includes(b.dataset.p);
      b.classList.toggle("on", on); b.classList.toggle("kilit", !on && n >= 3);
      $(".durum", b).textContent = on ? "✓" : "+";
      b.setAttribute("aria-pressed", on);
    });
    $("#hd-adet").textContent = `${n} / 3`;
    $("#hi-dolu").style.width = (n / 3) * 100 + "%";
    $$(".hi-etiket span").forEach((s) => s.classList.toggle("on", +s.dataset.n <= n));
    $("#hd-bos").classList.toggle("gizle", n > 0);
    hdOzet();
  }
  $("#hd-parcalar").addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    const id = b.dataset.p, i = hdYuva.indexOf(id);
    if (i >= 0) parcaCikar(i);
    else {
      const bos = hdYuva.indexOf(null);
      if (bos < 0) { bildir("Kutu doldu · en fazla 3 parça"); sallaAnim($("#hd-parcalar")); return; }
      hdYuva[bos] = id; parcaKoy(bos);
      const n = hdYuva.filter(Boolean).length;
      if (n === 2) bildir("İkinci parça · %8 set indirimi açıldı");
      if (n === 3) bildir("Kutu tamam · %15 set indirimi");
    }
    hdGuncelle();
  });
  $("#k-parcalar").addEventListener("click", (e) => {
    const p = e.target.closest(".k-parca[data-y]"); if (!p) return;
    e.stopPropagation(); parcaCikar(+p.dataset.y); hdGuncelle();
  });
  hdS.addEventListener("click", (e) => { if (e.target.closest(".not-kart, .k-parca")) return; kutu.classList.toggle("kapali"); });
  hdS.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = hdS.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5;
    kutu.style.setProperty("--rz", (-16 + dx * 18).toFixed(1) + "deg");
  });
  hdS.addEventListener("pointerleave", () => kutu.style.removeProperty("--rz"));
  birKez(hdS, () => setTimeout(kapakAc, 350), 0.45);
  // not kartı
  const notMetin = $("#not-metin"), notKimden = $("#not-kimden"), nk = $("#not-kart");
  notMetin.addEventListener("input", () => {
    $("#not-onizleme").textContent = notMetin.value.trim() ? notMetin.value : "Her ışıltısında beni hatırla.";
    $("#not-say").textContent = `${notMetin.value.length} / 120`;
    nk.classList.add("yaz"); clearTimeout(nk._t); nk._t = setTimeout(() => nk.classList.remove("yaz"), 450);
  });
  notKimden.addEventListener("input", () => { $("#not-imza").textContent = notKimden.value.trim() || "Sevgiyle"; });
  // teslim tarihi
  const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
  const gunEkle = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const isoOku = (s) => { const [y, m, g] = s.split("-").map(Number); return new Date(y, m - 1, g); };
  const sevgililer = (() => { let v = new Date(bugun.getFullYear(), 1, 14); if (bugun >= gunEkle(v, -1)) v = new Date(bugun.getFullYear() + 1, 1, 14); return v; })();
  const yarin = gunEkle(bugun, 1), yilSonu = new Date(bugun.getFullYear(), 11, 30);
  const teslim = $("#teslim");
  teslim.min = iso(yarin); teslim.max = iso(gunEkle(bugun, 150)); teslim.value = iso(gunEkle(bugun, 3));
  const CIPLER = [{ ad: "Yarın", d: yarin }];
  if (yilSonu > yarin) CIPLER.push({ ad: "Yılbaşı öncesi", d: yilSonu });
  CIPLER.push({ ad: "14 Şubat öncesi", d: gunEkle(sevgililer, -2) });
  $("#tarih-cip").innerHTML = CIPLER.map((c) => `<button type="button" data-d="${iso(c.d)}">${c.ad}</button>`).join("");
  function teslimGuncelle() {
    if (!teslim.value || teslim.value < teslim.min) teslim.value = teslim.min;
    const d = isoOku(teslim.value), sOnce = d < sevgililer;
    const yOnce = d.getFullYear() === bugun.getFullYear() && d.getMonth() === 11 && d.getDate() <= 31 && bugun.getMonth() === 11;
    $("#teslim-gun").textContent = d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
    $("#teslim-rozet").innerHTML = `<span class="${sOnce ? "evet" : "hayir"}"><svg><use href="#i-kalp"/></svg>${sOnce ? "Sevgililer günü öncesi teslim" : "Sevgililer günü sonrası"}</span>${yOnce ? `<span class="evet">Yılbaşı öncesi</span>` : ""}<span class="hayir">${d.getDay() === 0 ? "Pazar · özel kurye" : "Sigortalı kurye"}</span>`;
    $("#hd-rozet").classList.toggle("gizle", !sOnce);
    $$("#tarih-cip button").forEach((b) => b.classList.toggle("on", b.dataset.d === teslim.value));
  }
  teslim.addEventListener("change", teslimGuncelle);
  $("#tarih-cip").addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; teslim.value = b.dataset.d; teslimGuncelle(); });
  $("#hd-ekle").onclick = () => {
    const h = hdHesap();
    if (!h.ps.length) { bildir("Önce kutuya en az bir parça ekle"); sallaAnim($("#hd-parcalar")); return; }
    const tarih = isoOku(teslim.value).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
    const oran = Math.round(hdIndirim(h.ps.length) * 100);
    sepeteEkle({ key: "kutu-" + Date.now(), ad: `Hediye kutusu · ${KUTU[hdKutu].ad}`, alt: `${h.ps.map((u) => u.ad).join(", ")}${oran ? ` · %${oran} set indirimi` : ""} · not kartı · ${tarih} teslim`, f: h.top, img: h.ps[0].img, fx: h.ps[0].fx, fy: h.ps[0].fy }, $(".k-parca[data-y]", kutu) || hdS);
    kutu.classList.add("kapali");
    bildir("Hediye kutusu kapandı ve sepete eklendi");
    setTimeout(sepetAc, 1100);
  };
  teslimGuncelle(); hdGuncelle();

  // ---------- 5. YÜZÜK ÖLÇER ----------
  const KART = { uzun: 85.6, kisa: 53.98 };
  const olS = $("#ol-sahne"), kalib = $("#kalib"), capR = $("#cap");
  let pxmm = (() => { try { const v = parseFloat(localStorage.getItem("karat-pxmm")); if (v > 1.5 && v < 12) return v; } catch (_) {} return mobil() ? 5.6 : 3.9; })();
  const dikey = () => olS.clientWidth < 520;
  function kalibSinir() {
    const enMm = dikey() ? KART.kisa : KART.uzun;
    const max = Math.max(2.6, Math.min((olS.clientWidth - 36) / enMm, 9));
    kalib.min = 2.2; kalib.max = max.toFixed(2);
    pxmm = sinir(pxmm, 2.2, max);
  }
  function kalibCiz() {
    const dk = dikey();
    olS.classList.toggle("dikey", dk);
    const en = (dk ? KART.kisa : KART.uzun) * pxmm, boy = (dk ? KART.uzun : KART.kisa) * pxmm;
    const kc = $("#kart-cerceve");
    kc.style.width = en.toFixed(1) + "px"; kc.style.height = boy.toFixed(1) + "px";
    $("#kc-en").textContent = (dk ? "54" : "85,6") + " mm";
    $("#kc-boy").textContent = (dk ? "85,6" : "54") + " mm";
    olS.style.setProperty("--pxmm", pxmm.toFixed(3));
    olS.style.minHeight = Math.round(Math.max(mobil() ? 540 : 580, boy + 110)) + "px";
    kalib.value = pxmm; aralikBoya(kalib);
    $("#kalib-deger").textContent = sayi(pxmm, 2) + " px/mm";
    halkaCiz();
  }
  const SK = Array.from({ length: 25 }, (_, i) => i + 6);
  $("#ol-skala").innerHTML = `<div>${SK.map((n) => `<span data-n="${n}">${n}</span>`).join("")}</div>`;
  const trOlcu = () => Math.round(Math.PI * +capR.value - 40);
  function halkaCiz() {
    const d = +capR.value, cevre = Math.PI * d, tr = Math.round(cevre - 40), abd = Math.round(((cevre - 36.5) / 2.55) * 2) / 2;
    const h = $("#halka-olcu"); h.style.width = h.style.height = (d * pxmm).toFixed(1) + "px";
    $("#halka-mm").textContent = sayi(d) + " mm";
    $("#ol-tr").textContent = tr;
    $("#ol-cap").textContent = sayi(d) + " mm";
    $("#ol-cevre").textContent = sayi(cevre) + " mm";
    $("#ol-abd").textContent = sayi(abd, abd % 1 ? 1 : 0);
    $("#cap-deger").textContent = sayi(d) + " mm";
    aralikBoya(capR);
    const i = SK.indexOf(sinir(tr, 6, 30));
    $$("#ol-skala span").forEach((s) => s.classList.toggle("on", +s.dataset.n === tr));
    $("#ol-skala > div").style.transform = `translateX(${-(i * 36 + 18)}px)`;
    const cmm = sinir(Math.floor((olS.clientWidth - 70) / pxmm / 10) * 10, 10, 40);
    $("#cetvel-cizgi").style.width = (cmm * pxmm).toFixed(1) + "px";
    $("#cetvel-son").textContent = cmm + " mm";
  }
  function olAdim(n) {
    $$("#ol-sekme button").forEach((b) => b.classList.toggle("on", +b.dataset.ol === n));
    $$(".ol-icerik").forEach((x) => x.classList.toggle("on", +x.dataset.ol === n));
    $("#ol-kart-alan").classList.toggle("on", n === 1);
    $("#ol-halka-alan").classList.toggle("on", n === 2);
    $("#ol-not").textContent = n === 1 ? "Ekrana dik bak, kartı ekrana tam yasla" : "Yüzüğü ekrana yatır, iç kenarı çizgiye oturt";
  }
  const pxAyarla = (v) => { pxmm = sinir(v, +kalib.min, +kalib.max); kalibCiz(); };
  kalib.addEventListener("input", () => pxAyarla(+kalib.value));
  $("#kalib-eksi").onclick = () => pxAyarla(pxmm - 0.02);
  $("#kalib-arti").onclick = () => pxAyarla(pxmm + 0.02);
  $("#kalib-tamam").onclick = () => { try { localStorage.setItem("karat-pxmm", pxmm.toFixed(3)); } catch (_) {} olAdim(2); bildir("Ekran kalibre edildi · şimdi yüzüğünü koy"); };
  $("#kalib-atla").onclick = () => { olAdim(2); bildir("Tahmini ölçek kullanılıyor · sonuç bir ölçü sapabilir"); };
  const capAyarla = (v) => { capR.value = sinir(Math.round(v * 10) / 10, 14, 23); halkaCiz(); };
  capR.addEventListener("input", halkaCiz);
  $("#cap-eksi").onclick = () => capAyarla(+capR.value - 0.1);
  $("#cap-arti").onclick = () => capAyarla(+capR.value + 0.1);
  $("#ol-geri").onclick = () => olAdim(1);
  $("#ol-sekme").addEventListener("click", (e) => { const b = e.target.closest("[data-ol]"); if (b) olAdim(+b.dataset.ol); });
  $("#ol-kaydet").onclick = () => {
    tercihOlcu = trOlcu();
    izgaraCiz(); katSec("Yüzük");
    bildir(`TR ${tercihOlcu} ölçün kaydedildi · yüzüklerde ön seçili`);
    setTimeout(() => $("#koleksiyon").scrollIntoView({ behavior: "smooth" }), 450);
  };
  kalibSinir(); kalibCiz();

  // ---------- GENEL OLAYLAR ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
  });
  function boyutla() {
    isikOlc(); tozBoyut();
    lupOlc(); if (!lAktif) { lupPark(); lx = ltx; ly = lty; } lupYaz();
    $$(".seg").forEach(segGuncelle);
    kalibSinir(); kalibCiz();
  }
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(boyutla, 120); });
  lupOlc(); lupPark(); lx = ltx; ly = lty; lupYaz(); lupPanel(true); requestAnimationFrame(lupKare);
  isikOlc();
  $$(".seg").forEach(segGuncelle);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { $$(".seg").forEach(segGuncelle); isikOlc(); });
  addEventListener("load", () => { isikOlc(); lupOlc(); lupYaz(); });
})();
