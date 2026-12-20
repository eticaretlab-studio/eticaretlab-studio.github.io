(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const kis = (a, b, c) => Math.max(b, Math.min(c, a));
  const img = (i) => `f/${i}.webp`;
  // Telefonda bellek: f/k/ altında 640 px kopyalar; tarayıcı srcset ile ekrana uygun olanı seçer
  const kucuk = (i) => `f/k/${i}.webp`;
  const GEN = (i) => (/-y$/.test(i) ? 800 : /-k$/.test(i) && !/^p/.test(i) ? 900 : i[0] === "l" && !i.includes("-") ? 1100 : 1000);
  const setW = (i) => `f/k/${i}.webp 640w, f/${i}.webp ${GEN(i)}w`;
  const resim = (i, s) => `src="${kucuk(i)}" srcset="${setW(i)}" sizes="${s}"`;
  const KART_S = "(max-width:820px) 46vw, (max-width:1000px) 31vw, 24vw";
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Beyaz zeminli ürün fotoğrafları: kart zemininde "multiply" ile sıcak tona oturur
  const BEYAZ = new Set(["p4", "p4-y", "p5", "p5-y", "p6-r", "p6-y", "p8-r", "p8-y", "p9-r", "p9-y", "p1-r", "p1-y", "l13", "l13-y", "l14", "l14-y"]);
  const sinif = (i, ek = "") => [ek, BEYAZ.has(i) ? "mx" : ""].filter(Boolean).join(" ");
  const KAT = { el: "El çantası", omuz: "Omuz çantası", capraz: "Çapraz çanta", sirt: "Sırt çantası" };
  const UCRETSIZ = 2000;
  const X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  // ---------- VERİ ----------
  const URUN = [
    { id: "kubbe", ad: "Kubbe", kat: ["el", "aksam"], f: 3490, rz: "Çok satan", bv: 1,
      r: [{ ad: "Siyah", k: "#1d1b1c", g: ["l1", "l3"] }, { ad: "Kiraz", k: "#9d1b2a", g: ["l7", "l3"] }],
      b: [{ ad: "Mini", o: [24, 18, 11], d: -500 }, { ad: "Orta", o: [30, 22, 14], d: 0 }],
      sap: "12 cm", kayis: "55 cm, çıkarılabilir", deri: "Epi dokulu, preslenmiş dana derisi" },
    { id: "mira", ad: "Mira tote", kat: ["el", "omuz"], f: 3290, rz: "Yeni",
      r: [{ ad: "Taş", k: "#d8d1c4", g: ["l4-k", "l9"] }, { ad: "Antrasit", k: "#3d3836", g: ["l8", "l8-y"] }],
      b: [{ ad: "Orta", o: [30, 24, 12], d: 0 }, { ad: "Büyük", o: [34, 27, 14], d: 350 }],
      sap: "13 cm", kayis: "32 cm, çıkarılabilir", deri: "Dokulu kanvas gövde, siyah dana derisi tırnaklar" },
    { id: "silindir", ad: "Silindir", kat: ["el", "omuz"], f: 2990,
      r: [{ ad: "Bordo", k: "#6b1e2e", g: ["l6-k", "l2"] }, { ad: "Siyah", k: "#18181b", g: ["p2", "p2-y"] }],
      b: [{ ad: "Orta", o: [28, 18, 16], d: 0 }, { ad: "Büyük", o: [34, 22, 19], d: 400 }],
      sap: "16 cm", kayis: "50 cm, çıkarılabilir", deri: "El boyaması, antik görünümlü dana derisi" },
    { id: "konyak", ad: "Konyak cepli çanta", kat: ["el", "omuz"], f: 4290,
      r: [{ ad: "Konyak", k: "#a5582a", g: ["p4", "p4-y"] }],
      b: [{ ad: "Orta", o: [32, 24, 14], d: 0 }, { ad: "Büyük", o: [38, 28, 16], d: 450 }],
      sap: "14 cm", kayis: "110 cm, ayarlanabilir", deri: "Bitkisel tabaklanmış, cilalı dana derisi" },
    { id: "kroko", ad: "Kroko shopper", kat: ["omuz"], f: 3890,
      r: [{ ad: "Nude", k: "#c7a483", g: ["l5", "l5-y"] }], b: [{ ad: "Büyük", o: [36, 30, 14], d: 0 }],
      sap: "30 cm", deri: "Kroko baskılı dana derisi, ekru yan panel" },
    { id: "zincir", ad: "Zincirli mini çanta", kat: ["capraz", "omuz", "aksam"], f: 2590, rz: "Yeni",
      r: [{ ad: "Kiraz", k: "#9b1424", g: ["l10-y", "l10"] }], b: [{ ad: "Mini", o: [18, 14, 6], d: 0 }],
      kayis: "Zincir, 55 cm", deri: "Düz kuzu derisi, altın kaplama zincir" },
    { id: "postaci", ad: "Postacı çanta", kat: ["capraz"], f: 4890,
      r: [{ ad: "Kahve", k: "#4a2b1d", g: ["p6-r", "p6-y"] }], b: [{ ad: "Büyük", o: [38, 28, 10], d: 0 }],
      sap: "7 cm", kayis: "48–60 cm, ayarlanabilir", deri: "Yağlı (pull-up) dana derisi; 13 inç dizüstü sığar" },
    { id: "percin", ad: "Perçinli shopper", kat: ["el", "omuz"], f: 4590, e: 5390,
      r: [{ ad: "Taba", k: "#b06a35", g: ["p5", "p5-y"] }], b: [{ ad: "Büyük", o: [40, 30, 15], d: 0 }],
      sap: "22 cm", kayis: "115 cm, çıkarılabilir", deri: "Eskitme taba dana derisi, pirinç perçinler" },
    { id: "kapakli", ad: "Kroko kapaklı çapraz", kat: ["capraz", "omuz", "aksam"], f: 2290,
      r: [{ ad: "Siyah", k: "#141414", g: ["l14", "l14-y"] }], b: [{ ad: "Mini", o: [22, 17, 8], d: 0 }],
      sap: "6 cm", kayis: "52 cm, ayarlanabilir", deri: "Kroko baskılı dana derisi" },
    { id: "zarf", ad: "Zarf kapaklı çanta", kat: ["el"], f: 2390,
      r: [{ ad: "Hardal", k: "#d9a514", g: ["p8-r", "p8-y"] }], b: [{ ad: "Orta", o: [27, 21, 11], d: 0 }],
      sap: "11 cm", deri: "Kroko baskılı rugan dana derisi" },
    { id: "ciftcep", ad: "Çift cepli çanta", kat: ["omuz", "capraz"], f: 2190, e: 2590,
      r: [{ ad: "Taba", k: "#97522a", g: ["p9-r", "p9-y"] }], b: [{ ad: "Orta", o: [28, 19, 8], d: 0 }],
      kayis: "55 cm, ayarlanabilir", deri: "Bitkisel tabaklanmış dana derisi" },
    { id: "krom", ad: "Krom halka çanta", kat: ["el", "aksam"], f: 3190,
      r: [{ ad: "Gümüş", k: "#c9cbcf", g: ["l11-y", "l11"] }], b: [{ ad: "Mini", o: [22, 16, 7], d: 0 }],
      sap: "Halka sap", deri: "Metalik kaplamalı kuzu derisi" },
    { id: "sirt", ad: "Kapaklı sırt çantası", kat: ["sirt"], f: 2490,
      r: [{ ad: "Siyah", k: "#1b1d24", g: ["p3", "p3-y"] }], b: [{ ad: "Orta", o: [25, 30, 12], d: 0 }],
      sap: "5 cm", kayis: "Askılar 60–80 cm", deri: "Mat dana derisi" },
    { id: "satchel", ad: "Okul satchel", kat: ["el", "capraz"], f: 2690,
      r: [{ ad: "Gri", k: "#9c9a9d", g: ["p1-r", "p1-y"] }], b: [{ ad: "Mini", o: [22, 17, 8], d: 0 }],
      sap: "6 cm", kayis: "55 cm, çıkarılabilir", deri: "Kabartılı dana derisi, pirinç tokalar" },
    { id: "pebble", ad: "Pebble mini çapraz", kat: ["capraz"], f: 1690,
      r: [{ ad: "Desenli", k: "#e8e5df", g: ["l13", "l13-y"] }], b: [{ ad: "Mini", o: [18, 14, 6], d: 0 }],
      kayis: "Zincir, 50–56 cm", deri: "Jakarlı kanvas, deri biye ve zincir askı" },
    { id: "kutu", ad: "Kutu seyahat çantası", kat: ["el"], f: 1990,
      r: [{ ad: "Mercan", k: "#e9876a", g: ["l12-y", "l12"] }], b: [{ ad: "Orta", o: [26, 18, 12], d: 0 }],
      sap: "9 cm", deri: "Sert kabuk gövde, dana derisi sap" },
  ];
  const U = (id) => URUN.find((u) => u.id === id);
  const fiyat = (u, bi = u.bv || 0) => u.f + u.b[bi].d;

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const menuKapat = () => { document.body.classList.remove("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", "false"); };
  $("#menu-btn").onclick = () => { const a = document.body.classList.toggle("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", String(a)); };
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) menuKapat(); });
  $("#ara-btn").onclick = () => bildir("Demo: arama bu tasarımda gösterilmiyor");
  $("#hesap-btn").onclick = () => bildir("Demo: hesap sayfası bu tasarımda gösterilmiyor");
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); bildir("Teşekkürler, bültene katıldın"); });

  // Kaydırınca beliren öğeler
  const gorIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("gor"); gorIO.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }) : null;
  const gozle = (el) => (gorIO ? gorIO.observe(el) : el.classList.add("gor"));

  // ---------- SEPET ----------
  const sepet = [];
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0), adet = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = adet;
    $(".ck-bas h3").textContent = adet ? `Sepet (${adet})` : "Sepet";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya ${tl(kalan)} kaldı.` : "Kargo ücretsiz.") + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r"><img class="${sinif(s.gi)}" src="${kucuk(s.gi)}" alt=""></div><div><b style="font-weight:400">${s.ad}</b><small>${s.not}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><span>${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos">Sepetin boş.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `<div class="t"><span>Ara toplam</span><span>${tl(top)}</span></div><small>KDV dahil. Kargo ödeme adımında hesaplanır.</small><button class="btn" id="odeme">Ödemeye geç</button>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a, s = sepet[i]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(i, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { menuKapat(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
    else menuKapat();
  });
  sepetCiz();

  // ---------- DERİ ÇANTALAR · ASKI RAFI ----------
  const RAF = ["konyak", "postaci", "percin", "zarf", "ciftcep", "satchel"];
  const SALINIM = [0, 22, 8, 30, 4, 16]; // askı boyu farkları (px)
  const pist = $("#raf-pist"), ray = $("#ray"), bar = $("#raf-bar");
  ray.innerHTML = `<i class="cubuk"></i>` + RAF.map((id, i) => {
    const u = U(id), g = u.r[0].g[0];
    return `<div class="aski" data-i="${i}">
      <svg class="kanca" viewBox="0 0 14 26" aria-hidden="true"><path d="M7 0v13"/><circle cx="7" cy="18" r="4.6"/></svg>
      <div class="sarkac"><svg class="kayis" aria-hidden="true"></svg>
        <button class="kart" data-id="${id}" aria-label="${u.ad}, ${tl(fiyat(u))}. Ürünü incele"><img class="${sinif(g)}" ${resim(g, "(max-width:820px) 58vw, 262px")} alt="" draggable="false" ${i > 3 ? 'loading="lazy" decoding="async"' : ""}></button>
      </div>
      <div class="etiket"><span>${u.ad}</span><span>${tl(fiyat(u))}</span></div>
    </div>`;
  }).join("");
  const askilar = $$(".aski", ray).map((el, i) => ({ el, s: $(".sarkac", el), k: $(".kart", el), sv: $(".kayis", el), d: SALINIM[i], th: 0, om: 0 }));
  let off = 0, v = 0, hedef = null, sur = null, son = performance.now(), oncekiOff = 0, vRaf = 0, rafAcc = 0, rafGorunur = false, sonSurukleme = 0, dRaf = 0;
  let minOff = 0, pistW = 1, rayW = 1, adimPx = 300;
  function kayisCiz() {
    const taban = innerWidth < 820 ? 38 : 48;
    askilar.forEach((a) => {
      const W = a.k.offsetWidth, L = taban + a.d, x1 = W * 0.2, x2 = W * 0.8, cx = W / 2;
      a.sv.setAttribute("viewBox", `0 0 ${W} ${L}`); a.sv.setAttribute("width", W); a.sv.setAttribute("height", L);
      a.sv.innerHTML = `<path d="M${x1} ${L - 7}L${cx} 0L${x2} ${L - 7}"/><circle cx="${x1}" cy="${L - 3.6}" r="3.4"/><circle cx="${x2}" cy="${L - 3.6}" r="3.4"/>`;
    });
  }
  function rafOlc() {
    kayisCiz();
    pistW = pist.clientWidth; rayW = ray.offsetWidth; minOff = Math.min(0, pistW - rayW);
    adimPx = askilar.length > 1 ? askilar[1].el.offsetLeft - askilar[0].el.offsetLeft : 300;
    off = kis(off, minOff, 0); if (hedef !== null) hedef = kis(hedef, minOff, 0);
    bar.style.width = Math.min(100, (pistW / rayW) * 100) + "%";
    ilerlemeCiz(); uyan();
  }
  function ilerlemeCiz() {
    const tw = Math.min(100, (pistW / rayW) * 100), oran = minOff ? kis(off / minOff, 0, 1) : 0;
    bar.style.left = (oran * (100 - tw)).toFixed(2) + "%";
    $("#raf-geri").disabled = oran < 0.01; $("#raf-ileri").disabled = oran > 0.99 || !minOff;
  }
  const K = 28, C = 3.1, SINIR = 9;
  // Döngü yalnızca bir şey hareket ederken döner; askılar durulunca uyur, dokunuş/kaydırma/görünürlük uyandırır
  function uyan() {
    if (dRaf || !rafGorunur || document.hidden) return;
    son = performance.now(); dRaf = requestAnimationFrame(dongu);
  }
  function dongu(t) {
    dRaf = 0;
    const dt = Math.min(0.034, Math.max(0.001, (t - son) / 1000)); son = t;
    if (rafGorunur) {
      if (!sur) {
        if (hedef !== null) { off += (hedef - off) * (1 - Math.exp(-dt * 7)); if (Math.abs(hedef - off) < 0.4) { off = hedef; hedef = null; } }
        else if (Math.abs(v) > 2) { off += v * dt; v *= Math.pow(0.04, dt); }
        else v = 0;
        if (off > 0) { off += -off * (1 - Math.exp(-dt * 12)); v *= 0.5; if (off < 0.3) off = 0; }
        else if (off < minOff) { off += (minOff - off) * (1 - Math.exp(-dt * 12)); v *= 0.5; if (minOff - off < 0.3) off = minOff; }
      }
      const hiz = (off - oncekiOff) / dt; oncekiOff = off;
      const ivme = (hiz - vRaf) / dt; vRaf = hiz; rafAcc += (ivme - rafAcc) * 0.2;
      ray.style.transform = `translate3d(${off.toFixed(2)}px,0,0)`;
      const itki = azHareket ? 0 : kis(rafAcc * 0.004, -55, 55);
      for (const a of askilar) {
        const al = -K * a.th - C * a.om + itki;
        a.om += al * dt; a.th += a.om * dt;
        if (a.th > SINIR) { a.th = SINIR; a.om *= -0.3; } else if (a.th < -SINIR) { a.th = -SINIR; a.om *= -0.3; }
        if (Math.abs(a.th) < 0.003 && Math.abs(a.om) < 0.02) { a.th = 0; a.om = 0; }
        a.s.style.transform = `rotate(${a.th.toFixed(3)}deg)`;
      }
      ilerlemeCiz();
    }
    if (Math.abs(rafAcc) < 1) rafAcc = 0;
    const hareket = sur || hedef !== null || v !== 0 || off > 0 || off < minOff || rafAcc !== 0 || askilar.some((a) => a.th || a.om);
    if (hareket && rafGorunur && !document.hidden) dRaf = requestAnimationFrame(dongu);
  }
  // Üzerinden geçince imlecin yönüne göre hafifçe sallanır
  pist.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    sur = { x0: e.clientX, o0: off, m: 0, id: e.pointerId, yakala: false, ornek: [{ x: e.clientX, t: performance.now() }] };
    hedef = null; v = 0; uyan();
  });
  pist.addEventListener("pointermove", (e) => {
    if (sur && e.pointerId === sur.id) {
      const dx = e.clientX - sur.x0; sur.m = Math.max(sur.m, Math.abs(dx));
      if (sur.m > 5 && !sur.yakala) { sur.yakala = true; try { pist.setPointerCapture(e.pointerId); } catch (_) {} pist.classList.add("tut"); }
      if (sur.yakala) {
        let n = sur.o0 + dx;
        if (n > 0) n *= 0.35; else if (n < minOff) n = minOff + (n - minOff) * 0.35;
        off = n; uyan();
      }
      sur.ornek.push({ x: e.clientX, t: performance.now() }); if (sur.ornek.length > 6) sur.ornek.shift();
      return;
    }
    if (e.pointerType === "touch" || azHareket) return;
    const k = e.target.closest(".kart"); if (!k) return;
    const a = askilar[+k.closest(".aski").dataset.i];
    a.om = kis(a.om - kis(e.movementX || 0, -20, 20) * 1.1, -34, 34); uyan();
  });
  const birak = (e, iptal) => {
    if (!sur || e.pointerId !== sur.id) return;
    const o = sur.ornek, a = o[0], b = o[o.length - 1], sure = (b.t - a.t) / 1000;
    v = !iptal && sur.yakala && sure > 0.008 && performance.now() - b.t < 90 ? kis((b.x - a.x) / sure, -3800, 3800) : 0;
    if (sur.yakala) sonSurukleme = performance.now();
    pist.classList.remove("tut"); sur = null; uyan();
  };
  pist.addEventListener("pointerup", (e) => birak(e, false));
  pist.addEventListener("pointercancel", (e) => birak(e, true));
  pist.addEventListener("wheel", (e) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!d) return;
    e.preventDefault();
    hedef = kis((hedef ?? off) - d * 1.1, minOff, 0); v = 0; uyan();
  }, { passive: false });
  const rafGit = (yon) => { const i = Math.round(-(hedef ?? off) / adimPx) + yon; hedef = kis(-i * adimPx, minOff, 0); v = 0; uyan(); };
  $("#raf-geri").onclick = () => rafGit(-1);
  $("#raf-ileri").onclick = () => rafGit(1);
  pist.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); rafGit(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); rafGit(-1); }
  });
  ray.addEventListener("focusin", (e) => {
    const a = e.target.closest(".aski"); if (!a || sur) return;
    const l = a.offsetLeft, w = a.offsetWidth;
    if (l + off < 16 || l + w + off > pistW - 16) { hedef = kis(-(l - (pistW - w) / 2), minOff, 0); v = 0; uyan(); }
  });
  ray.addEventListener("click", (e) => {
    const k = e.target.closest(".kart"); if (!k || performance.now() - sonSurukleme < 80) return;
    askilar[+k.closest(".aski").dataset.i].om += 26; uyan();
    penAc(U(k.dataset.id), 0, { kaynak: $("img", k) });
  });
  let ilkGiris = true;
  new IntersectionObserver((es) => es.forEach((en) => {
    rafGorunur = en.isIntersecting;
    $("#raf").classList.toggle("canli", rafGorunur);
    if (rafGorunur && ilkGiris && !azHareket) {
      ilkGiris = false;
      askilar.forEach((a, i) => setTimeout(() => { a.om += (i % 2 ? -1 : 1) * (15 + (i % 3) * 3); uyan(); }, 120 + i * 90));
    }
    uyan();
  }), { threshold: 0.15 }).observe(pist);
  document.addEventListener("visibilitychange", uyan);
  rafOlc();

  // ---------- AKŞAM ----------
  $("#ak-urunler").innerHTML = ["zincir", "krom"].map((id) => {
    const u = U(id), g = u.r[0].g[0];
    return `<a class="ak-k" href="#koleksiyon" data-id="${id}"><div class="r"><img ${resim(g, "210px")} alt="${u.ad}" loading="lazy" decoding="async"></div><b>${u.ad}</b><span>${tl(fiyat(u))}</span></a>`;
  }).join("");
  $("#ak-urunler").addEventListener("click", (e) => {
    const a = e.target.closest(".ak-k"); if (!a) return;
    e.preventDefault(); penAc(U(a.dataset.id), 0, { kaynak: $("img", a) });
  });
  $("#ak-link").addEventListener("click", (e) => { e.preventDefault(); filtrele("aksam"); $("#koleksiyon").scrollIntoView({ behavior: azHareket ? "auto" : "smooth" }); });
  // Hafif paralaks (en fazla 30px)
  const akFoto = $(".ak-foto"), akImg = $("#ak-img");
  let pxBekle = false;
  const paralaks = () => {
    pxBekle = false;
    const r = akFoto.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = kis((r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2), -1, 1);
    akImg.style.transform = `translate3d(0,${(p * 30).toFixed(1)}px,0)`;
  };
  if (!azHareket) { addEventListener("scroll", () => { if (!pxBekle) { pxBekle = true; requestAnimationFrame(paralaks); } }, { passive: true }); paralaks(); }

  // ---------- KOLEKSİYON ----------
  const SIRA = ["kubbe", "mira", "silindir", "konyak", "kroko", "zincir", "postaci", "percin", "kapakli", "zarf", "ciftcep", "krom", "sirt", "satchel", "pebble", "kutu"];
  const ILK = 12;
  let acik = false, filtre = "hepsi";
  const renkSec = {};
  $("#izgara").innerHTML = SIRA.map((id) => {
    const u = U(id), r = u.r[0], b = u.b[u.bv || 0];
    const etk = u.e ? `<span class="etk">%${Math.round((1 - u.f / u.e) * 100)} indirim</span>` : u.rz ? `<span class="etk">${u.rz}</span>` : "";
    return `<article class="uk" data-id="${id}">
      <div class="uk-g" role="button" tabindex="0" aria-label="${u.ad} ürününü incele">
        <img class="${sinif(r.g[0], "a")}" ${resim(r.g[0], KART_S)} alt="${u.ad} · ${r.ad}" loading="lazy" decoding="async">
        <img class="${sinif(r.g[1], "b")}" ${resim(r.g[1], KART_S)} alt="" loading="lazy" decoding="async">
        ${etk}
        <button class="hizli" data-hizli aria-label="${u.ad} sepete ekle"><span>Hızlı ekle · ${b.ad}</span></button>
      </div>
      <div class="uk-alt"><h3>${u.ad}</h3><span class="f">${tl(fiyat(u))}${u.e ? `<s>${tl(u.e + b.d)}</s>` : ""}</span></div>
      <div class="noktalar">${u.r.map((x, i) => `<button data-ri="${i}" class="${i ? "" : "on"}" style="background:${x.k}" aria-label="Renk: ${x.ad}" title="${x.ad}"></button>`).join("")}</div>
    </article>`;
  }).join("");
  function izgaraGoster() {
    let n = 0;
    $$("#izgara .uk").forEach((kart) => {
      const u = U(kart.dataset.id), uygun = filtre === "hepsi" || u.kat.includes(filtre);
      const goster = uygun && (filtre !== "hepsi" || acik || n < ILK);
      if (uygun) n++;
      const once = kart.hidden;
      kart.hidden = !goster;
      if (goster && once && !azHareket) { kart.classList.remove("gel"); void kart.offsetWidth; kart.classList.add("gel"); }
    });
    $(".kol-alt").hidden = filtre !== "hepsi" || acik;
  }
  function filtrele(k) {
    filtre = k;
    $$("#filtre button").forEach((x) => x.classList.toggle("on", x.dataset.k === k));
    izgaraGoster();
  }
  function renkDegis(kart, i) {
    const u = U(kart.dataset.id), r = u.r[i], a = $("img.a", kart), b = $("img.b", kart);
    if ((renkSec[u.id] || 0) === i) return;
    renkSec[u.id] = i;
    $$(".noktalar button", kart).forEach((x, j) => x.classList.toggle("on", j === i));
    a.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => a.classList.remove("gecis");
      a.onload = bitti; a.srcset = setW(r.g[0]); a.src = kucuk(r.g[0]); a.alt = `${u.ad} · ${r.ad}`; a.className = sinif(r.g[0], "a gecis");
      b.srcset = setW(r.g[1]); b.src = kucuk(r.g[1]); b.className = sinif(r.g[1], "b");
      if (a.complete) bitti();
    }, 240);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = U(kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    if (e.target.closest("[data-hizli]")) {
      const bi = u.bv || 0, b = u.b[bi], r = u.r[ri];
      sepeteEkle({ key: `${u.id}|${ri}|${bi}`, ad: u.ad, not: `${r.ad} · ${b.ad}`, f: fiyat(u, bi), gi: r.g[0] });
      bildir(`${u.ad} sepete eklendi`);
      return;
    }
    if (e.target.closest(".uk-g")) penAc(u, ri, { kaynak: $("img.a", kart) });
  });
  $("#izgara").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("uk-g")) { e.preventDefault(); const kart = e.target.closest(".uk"); const u = U(kart.dataset.id); penAc(u, renkSec[u.id] || 0, { kaynak: $("img.a", kart) }); }
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) filtrele(b.dataset.k); });
  $("#daha").onclick = () => { acik = true; izgaraGoster(); };
  izgaraGoster();

  // ---------- ATÖLYEDEN ----------
  const DETAY = [
    { i: "d2", ad: "Dikiş", t: "Mumlu keten iplikle, 2,5 cm'de sekiz saraç dikişi. Kenarlar üç kat boyanır.", alt: "Konyak dana derisi, elde boyanmış kenar" },
    { i: "d3-k", ad: "Deri", t: "Bitkisel tabaklanmış tam tahıl dana derisi. Kullandıkça koyulaşır, patina kazanır.", alt: "Tam tahıl yüzey, zımparasız" },
    { i: "d1", ad: "Donanım", t: "Dökme pirinç halkalar ve sap bağlantıları, elde cilalanır.", alt: "Pirinç sap bağlantısı" },
  ];
  let atI = 0, atTok = 0;
  $("#at-katlar").innerHTML = DETAY.map((d, i) => `<div class="at-kat${i ? "" : " on"}"><img ${resim(d.i, "(max-width:820px) calc(100vw - 40px), 560px")} alt="${d.alt}" draggable="false" loading="lazy" decoding="async"></div>`).join("");
  $("#at-liste").innerHTML = DETAY.map((d, i) => `<li><button data-d="${i}" class="${i ? "" : "on"}" aria-pressed="${i ? "false" : "true"}"><b>${d.ad}</b><span>${d.t}</span></button></li>`).join("");
  $("#at-alt").textContent = DETAY[0].alt;
  function atGit(i) {
    i = (i + DETAY.length) % DETAY.length;
    if (i === atI) return;
    const katlar = $$(".at-kat");
    katlar.forEach((k) => k.classList.remove("once"));
    katlar[atI].classList.remove("on"); katlar[atI].classList.add("once");
    const y = katlar[i], yi = $("img", y), tok = ++atTok;
    y.style.transition = "none"; yi.style.transition = "none";
    y.classList.remove("on", "once"); void y.offsetWidth;
    atI = i;
    const basla = () => { if (tok !== atTok) return; y.style.transition = ""; yi.style.transition = ""; void y.offsetWidth; y.classList.add("on"); };
    yi.complete ? basla() : (yi.decode ? yi.decode().then(basla, basla) : (yi.onload = basla));
    $$("#at-liste button").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", String(j === i)); });
    $("#at-alt").textContent = DETAY[i].alt;
  }
  const liste = $("#at-liste");
  liste.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) atGit(+b.dataset.d); });
  liste.addEventListener("mouseover", (e) => { const b = e.target.closest("[data-d]"); if (b && matchMedia("(hover:hover)").matches) atGit(+b.dataset.d); });
  liste.addEventListener("focusin", (e) => { const b = e.target.closest("[data-d]"); if (b) atGit(+b.dataset.d); });
  // Fotoğrafta yatay kaydırma: sonraki / önceki
  const katlar = $("#at-katlar");
  let atX = null;
  katlar.addEventListener("pointerdown", (e) => { atX = e.clientX; });
  katlar.addEventListener("pointerup", (e) => { if (atX === null) return; const dx = e.clientX - atX; atX = null; if (Math.abs(dx) > 40) atGit(atI + (dx < 0 ? 1 : -1)); });
  katlar.addEventListener("pointercancel", () => { atX = null; });

  // ---------- ÜRÜN PENCERESİ ----------
  const pe = $("#urun-pen");
  let pen = null;
  function penFiyatYaz() {
    const u = pen.u, f = fiyat(u, pen.b);
    $("#up-fiyat").innerHTML = tl(f) + (u.e ? `<s>${tl(u.e + u.b[pen.b].d)}</s>` : "");
    $("#up-ekle").textContent = `Sepete ekle · ${tl(f)}`;
    $("#up-boy-ad").textContent = u.b[pen.b].ad;
    const sat = () => [["En", 0], ["Boy", 1], ["Derinlik", 2]].map(([ad, j]) => `<tr><th>${ad}</th>${u.b.map((b, i) => `<td class="${i === pen.b ? "on" : ""}">${b.o[j]} cm</td>`).join("")}</tr>`).join("");
    const not = [u.sap && (/\d/.test(u.sap) ? `Sap düşüşü ${u.sap}` : u.sap), u.kayis && `Kayış ${u.kayis}`].filter(Boolean).join(" · ");
    $("#up-olcu").innerHTML = `<h4>Ölçüler</h4><table><thead><tr><th></th>${u.b.map((b, i) => `<th class="${i === pen.b ? "on" : ""}">${b.ad}</th>`).join("")}</tr></thead><tbody>${sat()}</tbody></table>${not ? `<p>${not}</p>` : ""}`;
  }
  function penCiz() {
    const u = pen.u, r = u.r[pen.r], g = r.g, etk = u.e ? `<span class="etk">%${Math.round((1 - u.f / u.e) * 100)} indirim</span>` : u.rz ? `<span class="etk">${u.rz}</span>` : "";
    pe.innerHTML = `
      <button class="kapat-x" data-kapat aria-label="Kapat">${X}</button>
      <div class="up-g"><img id="up-img" class="${sinif(g[pen.gi])}" src="${img(g[pen.gi])}" alt="${u.ad} · ${r.ad}">${etk}
        <div class="up-kucuk">${g.map((s, i) => `<button data-g="${i}" class="${i === pen.gi ? "on" : ""}" aria-label="Görsel ${i + 1}"><img class="${sinif(s)}" src="${kucuk(s)}" alt=""></button>`).join("")}</div>
      </div>
      <div class="up-b">
        <span class="up-kat">${u.kat.filter((k) => KAT[k]).map((k) => KAT[k]).join(" · ")}</span>
        <h3>${u.ad}</h3>
        <div class="up-fiyat" id="up-fiyat"></div>
        <div class="up-sat"><span class="up-et">Renk <b>${r.ad}</b></span><div class="up-renk">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === pen.r ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}</div></div>
        <div class="up-sat"><span class="up-et">Boy <b id="up-boy-ad"></b></span><div class="up-boylar">${u.b.map((b, i) => `<button data-b="${i}" class="${i === pen.b ? "on" : ""}">${b.ad}${b.d ? `<small>${b.d > 0 ? "+" : "−"}${tl(Math.abs(b.d))}</small>` : ""}</button>`).join("")}</div></div>
        <button class="btn" data-pekle id="up-ekle"></button>
        <p class="up-mikro">2.000 TL üzeri ücretsiz kargo · 14 gün ücretsiz iade</p>
        <div class="olcu" id="up-olcu"></div>
        <details open><summary>Malzeme ve işçilik</summary><p>${u.deri}. Kenarlar elde boyanır, mumlu keten iplikle saraç dikişi atılır. Astar %100 pamuk kanvas.</p></details>
        <details><summary>Bakım</summary><p>Yılda iki kez renksiz deri kremi sür. Islanırsa gölgede, içini kâğıtla doldurarak kurut.</p></details>
        <details><summary>Kargo ve iade</summary><p>Siparişin 2 iş gününde kargoda. 14 gün içinde ücretsiz iade. Dikişleri ömür boyu ücretsiz onarıyoruz.</p></details>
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
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: r1.left + "px", top: r1.top + "px", width: r1.width + "px", height: r1.height + "px" })));
    setTimeout(() => { const h = $("#up-img"); if (h) h.style.opacity = 1; c.style.opacity = 0; setTimeout(() => c.remove(), 260); }, 620);
  }
  function penAc(u, ri = 0, ops = {}) {
    pen = { u, r: Math.min(ri, u.r.length - 1), b: Math.min(u.bv || 0, u.b.length - 1), gi: 0 };
    penCiz(); pe.scrollTop = 0;
    pe.setAttribute("aria-hidden", "false");
    sepetKapat(); menuKapat();
    if (ops.kaynak && !azHareket && innerWidth > 820) flip(ops.kaynak); else document.body.classList.add("pen-acik");
    setTimeout(() => { const k = $("[data-kapat]", pe); if (k) k.focus({ preventScroll: true }); }, 60);
  }
  function penKapat() { document.body.classList.remove("pen-acik"); pe.setAttribute("aria-hidden", "true"); }
  function penEkle() {
    const u = pen.u, r = u.r[pen.r], b = u.b[pen.b];
    sepeteEkle({ key: `${u.id}|${pen.r}|${pen.b}`, ad: u.ad, not: `${r.ad} · ${b.ad}`, f: fiyat(u, pen.b), gi: r.g[0] });
    setTimeout(() => { penKapat(); sepetAc(); }, 380);
  }
  pe.addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const gb = e.target.closest("[data-g]");
    if (gb) { pen.gi = +gb.dataset.g; const s = pen.u.r[pen.r].g[pen.gi], im = $("#up-img"); im.src = img(s); im.className = sinif(s); $$(".up-kucuk button", pe).forEach((b, i) => b.classList.toggle("on", i === pen.gi)); return; }
    const pr = e.target.closest("[data-pr]"); if (pr) { pen.r = +pr.dataset.pr; pen.gi = 0; penCiz(); return; }
    const bb = e.target.closest(".up-boylar [data-b]");
    if (bb) { pen.b = +bb.dataset.b; $$(".up-boylar button", pe).forEach((x) => x.classList.toggle("on", x === bb)); penFiyatYaz(); return; }
    if (e.target.closest("[data-pekle]")) penEkle();
  });
  pe.addEventListener("mousemove", (e) => {
    if (innerWidth <= 820) return;
    const g = e.target.closest(".up-g"); if (!g || e.target.closest(".up-kucuk")) return;
    const r = g.getBoundingClientRect(), im = $("#up-img");
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.6)";
  });
  pe.addEventListener("mouseout", (e) => { const g = e.target.closest(".up-g"); if (g && !g.contains(e.relatedTarget)) { const im = $("#up-img"); if (im) im.style.transform = ""; } });

  // ---------- GÖZLEM VE BOYUT ----------
  $$("[data-gor], .at-cerceve").forEach(gozle);
  let rzT = 0;
  addEventListener("resize", () => { cancelAnimationFrame(rzT); rzT = requestAnimationFrame(() => { rafOlc(); if (innerWidth > 820) menuKapat(); }); });
  addEventListener("load", rafOlc);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rafOlc);
})();
