/* PODYUM — görünüm vitrini, askı rayı, poşete uçuş, sepet çekmecesi */
(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const TL = (n) => n.toLocaleString("tr-TR") + " TL";
  const AZ = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TEL = () => innerWidth <= 860;
  const BED = ["XS", "S", "M", "L", "XL"];

  const GORUNUMLER = [
    { ad: "Keten katmanlar", cins: "kadin", parca: [
      { ad: "Poplin gömlek", renk: "Beyaz · %100 pamuk", fiyat: 1290, yok: ["XS"] },
      { ad: "Keten yelek", renk: "Bej · keten karışım", fiyat: 1590, yok: ["XL"] },
      { ad: "Geniş paça pantolon", renk: "Bej · keten", fiyat: 1690, yok: [] } ] },
    { ad: "Şehir takımı", cins: "erkek", parca: [
      { ad: "Yapısız blazer", renk: "Antrasit · yün karışım", fiyat: 3490, yok: ["XS"] },
      { ad: "Pileli kumaş pantolon", renk: "Gri · yün karışım", fiyat: 1790, yok: [] },
      { ad: "Triko polo", renk: "Ekru · pamuk", fiyat: 1390, yok: ["S"] } ] },
    { ad: "Deve tüyü palto", cins: "kadin", parca: [
      { ad: "Kruvaze palto", renk: "Deve tüyü · yün", fiyat: 5990, yok: ["XL"] },
      { ad: "Balıkçı triko", renk: "Fildişi · merinos", fiyat: 1690, yok: [] },
      { ad: "Geniş paça pantolon", renk: "Espresso · krep", fiyat: 1590, yok: ["XS"] } ] },
    { ad: "Saha ceketi", cins: "erkek", parca: [
      { ad: "Saha ceketi", renk: "Haki · pamuk kanvas", fiyat: 2990, yok: ["XS"] },
      { ad: "Oxford gömlek", renk: "Açık mavi · pamuk", fiyat: 1190, yok: [] },
      { ad: "Chino pantolon", renk: "Ekru · pamuk", fiyat: 1390, yok: ["XL"] } ] },
    { ad: "Deri ceket", cins: "erkek", parca: [
      { ad: "Deri bomber", renk: "Koyu kahve · kuzu deri", fiyat: 7490, yok: ["XS", "XL"] },
      { ad: "Basic tişört", renk: "Beyaz · pamuk", fiyat: 590, yok: [] },
      { ad: "Düz kesim jean", renk: "Mavi · denim", fiyat: 1490, yok: ["S"] } ] },
    { ad: "Siyah trençkot", cins: "kadin", parca: [
      { ad: "Trençkot", renk: "Siyah · gabardin", fiyat: 4490, yok: [] },
      { ad: "Fitilli triko", renk: "Antrasit · yün karışım", fiyat: 1490, yok: ["XL"] },
      { ad: "Kumaş pantolon", renk: "Siyah · krep", fiyat: 1590, yok: ["XS"] } ] },
  ];
  const N = GORUNUMLER.length;
  GORUNUMLER.forEach((g, i) => {
    g.no = i + 1;
    g.parca.forEach((p, j) => { p.id = `${i + 1}-${j + 1}`; p.gorsel = `f/k${i + 1}-${j + 1}.webp`; p.kgorsel = `f/k/k${i + 1}-${j + 1}.webp`; p.sec = p.yok.includes("M") ? BED.find((b) => !p.yok.includes(b)) : "M"; });
    g.toplam = g.parca.reduce((t, p) => t + p.fiyat, 0);
  });
  const gsrc = (p) => (TEL() || devicePixelRatio < 1.5 ? p.kgorsel : p.gorsel);

  let simdi = 0, mesgul = false;
  const iki = (n) => String(n).padStart(2, "0");

  /* ---------- mankenler ---------- */
  const mankenler = $("#mankenler"), sahne = $("#sahne");
  const vidler = GORUNUMLER.map((g, i) => {
    const f = document.createElement("figure");
    f.className = "manken";
    f.dataset.i = i;
    const v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("loop", "");
    v.preload = "none";
    v.poster = `v/v${i + 1}.webp`;
    v.setAttribute("aria-label", `${g.ad} görünümü, podyumda yürüyen manken`);
    f.appendChild(v);
    mankenler.appendChild(f);
    f.addEventListener("click", () => {
      const r = rel(i);
      if (r === 1) git(1); else if (r === -1) git(-1);
    });
    return { f, v, yuklu: false };
  });
  function rel(i) { let r = (i - simdi + N) % N; if (r > N / 2) r -= N; return r; }
  let gorunur = true;
  function yerlestir(atla = new Set()) {
    vidler.forEach((o, i) => {
      const r = rel(i);
      const sinif = r === 0 ? "orta" : r === -1 ? "sol" : r === 1 ? "sag" : r < 0 ? "gsol" : "gsag";
      if (atla.has(i)) { o.f.style.transition = "none"; }
      o.f.className = "manken " + sinif;
      if (atla.has(i)) { o.f.offsetWidth; o.f.style.transition = ""; }
      if (Math.abs(r) <= 2 && !o.yuklu) { o.v.src = `v/v${i + 1}${TEL() ? "-k" : ""}.mp4`; o.v.preload = "auto"; o.yuklu = true; }
      if (Math.abs(r) <= 1 && gorunur && !document.hidden) { const p = o.v.play(); if (p) p.catch(() => {}); }
      else if (!o.v.paused) o.v.pause();
    });
  }
  function olcu() {
    const h = sahne.clientHeight, w = sahne.clientWidth;
    const cw = h * 536 / 960, sw = cw * 0.6;
    const kay = Math.max(cw * 0.42, Math.min(w / 2 - sw * 0.46, cw * 0.74));
    sahne.style.setProperty("--kay", kay.toFixed(1) + "px");
    sahne.style.setProperty("--kay2", (kay * 1.75).toFixed(1) + "px");
  }
  olcu();
  addEventListener("resize", olcu, { passive: true });
  // overflow:clip desteklemeyen tarayıcılarda odak/scrollIntoView sahneyi kaydırmasın
  sahne.addEventListener("scroll", () => { if (sahne.scrollLeft || sahne.scrollTop) sahne.scrollLeft = sahne.scrollTop = 0; });
  new IntersectionObserver((e) => { gorunur = e[0].isIntersecting; yerlestir(); }, { rootMargin: "80px" }).observe(sahne);
  document.addEventListener("visibilitychange", () => yerlestir());

  /* ---------- askılar + ürünler ---------- */
  const askilar = $("#askilar"), urunler = $("#urunler");
  const askiEl = [0, 1, 2].map(() => { const f = document.createElement("figure"); f.className = "aski"; const im = document.createElement("img"); im.alt = ""; im.decoding = "async"; f.appendChild(im); askilar.appendChild(f); return im; });
  const urunEl = [0, 1, 2].map((j) => {
    const d = document.createElement("div");
    d.className = "urun";
    d.innerHTML = `<h3></h3><p class="renk"></p><p class="fiyat"></p><p class="beden-et">Beden</p><div class="bedenler" role="group" aria-label="Beden seç"></div><button class="ekle" type="button">Sepete ekle +</button>`;
    urunler.appendChild(d);
    d.querySelector(".bedenler").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b || b.classList.contains("yok")) return;
      const p = GORUNUMLER[simdi].parca[j]; p.sec = b.textContent;
      d.querySelectorAll(".bedenler button").forEach((x) => { x.classList.toggle("secili", x === b); x.setAttribute("aria-pressed", x === b); });
    });
    d.querySelector(".ekle").addEventListener("click", (e) => tekEkle(j, e.currentTarget));
    return d;
  });
  function urunYaz(g) {
    g.parca.forEach((p, j) => {
      const d = urunEl[j];
      d.querySelector("h3").textContent = p.ad;
      d.querySelector(".renk").textContent = p.renk;
      d.querySelector(".fiyat").textContent = TL(p.fiyat);
      d.querySelector(".bedenler").innerHTML = BED.map((b) => {
        const yok = p.yok.includes(b);
        return `<button type="button"${yok ? ' class="yok" aria-disabled="true" title="Tükendi"' : b === p.sec ? ' class="secili" aria-pressed="true"' : ' aria-pressed="false"'}>${b}</button>`;
      }).join("");
      const ek = d.querySelector(".ekle"); ek.classList.remove("ok"); ek.textContent = "Sepete ekle +";
    });
    $("#no").textContent = iki(g.no);
    $("#adet").textContent = iki(N);
    $("#baslik").textContent = g.ad;
    $("#toplam").textContent = TL(g.toplam);
    tamamlaSifirla();
  }
  const yukle = (src) => new Promise((ok) => { const im = new Image(); im.onload = im.onerror = () => (im.decode ? im.decode().catch(() => {}).then(ok) : ok()); im.src = src; });

  async function askiDegis(g, yon) {
    const yeni = g.parca.map(gsrc);
    const hazir = Promise.all(yeni.map(yukle));
    const metin = [ $("#baslik"), urunler ];
    if (AZ) { await hazir; askiEl.forEach((im, j) => (im.src = yeni[j])); urunYaz(g); return; }
    const dus = askiEl.map((im, j) => im.animate(
      [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(46px) rotate(" + (yon * (j - 1) * 2) + "deg)", opacity: 0 }],
      { duration: 380, delay: j * 55, easing: "cubic-bezier(.55,0,.85,.35)", fill: "forwards" }));
    metin.forEach((m) => m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" }));
    await Promise.all([...dus.map((a) => a.finished), hazir]);
    askiEl.forEach((im, j) => (im.src = yeni[j]));
    urunYaz(g);
    metin.forEach((m) => m.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }));
    const gir = askiEl.map((im, j) => im.animate(
      [{ transform: "translateY(-70px)", opacity: 0 }, { transform: "translateY(6px)", opacity: 1, offset: .72 }, { transform: "translateY(0)", opacity: 1 }],
      { duration: 640, delay: 60 + j * 90, easing: "cubic-bezier(.2,.75,.25,1)", fill: "forwards" }));
    await Promise.all(gir.map((a) => a.finished));
    dus.forEach((a) => a.cancel()); gir.forEach((a) => a.cancel());
    metin.forEach((m) => m.getAnimations().forEach((a) => a.cancel()));
  }

  async function git(yon, hedef) {
    if (mesgul) return;
    const eski = simdi;
    simdi = hedef != null ? hedef : (simdi + yon + N) % N;
    if (simdi === eski) return;
    mesgul = true;
    // sarmalanan (görünmez taraftan öbür tarafa geçen) mankenler animasyonsuz yer değiştirir
    const atla = new Set();
    vidler.forEach((o, i) => { let r0 = (i - eski + N) % N; if (r0 > N / 2) r0 -= N; const r1 = rel(i); if (Math.abs(r1 - r0) > 2) atla.add(i); });
    yerlestir(atla);
    kartSec();
    await askiDegis(GORUNUMLER[simdi], yon || 1);
    mesgul = false;
  }

  $("#ileri").addEventListener("click", () => git(1));
  $("#ileri-ok").addEventListener("click", () => git(1));
  $("#geri-ok").addEventListener("click", () => git(-1));
  addEventListener("keydown", (e) => {
    if (sepetAcik || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight") git(1); else if (e.key === "ArrowLeft") git(-1);
  });
  // kaydırma ile geçiş (telefon)
  let sx = null, sy = 0;
  sahne.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { sx = e.clientX; sy = e.clientY; } }, { passive: true });
  sahne.addEventListener("pointerup", (e) => {
    if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) git(dx < 0 ? 1 : -1);
  }, { passive: true });
  sahne.addEventListener("pointercancel", () => (sx = null), { passive: true });

  /* ---------- sepet ---------- */
  const sepet = [];
  const sayEl = $("#sepet-say");
  function sepeteKoy(p, adet = 1) {
    const anahtar = p.id + "|" + p.sec;
    const var_ = sepet.find((s) => s.anahtar === anahtar);
    if (var_) var_.adet += adet; else sepet.push({ anahtar, p, beden: p.sec, adet });
  }
  function sayac(zipla = true) {
    const n = sepet.reduce((t, s) => t + s.adet, 0);
    sayEl.textContent = n;
    if (zipla && !AZ) { sayEl.classList.remove("zipla"); sayEl.offsetWidth; sayEl.classList.add("zipla"); }
    sepetYaz();
  }
  const liste = $("#sepet-liste"), sepetEl = $("#sepet"), perde = $("#perde");
  function sepetYaz() {
    liste.innerHTML = sepet.map((s, i) => `<li>
      <span class="k"><img src="${s.p.kgorsel}" alt="" loading="lazy" decoding="async"></span>
      <div><h3>${s.p.ad}</h3><p class="b">${s.p.renk.split(" · ")[0]} · Beden ${s.beden}</p>
        <div class="adet"><button type="button" data-i="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-i="${i}" data-d="1" aria-label="Artır">+</button></div></div>
      <span class="f">${TL(s.p.fiyat * s.adet)}</span></li>`).join("");
    const top = sepet.reduce((t, s) => t + s.p.fiyat * s.adet, 0);
    $("#ara-toplam").textContent = TL(top);
    $("#kargo-not").textContent = top >= 1500 ? "Ücretsiz kargo kazandın" : top ? `Ücretsiz kargoya ${TL(1500 - top)} kaldı` : "1.500 TL ve üzeri siparişlerde kargo ücretsiz";
    sepetEl.classList.toggle("dolu", sepet.length > 0);
  }
  liste.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    const s = sepet[+b.dataset.i]; s.adet += +b.dataset.d;
    if (s.adet <= 0) sepet.splice(+b.dataset.i, 1);
    sayac(false);
  });
  let sepetAcik = false, sonOdak = null;
  function sepetAc() {
    sepetAcik = true; sonOdak = document.activeElement;
    sepetEl.classList.add("acik"); perde.classList.add("acik"); sepetEl.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => sepetEl.focus({ preventScroll: true }), 60);
  }
  function sepetKapat() {
    if (!sepetAcik) return; sepetAcik = false;
    sepetEl.classList.remove("acik"); perde.classList.remove("acik"); sepetEl.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
    if (sonOdak && sonOdak.focus) sonOdak.focus({ preventScroll: true });
  }
  $("#sepet-btn").addEventListener("click", sepetAc);
  $("#sepeti-gor").addEventListener("click", sepetAc);
  $("#sepet-kapat").addEventListener("click", sepetKapat);
  perde.addEventListener("click", sepetKapat);
  addEventListener("keydown", (e) => { if (e.key === "Escape") sepetKapat(); });

  /* ---------- uçuşlar ---------- */
  function klon(im) {
    const r = im.getBoundingClientRect();
    const c = new Image(); c.src = im.currentSrc || im.src; c.className = "ucan"; c.alt = "";
    c.style.width = r.width + "px"; c.style.height = r.height + "px";
    c.style.transform = `translate(${r.left}px,${r.top}px)`;
    document.body.appendChild(c);
    return { c, r };
  }
  function tekEkle(j, btn) {
    const g = GORUNUMLER[simdi], p = g.parca[j];
    sepeteKoy(p);
    btn.classList.add("ok"); btn.textContent = "✓ Eklendi";
    setTimeout(() => { if (btn.isConnected) { btn.classList.remove("ok"); btn.textContent = "Sepete ekle +"; } }, 1600);
    if (AZ) { sayac(); bildir(`${p.ad} sepete eklendi`); return; }
    const { c, r } = klon(askiEl[j]);
    const h = $("#sepet-btn").getBoundingClientRect();
    const tx = h.left + h.width / 2 - (r.left + r.width / 2), ty = h.top + h.height / 2 - (r.top + r.height * 0.3);
    c.animate([
      { transform: `translate(${r.left}px,${r.top}px) scale(1)`, opacity: 1 },
      { transform: `translate(${r.left + tx * .45}px,${r.top + ty * .2 - 60}px) scale(.55) rotate(-8deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${r.left + tx}px,${r.top + ty}px) scale(.08) rotate(-14deg)`, opacity: .2 },
    ], { duration: 820, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" }).finished.then(() => { c.remove(); sayac(); });
  }

  const tamamla = $("#tamamla"), tYazi = $("#tamamla-yazi"), not = $("#eklendi-not"), poset = $("#poset");
  let eklendi = false;
  function tamamlaSifirla() { eklendi = false; tamamla.classList.remove("ok"); tYazi.textContent = "Kombini tamamla"; not.classList.remove("acik"); }
  const bekle = (ms) => new Promise((ok) => setTimeout(ok, ms));
  tamamla.addEventListener("click", async () => {
    if (eklendi) { sepetAc(); return; }
    if (mesgul) return;
    mesgul = true; eklendi = true;
    const g = GORUNUMLER[simdi];
    tamamla.classList.add("ok"); tYazi.textContent = "✓ Eklendi";
    g.parca.forEach((p) => sepeteKoy(p));
    if (AZ) { sayac(); $("#not-yazi").textContent = "3 parça sepete eklendi"; not.classList.add("acik"); mesgul = false; return; }
    // poşet podyum ile panelin arasında, kombini tamamla düğmesinin hizasında belirir
    const ray = $("#ray").getBoundingClientRect(), tb = tamamla.getBoundingClientRect();
    const pw = poset.offsetWidth, ph = pw * 640 / 412;
    let px, py;
    if (TEL()) { px = innerWidth / 2 - pw / 2; py = Math.max(56, tb.top - ph - 8); }
    else { px = ray.left - pw * 0.62; py = Math.min(innerHeight - ph - 10, tb.bottom - ph); }
    const P = (x, y, s = 1, ek = "") => `translate(${x}px,${y}px) rotate(-5deg) scale(${s})${ek}`;
    poset.style.visibility = "visible";
    poset.style.transform = P(px, py);
    await poset.animate([
      { transform: P(px, py + 40, .7), opacity: 0 },
      { transform: P(px, py - 6, 1.03), opacity: 1, offset: .7 },
      { transform: P(px, py), opacity: 1 },
    ], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }).finished;
    const agizX = px + pw * 0.45, agizY = py + ph * 0.22;
    const ucuslar = askiEl.map((im, j) => bekle(j * 230).then(() => {
      const { c, r } = klon(im);
      im.style.visibility = "hidden";
      const s = Math.min(.5, (pw * .62) / r.width);
      const hx = agizX - r.width / 2, hy = agizY - r.height * 0.3;
      return c.animate([
        { transform: `translate(${r.left}px,${r.top}px) scale(1) rotate(0)`, opacity: 1 },
        { transform: `translate(${(r.left + hx) / 2}px,${Math.min(r.top, hy) - 70}px) scale(${(1 + s) / 2}) rotate(${(j - 1) * 9}deg)`, opacity: 1, offset: .5 },
        { transform: `translate(${hx}px,${hy - r.height * s * .5}px) scale(${s}) rotate(${(j - 1) * 4 - 5}deg)`, opacity: 1, offset: .72 },
        { transform: `translate(${hx}px,${hy + ph * .35}px) scale(${s * .92}) rotate(-5deg)`, opacity: 1 },
      ], { duration: 760, easing: "cubic-bezier(.5,0,.4,1)", fill: "forwards" }).finished.then(() => {
        c.remove();
        poset.animate([{ transform: P(px, py) }, { transform: P(px, py + 5, 1, " scale(1.04,.97)") }, { transform: P(px, py) }], { duration: 260, easing: "ease-out" });
      });
    }));
    await Promise.all(ucuslar);
    sayac();
    $("#not-yazi").textContent = `${g.parca.length} parça sepete eklendi`;
    not.classList.add("acik");
    await bekle(420);
    await poset.animate([
      { transform: P(px, py), opacity: 1 },
      { transform: P(px, py + 30, .85), opacity: 0 },
    ], { duration: 380, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished;
    poset.getAnimations().forEach((a) => a.cancel());
    poset.style.visibility = "";
    // parçalar askıya geri asılır
    await Promise.all(askiEl.map((im, j) => {
      im.style.visibility = "";
      return im.animate(
        [{ transform: "translateY(-60px)", opacity: 0 }, { transform: "translateY(5px)", opacity: 1, offset: .75 }, { transform: "translateY(0)", opacity: 1 }],
        { duration: 600, delay: j * 90, easing: "cubic-bezier(.2,.75,.25,1)" }).finished;
    }));
    mesgul = false;
  });

  /* ---------- görünüm kartları ---------- */
  const kartlar = $("#kartlar");
  kartlar.innerHTML = GORUNUMLER.map((g, i) => `<button class="kart" type="button" data-i="${i}" data-cins="${g.cins}">
    <span class="gorsel"><img src="v/v${i + 1}.webp" alt="${g.ad} görünümü" loading="lazy" decoding="async" width="536" height="960"></span>
    <span class="no">GÖRÜNÜM ${iki(i + 1)}</span><span class="ad">${g.ad}</span><span class="tutar">3 parça · ${TL(g.toplam)}</span></button>`).join("");
  function kartSec() { kartlar.querySelectorAll(".kart").forEach((k) => k.classList.toggle("secili", +k.dataset.i === simdi)); }
  kartlar.addEventListener("click", (e) => {
    const k = e.target.closest(".kart"); if (!k) return;
    const i = +k.dataset.i;
    scrollTo({ top: 0, behavior: AZ ? "auto" : "smooth" });
    setTimeout(() => { const yon = rel(i) >= 0 ? 1 : -1; git(yon, i); }, AZ ? 0 : 350);
  });
  document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => {
    const f = a.dataset.filtre;
    kartlar.querySelectorAll(".kart").forEach((k) => (k.hidden = !!f && k.dataset.cins !== f));
  }));

  /* ---------- demo bildirimleri ---------- */
  const bildirimEl = $("#bildirim"); let bt;
  function bildir(m) { bildirimEl.textContent = m; bildirimEl.classList.add("acik"); clearTimeout(bt); bt = setTimeout(() => bildirimEl.classList.remove("acik"), 2200); }
  document.addEventListener("click", (e) => { const d = e.target.closest("[data-demo]"); if (d) bildir(`${d.dataset.demo} bu demoda gösterim amaçlıdır`); });

  /* ---------- başlat ---------- */
  const ilk = GORUNUMLER[0];
  askiEl.forEach((im, j) => (im.src = gsrc(ilk.parca[j])));
  urunYaz(ilk);
  yerlestir();
  kartSec();
  sayac(false);
  // ilk dokunuşta oynatmayı garantile (iOS düşük güç modu)
  addEventListener("pointerdown", () => yerlestir(), { once: true, passive: true });
})();
