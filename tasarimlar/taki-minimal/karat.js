(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const sayi = (n, d = 1) => n.toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const sinir = (v, a, b) => Math.max(a, Math.min(b, v));
  const fareVar = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Küçük alanlarda 640 px kopya (f/k/), büyük alanlarda srcset ile asıl görsel: telefonda bellek tasarrufu
  const kk = (ad) => `f/k/${ad}.webp`;
  const ss = (ad) => `src="${kk(ad)}" srcset="${kk(ad)} 640w, f/${ad}.webp 1000w"`;
  const KART_SIZES = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw";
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
    { id: "lina", ad: "Lina pırlanta set", kat: "Kolye", img: "p1", m: "m14", taban: "sari", f: 18900, g: 5.6, tas: "Pırlanta", ct: "0,38 ct", ref: "KR-0101", rz: "Çok satan", acik: "Pırlanta taşlı bar kolye, eşleşen küpe ve yüzük. Üçü birlikte ya da ayrı ayrı takılır." },
    { id: "tac", ad: "Taç kolye", kat: "Kolye", img: "p6", m: "m13", taban: "sari", f: 16750, g: 6.4, tas: "Pırlanta ve yakut", ct: "0,42 ct", ref: "KR-0612", acik: "Burgu zincir üzerinde pırlanta ve yakut taşlı küçük bir taç. Atölyemizde elde bitirilir." },
    { id: "kar", ad: "Kar çiçeği yüzük", kat: "Yüzük", img: "p13", m: "m4", taban: "beyaz", f: 19800, g: 3.1, tas: "Pırlanta ve renkli safir", ct: "0,58 ct", ref: "KR-1307", rz: "Yeni", acik: "Beyaz altın üzerinde pırlanta ve renkli safirlerden beş yapraklı bir çiçek." },
    { id: "dugum", ad: "Düğüm küpe", kat: "Küpe", img: "p11", m: "m1", taban: "sari", f: 6900, g: 3.2, tas: "Taşsız", ct: "—", ref: "KR-1111", rz: "Yeni", acik: "İki halkadan oluşan, parlak yüzeyli taşsız düğüm. Gündüzden geceye." },
    { id: "halka", ad: "Halka zincir kolye", kat: "Kolye", img: "p4", m: "m10", taban: "sari", f: 9850, g: 4.85, tas: "Taşsız", ct: "—", ref: "KR-0404", acik: "Çift sıra ince zincir ve ortada sade bir altın halka. Tek başına ya da katmanlı." },
    { id: "safir", ad: "Gece mavisi safir yüzük", kat: "Yüzük", img: "p3", m: "m12", taban: "beyaz", f: 34500, g: 4.4, tas: "Safir ve pırlanta", ct: "1,20 ct", ref: "KR-0303", acik: "Oval safir, çevresinde çift sıra pırlanta. Beyaz altın gövde." },
    { id: "sonsuz", ad: "Sonsuz an yüzük", kat: "Yüzük", img: "p7", m: "m2", taban: "sari", f: 13200, g: 3.6, tas: "Pırlanta", ct: "0,24 ct", ref: "KR-0707", rz: "Çok satan", acik: "İnce bir bant üzerinde hareketli pırlanta sırası. Her gün takmak için." },
    { id: "tavus", ad: "Tavus küpe seti", kat: "Küpe", img: "p10", m: "m3", taban: "sari", f: 24300, g: 7.2, tas: "Pırlanta ve turkuaz", ct: "0,86 ct", ref: "KR-1011", acik: "Turkuaz merkez taşlı, pırlantalarla çevrili küpe ve kolye ucu." },
    { id: "gurmet", ad: "Gurmet zincir kolye", kat: "Kolye", img: "p8", m: "m8", taban: "sari", f: 21400, g: 11.8, tas: "Taşsız", ct: "—", ref: "KR-0808", acik: "Kalın gurmet halkalar, gizli kilit. Beyaz gömlekle de abiyeyle de." },
    { id: "burgu", ad: "Burgu taşlı bilezik", kat: "Bileklik", img: "p5", m: "m6", taban: "sari", f: 27600, g: 14.2, tas: "Pırlanta", ct: "0,64 ct", ref: "KR-0505", acik: "Burgu dokulu altın gövde, aralıklı dizilmiş pırlantalar." },
    { id: "saray", ad: "Saray madalyon kolye", kat: "Kolye", img: "p9", m: "m16", taban: "sari", f: 42900, g: 18.6, tas: "Yakut, zümrüt ve inci", ct: "2,10 ct", ref: "KR-0920", acik: "Saray işçiliğinden esinli, yakut ve zümrüt taşlı katmanlı madalyon." },
    { id: "dantela", ad: "Dantela bant yüzük", kat: "Yüzük", img: "p2", m: "m7", taban: "beyaz", f: 11400, g: 5.2, tas: "Taşsız, lazer oyma", ct: "—", ref: "KR-0202", acik: "Lazerle oyulmuş dantel desenli geniş bant. Beyaz altın." },
  ];
  const U = (id) => URUN.find((u) => u.id === id);
  const OLCU = { Kolye: { liste: [40, 45, 50], vars: 45 }, Bileklik: { liste: [16, 17, 18], vars: 17 } };
  const YUZUK_OLCU = Array.from({ length: 13 }, (_, i) => i + 8);
  const altYazi = (u, metal, ayar, olcu, yazi) => {
    let s = `${METAL[metal].ad} · ${ayar} ayar`;
    if (olcu) s += u.kat === "Yüzük" ? ` · ${olcu} numara` : ` · ${olcu} cm`;
    if (yazi) s += ` · Kazıma: “${yazi}”`;
    return s;
  };

  // ---------- BİLDİRİM ----------
  let bt;
  function bildir(m) {
    const b = $("#bildirim");
    b.textContent = m;
    b.classList.add("on");
    clearTimeout(bt);
    bt = setTimeout(() => b.classList.remove("on"), 2600);
  }

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 10000, KARGO = 149;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
    const sb = $("#sepet-btn");
    sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0), adet = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = adet;
    $("#ck-baslik").textContent = adet ? `Sepet (${adet})` : "Sepet";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz sigortalı kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Sigortalı kargo ücretsiz</b>`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><img src="${kk(s.img)}" alt="" decoding="async" style="filter:${s.filt || "none"}"><div>${esc(s.ad)}<small>${esc(s.alt)}</small><span class="adet"><button type="button" data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-a="${i}" data-d="1" aria-label="Artır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos">Sepetin şimdilik boş.</div>`;
    const kargo = top && kalan ? KARGO : 0;
    $("#ck-alt").innerHTML = sepet.length ? `<div class="s"><span>Ara toplam</span><span>${tl(top)}</span></div><div class="s"><span>Sigortalı kargo</span><span>${kargo ? tl(kargo) : "Ücretsiz"}</span></div><div class="t"><span>Toplam</span><span>${tl(top + kargo)}</span></div><button type="button" class="btn tam" id="odeme">Ödemeye geç</button><small>Ücretsiz hediye paketi dahil</small>` : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a;
    sepet[i].adet += +b.dataset.d;
    if (sepet[i].adet < 1) sepet.splice(i, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { menuKapat(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); setTimeout(() => $("#ck-kapat").focus({ preventScroll: true }), 50); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ---------- BAŞLIK, MENÜ, DEMO BAĞLANTILARI ----------
  const menuKapat = () => { document.body.classList.remove("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", "false"); };
  $("#menu-btn").onclick = () => { const a = document.body.classList.toggle("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", String(a)); };
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-kat]");
    if (k) { e.preventDefault(); menuKapat(); katSec(k.dataset.kat); $("#koleksiyon").scrollIntoView({ behavior: azHareket ? "auto" : "smooth" }); return; }
    const d = e.target.closest("[data-demo]");
    if (d) { e.preventDefault(); bildir(`Demo: ${d.dataset.demo} sayfası bu tasarımda gösterilmiyor`); return; }
    if (e.target.closest("[data-rehber-ac]")) { e.preventDefault(); penAc(U("sonsuz"), { rehber: true }); return; }
    if (e.target.closest(".menu a")) menuKapat();
    if (document.body.classList.contains("menu-acik") && !e.target.closest("#bas")) menuKapat();
  });
  $("#bulten").addEventListener("submit", (e) => {
    e.preventDefault();
    const ep = $("#bulten-ep");
    if (!/^\S+@\S+\.\S+$/.test(ep.value.trim())) { bildir("Geçerli bir e-posta adresi yaz"); ep.focus(); return; }
    ep.value = "";
    bildir("Bültene kaydoldun, teşekkürler");
  });

  // ---------- KOLEKSİYON (üzerinde gör) ----------
  const KATS = ["Tümü", "Kolye", "Yüzük", "Küpe", "Bileklik"];
  let kat = "Tümü";
  const kartMetal = {};
  $("#sekme").innerHTML = KATS.map((k) => `<button type="button" role="tab" data-sekme="${k}" class="${k === kat ? "on" : ""}" aria-selected="${k === kat}">${k}</button>`).join("");
  function kartHTML(u) {
    const m = kartMetal[u.id] || u.taban, yz = u.kat === "Yüzük";
    return `<article class="kart" data-id="${u.id}">
      <div class="k-gorsel">
        <div class="k-kaydir">
          <img class="k-urun" ${ss(u.img)} sizes="${KART_SIZES}" alt="${esc(u.ad)}" loading="lazy" decoding="async" style="filter:${filtre(u.taban, m)}">
          <img class="k-model" ${ss(u.m)} sizes="${KART_SIZES}" alt="${esc(u.ad)}, model üzerinde" loading="lazy" decoding="async">
        </div>
        ${u.rz ? `<span class="k-rz">${u.rz}</span>` : ""}
        <button type="button" class="k-ekle" data-ekle>${yz ? "Ölçü seç" : "Hızlı ekle"}</button>
        <button type="button" class="k-arti" data-ekle aria-label="${esc(u.ad)} sepete ekle">+</button>
        <span class="k-nokta" aria-hidden="true"><i class="on"></i><i></i></span>
      </div>
      <div class="k-bilgi"><h3>${esc(u.ad)}</h3><span class="k-fiyat">${tl(fiyat(u, m))}</span></div>
      <div class="k-metal">${METAL_SIRA.map((k) => `<button type="button" data-km="${k}" data-metal="${k}" class="${k === m ? "on" : ""}" aria-label="${METAL[k].ad}"></button>`).join("")}<span>${METAL[m].ad}</span></div>
    </article>`;
  }
  const tileHTML = `<article class="k-tile" id="uzerinde">
      <a class="t-gorsel" href="#koleksiyon" data-kat="Kolye" aria-label="Kolyeleri gör"><img ${ss("m11")} sizes="(max-width:820px) 100vw, (max-width:1000px) 66vw, 50vw" alt="Katmanlı ince altın kolyeler, model üzerinde" loading="lazy" decoding="async"></a>
      <div class="t-bilgi"><div><h3>Üzerinde</h3><p>İnce zincirler üst üste en güzel halini alır.</p></div><a class="cizgili" href="#koleksiyon" data-kat="Kolye">Kolyeleri gör</a></div>
    </article>`;
  const izgara = $("#izgara");
  izgara.innerHTML = URUN.map((u, i) => (i === 4 ? tileHTML : "") + kartHTML(u)).join("");
  function katSec(k) {
    if (!KATS.includes(k)) return;
    kat = k;
    $$("#sekme button").forEach((b) => { const on = b.dataset.sekme === k; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $("#uzerinde").classList.toggle("gizli", k !== "Tümü");
    $$(".kart", izgara).forEach((el) => {
      const gor = k === "Tümü" || U(el.dataset.id).kat === k;
      el.classList.toggle("gizli", !gor);
      el.classList.remove("gel");
      if (gor && !azHareket) { void el.offsetWidth; el.classList.add("gel"); }
    });
  }
  $("#sekme").addEventListener("click", (e) => { const b = e.target.closest("[data-sekme]"); if (b) katSec(b.dataset.sekme); });
  function metalDegis(kart, u, m) {
    if ((kartMetal[u.id] || u.taban) === m) return;
    kartMetal[u.id] = m;
    $(".k-urun", kart).style.filter = filtre(u.taban, m);
    $$("[data-km]", kart).forEach((b) => b.classList.toggle("on", b.dataset.km === m));
    $(".k-metal span", kart).textContent = METAL[m].ad;
    $(".k-fiyat", kart).textContent = tl(fiyat(u, m));
  }
  function hizliEkle(u, m) {
    if (u.kat === "Yüzük") { penAc(u, { metal: m }); return; }
    const olcu = OLCU[u.kat] ? OLCU[u.kat].vars : null;
    sepeteEkle({ key: `${u.id}-${m}-14-${olcu || ""}`, ad: u.ad, alt: altYazi(u, m, 14, olcu), f: fiyat(u, m), img: u.img, filt: filtre(u.taban, m) });
    bildir(`${u.ad} sepete eklendi`);
  }
  izgara.addEventListener("click", (e) => {
    const kart = e.target.closest(".kart"); if (!kart) return;
    const u = U(kart.dataset.id), m = kartMetal[u.id] || u.taban;
    const km = e.target.closest("[data-km]");
    if (km) { metalDegis(kart, u, km.dataset.km); return; }
    if (e.target.closest("[data-ekle]")) { hizliEkle(u, m); return; }
    if (e.target.closest(".k-metal")) return;
    penAc(u, { metal: m });
  });
  // Dokunmatik: kart görselinde ürün / üzerinde arasında kaydırma
  izgara.addEventListener("scroll", (e) => {
    const k = e.target;
    if (!k.classList || !k.classList.contains("k-kaydir")) return;
    const i = Math.round(k.scrollLeft / Math.max(1, k.clientWidth));
    $$(".k-nokta i", k.parentElement).forEach((d, j) => d.classList.toggle("on", j === i));
  }, true);

  // ---------- YAKINDAN BAK (büyüteç + metal tonu) ----------
  // park: büyütecin duracağı nokta, fotoğrafın kendi koordinatlarında (%)
  const LUP = [
    { id: "saray", park: [24, 62] },
    { id: "kar", park: [46, 57] },
    { id: "safir", park: [57, 54] },
    { id: "tac", park: [50, 88] },
    { id: "dantela", park: [50, 52] },
  ];
  const ZOOM = 2.5;
  const lS = $("#lup-sahne"), lup = $("#lup"), lZoom = $("#lup-zoom"), lAna = $("#lup-ana"), lImg = $("#lup-img");
  let lW = 0, lH = 0, lL = 0, lx = 0, ly = 0, ltx = 0, lty = 0, lAktif = false, lSurukle = false, lI = 0, lMetal = "sari", lRaf = 0;
  $("#lup-kucuk").innerHTML = LUP.map((l, i) => { const u = U(l.id); return `<button type="button" data-i="${i}" class="${i ? "" : "on"}" aria-label="${esc(u.ad)}"><img src="${kk(u.img)}" alt="" loading="lazy" decoding="async"></button>`; }).join("");
  if (!fareVar) $("#lup-ipucu").textContent = "Büyüteci parmağınla gezdir";
  function lupOlc() {
    lW = lS.clientWidth; lH = lS.clientHeight; lL = lup.offsetWidth;
    lZoom.style.width = lW * ZOOM + "px"; lZoom.style.height = lH * ZOOM + "px";
  }
  function lupYaz() {
    lup.style.transform = `translate3d(${(lx - lL / 2).toFixed(1)}px,${(ly - lL / 2).toFixed(1)}px,0)`;
    lZoom.style.transform = `translate3d(${(lL / 2 - lx * ZOOM).toFixed(1)}px,${(lL / 2 - ly * ZOOM).toFixed(1)}px,0)`;
  }
  // Fotoğraf koordinatını sahne koordinatına çevirir (object-fit: cover, ortalı), büyüteç sahnenin içinde kalır
  function parkXY() {
    const p = LUP[lI].park, s = Math.max(lW / 1000, lH / 1250), w = 1000 * s, h = 1250 * s, k = lL / 2 + 10;
    return [sinir((lW - w) / 2 + (p[0] / 100) * w, k, lW - k), sinir((lH - h) / 2 + (p[1] / 100) * h, k, lH - k)];
  }
  function lupPark() { [ltx, lty] = parkXY(); lupBasla(); }
  function lupKare() {
    const dx = ltx - lx, dy = lty - ly;
    if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) { lx = ltx; ly = lty; lupYaz(); lRaf = 0; return; }
    const k = azHareket || lSurukle ? 1 : lAktif ? 0.24 : 0.09;
    lx += dx * k; ly += dy * k;
    lupYaz();
    lRaf = requestAnimationFrame(lupKare);
  }
  function lupBasla() { if (!lRaf) lRaf = requestAnimationFrame(lupKare); }
  const yerel = (e) => { const r = lS.getBoundingClientRect(); return [sinir(e.clientX - r.left, 0, lW), sinir(e.clientY - r.top, 0, lH)]; };
  let ipucuGitti = false;
  const ipucuGizle = () => { if (!ipucuGitti) { ipucuGitti = true; $("#lup-ipucu").classList.add("gizle"); } };
  lS.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || lSurukle) { [ltx, lty] = yerel(e); lAktif = true; ipucuGizle(); lupBasla(); } });
  lS.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { lAktif = false; lupPark(); } });
  lS.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    [ltx, lty] = yerel(e); lAktif = true; ipucuGizle(); lupBasla();
    if (e.target.closest("#lup")) { lSurukle = true; try { lup.setPointerCapture(e.pointerId); } catch (_) {} }
  });
  const birak = () => { lSurukle = false; };
  lup.addEventListener("pointermove", (e) => { if (lSurukle) { [ltx, lty] = yerel(e); lupBasla(); } });
  lS.addEventListener("pointerup", birak);
  lS.addEventListener("pointercancel", birak);
  lup.addEventListener("pointerup", birak);
  lS.addEventListener("keydown", (e) => {
    const a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!a) return;
    e.preventDefault(); lAktif = true; ipucuGizle();
    ltx = sinir(ltx + a[0] * 18, 0, lW); lty = sinir(lty + a[1] * 18, 0, lH); lupBasla();
  });
  lS.addEventListener("blur", () => { if (!lSurukle) lAktif = false; });
  // Fotoğraf değişirken kısa, sakin bir geçiş
  function lupGecis(fn) {
    lS.classList.add("degis");
    clearTimeout(lS._t);
    lS._t = setTimeout(() => {
      fn();
      const bitti = () => lS.classList.remove("degis");
      if (lAna.decode) lAna.decode().then(bitti, bitti); else bitti();
    }, azHareket ? 0 : 220);
  }
  function lupPanel() {
    const u = U(LUP[lI].id), f = fiyat(u, lMetal);
    $("#lup-ad").textContent = u.ad;
    $("#lup-fiyat").textContent = tl(f);
    $("#lup-taksit").textContent = `veya 6 × ${tl(f / 6)}`;
    $("#lup-acik").textContent = u.acik;
    $("#lup-spec").textContent = `${u.kat} · ${sayi(u.g, 2)} gr · ${u.tas}${u.ct !== "—" ? `, ${u.ct}` : ""} · 14 ve 18 ayar`;
    $("#lup-metal-ad").textContent = METAL[lMetal].ad;
    $$("#lup-metal button").forEach((b) => b.classList.toggle("on", b.dataset.metal === lMetal));
    $("#lup-ekle").textContent = u.kat === "Yüzük" ? "Ölçü seç" : `Sepete ekle · ${tl(f)}`;
  }
  const lupFiltre = () => { const u = U(LUP[lI].id); lAna.style.filter = lImg.style.filter = filtre(u.taban, lMetal); };
  function lupSec(i) {
    if (i === lI) return;
    lI = i;
    const u = U(LUP[i].id);
    lMetal = u.taban;
    $$("#lup-kucuk button").forEach((b, j) => b.classList.toggle("on", j === i));
    lupGecis(() => {
      lAna.src = lImg.src = `f/${u.img}.webp`;
      lAna.alt = u.ad + " yakın çekim";
      lupFiltre();
    });
    if (!lAktif) lupPark();
    lupPanel();
  }
  $("#lup-kucuk").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) lupSec(+b.dataset.i); });
  $("#lup-metal").addEventListener("click", (e) => {
    const b = e.target.closest("[data-metal]"); if (!b || b.dataset.metal === lMetal) return;
    lMetal = b.dataset.metal;
    lupPanel();
    lupGecis(lupFiltre);
  });
  $("#lup-ekle").onclick = () => {
    const u = U(LUP[lI].id);
    if (u.kat === "Yüzük") { penAc(u, { metal: lMetal }); return; }
    const olcu = OLCU[u.kat] ? OLCU[u.kat].vars : null;
    sepeteEkle({ key: `${u.id}-${lMetal}-14-${olcu || ""}`, ad: u.ad, alt: altYazi(u, lMetal, 14, olcu), f: fiyat(u, lMetal), img: u.img, filt: filtre(u.taban, lMetal) });
    bildir(`${u.ad} · ${METAL[lMetal].ad} sepete eklendi`);
  };
  $("#lup-detay").onclick = () => penAc(U(LUP[lI].id), { metal: lMetal });

  // ---------- ÜRÜN PENCERESİ ----------
  let pen = null, penOdak = null;
  const rehberHTML = () => `<div><table><thead><tr><th>Ölçü</th><th>İç çap</th><th>İç çevre</th></tr></thead><tbody>${[8, 10, 12, 14, 16, 18, 20].map((n) => `<tr><td>${n}</td><td>${sayi((n + 40) / Math.PI)} mm</td><td>${n + 40} mm</td></tr>`).join("")}</tbody></table><p>İyi oturan bir yüzüğünün iç çapını cetvelle ölç, tablodaki en yakın ölçüyü seç. Uymazsa 30 gün içinde ücretsiz değiştiriyoruz.</p></div>`;
  function penAc(u, o = {}) {
    penOdak = document.activeElement;
    pen = { u, metal: o.metal || kartMetal[u.id] || u.taban, ayar: o.ayar || 14, olcu: null, kazima: false, yazi: "" };
    if (OLCU[u.kat]) pen.olcu = OLCU[u.kat].vars;
    penCiz();
    if (o.rehber) $("#up-rehber").classList.add("acik");
    menuKapat();
    document.body.classList.add("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => { const k = $("#urun-pen .up-kapat"); k && k.focus({ preventScroll: true }); });
  }
  function penKapat() {
    if (!document.body.classList.contains("pen-acik")) return;
    document.body.classList.remove("pen-acik");
    $("#urun-pen").setAttribute("aria-hidden", "true");
    if (penOdak && penOdak.focus) penOdak.focus({ preventScroll: true });
  }
  function penCiz() {
    const { u } = pen, yz = u.kat === "Yüzük";
    const olculer = yz ? YUZUK_OLCU : OLCU[u.kat] ? OLCU[u.kat].liste : null;
    const olcuBaslik = yz ? "Yüzük ölçüsü" : u.kat === "Kolye" ? "Zincir boyu" : u.kat === "Bileklik" ? "Bilek ölçüsü" : "Ölçü";
    $("#urun-pen").innerHTML = `
      <button type="button" class="up-kapat" data-kapat>Kapat</button>
      <div class="up-gorsel" id="up-gorsel">
        <img id="up-img" src="f/${u.img}.webp" alt="${esc(u.ad)}">
        <img class="up-model" src="f/${u.m}.webp" alt="${esc(u.ad)}, model üzerinde">
        <div class="up-kucuk"><button type="button" data-g="urun" class="on" aria-label="Ürün fotoğrafı"><img src="${kk(u.img)}" alt=""></button><button type="button" data-g="model" aria-label="Model üzerinde"><img src="${kk(u.m)}" alt=""></button></div>
      </div>
      <div class="up-bilgi">
        <p class="ust">${u.kat} · ${u.ref}</p>
        <h3>${esc(u.ad)}</h3>
        <p class="up-fiyat" id="up-fiyat"></p>
        <p class="up-acik">${esc(u.acik)}</p>
        <div class="sec"><div class="sec-bas"><span>Metal</span><b id="up-metal-ad"></b></div>
          <div class="metal" id="up-metal">${METAL_SIRA.map((k) => `<button type="button" data-metal="${k}" aria-label="${METAL[k].ad}"></button>`).join("")}</div></div>
        <div class="sec"><div class="sec-bas"><span>Ayar</span><b id="up-ayar-ad"></b></div>
          <div class="kutucuk" id="up-ayar"><button type="button" data-ayar="14">14 ayar</button><button type="button" data-ayar="18">18 ayar</button></div></div>
        <div class="sec"><div class="sec-bas"><span>${olcuBaslik}</span><b id="up-olcu-ad"></b></div>
          <div class="kutucuk" id="up-olcu">${olculer ? olculer.map((o) => `<button type="button" data-o="${o}">${o}${yz ? "" : " cm"}</button>`).join("") : `<span class="tek">Tek ölçü, ayarlanabilir kilit</span>`}</div>
          ${yz ? `<button type="button" class="rehber-btn" data-rehber aria-controls="up-rehber">Yüzük ölçü rehberi</button><div class="rehber" id="up-rehber">${rehberHTML()}</div>` : `<div class="rehber" id="up-rehber"></div>`}
        </div>
        <label class="kazima"><input type="checkbox" id="up-kazima"><span>Kişisel kazıma <small>+200 TL</small></span></label>
        <div class="kazima-alan" id="kazima-alan"><div><input id="up-yazi" maxlength="14" placeholder="Ör. E & D · 14.02" autocomplete="off" aria-label="Kazınacak yazı"></div></div>
        <button type="button" class="btn tam" id="up-ekle"></button>
        <p class="up-not">Ücretsiz hediye paketi · 30 gün ücretsiz iade</p>
        <details><summary>Ürün detayı</summary><p id="up-detay"></p></details>
        <details><summary>Kargo ve iade</summary><p>1–2 iş gününde sigortalı kargoyla, kimlik kontrolüyle teslim edilir. 30 gün içinde ücretsiz iade ve ölçü değişimi. Atölyemizde ömür boyu ücretsiz temizlik.</p></details>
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
    $$("#up-olcu button").forEach((b) => b.classList.toggle("on", +b.dataset.o === olcu));
    $("#up-olcu-ad").textContent = olcu ? (yz ? `${olcu} numara` : `${olcu} cm`) : yz ? "Seçilmedi" : "";
    $("#up-ekle").textContent = `Sepete ekle · ${tl(f)}`;
    $("#up-detay").textContent = `${AYAR[ayar].ad.replace(" · ", " (")}) ${METAL[metal].ad.toLocaleLowerCase("tr-TR")}, yaklaşık ${sayi(u.g * AYAR[ayar].g, 2)} gram. Taş: ${u.tas}${u.ct !== "—" ? `, toplam ${u.ct}` : ""}. Atölyede elde bitirilir.`;
  }
  const up = $("#urun-pen");
  up.addEventListener("click", (e) => {
    if (!pen) return;
    if (e.target.closest("[data-kapat]")) return penKapat();
    const g = e.target.closest("[data-g]");
    if (g) { $("#up-gorsel").classList.toggle("model", g.dataset.g === "model"); $$(".up-kucuk button").forEach((b) => b.classList.toggle("on", b === g)); return; }
    const mb = e.target.closest("#up-metal button"); if (mb) { pen.metal = mb.dataset.metal; penGuncelle(); return; }
    const ab = e.target.closest("#up-ayar button"); if (ab) { pen.ayar = +ab.dataset.ayar; penGuncelle(); return; }
    const ob = e.target.closest("#up-olcu button"); if (ob) { pen.olcu = +ob.dataset.o; penGuncelle(); return; }
    if (e.target.closest("[data-rehber]")) { $("#up-rehber").classList.toggle("acik"); return; }
    if (e.target.closest("#up-ekle")) {
      const { u, metal, ayar, olcu, kazima } = pen, yazi = pen.yazi.trim();
      if (u.kat === "Yüzük" && !olcu) { bildir("Önce yüzük ölçünü seç"); return; }
      if (kazima && !yazi) { bildir("Kazınacak yazıyı gir"); $("#up-yazi").focus(); return; }
      sepeteEkle({ key: `${u.id}-${metal}-${ayar}-${olcu || ""}-${kazima ? yazi : ""}`, ad: u.ad, alt: altYazi(u, metal, ayar, olcu, kazima ? yazi : ""), f: fiyat(u, metal, ayar, kazima ? 200 : 0), img: u.img, filt: filtre(u.taban, metal) });
      penKapat();
      setTimeout(sepetAc, 250);
    }
  });
  up.addEventListener("change", (e) => {
    if (e.target.id !== "up-kazima") return;
    pen.kazima = e.target.checked;
    $("#kazima-alan").classList.toggle("acik", pen.kazima);
    penGuncelle();
    if (pen.kazima) setTimeout(() => $("#up-yazi").focus({ preventScroll: true }), 300);
  });
  up.addEventListener("input", (e) => { if (e.target.id === "up-yazi") pen.yazi = e.target.value; });

  // ---------- KAYDIRINCA BELİRME ----------
  const rvIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); rvIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  $$(".rv, .rv-foto").forEach((el) => (azHareket ? el.classList.add("gor") : rvIO.observe(el)));

  // ---------- DEV MARKA (altbilgi) ----------
  const dev = $("#dev-marka");
  function devSigdir() {
    dev.style.fontSize = "100px";
    const w = dev.getBoundingClientRect().width, W = dev.parentElement.clientWidth;
    if (w) dev.style.fontSize = ((100 * W) / w).toFixed(2) + "px";
  }

  // ---------- GENEL ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) penKapat();
    else if (document.body.classList.contains("sepet-acik")) sepetKapat();
    else menuKapat();
  });
  function boyutla() {
    lupOlc();
    if (!lAktif) { [ltx, lty] = parkXY(); lx = ltx; ly = lty; }
    lupYaz();
    devSigdir();
  }
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(boyutla, 120); });
  lupPanel(); lupFiltre(); boyutla();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(devSigdir);
  addEventListener("load", boyutla);
})();
