(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const mobil = () => innerWidth <= 820;
  const BEDEN = ["XS", "S", "M", "L", "XL"];
  const NUMARA = ["36", "37", "38", "39", "40"];
  let tercihBeden = null;

  // ---------- VERİ ----------
  const LOOK = [
    { m: "l1", ad: "Haki stüdyo", p: [
      { t: "ust", ad: "Örgü kollu yün ceket", f: 1890, x: 46, y: 33 },
      { t: "alt", ad: "A kesim midi etek", f: 1190, x: 52, y: 62 },
      { t: "ayk", ad: "Kalın taban deri bot", f: 1990, x: 50, y: 88, no: 1 } ] },
    { m: "l2", ad: "Siyah çizgi", p: [
      { t: "ust", ad: "Fitilli crop top", f: 490, x: 55, y: 31 },
      { t: "alt", ad: "Yüksek bel bol paça pantolon", f: 1290, x: 60, y: 60 },
      { t: "ayk", ad: "Topuklu çizme", f: 2190, x: 13, y: 87, no: 1 } ] },
    { m: "l4", ad: "Beyaz minimal", p: [
      { t: "ust", ad: "Kolsuz kalem elbise", f: 990, x: 55, y: 45 },
      { t: "ceket", ad: "Siyah blazer ceket", f: 2190, x: 36, y: 42 },
      { t: "ayk", ad: "Şeffaf bantlı sandalet", f: 890, x: 46, y: 92, no: 1 } ] },
    { m: "l3", ad: "Kırmızı trençkot", p: [
      { t: "sapka", ad: "Yün fötr şapka", f: 690, x: 50, y: 30 },
      { t: "ust", ad: "Kemerli kırmızı trençkot", f: 2790, x: 58, y: 72 } ] },
    { m: "l6", ad: "Kiremit takım", p: [
      { t: "ust", ad: "Kısa kollu crop gömlek", f: 790, x: 45, y: 31 },
      { t: "alt", ad: "Bağcıklı bol pantolon", f: 990, x: 45, y: 68 } ] },
    { m: "l8", ad: "Gece", p: [
      { t: "ust", ad: "Kruvaze siyah midi elbise", f: 1690, x: 52, y: 40 },
      { t: "ayk", ad: "Sivri burun stiletto", f: 1390, x: 57, y: 93, no: 1 } ] },
    { m: "l13", ad: "Pazar sabahı", p: [
      { t: "ust", ad: "Lila poplin gömlek", f: 790, x: 41, y: 38 },
      { t: "alt", ad: "Mom fit jean", f: 1190, x: 45, y: 74 } ] },
    { m: "l12", ad: "Beyaz yaz", p: [
      { t: "ust", ad: "Halter yaka mini elbise", f: 1090, x: 50, y: 47 },
      { t: "ayk", ad: "Gümüş bantlı sandalet", f: 990, x: 59, y: 92, no: 1 } ] },
  ];
  const URUN = [
    { id: "kusak", ad: "Kuşaklı keten elbise", f: 1290, rz: "Yeni", r: [{ ad: "Kiremit", k: "#c4583f", i: "u1", h: "u1b" }, { ad: "Ekru", k: "#ece6da", i: "u2" }, { ad: "Hardal", k: "#e0a624", i: "u3" }] },
    { id: "trenc", ad: "Kemerli kırmızı trençkot", f: 2790, e: 3490, r: [{ ad: "Kırmızı", k: "#d22a22", i: "l3" }] },
    { id: "takim", ad: "Yün karışımlı takım", f: 2490, r: [{ ad: "Kahve", k: "#4d3b2e", i: "u9" }, { ad: "Haki", k: "#4f5440", i: "u10" }] },
    { id: "denim", ad: "Kayık yaka denim elbise", f: 990, r: [{ ad: "Açık mavi", k: "#8fb0cf", i: "u4" }] },
    { id: "deri", ad: "Deri trençkot", f: 3490, rz: "Çok satan", r: [{ ad: "Siyah", k: "#1b1b1b", i: "l5" }] },
    { id: "crop", ad: "Fitilli kısa kollu bluz", f: 490, r: [{ ad: "Lila", k: "#a48bc4", i: "u5" }] },
    { id: "gri", ad: "Gömlek yaka kuşaklı elbise", f: 1590, r: [{ ad: "Gri", k: "#7d8086", i: "l11" }] },
    { id: "cizgi", ad: "Çizgili keten pantolon", f: 890, e: 1190, r: [{ ad: "Ekru", k: "#efebe3", i: "u6" }] },
    { id: "tulum", ad: "Yaprak desenli tulum", f: 1490, yok: ["XS"], r: [{ ad: "Desenli", k: "#9aa0a8", i: "u11" }] },
    { id: "poplin", ad: "Beyaz poplin gömlek", f: 790, r: [{ ad: "Beyaz", k: "#f6f6f4", i: "u8" }] },
    { id: "jog", ad: "Jogger eşofman altı", f: 690, yok: ["XL"], r: [{ ad: "Gri melanj", k: "#b9b9bb", i: "u7" }] },
    { id: "kalem", ad: "Halter yaka mini elbise", f: 1090, r: [{ ad: "Beyaz", k: "#f2f0ec", i: "l12" }] },
  ];
  const HIKAYE = [
    { img: "f/l5.webp", b: "Deri sezonu", u: { ad: "Deri trençkot", f: 3490 } },
    { img: "f/l9.webp", b: "Haki", u: { ad: "Uzun haki trençkot", f: 2490 } },
    { img: "f/l10.webp", b: "Trençkot", u: { ad: "Dantel kollu trençkot", f: 2690 } },
    { img: "f/l7.webp", b: "Ofis", u: { ad: "Kruvaze yün ceket", f: 1890 } },
    { img: "f/l11.webp", b: "Gri ton", u: { ad: "Gömlek yaka kuşaklı elbise", f: 1590 } },
    { img: "f/l14.webp", b: "Denim", u: { ad: "Skinny jean", f: 990 } },
  ];

  // ---------- GENEL ----------
  const saat = () => ($("#saat").textContent = "İST " + new Date().toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }));
  saat(); setInterval(saat, 15000);
  const kyz = ["Kombini tek dokunuşla al", "yeni sezon", "Kombinde %10 indirim", "1.500 TL üzeri ücretsiz kargo", "beden kabini", "14 gün kolay iade", "Kapıda ödeme", "hikâyeden alışveriş"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span>`).join("");
  // kısa ekranda (yatay telefon) açılan paneli yapışkan başlığın altında tam görünür yap
  const gorunsun = (ust, alt) => {
    const bas = $(".bas").offsetHeight + 8, ih = innerHeight - 8;
    let d = 0;
    if (alt - ust <= ih - bas) { if (ust < bas) d = ust - bas; else if (alt > ih) d = alt - ih; } else d = ust - bas;
    if (Math.abs(d) > 2) scrollBy({ top: d, behavior: "smooth" });
  };
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2200); };
  // küçük kartlara f/k/ (640 px) varyantı: telefonda çözülen görsel belleği düşer
  const kk = (src) => src.replace(/^f\//, "f/k/");
  const GW = (n) => (n[0] === "l" ? 1200 : 1000);
  const ss = (n, sz) => `src="f/${n}.webp" srcset="f/k/${n}.webp 640w, f/${n}.webp ${GW(n)}w" sizes="${sz}"`;
  const VSZ = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw";
  const kirp = (src, x, y) => `<img class="kirp" src="${kk(src)}" alt="" decoding="async" style="--x:${Math.min(80, Math.max(20, x))};--y:${Math.min(85, Math.max(16, y))}">`;
  const kucuk = (s) => (s.kx != null ? kirp(s.img, s.kx, s.ky) : `<img src="${kk(s.img)}" alt="" decoding="async">`);
  const bedenHTML = (secili, no, yok = []) => (no ? NUMARA : BEDEN).map((b) => `<button data-b="${b}" class="${b === secili ? "on" : ""}" ${yok.includes(b) ? "disabled" : ""}>${b}</button>`).join("");

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 1500;
  function sepeteEkle(k, kaynakImg) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynakImg) ucur(kaynakImg);
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function ucur(img) {
    const r = img.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width) return;
    const c = img.cloneNode(); c.className = "ucan";
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 8 + "px", top: h.top + 8 + "px", width: "24px", height: "24px", opacity: ".3" }));
    setTimeout(() => c.remove(), 850);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bedava!</b>`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${kucuk(s)}</div><div>${s.ad}<small>${s.beden}${s.not ? " · " + s.not : ""}</small><span class="adet"><button data-a="${i}" data-d="-1">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("") : `<div class="ck-bos">Sepetin boş.<br>Podyumdan bir kombin seç.</div>`;
    $("#ck-alt").innerHTML = sepet.length ? `${ind > 0 ? `<div class="ind"><span>Kombin indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn koyu" id="odeme">Güvenli ödemeye geç</button>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => document.body.classList.add("sepet-acik");
  const sepetKapat = () => document.body.classList.remove("sepet-acik");
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ---------- PODYUM ----------
  const sahne = $("#sahne");
  let aktif = 2, kombinAcik = false;
  sahne.innerHTML = LOOK.map((l, i) => `<div class="manken" data-i="${i}"><img src="f/${l.m}.webp" alt="Look ${i + 1}: ${l.ad}" draggable="false">${l.p.map((p, j) => `<button class="nokta" data-j="${j}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.ad}">${j + 1}<span class="et">${p.ad} · ${tl(p.f)}</span></button>`).join("")}</div>`).join("");
  $("#cizelge").innerHTML = LOOK.map((l, i) => `<button data-i="${i}">${String(i + 1).padStart(2, "0")}<i></i></button>`).join("");
  const mankenler = $$(".manken", sahne);
  // manken genişliği × dpr 740 px'i geçmiyorsa 640 px'lik varyant yeterli
  { const mw = mankenler[0].offsetWidth || 340; if (mw * (devicePixelRatio || 1) <= 740) $$(".manken img", sahne).forEach((im) => (im.src = kk(im.getAttribute("src")))); }
  const SX = [0, 0.2, 0.34, 0.45, 0.55], SC = [1, 0.74, 0.58, 0.47, 0.4], BL = [0, 1.6, 3.2, 4.8, 6], OP = [1, 0.92, 0.68, 0.38, 0];
  function yerlestir() {
    const W = sahne.clientWidth, n = LOOK.length, mb = mobil();
    mankenler.forEach((el, i) => {
      let d = (((i - aktif) % n) + n) % n; if (d > n / 2) d -= n;
      const a = Math.min(4, Math.abs(d)), sg = Math.sign(d);
      let x = sg * SX[a] * W * (mb ? 1.35 : 1), s = SC[a], bl = BL[a], op = OP[a], y = 0;
      if (kombinAcik) {
        if (d === 0) { if (mb) { x = 0; s = 0.62; y = -0.62; } else { x = -0.19 * W; s = 1.04; } }
        else { x = sg * W * 0.7; op = 0; }
      }
      el.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y * 100}%) scale(${s})`;
      el.style.filter = bl ? `blur(${bl}px)` : "none";
      el.style.opacity = op;
      el.style.zIndex = 10 - a;
      el.classList.toggle("aktif", d === 0);
      el.style.pointerEvents = op < 0.3 ? "none" : "";
    });
    const l = LOOK[aktif], top = l.p.reduce((t, p) => t + p.f, 0);
    $("#look-bilgi").innerHTML = `<span class="etiket">Look ${String(aktif + 1).padStart(2, "0")} / ${String(LOOK.length).padStart(2, "0")}</span><b>${l.ad}</b><span>${l.p.length} parça · ${tl(top)}</span><br><button id="kombin-ac">Kombini incele →</button>`;
    $$("#cizelge button").forEach((b, i) => b.classList.toggle("on", i === aktif));
  }
  const git = (i) => { aktif = (i + LOOK.length) % LOOK.length; yerlestir(); if (kombinAcik) kombinCiz(); };
  $("#geri").onclick = () => { durdurOto(); git(aktif - 1); };
  $("#ileri").onclick = () => { durdurOto(); git(aktif + 1); };
  $("#cizelge").onclick = (e) => { const b = e.target.closest("button"); if (b) { durdurOto(); git(+b.dataset.i); } };
  $("#look-bilgi").addEventListener("click", (e) => { if (e.target.id === "kombin-ac") kombinAc(); });
  addEventListener("keydown", (e) => {
    if (document.body.classList.contains("pen-acik")) { if (e.key === "Escape") penKapat(); return; }
    if (document.body.classList.contains("sepet-acik")) { if (e.key === "Escape") sepetKapat(); return; }
    const r = $("#podyum").getBoundingClientRect(); if (r.bottom < 100 || r.top > innerHeight - 100) return;
    if (e.key === "ArrowRight") { durdurOto(); git(aktif + 1); }
    if (e.key === "ArrowLeft") { durdurOto(); git(aktif - 1); }
    if (e.key === "Escape" && kombinAcik) kombinKapat();
    if (e.key === "Enter" && !kombinAcik) kombinAc();
  });
  // sürükleme
  let x0 = null, dx = 0, hedef = null;
  sahne.addEventListener("pointerdown", (e) => { if (e.target.closest(".nokta")) return; x0 = e.clientX; dx = 0; hedef = e.target.closest(".manken"); sahne.classList.add("surukle"); });
  addEventListener("pointermove", (e) => { if (x0 !== null) dx = e.clientX - x0; });
  addEventListener("pointerup", () => {
    if (x0 === null) return; sahne.classList.remove("surukle"); x0 = null;
    if (Math.abs(dx) > 40 && !kombinAcik) { durdurOto(); git(aktif - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 160))); return; }
    if (Math.abs(dx) < 8 && hedef) {
      const i = +hedef.dataset.i; durdurOto();
      if (i === aktif) { kombinAcik ? null : kombinAc(); } else git(i);
    } else if (Math.abs(dx) < 8 && kombinAcik && !hedef) kombinKapat();
  });
  // otomatik geçiş
  let pdGorunur = true;
  new IntersectionObserver((es) => (pdGorunur = es[0].isIntersecting)).observe($("#podyum"));
  let oto = setInterval(() => { if (!kombinAcik && !document.hidden && pdGorunur) git(aktif + 1); }, 3800);
  function durdurOto() { clearInterval(oto); oto = null; }
  // kombin
  const secim = {};
  function kombinAc() {
    durdurOto(); kombinAcik = true; document.body.classList.add("kombin-acik"); $("#kombin").setAttribute("aria-hidden", "false"); kombinCiz(); yerlestir();
    if (mobil()) { const r = $("#podyum").getBoundingClientRect(), k = $("#kombin"); gorunsun(r.bottom - 10 - k.offsetHeight, r.bottom - 10); }
  }
  function kombinKapat() { kombinAcik = false; document.body.classList.remove("kombin-acik"); $("#kombin").setAttribute("aria-hidden", "true"); yerlestir(); }
  $("#kb-kapat").onclick = kombinKapat;
  function kombinCiz() {
    const l = LOOK[aktif];
    $("#kb-no").textContent = `Look ${String(aktif + 1).padStart(2, "0")} · Bu kombinde`;
    $("#kb-ad").textContent = l.ad;
    $("#kb-liste").innerHTML = l.p.map((p, j) => {
      const key = `${l.m}-${p.t}`, s = secim[key] || (p.no ? null : tercihBeden);
      return `<div class="parca" data-j="${j}"><div class="pr">${kirp(`f/${l.m}.webp`, p.x, p.y)}</div><div><div class="ust"><span><b>${p.ad}</b><br><small>${j + 1} · ${tl(p.f)}</small></span><button class="ekle" data-ekle="${j}" aria-label="Sepete ekle">+</button></div><div class="bedenler" data-j="${j}">${bedenHTML(s, p.no)}</div></div></div>`;
    }).join("");
    l.p.forEach((p) => { const key = `${l.m}-${p.t}`; if (!secim[key] && !p.no && tercihBeden) secim[key] = tercihBeden; });
    const top = l.p.reduce((t, p) => t + p.f, 0);
    $("#kb-alt").innerHTML = l.p.length > 1
      ? `<div class="toplam"><span>Kombinin tamamı <span class="rozet">%10</span></span><span><s>${tl(top)}</s><b>${tl(top * 0.9)}</b></span></div><button class="btn koyu tam" id="hepsi">Kombini sepete ekle</button>`
      : `<div class="toplam"><span>Tek parça</span><b>${tl(top)}</b></span></div><button class="btn koyu tam" data-ekle="0">Sepete ekle</button>`;
  }
  function parcaEkle(j, indirim) {
    const l = LOOK[aktif], p = l.p[j], key = `${l.m}-${p.t}`, b = secim[key];
    if (!b) return false;
    const img = $(`.parca[data-j="${j}"] img`, $("#kombin"));
    sepeteEkle({ key, ad: p.ad, beden: b, f: indirim ? p.f * 0.9 : p.f, liste: p.f, img: `f/${l.m}.webp`, kx: p.x, ky: p.y, not: indirim ? "Kombin %10" : "" }, img);
    const eb = $(`[data-ekle="${j}"].ekle`, $("#kombin")); if (eb) { eb.textContent = "✓"; eb.classList.add("ok-tik"); setTimeout(() => { eb.textContent = "+"; eb.classList.remove("ok-tik"); }, 1400); }
    return true;
  }
  $("#kombin").addEventListener("click", (e) => {
    const bb = e.target.closest(".bedenler button");
    if (bb) { const j = +bb.parentElement.dataset.j, l = LOOK[aktif]; secim[`${l.m}-${l.p[j].t}`] = bb.dataset.b; $$("button", bb.parentElement).forEach((x) => x.classList.toggle("on", x === bb)); return; }
    const ek = e.target.closest("[data-ekle]");
    if (ek) { if (!parcaEkle(+ek.dataset.ekle, false)) { bildir("Önce beden seç"); vurgula(+ek.dataset.ekle); } return; }
    if (e.target.id === "hepsi") {
      const l = LOOK[aktif], eksik = l.p.map((p, j) => (secim[`${l.m}-${p.t}`] ? -1 : j)).filter((j) => j >= 0);
      if (eksik.length) { bildir("Her parça için beden seç"); eksik.forEach(vurgula); return; }
      l.p.forEach((p, j) => setTimeout(() => parcaEkle(j, true), j * 160));
      setTimeout(() => bildir("Kombin %10 indirimle sepette"), l.p.length * 160 + 300);
    }
  });
  function vurgula(j) { const r = $(`.parca[data-j="${j}"]`, $("#kombin")); if (!r) return; r.classList.add("isik"); r.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 350 }); setTimeout(() => r.classList.remove("isik"), 1200); }
  // nokta ↔ liste ışıklandırma
  const isik = (j, on) => { $$(".manken.aktif .nokta").forEach((n) => n.classList.toggle("isik", on && +n.dataset.j === j)); $$("#kb-liste .parca").forEach((p) => p.classList.toggle("isik", on && +p.dataset.j === j)); };
  sahne.addEventListener("mouseover", (e) => { const n = e.target.closest(".manken.aktif .nokta"); if (n) isik(+n.dataset.j, true); });
  sahne.addEventListener("mouseout", (e) => { if (e.target.closest(".nokta")) isik(-1, false); });
  sahne.addEventListener("click", (e) => { const n = e.target.closest(".manken.aktif .nokta"); if (n) { const r = $(`.parca[data-j="${n.dataset.j}"]`); r && r.scrollIntoView({ block: "nearest", behavior: "smooth" }); isik(+n.dataset.j, true); } });
  $("#kb-liste").addEventListener("mouseover", (e) => { const p = e.target.closest(".parca"); if (p) isik(+p.dataset.j, true); });
  $("#kb-liste").addEventListener("mouseleave", () => isik(-1, false));
  addEventListener("resize", yerlestir);
  yerlestir();

  // ---------- VİTRİN ----------
  const renkSec = {};
  $("#vitrin-izgara").innerHTML = URUN.map((u) => `
    <article class="vk" data-id="${u.id}">
      <div class="zem"><img class="on-g" ${ss(u.r[0].i, VSZ)} alt="${u.ad}" loading="lazy" decoding="async">${u.r[0].h ? `<img class="arka" ${ss(u.r[0].h, VSZ)} alt="" loading="lazy" decoding="async">` : ""}
        ${u.e ? `<span class="rz ind">%${Math.round((1 - u.f / u.e) * 100)}</span>` : u.rz ? `<span class="rz">${u.rz}</span>` : ""}
        <div class="hizli">${BEDEN.map((b) => `<button data-hb="${b}" ${(u.yok || []).includes(b) ? "disabled style='opacity:.3'" : ""}>${b}</button>`).join("")}</div>
      </div>
      <div class="bilgi"><div><b>${u.ad}</b><div class="renk-n">${u.r.map((r, i) => `<button data-ri="${i}" class="${i ? "" : "on"}" style="background:${r.k}" aria-label="${r.ad}"></button>`).join("")}</div></div><span>${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
    </article>`).join("");
  function renkDegis(kart, i) {
    const u = URUN.find((x) => x.id === kart.dataset.id), r = u.r[i], img = $(".zem .on-g", kart);
    renkSec[u.id] = i;
    $$(".renk-n button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    img.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => img.classList.remove("gecis");
      img.onload = bitti; img.srcset = `f/k/${r.i}.webp 640w, f/${r.i}.webp ${GW(r.i)}w`; img.src = `f/${r.i}.webp`; if (img.complete) bitti();
      const eski = $(".zem .arka", kart); if (eski) eski.remove();
      if (r.h) img.insertAdjacentHTML("afterend", `<img class="arka" ${ss(r.h, VSZ)} alt="" decoding="async">`);
    }, 250);
  }
  $("#vitrin-izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".vk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    const hb = e.target.closest("[data-hb]");
    if (hb) { sepeteEkle({ key: u.id + ri, ad: u.ad, beden: hb.dataset.hb, f: u.f, liste: u.f, img: `f/${u.r[ri].i}.webp`, not: u.r[ri].ad }, $(".zem .on-g", kart)); bildir(`${u.ad} · ${hb.dataset.hb} sepette`); return; }
    penAc(u, ri);
  });
  $("#vitrin-izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb && !rb.classList.contains("on")) renkDegis(rb.closest(".vk"), +rb.dataset.ri); });

  // ürün penceresi
  let penU = null, penR = 0, penB = null;
  function penAc(u, ri) { penU = u; penR = ri; penB = tercihBeden && !(u.yok || []).includes(tercihBeden) ? tercihBeden : null; penCiz(); document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false"); }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, r = u.r[penR];
    $("#urun-pen").innerHTML = `<div class="up-gorsel"><img src="f/${r.i}.webp" alt="${u.ad}"></div>
      <div class="up-bilgi"><button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="etiket">ATELIER · ${r.ad}</span><h3>${u.ad}</h3><span class="yildiz"><b>★ 4.${7 + (u.f % 3)}</b> · ${40 + (u.f % 90)} değerlendirme</span>
        <div class="fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        ${u.r.length > 1 ? `<div class="renk-n" style="margin-bottom:16px">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === penR ? "on" : ""}" style="background:${x.k};width:26px;height:26px" aria-label="${x.ad}"></button>`).join("")}</div>` : ""}
        <span class="etiket">Beden ${tercihBeden ? `· kabin önerisi <b style="color:var(--mur)">${tercihBeden}</b>` : ""}</span>
        <div class="bedenler" style="margin-top:8px">${bedenHTML(penB, false, u.yok || [])}</div>
        <button class="kabin-link" data-kabin>Bedenimi bilmiyorum → kabine git</button>
        <button class="btn koyu tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        <details open style="margin-top:20px"><summary>Ürün detayı</summary><p>Akıcı dökümlü kumaş, rahat kalıp. Modelin boyu 1,74 m, üzerindeki beden S. %100 viskon.</p></details>
        <details><summary>Kargo ve iade</summary><p>1 iş gününde kargoda. 14 gün içinde ücretsiz iade.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const pr = e.target.closest("[data-pr]"); if (pr) { penR = +pr.dataset.pr; penCiz(); return; }
    const b = e.target.closest(".bedenler button"); if (b) { penB = b.dataset.b; $$(".up-bilgi .bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("[data-kabin]")) { penKapat(); $("#kabin").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce beden seç"); return; }
      const r = penU.r[penR];
      sepeteEkle({ key: penU.id + penR, ad: penU.ad, beden: penB, f: penU.f, liste: penU.f, img: `f/${r.i}.webp`, not: r.ad }, $(".up-gorsel img"));
      setTimeout(() => { penKapat(); sepetAc(); }, 500);
    }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.8)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // ---------- BEDEN KABİNİ ----------
  const kb = { tip: 0, kalip: 0 };
  const boy = $("#boy"), kilo = $("#kilo");
  function hesap() {
    const b = +boy.value, k = +kilo.value, bmi = k / (b / 100) ** 2;
    const ham = (bmi - 16.6) / 2.9 + kb.tip * 0.35 + kb.kalip * 0.55 + (b > 176 ? 0.25 : 0);
    const i = Math.max(0, Math.min(4, Math.round(ham)));
    const uyum = Math.max(84, Math.min(98, Math.round(98 - Math.abs(ham - i) * 26)));
    return { b, k, bmi, ham, i, beden: BEDEN[i], uyum };
  }
  function kabinGuncelle() {
    const h = hesap();
    $("#boy-d").textContent = h.b; $("#kilo-d").textContent = h.k; $("#anlik").textContent = h.beden;
    [boy, kilo].forEach((r) => r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%"));
  }
  boy.oninput = kilo.oninput = kabinGuncelle;
  let adim = 0;
  const adimGit = (a) => { adim = a; $$(".adim").forEach((x) => x.classList.toggle("on", +x.dataset.a === a)); $$("#adim-bar i").forEach((x, i) => x.classList.toggle("on", i <= Math.min(a, 2))); };
  $(".kabin-panel").addEventListener("click", (e) => {
    if (e.target.closest("[data-ileri]")) adimGit(adim + 1);
    if (e.target.closest("[data-geri]")) adimGit(adim - 1);
    const t = e.target.closest("#tip button"); if (t) { kb.tip = +t.dataset.v; $$("#tip button").forEach((x) => x.classList.toggle("on", x === t)); kabinGuncelle(); }
    const k = e.target.closest("#kalip button"); if (k) { kb.kalip = +k.dataset.v; $$("#kalip button").forEach((x) => x.classList.toggle("on", x === k)); }
  });
  $("#sonuc-btn").onclick = () => {
    const h = hesap(); adimGit(3);
    $("#sonuc-beden").textContent = h.beden;
    $("#sonuc-uyum").textContent = `%${h.uyum} uyum`;
    const komsu = h.ham > h.i ? BEDEN[Math.min(4, h.i + 1)] : BEDEN[Math.max(0, h.i - 1)];
    $("#sonuc-not").textContent = `${h.b} cm, ${h.k} kg ve ${["dar", "tasarlandığı gibi", "rahat"][kb.kalip + 1]} kalıp tercihin için ${h.beden} beden önerilir.${komsu !== h.beden ? ` Arada kalırsan ${komsu} bedeni de deneyebilirsin.` : ""}`;
    const d = $("#halka-dolu"); d.style.strokeDashoffset = 339.3; requestAnimationFrame(() => requestAnimationFrame(() => (d.style.strokeDashoffset = 339.3 * (1 - h.uyum / 100))));
    const poz = (v) => Math.max(8, Math.min(92, 50 + v * 22 + (h.ham - h.i) * 30));
    $("#cubuklar").innerHTML = [["Göğüs", kb.kalip * 0.8 + kb.tip * 0.3], ["Bel", kb.kalip], ["Basen", kb.kalip * 0.8 + kb.tip * 0.7]].map(([a, v]) => `<div class="cubuk"><span>${a}</span><div><i style="left:50%" data-l="${poz(v)}"></i></div><span>${poz(v) < 40 ? "Dar" : poz(v) > 60 ? "Rahat" : "Tam"}</span></div>`).join("");
    requestAnimationFrame(() => requestAnimationFrame(() => $$("#cubuklar i").forEach((i) => (i.style.left = i.dataset.l + "%"))));
  };
  $("#yeniden").onclick = () => adimGit(0);
  $("#beden-vitrin").onclick = () => {
    tercihBeden = hesap().beden;
    $$(".vk .hizli button").forEach((b) => (b.style.outline = b.dataset.hb === tercihBeden ? "2px solid var(--mur)" : ""));
    bildir(`${tercihBeden} beden kaydedildi · ürünlerde ön seçili`);
    $("#vitrin").scrollIntoView({ behavior: "smooth" });
  };
  kabinGuncelle();

  // ---------- HİKÂYELER ----------
  const SURE = 6000;
  let hi = 0, hBas = 0, hGecen = 0, hDur = true, hGorunur = false, sheetAcik = false;
  $("#halkalar").innerHTML = HIKAYE.map((h, i) => `<button data-h="${i}"><span><img src="${kk(h.img)}" alt="" loading="lazy" decoding="async"></span>${h.b}</button>`).join("");
  $("#hk-bar").innerHTML = HIKAYE.map(() => `<i><b></b></i>`).join("");
  function hikaye(i) {
    hi = (i + HIKAYE.length) % HIKAYE.length; hGecen = 0; hBas = performance.now();
    const h = HIKAYE[hi];
    $("#hk-medya").innerHTML = `<img ${ss(h.img.slice(2, -5), "(max-width:820px) 276px, 316px")} alt="${h.b}">`;
    $("#hk-baslik").textContent = h.b;
    $("#hk-urun").innerHTML = `<div class="r"><img src="${kk(h.img)}" alt=""></div><div><b>${h.u.ad}</b><br><small>${tl(h.u.f)}</small></div><button id="hk-ekle" aria-label="Seçenekleri aç">+</button>`;
    sheetKapat();
    $$("#hk-bar b").forEach((b, j) => (b.style.width = j < hi ? "100%" : "0"));
    $$("#halkalar button").forEach((b, j) => { b.classList.toggle("on", j === hi); b.classList.toggle("gecti", j < hi); });
  }
  // döngü yalnızca hikâye gerçekten oynarken döner; durunca uyur, olaylar uyandırır
  let hRaf = 0;
  const hOyna = () => !hDur && hGorunur && !sheetAcik && !document.hidden;
  const hUyandir = () => { if (!hRaf && hOyna()) hRaf = requestAnimationFrame(dongu); };
  function dongu(t) {
    hRaf = 0;
    if (!hOyna()) return;
    const g = hGecen + (t - hBas);
    $$("#hk-bar b")[hi].style.width = Math.min(100, (g / SURE) * 100) + "%";
    if (g >= SURE) hikaye(hi + 1);
    hRaf = requestAnimationFrame(dongu);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { hBas = performance.now(); hUyandir(); } });
  const duraklat = (d) => { if (d && !hDur) hGecen += performance.now() - hBas; if (!d) hBas = performance.now(); hDur = d; $("#hk-dur").textContent = d ? "▶" : "❚❚"; hUyandir(); };
  function sheetAc() {
    const h = HIKAYE[hi]; sheetAcik = true; hGecen += performance.now() - hBas;
    $("#hk-sheet").innerHTML = `<div class="tut"></div><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px"><div style="width:44px;height:54px;border-radius:10px;overflow:hidden"><img src="${kk(h.img)}" style="width:100%;height:100%;object-fit:cover" alt=""></div><div style="font-size:13px"><b>${h.u.ad}</b><br><span style="color:var(--gri)">${tl(h.u.f)}</span></div><button class="kapat" id="sheet-kapat" style="margin-left:auto;background:var(--zemin)">✕</button></div><span class="etiket">Beden seç</span><div class="bedenler" style="display:flex;margin-top:8px">${bedenHTML(tercihBeden)}</div><button class="btn koyu" id="sheet-ekle">Sepete ekle</button>`;
    $("#hk-sheet").classList.add("on");
    const e = $("#ekran").getBoundingClientRect(); gorunsun(e.bottom - $("#hk-sheet").offsetHeight, e.bottom);
  }
  function sheetKapat() { if (sheetAcik) hBas = performance.now(); sheetAcik = false; $("#hk-sheet").classList.remove("on"); hUyandir(); }
  $("#ekran").addEventListener("click", (e) => {
    if (e.target.closest("#hk-ekle")) return sheetAc();
    if (e.target.closest("#sheet-kapat")) return sheetKapat();
    const b = e.target.closest("#hk-sheet .bedenler button"); if (b) { $$("#hk-sheet .bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("#sheet-ekle")) {
      const s = $("#hk-sheet .bedenler .on"); if (!s) { bildir("Önce beden seç"); return; }
      const h = HIKAYE[hi];
      sepeteEkle({ key: "hk" + hi, ad: h.u.ad, beden: s.dataset.b, f: h.u.f, liste: h.u.f, img: h.img, not: "Hikâyeden" }, $("#hk-urun img"));
      sheetKapat(); const t = $("#hk-toast"); t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1600); return;
    }
    if (e.target.closest("#hk-dur")) return duraklat(!hDur);
    if (e.target.closest("#hk-sol")) { duraklat(false); return hikaye(hi - 1); }
    if (e.target.closest("#hk-sag")) { duraklat(false); return hikaye(hi + 1); }
  });
  $("#halkalar").onclick = (e) => { const b = e.target.closest("[data-h]"); if (b) { duraklat(false); hikaye(+b.dataset.h); } };
  new IntersectionObserver((es) => es.forEach((e) => { hGorunur = e.isIntersecting; if (hGorunur && hDur && $("#hk-dur").textContent !== "▶") duraklat(false); if (hGorunur) { hBas = performance.now() - 0; hUyandir(); } }), { threshold: 0.4 }).observe($("#ekran"));
  hikaye(0); hDur = false; hUyandir();

  // ---------- KAZI KAZAN ----------
  const tv = $("#kazi-tuval"), cx = tv.getContext("2d", { willReadFrequently: true });
  let kaziBitti = false, cizgiSay = 0, tvBoy = "";
  function tuvalHazirla() {
    const r = { width: tv.offsetWidth, height: tv.offsetHeight }, dpr = Math.min(2, devicePixelRatio || 1);
    if (!r.width || tvBoy === r.width + "x" + r.height) return;
    tvBoy = r.width + "x" + r.height;
    tv.width = Math.round(r.width * dpr); tv.height = Math.round(r.height * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = cx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#b9b1a6"); g.addColorStop(0.45, "#e9e4dc"); g.addColorStop(0.55, "#d3ccc1"); g.addColorStop(1, "#9e958a");
    cx.globalCompositeOperation = "source-over"; cx.fillStyle = g; cx.fillRect(0, 0, r.width, r.height);
    cx.fillStyle = "rgba(255,255,255,.35)";
    for (let i = 0; i < 260; i++) cx.fillRect(Math.random() * r.width, Math.random() * r.height, 1.5, 1.5);
    cx.fillStyle = "rgba(21,20,19,.55)"; cx.font = "600 13px 'Instrument Sans', sans-serif"; cx.textAlign = "center"; cx.letterSpacing = "1.3px";
    cx.fillText("ATELIER · İLK SİPARİŞ HEDİYESİ", r.width / 2, r.height / 2 - 6);
    cx.letterSpacing = "0px"; cx.font = "400 42px 'Libre Caslon Display', serif"; cx.fillText("Kazı & kazan", r.width / 2, r.height / 2 + 34);
  }
  let kaz = false, son = null;
  // kart -2° döndürülmüş: noktayı kartın kendi eksenine çevir
  const nokta = (e) => { const r = tv.getBoundingClientRect(); return [(e.clientX - r.left) * (tv.offsetWidth / r.width), (e.clientY - r.top) * (tv.offsetHeight / r.height)]; };
  tv.addEventListener("pointerdown", (e) => { if (kaziBitti) return; kaz = true; son = nokta(e); tv.setPointerCapture(e.pointerId); $("#kk-ipucu").style.opacity = 0; });
  tv.addEventListener("pointermove", (e) => {
    if (!kaz) return; const p = nokta(e);
    cx.globalCompositeOperation = "destination-out"; cx.lineWidth = 44; cx.lineCap = "round";
    cx.beginPath(); cx.moveTo(...son); cx.lineTo(...p); cx.stroke(); son = p;
    if (++cizgiSay % 12 === 0) olc();
  });
  tv.addEventListener("pointerup", () => { kaz = false; olc(); });
  function olc() {
    const d = cx.getImageData(0, 0, tv.width, tv.height).data; let bos = 0, top = 0;
    for (let i = 3; i < d.length; i += 4 * 40) { top++; if (d[i] < 50) bos++; }
    if (bos / top > 0.45 && !kaziBitti) { kaziBitti = true; tv.style.opacity = 0; setTimeout(() => (tv.style.display = "none"), 600); bildir("Tebrikler! ATELIER15 kodu kazandın"); }
  }
  $("#kod-kopya").onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText("ATELIER15") : Promise.reject()).then(() => bildir("Kod kopyalandı"), () => bildir("Kod: ATELIER15")); };
  Promise.all([document.fonts.load("400 42px 'Libre Caslon Display'", "Kazı & kazan"), document.fonts.load("600 13px 'Instrument Sans'", "İLK SİPARİŞ")]).then(() => document.fonts.ready).then(tuvalHazirla, tuvalHazirla);
  addEventListener("resize", () => { if (!kaziBitti) tuvalHazirla(); });
})();
