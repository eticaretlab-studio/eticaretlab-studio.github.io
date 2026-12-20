(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const cm = (v) => (Math.round(v * 2) / 2).toLocaleString("tr-TR", { maximumFractionDigits: 1 });
  const pad = (n) => String(n).padStart(2, "0");
  const mobil = () => innerWidth <= 820;
  const ease = (t) => 1 - Math.pow(1 - t, 3);

  // ---------- BEDEN ÖLÇEKLERİ ----------
  const BEDEN = ["S", "M", "L", "XL", "XXL"];
  const BEL = ["46", "48", "50", "52", "54"];
  const OLCEK = { giy: BEDEN, alt: BEL, ayk: ["40", "41", "42", "43", "44"], sapka: ["57", "58", "59", "60"], std: ["Std"] };
  const TIP = { ceket: "giy", ust: "giy", kat: "giy", alt: "alt", ayk: "ayk", aks: "std", sapka: "sapka" };
  const KAT = { ceket: "ceket", ust: "ust", kat: "ust", alt: "alt" };
  const KALIP = ["Slim", "Regular", "Relaxed"];
  let tercih = null; // BEDEN indeksi
  const onSecim = (tip) => (tercih == null ? (tip === "std" ? "Std" : null) : tip === "giy" ? BEDEN[tercih] : tip === "alt" ? BEL[tercih] : tip === "std" ? "Std" : null);
  const oran = (src) => (/\/d\d/.test(src) ? 1 : /\/p\d/.test(src) ? 1.25 : 1.5);

  // Kırpılmış görsel: x,y odak (%), z yakınlaştırma (görsel genişliği / kutu genişliği), a kutu oranı (g/y)
  function kr(src, x, y, z, a, cls = "") {
    const r = oran(src);
    z = Math.max(z, 1, 1 / (r * a));
    const sy = z * r * a;
    const p = (c, s) => (Math.abs(s - 1) < 0.001 ? 50 : Math.max(0, Math.min(100, ((0.5 - (c / 100) * s) / (1 - s)) * 100)));
    return `<div class="kr ${cls}" style="background-image:url(${src});background-size:${(z * 100).toFixed(1)}% auto;background-position:${p(x, z).toFixed(1)}% ${p(y, sy).toFixed(1)}%"></div>`;
  }
  const kucuk = (s, a) => kr(s.img, s.x ?? 50, s.y ?? 28, s.z ?? 1, a);
  const bedenHTML = (liste, secili, yok = []) => liste.map((b) => `<button data-b="${b}" class="${b === secili ? "on" : ""}" ${yok.includes(b) ? "disabled" : ""}>${b}</button>`).join("");

  // ---------- VERİ ----------
  const LOOK = [
    { m: "l1", ad: "Gece yarısı", p: [
      { t: "ceket", ad: "Siyah yün takım ceketi", f: 4290, x: 47, y: 33 },
      { t: "alt", ad: "Siyah takım pantolonu", f: 1890, x: 50, y: 70 },
      { t: "ayk", ad: "Siyah deri derby", f: 2390, x: 52, y: 92 } ] },
    { m: "l9", ad: "Pas palto", p: [
      { t: "ceket", ad: "Pas rengi yün palto", f: 5490, x: 70, y: 48 },
      { t: "ust", ad: "Beyaz ağır pamuk tişört", f: 790, x: 50, y: 36 },
      { t: "alt", ad: "Kiremit kumaş pantolon", f: 1690, x: 40, y: 55 },
      { t: "ayk", ad: "Siyah deri bot", f: 2990, x: 55, y: 84 } ] },
    { m: "l13", ad: "Yeşil oda", p: [
      { t: "ust", ad: "Gri merinos boğazlı triko", f: 1490, x: 52, y: 38 },
      { t: "alt", ad: "Beyaz kumaş pantolon", f: 1390, x: 45, y: 70 },
      { t: "ayk", ad: "Bej koşu ayakkabısı", f: 2390, x: 41, y: 92 } ] },
    { m: "l7", ad: "Lacivert kruvaze", p: [
      { t: "ceket", ad: "Lacivert kruvaze ceket", f: 4690, x: 62, y: 35 },
      { t: "alt", ad: "Lacivert takım pantolonu", f: 1990, x: 30, y: 55 },
      { t: "ayk", ad: "Kahve chelsea bot", f: 2790, x: 36, y: 81 } ] },
    { m: "l12", ad: "Turuncu stüdyo", p: [
      { t: "ust", ad: "Beyaz basic tişört", f: 590, x: 40, y: 30 },
      { t: "alt", ad: "Gri slim chino", f: 1390, x: 60, y: 52 },
      { t: "ayk", ad: "Taba chelsea bot", f: 2790, x: 30, y: 88 } ] },
    { m: "l2", ad: "Monokrom", p: [
      { t: "ust", ad: "Siyah merinos triko", f: 1590, x: 38, y: 28 },
      { t: "alt", ad: "Siyah slim pantolon", f: 1490, x: 32, y: 62 },
      { t: "ayk", ad: "Siyah penny loafer", f: 2590, x: 77, y: 73 } ] },
    { m: "l8", ad: "Taş rengi", p: [
      { t: "ceket", ad: "Taş rengi kruvaze ceket", f: 4490, x: 47, y: 57 },
      { t: "aks", ad: "Siyah ipek kravat", f: 590, x: 38, y: 45 },
      { t: "alt", ad: "Taş rengi takım pantolonu", f: 1990, x: 42, y: 88 } ] },
    { m: "l10", ad: "Gri tonlar", p: [
      { t: "ceket", ad: "Gri yün blazer", f: 3890, x: 74, y: 34 },
      { t: "aks", ad: "Antrasit yün atkı", f: 690, x: 55, y: 36 },
      { t: "alt", ad: "Taş chino", f: 1290, x: 60, y: 55 },
      { t: "ayk", ad: "Taba deri bot", f: 2790, x: 27, y: 73 } ] },
    { m: "l3", ad: "Hafta sonu", p: [
      { t: "ust", ad: "Ekru triko polo", f: 1290, x: 52, y: 42 },
      { t: "kat", ad: "Lacivert pamuk kazak", f: 1390, x: 36, y: 31 },
      { t: "alt", ad: "Koyu indigo jean", f: 1690, x: 48, y: 62 },
      { t: "ayk", ad: "Gri süet sneaker", f: 2190, x: 55, y: 87 } ] },
    { m: "l11", ad: "Kazayağı", p: [
      { t: "ceket", ad: "Kazayağı desen blazer", f: 3990, x: 28, y: 52 },
      { t: "ust", ad: "Beyaz poplin gömlek", f: 990, x: 43, y: 40 },
      { t: "aks", ad: "Siyah örgü kravat", f: 590, x: 48, y: 52 },
      { t: "alt", ad: "Siyah geniş paça pantolon", f: 1890, x: 45, y: 88 } ] },
    { m: "l5", ad: "Yaz katmanı", p: [
      { t: "ceket", ad: "Bej keten gömlek ceket", f: 1790, x: 56, y: 36 },
      { t: "ust", ad: "Bordo fitilli tişört", f: 690, x: 38, y: 40 },
      { t: "alt", ad: "Bej keten şort", f: 890, x: 40, y: 58 },
      { t: "ayk", ad: "Siyah kanvas sneaker", f: 1490, x: 43, y: 79 } ] },
    { m: "l4", ad: "Lacivert polo", p: [
      { t: "ust", ad: "Lacivert triko polo", f: 1190, x: 37, y: 47 },
      { t: "alt", ad: "Bej chino pantolon", f: 1290, x: 57, y: 92 } ] },
    { m: "l6", ad: "Siyah beyaz", p: [
      { t: "ceket", ad: "Siyah ince yün ceket", f: 3790, x: 28, y: 62 },
      { t: "ust", ad: "Beyaz poplin gömlek", f: 990, x: 43, y: 34 },
      { t: "aks", ad: "Siyah ipek kravat", f: 590, x: 52, y: 40 } ] },
  ];

  const KUMAS = [
    { d: "d2", kod: "RDG-F01", ad: "İnce fitil kadife", gr: 320, kar: [["Pamuk", 98], ["Elastan", 2]], dok: "21 fitil kadife", mev: [2, 3], m: [55, 76, 30], u: { ad: "Fitilli kadife gömlek ceket", f: 2190, t: "ceket" } },
    { d: "d1", kod: "RDG-F02", ad: "Fırçalanmış pamuk kanvas", gr: 280, kar: [["Pamuk", 100]], dok: "2/1 dimi, fırçalı", mev: [0, 2], m: [72, 48, 10], u: { ad: "Kanvas gömlek ceket", f: 1890, t: "ceket" } },
    { d: "d3", kod: "RDG-F03", ad: "Yün flanel", gr: 340, kar: [["Yün", 70], ["Polyamid", 30]], dok: "Fırçalı flanel dimi", mev: [2, 3], m: [60, 88, 15], u: { ad: "Flanel gömlek ceket", f: 2490, t: "ceket" } },
    { d: "d4", kod: "RDG-F04", ad: "Melanj süprem jarse", gr: 180, kar: [["Pamuk", 95], ["Elastan", 5]], dok: "Tek plaka süprem örme", mev: [0, 1, 2, 3], m: [86, 30, 70], u: { ad: "Melanj basic tişört", f: 590, t: "ust" } },
    { d: "d5", kod: "RDG-F05", ad: "Çizgili merinos kaşmir", gr: 260, kar: [["Merinos", 80], ["Kaşmir", 20]], dok: "Jakarlı ince örgü", mev: [2, 3], m: [74, 92, 55], u: { ad: "Çizgili kaşmir atkı", f: 1290, t: "aks" } },
    { d: "d6", kod: "RDG-F06", ad: "Teknik softshell", gr: 230, kar: [["Polyester", 88], ["Elastan", 12]], dok: "3 katman laminasyon", mev: [0, 2], m: [45, 62, 82], u: { ad: "Softshell kapüşonlu ceket", f: 2790, t: "ceket" } },
  ];

  const KAPSUL = [
    { k: "ceket", ad: "Ceket", ops: [
      { id: "c1", ad: "Lacivert kruvaze ceket", f: 4690, m: "l7", x: 60, y: 36, z: 2.3 },
      { id: "c2", ad: "Gri yün blazer", f: 3890, m: "l10", x: 70, y: 36, z: 2.2 },
      { id: "c3", ad: "Kazayağı desen blazer", f: 3990, m: "l11", x: 38, y: 50, z: 1.9 },
      { id: "c4", ad: "Pas rengi yün palto", f: 5490, m: "l9", x: 60, y: 44, z: 2 } ] },
    { k: "ust", ad: "Üst", ops: [
      { id: "u1", ad: "Gri merinos boğazlı triko", f: 1490, m: "l14", x: 50, y: 58, z: 1.5 },
      { id: "u2", ad: "Lacivert triko polo", f: 1190, m: "l4", x: 45, y: 48, z: 1.9 },
      { id: "u3", ad: "Beyaz basic tişört", f: 590, m: "l12", x: 42, y: 30, z: 2.5 },
      { id: "u4", ad: "Bordo fitilli tişört", f: 690, m: "l5", x: 40, y: 40, z: 2.8 } ] },
    { k: "alt", ad: "Alt", ops: [
      { id: "a1", ad: "Beyaz kumaş pantolon", f: 1390, m: "l13", x: 50, y: 68, z: 2 },
      { id: "a2", ad: "Taş chino", f: 1290, m: "l10", x: 50, y: 56, z: 2 },
      { id: "a3", ad: "Koyu indigo jean", f: 1690, m: "l3", x: 48, y: 64, z: 2.2 },
      { id: "a4", ad: "Gri slim chino", f: 1390, m: "l12", x: 58, y: 56, z: 2 } ] },
  ];

  const URUN = [
    { id: "triko", ad: "Gri merinos boğazlı triko", f: 1490, kat: "ust", i: "l14", h: "l13", rz: "Yeni", kumas: "%100 merinos yün · 280 g/m²", kalip: "Slim" },
    { id: "takim", ad: "Siyah yün takım elbise", f: 5790, e: 6990, kat: "ceket", i: "l1", h: "l6", kumas: "%98 yün %2 elastan · Super 110s", kalip: "Slim" },
    { id: "palto", ad: "Pas rengi yün palto", f: 5490, kat: "ceket", i: "l9", rz: "Çok satan", kumas: "%80 yün %20 kaşmir · 520 g/m²", kalip: "Relaxed" },
    { id: "kadife", ad: "Fitilli kadife gömlek ceket", f: 2190, kat: "ceket", i: "d2", h: "d1", kumas: "%98 pamuk %2 elastan · 320 g/m²", kalip: "Regular" },
    { id: "kasket", ad: "Herringbone yün kasket", f: 690, kat: "aks", tip: "sapka", i: "p2", kumas: "%100 yün tweed · saten astar" },
    { id: "kruvaze", ad: "Lacivert kruvaze ceket", f: 4690, kat: "ceket", i: "l7", kumas: "%100 yün · 260 g/m²", kalip: "Regular" },
    { id: "glen", ad: "Glen check yün ceket", f: 3690, e: 4290, kat: "ceket", i: "p3", kumas: "%70 yün %30 polyamid · flanel", kalip: "Regular" },
    { id: "baski", ad: "Grafik baskılı tişört", f: 590, kat: "ust", i: "p4", h: "d6", kumas: "%100 pamuk · 200 g/m²", kalip: "Relaxed" },
    { id: "polo", ad: "Lacivert triko polo", f: 1190, kat: "ust", i: "l4", kumas: "%100 pamuk · ince örgü", kalip: "Regular" },
    { id: "kazak", ad: "Fitilli pamuk kazak", f: 1390, kat: "ust", i: "p1", yok: ["S"], kumas: "%100 pamuk · ribana örgü", kalip: "Relaxed" },
    { id: "tisort", ad: "Beyaz basic tişört", f: 590, kat: "ust", i: "l12", kumas: "%100 Supima pamuk · 180 g/m²", kalip: "Regular" },
    { id: "tas", ad: "Taş rengi kruvaze takım", f: 6290, kat: "ceket", i: "l8", yok: ["XXL"], kumas: "%55 keten %45 yün · 240 g/m²", kalip: "Regular" },
  ];

  // ---------- GENEL ----------
  const kyz = ["Ücretsiz paça tadilatı", "Ölçü toleransı ±0,5 cm", "2.500 TL üzeri ücretsiz kargo", "Kombinde %10", "Kapsülde %12'ye varan indirim", "30 gün iade", "Kapıda ödeme", "Merinos · Kaşmir · Flanel"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span>`).join("");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  const titret = (el) => { if (!el) return; el.classList.remove("titre"); void el.offsetWidth; el.classList.add("titre"); };

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 2500;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden && s.f === k.f);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak, k.img);
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(el, src) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    const c = document.createElement("div"); c.className = "ucan";
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", backgroundImage: `url(${src})` });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + h.width / 2 - 12 + "px", top: h.top + 8 + "px", width: "24px", height: "24px", opacity: ".35" })));
    setTimeout(() => c.remove(), 850);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = adet;
    $("#ck-adet").textContent = adet ? `(${adet})` : "";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo ücretsiz.</b> Paça tadilatı da bizden.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k">${kucuk(s, 0.8)}<div>${s.ad}<small>${s.beden}${s.not ? " · " + s.not : ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos">Sepetin boş.<br><span class="etiket">Lookbook'tan bir görünüm seç</span></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `${ind > 0 ? `<div class="ind"><span>Kombin ve kapsül indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span class="etiket">Toplam</span><b>${tl(top)}</b></div><button class="btn vurgu tam" id="odeme">Güvenli ödemeye geç →</button>`
      : "";
    ksSay();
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

  // ---------- 1. LOOKBOOK ----------
  const serit = $("#serit");
  $("#looklar").innerHTML = LOOK.map((l, i) => {
    const top = l.p.reduce((t, p) => t + p.f, 0);
    return `<article class="look" data-i="${i}" style="--i:${i}" tabindex="0" aria-label="Look ${i + 1}: ${l.ad}, kombini incele">
      <div class="lk-g"><img src="f/${l.m}.webp" alt="${l.ad}" draggable="false" ${i > 3 ? 'loading="lazy"' : ""}>${l.p.map((p) => `<span class="on-nokta" style="left:${p.x}%;top:${p.y}%"></span>`).join("")}</div>
      <span class="kose k1"></span><span class="kose k2"></span><span class="kose k3"></span><span class="kose k4"></span>
      <div class="lk-ust"><span class="etiket">L/${pad(i + 1)}</span><span class="etiket">AW26</span></div>
      <div class="lk-alt"><div><b>${l.ad}</b><small>${l.p.length} parça · ${tl(top)}</small></div><span class="lk-ac" aria-hidden="true">+</span></div>
    </article>`;
  }).join("");
  const looklar = $$(".look");
  const lkg = looklar.map((l) => $(".lk-g", l));
  let lbRaf = 0;
  function lbGuncelle() {
    lbRaf = 0;
    const sw = serit.scrollWidth, cw = serit.clientWidth, sl = serit.scrollLeft;
    const c = $("#cetvel-i");
    c.style.width = (cw / sw) * 100 + "%";
    c.style.left = (sl / sw) * 100 + "%";
    const sr = serit.getBoundingClientRect(), mid = sr.left + cw / 2;
    looklar.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      // katman yalnızca ekrana yakın görünümlerde (14 büyük katman iOS'ta GPU belleğini şişiriyordu)
      if (r.right < sr.left - 200 || r.left > sr.right + 200) { if (lkg[i]._wc) { lkg[i].style.willChange = ""; lkg[i]._wc = 0; } return; }
      if (!lkg[i]._wc) { lkg[i].style.willChange = "transform"; lkg[i]._wc = 1; }
      const d = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / cw));
      lkg[i].style.transform = `translateX(${(-d * 3.6).toFixed(2)}%) scale(1.12)`;
    });
    $("#lb-sayac").textContent = `${pad(lbAktif() + 1)} / ${pad(LOOK.length)}`;
  }
  function lbAktif() {
    const sl = serit.scrollLeft; let en = 0, fark = Infinity;
    looklar.forEach((l, i) => { const f = Math.abs(l.offsetLeft - 28 - sl); if (f < fark) { fark = f; en = i; } });
    return en;
  }
  const lbIste = () => { if (!lbRaf) lbRaf = requestAnimationFrame(lbGuncelle); };
  serit.addEventListener("scroll", lbIste, { passive: true });
  addEventListener("resize", lbIste);
  const lbGit = (i) => { i = Math.max(0, Math.min(LOOK.length - 1, i)); serit.scrollTo({ left: looklar[i].offsetLeft - (mobil() ? 16 : 28), behavior: "smooth" }); };
  const lbAdim = (y) => { const a = lbAktif(); const sl = serit.scrollLeft; lbGit(y > 0 && sl < looklar[0].offsetLeft - 40 ? 0 : a + y); };
  $("#lb-ileri").onclick = () => lbAdim(1);
  $("#lb-geri").onclick = () => { if (lbAktif() === 0) serit.scrollTo({ left: 0, behavior: "smooth" }); else lbAdim(-1); };
  $("#cetvel").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); serit.scrollTo({ left: ((e.clientX - r.left) / r.width) * serit.scrollWidth - serit.clientWidth / 2, behavior: "smooth" }); });
  // fare ile sürükle + atalet
  let sx = null, sl0 = 0, suruklendi = false, hiz = 0, sonX = 0, sonT = 0, atalet = 0;
  serit.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(atalet); sx = e.clientX; sl0 = serit.scrollLeft; suruklendi = false; hiz = 0; sonX = e.clientX; sonT = performance.now();
  });
  addEventListener("pointermove", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    if (!suruklendi && Math.abs(dx) > 6) { suruklendi = true; serit.classList.add("surukle"); }
    if (suruklendi) {
      serit.scrollLeft = sl0 - dx;
      const t = performance.now(); hiz = (e.clientX - sonX) / Math.max(1, t - sonT); sonX = e.clientX; sonT = t;
    }
  });
  addEventListener("pointerup", () => {
    if (sx === null) return; sx = null;
    if (!suruklendi) return;
    serit.classList.remove("surukle");
    let v = hiz * 16;
    const kay = () => { if (Math.abs(v) < 0.4) return; serit.scrollLeft -= v; v *= 0.94; atalet = requestAnimationFrame(kay); };
    kay();
    setTimeout(() => (suruklendi = false), 0);
  });
  serit.addEventListener("click", (e) => {
    if (suruklendi) return;
    const l = e.target.closest(".look"); if (l) stlAc(+l.dataset.i, l);
  });
  serit.addEventListener("keydown", (e) => { const l = e.target.closest(".look"); if (l && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); stlAc(+l.dataset.i, l); } });
  lbGuncelle();

  // ---------- KOMBİNİ AL ----------
  let stlI = 0;
  const secim = {};
  const stlKey = (l, j) => `${l.m}-${j}`;
  function stlAc(i, kaynak) {
    stlI = i; stlCiz(true);
    document.body.classList.add("stl-acik"); $("#stl").setAttribute("aria-hidden", "false");
    if (kaynak) {
      const f = kaynak.getBoundingClientRect(), foto = $("#stl-foto"), s = foto.getBoundingClientRect();
      if (s.width) {
        foto.animate([{ transformOrigin: "0 0", transform: `translate(${f.left - s.left}px,${f.top - s.top}px) scale(${f.width / s.width},${f.height / s.height})` }, { transformOrigin: "0 0", transform: "none" }], { duration: 750, easing: "cubic-bezier(.22,.8,.2,1)" });
      }
    }
  }
  function stlKapat() { document.body.classList.remove("stl-acik"); $("#stl").setAttribute("aria-hidden", "true"); lbGit(stlI); }
  function stlCiz(ilk) {
    const l = LOOK[stlI];
    const img = $("#stl-img");
    img.src = `f/${l.m}.webp`; img.alt = l.ad;
    if (!ilk) { img.classList.remove("gecis"); void img.offsetWidth; img.classList.add("gecis"); }
    l.p.forEach((p, j) => { const k = stlKey(l, j); if (!secim[k]) { const o = onSecim(TIP[p.t]); if (o) secim[k] = o; } });
    $("#stl-nokta").innerHTML = l.p.map((p, j) => `<button class="hs ${p.x > 58 ? "sag-et" : ""} ${secim[stlKey(l, j)] ? "secili" : ""}" data-j="${j}" style="left:${p.x}%;top:${p.y}%;--i:${j}" aria-label="${p.ad}">${j + 1}<span class="et">${p.ad} · ${tl(p.f)}</span></button>`).join("");
    $("#stl-no").textContent = `Look ${pad(stlI + 1)} / ${pad(LOOK.length)} · Kombini al`;
    $("#stl-ad").textContent = l.ad;
    $("#stl-liste").innerHTML = l.p.map((p, j) => {
      const tip = TIP[p.t];
      return `<div class="parca" data-j="${j}">${kr(`f/${l.m}.webp`, p.x, p.y, 2.6, 76 / 96)}<div><div class="ust"><span><b>${p.ad}</b><br><small>${pad(j + 1)} · ${tl(p.f)}</small></span><button class="ekle" data-ekle="${j}" aria-label="Tek ekle">+</button></div><div class="bedenler" data-j="${j}">${bedenHTML(OLCEK[tip], secim[stlKey(l, j)])}</div></div></div>`;
    }).join("");
    $("#stl-liste").scrollTop = 0;
    stlAlt();
  }
  function stlAlt() {
    const l = LOOK[stlI], top = l.p.reduce((t, p) => t + p.f, 0);
    const tamam = l.p.filter((p, j) => secim[stlKey(l, j)]).length;
    $("#stl-alt").innerHTML = `<div class="ilerleme"><span>Beden ${tamam}/${l.p.length}&nbsp;</span>${l.p.map((p, j) => `<i class="${secim[stlKey(l, j)] ? "on" : ""}"></i>`).join("")}</div>
      <div class="toplam"><span>Kombinin tamamı <span class="rozet">−%10</span></span><span><s>${tl(top)}</s><b>${tl(top * 0.9)}</b></span></div>
      <button class="btn vurgu tam" id="stl-hepsi">Kombini sepete ekle</button>`;
    $$("#stl-nokta .hs").forEach((h) => h.classList.toggle("secili", !!secim[stlKey(l, +h.dataset.j)]));
  }
  function parcaEkle(j, indirim) {
    const l = LOOK[stlI], p = l.p[j], b = secim[stlKey(l, j)];
    if (!b) return false;
    const el = $(`.parca[data-j="${j}"] .kr`, $("#stl"));
    sepeteEkle({ key: stlKey(l, j), ad: p.ad, beden: b, f: indirim ? p.f * 0.9 : p.f, liste: p.f, img: `f/${l.m}.webp`, x: p.x, y: p.y, z: 2.6, not: indirim ? "Kombin %10" : "", kat: KAT[p.t] }, el);
    const eb = $(`.ekle[data-ekle="${j}"]`, $("#stl")); if (eb) { eb.textContent = "✓"; eb.classList.add("ok-tik"); setTimeout(() => { eb.textContent = "+"; eb.classList.remove("ok-tik"); }, 1400); }
    return true;
  }
  const isik = (j) => { $$("#stl-nokta .hs").forEach((n) => n.classList.toggle("isik", +n.dataset.j === j)); $$("#stl-liste .parca").forEach((p) => p.classList.toggle("isik", +p.dataset.j === j)); };
  $("#stl").addEventListener("click", (e) => {
    const bb = e.target.closest(".bedenler button");
    if (bb) { const j = +bb.parentElement.dataset.j; secim[stlKey(LOOK[stlI], j)] = bb.dataset.b; $$("button", bb.parentElement).forEach((x) => x.classList.toggle("on", x === bb)); stlAlt(); return; }
    const ek = e.target.closest("[data-ekle]");
    if (ek) { const j = +ek.dataset.ekle; if (!parcaEkle(j, false)) { bildir("Önce beden seç"); titret($(`.parca[data-j="${j}"]`)); } else bildir(`${LOOK[stlI].p[j].ad} sepette`); return; }
    if (e.target.id === "stl-hepsi") {
      const l = LOOK[stlI], eksik = l.p.map((p, j) => (secim[stlKey(l, j)] ? -1 : j)).filter((j) => j >= 0);
      if (eksik.length) { bildir(`${eksik.length} parça için beden seç`); eksik.forEach((j) => titret($(`.parca[data-j="${j}"]`))); $(`.parca[data-j="${eksik[0]}"]`).scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
      l.p.forEach((p, j) => setTimeout(() => parcaEkle(j, true), j * 150));
      setTimeout(() => { bildir(`${l.ad} kombini %10 indirimle sepette`); stlKapat(); setTimeout(sepetAc, 350); }, l.p.length * 150 + 500);
      return;
    }
    const hs = e.target.closest(".hs");
    if (hs) { const r = $(`.parca[data-j="${hs.dataset.j}"]`); r && r.scrollIntoView({ block: "nearest", behavior: "smooth" }); isik(+hs.dataset.j); if (r) titret(r); return; }
    if (e.target.closest("#stl-kapat")) return stlKapat();
    if (e.target.closest("#stl-geri")) { stlI = (stlI - 1 + LOOK.length) % LOOK.length; return stlCiz(); }
    if (e.target.closest("#stl-ileri")) { stlI = (stlI + 1) % LOOK.length; return stlCiz(); }
    if (e.target.classList.contains("stl-sahne")) stlKapat();
  });
  $("#stl").addEventListener("mouseover", (e) => { const h = e.target.closest(".hs, .parca"); if (h) isik(+h.dataset.j); });
  $("#stl").addEventListener("mouseleave", () => isik(-1));

  // klavye
  addEventListener("keydown", (e) => {
    const B = document.body.classList;
    if (e.key === "Escape") {
      if (B.contains("pen-acik")) return penKapat();
      if (B.contains("sepet-acik")) return sepetKapat();
      if (B.contains("stl-acik")) return stlKapat();
      return;
    }
    if (B.contains("pen-acik") || B.contains("sepet-acik")) return;
    if (B.contains("stl-acik")) {
      if (e.key === "ArrowRight") { stlI = (stlI + 1) % LOOK.length; stlCiz(); }
      if (e.key === "ArrowLeft") { stlI = (stlI - 1 + LOOK.length) % LOOK.length; stlCiz(); }
      return;
    }
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const r = $("#lookbook").getBoundingClientRect(); if (r.bottom < 120 || r.top > innerHeight - 120) return;
    if (e.key === "ArrowRight") { e.preventDefault(); $("#lb-ileri").click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); $("#lb-geri").click(); }
  });

  // ---------- 2. KUMAŞ LAB ----------
  let kI = -1, zoom = 3;
  const nm = $("#numune"), lup = $("#lup"), nimg = $("#numune-img");
  const MEV = $$("#spek-mev i");
  const MET = ["Nefes alma", "Sıcaklık", "Esneme"];
  $("#spek-met").innerHTML = MET.map((m) => `<div class="metre"><span class="etiket">${m}</span><div class="seg">${"<i></i>".repeat(20)}</div><b>0</b></div>`).join("");
  $("#kumaslar").innerHTML = KUMAS.map((k, i) => `<button class="kumas" data-k="${i}" role="tab"><span class="sw" style="background-image:url(f/${k.d}.webp)"></span><span><span class="etiket">${k.kod}</span><b>${k.ad}</b></span></button>`).join("");
  const metDeger = [0, 0, 0];
  let grDeger = 0;
  function sayac(el, from, to, sure = 800, fmt = (v) => Math.round(v)) {
    const t0 = performance.now();
    const ad = (t) => { const k = Math.min(1, (t - t0) / sure); el.textContent = fmt(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(ad); };
    requestAnimationFrame(ad);
  }
  function karistir(el, hedef) {
    const H = "ABCÇDEFGĞHIİKLMNOÖPRSŞTUÜVYZ0123456789/";
    let n = 0; clearInterval(el._t);
    el._t = setInterval(() => {
      n++;
      el.textContent = hedef.split("").map((c, i) => (c === " " ? " " : i < n * 1.2 - 4 ? c : H[(Math.random() * H.length) | 0])).join("");
      if (n * 1.2 - 4 > hedef.length) { clearInterval(el._t); el.textContent = hedef; }
    }, 28);
  }
  function kumasSec(i) {
    if (i === kI) return; kI = i;
    const k = KUMAS[i], src = `f/${k.d}.webp`;
    $$(".kumas").forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
    nimg.classList.add("gecis");
    setTimeout(() => { nimg.onload = () => nimg.classList.remove("gecis"); nimg.src = src; if (nimg.complete) nimg.classList.remove("gecis"); }, 220);
    lup.style.backgroundImage = `url(${src})`;
    $("#numune-kod").textContent = k.kod;
    karistir($("#spek-ad"), k.ad);
    sayac($("#spek-gr"), grDeger, k.gr, 900); grDeger = k.gr;
    const RENK = ["var(--kemik)", "var(--vurgu)", "#6a6e75"];
    $("#spek-kar").innerHTML = `<div class="bar">${k.kar.map(() => "<i></i>").join("")}</div><div class="et">${k.kar.map((c, j) => `<span style="--r:${RENK[j]}">%${c[1]} ${c[0]}</span>`).join("")}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => $$("#spek-kar .bar i").forEach((b, j) => (b.style.width = k.kar[j][1] + "%"))));
    karistir($("#spek-dok"), k.dok);
    MEV.forEach((m, j) => setTimeout(() => m.classList.toggle("on", k.mev.includes(j)), j * 70));
    $$("#spek-met .metre").forEach((el, j) => {
      const seg = $$(".seg i", el), hedef = Math.round(k.m[j] / 5), b = $("b", el);
      clearInterval(el._t);
      let c = $$(".seg i.on", el).length;
      el._t = setInterval(() => { if (c === hedef) return clearInterval(el._t); c += c < hedef ? 1 : -1; seg.forEach((s, n) => s.classList.toggle("on", n < c)); }, 32);
      sayac(b, metDeger[j], k.m[j], 700); metDeger[j] = k.m[j];
    });
    const img = KUMAS[i].d;
    $("#spek-urun").innerHTML = `${kr(`f/${img}.webp`, 50, 50, 1.3, 0.8)}<div><span class="etiket">Bu kumaştan</span><b>${k.u.ad}</b><small>${tl(k.u.f)}</small></div><button data-lab-ekle aria-label="Sepete ekle">+</button>`;
  }
  $("#kumaslar").addEventListener("click", (e) => { const b = e.target.closest(".kumas"); if (b) kumasSec(+b.dataset.k); });
  $("#spek-urun").addEventListener("click", (e) => {
    if (!e.target.closest("[data-lab-ekle]")) return;
    const k = KUMAS[kI], tip = TIP[k.u.t], b = onSecim(tip) || (tip === "std" ? "Std" : "M");
    sepeteEkle({ key: "lab-" + k.kod, ad: k.u.ad, beden: b, f: k.u.f, liste: k.u.f, img: `f/${k.d}.webp`, x: 50, y: 50, z: 1.3, not: k.ad, kat: KAT[k.u.t] }, $("#spek-urun .kr"));
    bildir(`${k.u.ad} · ${b} sepette${tercih == null && tip !== "std" ? " (bedeni sepette değiştirebilirsin)" : ""}`);
  });
  $("#zoomlar").addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (!b) return; zoom = +b.dataset.z; $$("#zoomlar button").forEach((x) => x.classList.toggle("on", x === b)); });
  function lupKonum(e) {
    if (e.target.closest(".zoomlar")) { lup.classList.remove("on"); return; }
    const r = nm.getBoundingClientRect();
    const x = Math.max(0, Math.min(r.width, e.clientX - r.left)), y = Math.max(0, Math.min(r.height, e.clientY - r.top));
    const dokunma = e.pointerType !== "mouse";
    const L = lup.offsetWidth;
    lup.style.left = x + "px"; lup.style.top = (dokunma ? Math.max(L / 2, y - L * 0.75) : y) + "px";
    lup.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
    lup.style.backgroundPosition = `${-(x * zoom - L / 2)}px ${-(y * zoom - L / 2)}px`;
    lup.classList.add("on");
    $("#numune-xy").textContent = `X ${(x / r.width).toFixed(2)} · Y ${(y / r.height).toFixed(2)} · ${String(zoom).replace(".", ",")}×`;
    $("#ipucu-lup").style.opacity = 0;
  }
  nm.addEventListener("pointerdown", lupKonum);
  nm.addEventListener("pointermove", lupKonum);
  nm.addEventListener("pointerleave", () => lup.classList.remove("on"));
  nm.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") lup.classList.remove("on"); });
  nm.addEventListener("pointercancel", () => lup.classList.remove("on"));
  new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { kumasSec(0); o.disconnect(); } }), { threshold: 0.25 }).observe($("#lab"));

  // ---------- 3. KALIP SEÇİCİ ----------
  const OLCU = [
    { id: "omuz", ad: "Omuz", b: [44, 46, 49], s: 1.5 },
    { id: "gogus", ad: "Göğüs", b: [102, 108, 118], s: 6 },
    { id: "bel", ad: "Bel", b: [82, 86, 92], s: 4 },
    { id: "paca", ad: "Paça", b: [16.5, 19, 22.5], s: 0.5 },
  ];
  const EK = [-1.6, 0, 2.8];
  let kalip = 1;
  const boy = $("#boy"), kilo = $("#kilo");
  const cur = { e: 0, omuz: 46, gogus: 108, bel: 86, paca: 19 };
  let tw = 0;
  function govde() {
    const b = +boy.value, k = +kilo.value;
    const gogus = 52 + 0.62 * k - 0.25 * (b - 175);
    const bel = 18 + 0.85 * k - 0.2 * (b - 175);
    let i = gogus < 96 ? 0 : gogus < 102 ? 1 : gogus < 108 ? 2 : gogus < 114 ? 3 : 4;
    const merkez = [93, 99, 105, 111, 117][i];
    const uyum = Math.round(Math.max(80, Math.min(98, 98 - Math.abs(gogus - merkez) * 2.2)));
    return { b, k, gogus, bel, i, uyum };
  }
  const hedefOlcu = (i, k) => { const o = {}; OLCU.forEach((m) => (o[m.id] = m.b[k] + (i - 1) * m.s)); o.e = EK[k] + (i - 1) * 0.5; return o; };
  function silCiz(v) {
    const e = v.e, Y = (y) => (y * 1.5).toFixed(2), X = (x) => x.toFixed(2);
    const P = (pts) => "M" + pts.map(([x, y]) => `${X(x)},${Y(y)}`).join("L") + "Z";
    $("#kp-sil").setAttribute("d",
      P([[50.5, 22.5], [57.5, 22.5], [66.5 + e * 0.4, 25.8], [69 + e, 33], [67 + e * 0.9, 50.5], [39.5 - e * 0.9, 50.5], [38.5 - e, 33], [40.5 - e * 0.4, 25.8]]) +
      P([[39.5 - e * 0.6, 51], [66.5 + e * 0.6, 51], [67.5 + e * 0.8, 88], [59 - e * 0.35, 88], [54, 61], [49 + e * 0.35, 88], [40 - e * 0.8, 88]]));
    const cizgi = (ad, val, x1, x2, y, yukari = true) => {
      const yy = y * 1.5, mx = (x1 + x2) / 2, txt = `${cm(val)} cm`, w = txt.length * 1.6 + 2.4, ty = yukari ? yy - 3.6 : yy + 3.6;
      return `<g class="olc"><line x1="${X(x1)}" y1="${yy}" x2="${X(x2)}" y2="${yy}"/><line class="uc" x1="${X(x1)}" y1="${yy - 1.2}" x2="${X(x1)}" y2="${yy + 1.2}"/><line class="uc" x1="${X(x2)}" y1="${yy - 1.2}" x2="${X(x2)}" y2="${yy + 1.2}"/>
        <rect x="${X(mx - w / 2)}" y="${(ty - 2.6).toFixed(2)}" width="${w.toFixed(2)}" height="4.2"/><text x="${X(mx)}" y="${(ty + 0.9).toFixed(2)}" text-anchor="middle">${txt}</text>
        <text class="ad" x="${X(x1)}" y="${(yukari ? ty - 3.6 : ty + 4.4).toFixed(2)}">${ad}</text></g>`;
    };
    $("#kp-olcu").innerHTML =
      cizgi("OMUZ", v.omuz, 40.5 - e * 0.4, 66.5 + e * 0.4, 24.6, false) +
      cizgi("GÖĞÜS", v.gogus, 38.5 - e, 69 + e, 33, false) +
      cizgi("BEL", v.bel, 39.5 - e * 0.6, 66.5 + e * 0.6, 51, false) +
      cizgi("PAÇA", v.paca, 59 - e * 0.35, 67.5 + e * 0.8, 86, false);
  }
  function kalipGuncelle(anim = true) {
    const g = govde();
    $("#boy-d").textContent = g.b; $("#kilo-d").textContent = g.k;
    [boy, kilo].forEach((r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%"));
    const ob = $("#oneri-b");
    if (ob.textContent !== BEDEN[g.i]) { ob.textContent = BEDEN[g.i]; ob.classList.remove("flip"); void ob.offsetWidth; ob.classList.add("flip"); }
    $("#oneri-kalip").textContent = `${KALIP[kalip]} kalıp · %${g.uyum} uyum`;
    $$("#beden-skala span").forEach((s, i) => s.classList.toggle("on", i === g.i));
    const h = hedefOlcu(g.i, kalip), pay = h.gogus - g.gogus, belPay = h.bel - g.bel;
    const yorum = pay < 7 ? "vücudu saran, net bir siluet" : pay < 13 ? "rahat ama derli toplu bir duruş" : "bol, katmanlamaya uygun bir hacim";
    let not = `${g.b} cm ve ${g.k} kg için ${BEDEN[g.i]} beden. ${KALIP[kalip]} kalıpta göğüste ${cm(pay)} cm bol pay kalır: ${yorum}.`;
    if (g.gogus > 120) not = `Ölçülerin XXL sınırını aşıyor; Relaxed kalıp ve ücretsiz tadilat öneririz.`;
    if (g.b >= 190) not += " Uzun boy için kol ve paçası +4 cm olan Uzun seçeneği de var.";
    else if (g.b <= 167) not += " Paça tadilatı ücretsiz.";
    $("#oneri-not").textContent = not;
    const reg = hedefOlcu(g.i, 1);
    const fark = (id) => { const d = h[id] - reg[id]; return kalip === 1 ? "" : `<i>${d > 0 ? "+" : "−"}${cm(Math.abs(d))}</i>`; };
    $("#olcu-tablo tbody").innerHTML = [
      ["Omuz", h.omuz, fark("omuz"), "Dikiş dikişe"],
      ["Göğüs", h.gogus, fark("gogus"), `+${cm(pay)} cm`],
      ["Bel", h.bel, fark("bel"), `${belPay >= 0 ? "+" : "−"}${cm(Math.abs(belPay))} cm`],
      ["Paça", h.paca, fark("paca"), "Yarım genişlik"],
    ].map(([a, v, f, p]) => `<tr><td>${a}</td><td>${cm(v)} cm${f}</td><td>${p}</td></tr>`).join("");
    // ara değer animasyonu
    cancelAnimationFrame(tw);
    const bas = { ...cur }, t0 = performance.now(), sure = anim ? 650 : 0;
    const adim = (t) => {
      const k = sure ? Math.min(1, (t - t0) / sure) : 1, q = ease(k);
      Object.keys(cur).forEach((n) => (cur[n] = bas[n] + (h[n] - bas[n]) * q));
      silCiz(cur);
      if (k < 1) tw = requestAnimationFrame(adim);
    };
    tw = requestAnimationFrame(adim);
    return g;
  }
  $("#beden-skala").innerHTML = BEDEN.map((b) => `<span>${b}</span>`).join("");
  boy.oninput = kilo.oninput = () => kalipGuncelle();
  $("#kaliplar").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    kalip = +b.dataset.k;
    $$("#kaliplar button").forEach((x) => x.classList.toggle("on", x === b));
    $("#kalip-kay").style.transform = `translateX(${kalip * 100}%)`;
    kalipGuncelle();
  });
  $("#kalip-kay").style.transform = "translateX(100%)";
  $("#beden-kaydet").onclick = () => {
    tercih = govde().i;
    tercihUygula();
    bildir(`${BEDEN[tercih]} beden / ${BEL[tercih]} bel kaydedildi · tüm mağazada ön seçili`);
  };
  $("#kalip-ekle").onclick = () => {
    const g = govde(), el = $(".kp-foto");
    sepeteEkle({ key: "kp-triko-" + kalip, ad: "Gri merinos boğazlı triko", beden: BEDEN[g.i], f: 1490, liste: 1490, img: "f/l13.webp", x: 52, y: 36, z: 2.2, not: `${KALIP[kalip]} kalıp`, kat: "ust" }, el);
    setTimeout(() => sepeteEkle({ key: "kp-pant-" + kalip, ad: "Beyaz kumaş pantolon", beden: BEL[g.i], f: 1390, liste: 1390, img: "f/l13.webp", x: 50, y: 70, z: 2.2, not: `${KALIP[kalip]} kalıp`, kat: "alt" }, el), 180);
    bildir(`Triko ${BEDEN[g.i]} + pantolon ${BEL[g.i]} · ${KALIP[kalip]} sepette`);
  };
  kalipGuncelle(false);

  // ---------- 4. KAPSÜL ----------
  const ksSec = { ceket: "c1", ust: "u1", alt: "a1" };
  let ksUst = null, ksAlt = null, ksOnceki = 0;
  const opBul = (id) => KAPSUL.flatMap((g) => g.ops).find((o) => o.id === id);
  $("#ks-secim").innerHTML = KAPSUL.map((g, gi) => `<div class="ks-grup" data-g="${g.k}"><div><h4>${pad(gi + 1)} · ${g.ad}</h4><span class="etiket" data-gs="${g.k}"></span></div>
    <div class="ks-tiles">${g.ops.map((o) => `<button class="ks-tile" data-id="${o.id}" aria-label="${o.ad}">${kr(`f/${o.m}.webp`, o.x, o.y, o.z, 1)}<span class="tik">✓</span><small>${o.ad}<br>${tl(o.f)}</small></button>`).join("")}</div></div>`).join("");
  $("#ks-matris").innerHTML = "<i></i>".repeat(96);
  function ksCiz() {
    const mb = mobil();
    const A = mb ? [0.75, 0.75, 0.75] : [1 / 0.78, 1 / 0.6, 1 / 0.72];
    $$(".ks-tile").forEach((t) => t.classList.toggle("on", Object.values(ksSec).includes(t.dataset.id)));
    KAPSUL.forEach((g) => { const o = opBul(ksSec[g.k]); $(`[data-gs="${g.k}"]`).textContent = o ? tl(o.f) : "Seçilmedi"; });
    $("#ks-yigin").innerHTML = KAPSUL.map((g, i) => {
      const o = opBul(ksSec[g.k]);
      return `<div class="yg y${i}">${o ? kr(`f/${o.m}.webp`, o.x, o.y, o.z * (mb ? 1 : 0.8), A[i]) : `<div class="bos">+ ${g.ad} seç</div>`}<div class="yg-et"><span class="etiket">${pad(i + 1)} · ${g.ad}</span>${o ? `<b>${o.ad}</b>` : ""}</div></div>`;
    }).join("");
    const secili = KAPSUL.map((g) => opBul(ksSec[g.k])).filter(Boolean);
    const n = secili.length, r = n === 3 ? 0.12 : n === 2 ? 0.05 : 0;
    $$("#kademe > div").forEach((d, i) => { d.classList.toggle("on", n >= i + 1); d.classList.toggle("aktif", n === i + 1); });
    const top = secili.reduce((t, o) => t + o.f, 0);
    $("#ks-toplam").innerHTML = n ? `<span class="etiket">${n} parça${r ? ` · −%${r * 100}` : ""}</span><span>${r ? `<s>${tl(top)}</s>` : ""}<b>${tl(top * (1 - r))}</b></span>` : `<span class="etiket">Parça seçilmedi</span><b>0 TL</b>`;
    $("#ks-ekle").textContent = n ? `Kapsülü sepete ekle${r ? ` · %${r * 100} indirim` : ""}` : "Önce parça seç";
    $("#ks-ust").innerHTML = bedenHTML(BEDEN, ksUst);
    $("#ks-alt").innerHTML = bedenHTML(BEL, ksAlt);
    ksSay();
  }
  function ksSay() {
    if (!$("#ks-say")) return;
    const C = new Set(), U = new Set(), A = new Set(), M = { ceket: C, ust: U, alt: A };
    Object.entries(ksSec).forEach(([k, id]) => { const o = opBul(id); if (o) M[k].add(o.ad); });
    sepet.forEach((s) => { if (M[s.kat]) M[s.kat].add(s.ad); });
    const n = U.size && A.size ? (C.size + 1) * U.size * A.size : 0;
    $("#ks-formul").innerHTML = U.size && A.size
      ? `(${C.size} ceket + ceketsiz) × ${U.size} üst × ${A.size} alt = <b style="color:var(--kemik)">${n} kombin</b>`
      : `Kombin için en az bir üst ve bir alt gerekir.`;
    const el = $("#ks-say"), once = ksOnceki;
    if (once !== n) sayac(el, once, n, 600);
    else el.textContent = n;
    $$("#ks-matris i").forEach((c, i) => {
      const on = i < Math.min(96, n);
      c.classList.toggle("yeni", on && i >= once);
      if (on && i >= once) c.style.animationDelay = Math.min(600, (i - once) * 12) + "ms";
      c.classList.toggle("on", on);
    });
    ksOnceki = n;
  }
  $("#ks-secim").addEventListener("click", (e) => {
    const t = e.target.closest(".ks-tile"); if (!t) return;
    const g = t.closest(".ks-grup").dataset.g;
    ksSec[g] = ksSec[g] === t.dataset.id ? null : t.dataset.id;
    ksCiz();
  });
  $(".ks-ozet").addEventListener("click", (e) => {
    const b = e.target.closest(".bedenler button");
    if (b) { if (b.parentElement.id === "ks-ust") ksUst = b.dataset.b; else ksAlt = b.dataset.b; $$("button", b.parentElement).forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.id !== "ks-ekle") return;
    const secili = KAPSUL.map((g) => [g.k, opBul(ksSec[g.k])]).filter((x) => x[1]);
    if (!secili.length) return bildir("Önce kapsüle parça seç");
    const ustLazim = secili.some(([k]) => k !== "alt"), altLazim = secili.some(([k]) => k === "alt");
    if ((ustLazim && !ksUst) || (altLazim && !ksAlt)) { bildir(ustLazim && !ksUst ? "Üst bedenini seç" : "Bel ölçünü seç"); titret($(".ks-beden")); return; }
    const r = secili.length === 3 ? 0.12 : secili.length === 2 ? 0.05 : 0;
    const yg = $$("#ks-yigin .yg");
    secili.forEach(([k, o], i) => setTimeout(() => sepeteEkle({ key: "ks-" + o.id, ad: o.ad, beden: k === "alt" ? ksAlt : ksUst, f: o.f * (1 - r), liste: o.f, img: `f/${o.m}.webp`, x: o.x, y: o.y, z: o.z, not: r ? `Kapsül %${r * 100}` : "Kapsül", kat: k }, yg[KAPSUL.findIndex((g) => g.k === k)]), i * 160));
    setTimeout(() => bildir(`Kapsül sepette${r ? ` · %${r * 100} indirim uygulandı` : ""}`), secili.length * 160 + 200);
  });
  let sonMb = mobil();
  addEventListener("resize", () => { if (mobil() !== sonMb) { sonMb = mobil(); ksCiz(); } });

  // ---------- 5. KOLEKSİYON ----------
  const urunTip = (u) => u.tip || (u.kat === "aks" ? "std" : "giy");
  // ızgara kartlarına f/k/ (640 px) varyantı: telefonda çözülen görsel belleği düşer, büyük ekranda asıl dosya
  const GW = (n) => (n[0] === "l" ? 1200 : n[0] === "d" ? 1100 : 1000);
  const IZ = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw";
  const ss = (n) => `src="f/${n}.webp" srcset="f/k/${n}.webp 640w, f/${n}.webp ${GW(n)}w" sizes="${IZ}"`;
  $("#izgara").innerHTML = URUN.map((u, n) => {
    const tip = urunTip(u), ol = OLCEK[tip];
    return `<article class="uk" data-id="${u.id}" data-kat="${u.kat}" style="animation-delay:${(n % 4) * 60}ms">
      <div class="zem"><img class="ana" ${ss(u.i)} alt="${u.ad}" loading="lazy" decoding="async">${u.h ? `<img class="arka" ${ss(u.h)} alt="" loading="lazy" decoding="async">` : ""}
        ${u.e ? `<span class="rz ind">−%${Math.round((1 - u.f / u.e) * 100)}</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <span class="etiket kod">RDG-${String(n + 101)}</span>
        <div class="hizli"><span class="etiket">Hızlı ekle · beden</span><div>${ol.map((b) => `<button data-hb="${b}" ${(u.yok || []).includes(b) ? "disabled" : ""}>${b}</button>`).join("")}</div></div>
      </div>
      <div class="bilgi"><div><b>${u.ad}</b><small>${u.kumas.split(" · ")[0]}</small></div><span>${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
    </article>`;
  }).join("");
  function tercihUygula() {
    $$(".uk .hizli button").forEach((b) => b.classList.toggle("tercih", tercih != null && b.dataset.hb === BEDEN[tercih]));
    if (tercih != null) { ksUst = BEDEN[tercih]; ksAlt = BEL[tercih]; }
    ksCiz();
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id);
    const hb = e.target.closest("[data-hb]");
    if (hb) {
      sepeteEkle({ key: u.id, ad: u.ad, beden: hb.dataset.hb, f: u.f, liste: u.f, img: `f/${u.i}.webp`, not: u.kalip ? u.kalip + " kalıp" : "", kat: KAT[u.kat] }, $(".zem .ana", kart));
      bildir(`${u.ad} · ${hb.dataset.hb} sepette`); return;
    }
    if (e.target.closest(".hizli")) return;
    penAc(u);
  });
  $("#filtre").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    $$("#filtre button").forEach((x) => x.classList.toggle("on", x === b));
    let n = 0;
    $$(".uk").forEach((k) => { const g = b.dataset.f === "hepsi" || k.dataset.kat === b.dataset.f; k.classList.toggle("gizli", !g); if (g) { n++; k.style.animation = "none"; void k.offsetWidth; k.style.animation = ""; } });
    $("#filtre-say").textContent = `${n} ürün`;
  });

  // ürün penceresi
  let penU = null, penB = null, penK = 1, penG = 0;
  function penAc(u) {
    penU = u; penG = 0;
    const tip = urunTip(u), o = onSecim(tip);
    penB = o && !(u.yok || []).includes(o) ? o : tip === "std" ? "Std" : null;
    penK = Math.max(0, KALIP.indexOf(u.kalip || "Regular"));
    penCiz();
    document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false");
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, tip = urunTip(u), gs = [u.i, u.h].filter(Boolean), giy = tip === "giy";
    $("#urun-pen").innerHTML = `<div class="up-gorsel"><img src="f/${gs[penG]}.webp" alt="${u.ad}">${gs.length > 1 ? `<div class="up-kucuk">${gs.map((g, i) => `<button data-g="${i}" class="${i === penG ? "on" : ""}" style="background-image:url(f/k/${g}.webp)" aria-label="Görsel ${i + 1}"></button>`).join("")}</div>` : ""}</div>
      <div class="up-bilgi"><button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="etiket">RDG-${URUN.indexOf(u) + 101} · ${u.kat === "ceket" ? "Ceket & palto" : u.kat === "ust" ? "Üst giyim" : "Aksesuar"}</span>
        <h3>${u.ad}</h3>
        <div class="fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        ${giy ? `<span class="etiket">Kalıp</span><div class="kaliplar" id="pen-kalip">${KALIP.map((k, i) => `<button data-pk="${i}" class="${i === penK ? "on" : ""}">${k}</button>`).join("")}<i style="transform:translateX(${penK * 100}%)"></i></div>` : ""}
        <span class="etiket">Beden ${tercih != null && giy ? `<span class="tercih-not">· kayıtlı bedenin ${BEDEN[tercih]}</span>` : ""}</span>
        <div class="bedenler">${bedenHTML(OLCEK[tip], penB, u.yok || [])}</div>
        <button class="btn vurgu tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        ${giy ? `<button class="btn cizgi tam" data-kalip-git style="margin-top:8px">Bedenimi bilmiyorum → kalıp seçici</button>` : ""}
        <table class="spek-tablo"><tr><td>Kumaş</td><td>${u.kumas}</td></tr>${giy ? `<tr><td>Kalıp</td><td>${KALIP[penK]} · model 1,86 m, M beden giyiyor</td></tr>` : ""}<tr><td>Üretim</td><td>İstanbul atölyesi · ölçü toleransı ±0,5 cm</td></tr><tr><td>Bakım</td><td>${u.kumas.includes("yün") || u.kumas.includes("kaşmir") ? "Kuru temizleme · askıda havalandır" : "30 °C ters yüz yıkama"}</td></tr><tr><td>Teslimat</td><td>1 iş günü · 30 gün ücretsiz iade</td></tr></table>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const g = e.target.closest("[data-g]"); if (g) { penG = +g.dataset.g; penCiz(); return; }
    const pk = e.target.closest("[data-pk]"); if (pk) { penK = +pk.dataset.pk; penCiz(); return; }
    const b = e.target.closest(".bedenler button"); if (b) { penB = b.dataset.b; $$(".up-bilgi .bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("[data-kalip-git]")) { penKapat(); $("#kalip").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce beden seç"); titret($(".up-bilgi .bedenler")); return; }
      const giy = urunTip(penU) === "giy";
      sepeteEkle({ key: penU.id + (giy ? penK : ""), ad: penU.ad, beden: penB, f: penU.f, liste: penU.f, img: `f/${penU.i}.webp`, not: giy ? `${KALIP[penK]} kalıp` : "", kat: KAT[penU.kat] }, $(".up-gorsel img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 450);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g || e.target.closest(".up-kucuk")) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.8)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // başlat
  ksCiz();
  sepetCiz();
})();
