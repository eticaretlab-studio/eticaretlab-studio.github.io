(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const pad = (n) => String(n).padStart(2, "0");
  const mobil = () => innerWidth <= 820;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- BEDENLER ----------
  const BEDEN = ["S", "M", "L", "XL", "XXL"];
  const BEL = ["46", "48", "50", "52", "54"];
  const OLCEK = { giy: BEDEN, alt: BEL, ayk: ["40", "41", "42", "43", "44"], std: ["Std"] };
  const TIP = { ceket: "giy", ust: "giy", kat: "giy", alt: "alt", ayk: "ayk", aks: "std" };
  const bedenHTML = (liste, secili, yok = []) => liste.map((b) => `<button type="button" data-b="${b}" class="${b === secili ? "on" : ""}" ${yok.includes(b) ? "disabled" : ""}>${b}</button>`).join("");

  // Kırpılmış küçük görsel: x,y odak (%), z yakınlaştırma, a kutu oranı (g/y)
  const oran = (src) => (/\/k-/.test(src) ? 4 / 3 : /\/d\d/.test(src) ? 1 : /\/p\d\.webp/.test(src) ? 1.25 : 1.5);
  function kr(src, x, y, z, a) {
    const r = oran(src);
    z = Math.max(z, 1, 1 / (r * a));
    const sy = z * r * a;
    const p = (c, s) => (Math.abs(s - 1) < 0.001 ? 50 : Math.max(0, Math.min(100, ((0.5 - (c / 100) * s) / (1 - s)) * 100)));
    return `<div class="kr" style="background-image:url(${src});background-size:${(z * 100).toFixed(1)}% auto;background-position:${p(x, z).toFixed(1)}% ${p(y, sy).toFixed(1)}%"></div>`;
  }

  // ---------- VERİ ----------
  const LOOK = [
    { m: "l12", ad: "Turuncu stüdyo", p: [
      { t: "ust", ad: "Beyaz basic tişört", f: 590, x: 40, y: 30 },
      { t: "alt", ad: "Gri slim chino", f: 1390, x: 60, y: 52 },
      { t: "ayk", ad: "Taba chelsea bot", f: 2790, x: 30, y: 88 } ] },
    { m: "l2", ad: "Tek renk", p: [
      { t: "ust", ad: "Siyah merinos triko", f: 1590, x: 38, y: 28 },
      { t: "alt", ad: "Siyah slim pantolon", f: 1490, x: 32, y: 62 },
      { t: "ayk", ad: "Siyah penny loafer", f: 2590, x: 77, y: 73 } ] },
    { m: "l6", ad: "Siyah beyaz", p: [
      { t: "ceket", ad: "Siyah ince yün ceket", f: 3790, x: 28, y: 62 },
      { t: "ust", ad: "Beyaz poplin gömlek", f: 990, x: 43, y: 34 },
      { t: "aks", ad: "Siyah ipek kravat", f: 590, x: 52, y: 40 } ] },
    { m: "l9", ad: "Pas rengi palto", p: [
      { t: "ceket", ad: "Pas rengi yün palto", f: 5490, x: 70, y: 48 },
      { t: "ust", ad: "Beyaz ağır pamuk tişört", f: 790, x: 50, y: 36 },
      { t: "alt", ad: "Kiremit kumaş pantolon", f: 1690, x: 40, y: 55 },
      { t: "ayk", ad: "Siyah deri bot", f: 2990, x: 55, y: 84 } ] },
    { m: "l13", ad: "Yeşil oda", p: [
      { t: "ust", ad: "Gri merinos boğazlı triko", f: 1490, x: 52, y: 38 },
      { t: "alt", ad: "Beyaz kumaş pantolon", f: 1390, x: 45, y: 70 },
      { t: "ayk", ad: "Bej koşu ayakkabısı", f: 2390, x: 41, y: 92 } ] },
    { m: "l3", ad: "Hafta sonu", p: [
      { t: "ust", ad: "Ekru triko polo", f: 1290, x: 52, y: 42 },
      { t: "kat", ad: "Lacivert pamuk kazak", f: 1390, x: 36, y: 31 },
      { t: "alt", ad: "Koyu indigo jean", f: 1690, x: 48, y: 62 },
      { t: "ayk", ad: "Gri süet sneaker", f: 2190, x: 55, y: 87 } ] },
    { m: "l7", ad: "Lacivert kruvaze", p: [
      { t: "ceket", ad: "Lacivert kruvaze ceket", f: 4690, x: 62, y: 35 },
      { t: "alt", ad: "Lacivert takım pantolonu", f: 1990, x: 30, y: 55 },
      { t: "ayk", ad: "Kahve chelsea bot", f: 2790, x: 36, y: 81 } ] },
    { m: "l8", ad: "Taş rengi takım", p: [
      { t: "ceket", ad: "Taş rengi kruvaze ceket", f: 4490, x: 47, y: 57 },
      { t: "aks", ad: "Siyah ipek kravat", f: 590, x: 38, y: 45 },
      { t: "alt", ad: "Taş rengi takım pantolonu", f: 1990, x: 42, y: 88 } ] },
    { m: "l10", ad: "Gri tonlar", p: [
      { t: "ceket", ad: "Gri yün blazer", f: 3890, x: 74, y: 34 },
      { t: "aks", ad: "Antrasit yün atkı", f: 690, x: 55, y: 36 },
      { t: "alt", ad: "Taş rengi chino", f: 1290, x: 60, y: 55 },
      { t: "ayk", ad: "Taba deri bot", f: 2790, x: 27, y: 73 } ] },
    { m: "l11", ad: "Kazayağı", p: [
      { t: "ceket", ad: "Kazayağı desen blazer", f: 3990, x: 28, y: 52 },
      { t: "ust", ad: "Beyaz poplin gömlek", f: 990, x: 43, y: 40 },
      { t: "aks", ad: "Siyah örgü kravat", f: 590, x: 48, y: 52 },
      { t: "alt", ad: "Siyah geniş paça pantolon", f: 1890, x: 45, y: 88 } ] },
    { m: "l1", ad: "Gece yarısı", p: [
      { t: "ceket", ad: "Siyah yün takım ceketi", f: 4290, x: 47, y: 33 },
      { t: "alt", ad: "Siyah takım pantolonu", f: 1890, x: 50, y: 70 },
      { t: "ayk", ad: "Siyah deri derby", f: 2390, x: 52, y: 92 } ] },
  ];

  const KAPSUL = [
    { k: "ceket", ad: "Ceket", ops: [
      { id: "c1", ad: "Lacivert kruvaze ceket", f: 4690, g: "k-c1" },
      { id: "c2", ad: "Taş rengi kruvaze ceket", f: 4490, g: "k-c2" },
      { id: "c3", ad: "Kazayağı desen blazer", f: 3990, g: "k-c3" },
      { id: "c4", ad: "Pas rengi yün palto", f: 5490, g: "k-c4" } ] },
    { k: "ust", ad: "Üst", ops: [
      { id: "u1", ad: "Gri merinos boğazlı triko", f: 1490, g: "k-u1" },
      { id: "u2", ad: "Lacivert triko polo", f: 1190, g: "k-u2" },
      { id: "u3", ad: "Ekru triko polo", f: 1290, g: "k-u3" },
      { id: "u4", ad: "Bordo fitilli tişört", f: 690, g: "k-u4" } ] },
    { k: "alt", ad: "Pantolon", ops: [
      { id: "a1", ad: "Siyah yün pantolon", f: 1890, g: "k-a1" },
      { id: "a2", ad: "Taş rengi chino", f: 1290, g: "k-a2" },
      { id: "a3", ad: "Koyu indigo jean", f: 1690, g: "k-a3" },
      { id: "a4", ad: "Kiremit kumaş pantolon", f: 1690, g: "k-a4" } ] },
  ];

  const URUN = [
    { id: "triko", ad: "Gri merinos boğazlı triko", f: 1490, kat: "Triko", i: "l14", h: "l13", op: "50% 38%", oh: "50% 30%", rz: "Yeni", renk: "Gri melanj", renkSay: 3, kumas: "%100 merinos yün, 280 g/m²", kalip: "Slim" },
    { id: "kruvaze", ad: "Lacivert kruvaze ceket", f: 4690, kat: "Ceketler", i: "l7", h: "y-l7", op: "50% 30%", renk: "Lacivert", kumas: "%100 yün, 260 g/m²", kalip: "Regular" },
    { id: "kadife", ad: "Fitilli kadife gömlek ceket", f: 2190, kat: "Ceketler", i: "d2", h: "d1", op: "38% 50%", oh: "45% 50%", renk: "Kum", renkSay: 2, kumas: "%98 pamuk %2 elastan, 320 g/m²", kalip: "Regular" },
    { id: "takim", ad: "Siyah yün takım elbise", f: 5790, kat: "Takım elbise", i: "l1", h: "y-l1", op: "40% 30%", renk: "Siyah", kumas: "%98 yün %2 elastan, Super 110s", kalip: "Slim" },
    { id: "tas", ad: "Taş rengi kruvaze takım", f: 6290, kat: "Takım elbise", i: "l8", h: "y-l8", op: "30% 40%", rz: "Çok satan", yok: ["XXL"], renk: "Taş", kumas: "%55 keten %45 yün, 240 g/m²", kalip: "Regular" },
    { id: "kazayagi", ad: "Kazayağı desen blazer", f: 3990, kat: "Ceketler", i: "l11", h: "y-l11", op: "50% 30%", renk: "Siyah beyaz", kumas: "%100 yün tweed", kalip: "Regular" },
    { id: "polo", ad: "Lacivert triko polo", f: 1190, kat: "Triko", i: "l4", h: "y-l4", op: "50% 35%", renk: "Lacivert", renkSay: 4, kumas: "%100 pamuk, ince örgü", kalip: "Regular" },
    { id: "kazak", ad: "Fitilli pamuk kazak", f: 1390, e: 1690, kat: "Triko", i: "p1", h: "y-p1", op: "50% 45%", yok: ["S"], renk: "Bej", renkSay: 3, kumas: "%100 pamuk, ribana örgü", kalip: "Relaxed" },
  ];

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const titret = (el) => { if (!el) return; el.classList.remove("titre"); void el.offsetWidth; el.classList.add("titre"); };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href="#"]');
    if (!a) return;
    e.preventDefault();
    if (a.classList.contains("marka")) scrollTo({ top: 0, behavior: azHareket ? "auto" : "smooth" });
    else bildir("Bu sayfa demo tasarımda yer almıyor");
  });

  // mobil menü
  const menuKapat = () => { document.body.classList.remove("menu-acik"); $("#menu-ac").setAttribute("aria-expanded", "false"); };
  $("#menu-ac").onclick = () => { const a = document.body.classList.toggle("menu-acik"); $("#menu-ac").setAttribute("aria-expanded", a); };
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) menuKapat(); });

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 2500;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden && s.f === k.f);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = adet;
    $("#ck-adet").textContent = adet ? `(${adet})` : "";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = `${kalan ? `Ücretsiz kargoya ${tl(kalan)} kaldı` : "Kargo ücretsiz"}<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k">${kr(s.g, s.x ?? 50, s.y ?? 30, s.z ?? 1, 0.75)}<div><span>${s.ad}</span><small>${s.beden}${s.not ? " · " + s.not : ""}</small><span class="adet"><button type="button" data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><span class="ck-f">${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos">Sepetin boş.</div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `${ind > 0 ? `<div class="ck-satir soluk"><span>Kombin indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="ck-satir"><span>Ara toplam</span><span>${tl(top)}</span></div><p class="ck-not">Ücretsiz iade · Kapıda ödeme seçeneği</p><button class="btn tam" type="button" id="odeme">Ödemeye geç</button>`
      : `<button class="btn cizgi tam" type="button" id="devam">Alışverişe devam et</button>`;
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => {
    if (e.target.id === "odeme") bildir("Ödeme adımı demo tasarımda gösterilmiyor");
    if (e.target.id === "devam") sepetKapat();
  });
  const sepetAc = () => { menuKapat(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };

  // ---------- YENİ GELENLER ----------
  const giyimMi = (u) => !u.tip || u.tip === "giy";
  // ızgara kartlarına f/k/ (640 px) varyantı: telefonda çözülen görsel belleği düşer, büyük ekranda asıl dosya
  const GW = (n) => (/^l\d/.test(n) ? 1200 : /^d\d/.test(n) ? 1100 : /^p\d$/.test(n) ? 1000 : 0);
  const IZ = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw";
  const ss = (n) => (GW(n) ? `src="f/${n}.webp" srcset="f/k/${n}.webp 640w, f/${n}.webp ${GW(n)}w" sizes="${IZ}"` : `src="f/${n}.webp"`);
  $("#izgara").innerHTML = URUN.map((u, n) => `<article class="uk rv" data-id="${u.id}" style="--s:${n % 4}">
      <div class="uk-g">
        <img class="ana" ${ss(u.i)} alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${u.op || "50% 30%"}">
        ${u.h ? `<img class="arka" ${ss(u.h)} alt="" loading="lazy" decoding="async" style="object-position:${u.oh || "50% 40%"}">` : ""}
        ${u.rz ? `<span class="etiket">${u.rz}</span>` : ""}
        <div class="hizli"><span>Hızlı ekle</span><div>${BEDEN.map((b) => `<button type="button" data-hb="${b}" ${(u.yok || []).includes(b) ? "disabled" : ""}>${b}</button>`).join("")}</div></div>
        <button class="arti" type="button" aria-label="${u.ad}, sepete ekle"><svg viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.3"><path d="M6 1v10M1 6h10"/></svg></button>
      </div>
      <div class="uk-bilgi"><span>${u.ad}</span><span>${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span></div>
      ${u.renkSay ? `<div class="uk-alt">${u.renkSay} renk</div>` : ""}
    </article>`).join("");
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id);
    const hb = e.target.closest("[data-hb]");
    if (hb) {
      sepeteEkle({ key: u.id, ad: u.ad, beden: hb.dataset.hb, f: u.f, liste: u.f, g: `f/${u.i}.webp`, x: 50, y: 34, z: 1.3, not: u.renk });
      bildir(`${u.ad}, ${hb.dataset.hb} beden sepete eklendi`);
      return;
    }
    if (e.target.closest(".hizli")) return;
    penAc(u);
  });

  // ürün penceresi
  let penU = null, penB = null, penG = 0, rehberAcik = false;
  function penAc(u) {
    penU = u; penG = 0; penB = null; rehberAcik = false;
    penCiz();
    menuKapat();
    document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false");
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, gs = [[u.i, u.op], [u.h, u.oh]].filter((g) => g[0]);
    const bakim = /yün|merinos|kaşmir|tweed|keten/.test(u.kumas) ? "Kuru temizleme, askıda havalandırın" : "30 °C'de ters yüz yıkayın";
    $("#urun-pen").innerHTML = `<button class="kapat up-kapat" type="button" data-kapat aria-label="Kapat"><svg viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.2"><path d="m3 3 10 10M13 3 3 13"/></svg></button>
      <div class="up-gorsel"><img src="f/${gs[penG][0]}.webp" alt="${u.ad}" style="object-position:${gs[penG][1] || "50% 30%"}">${gs.length > 1 ? `<div class="up-kucuk">${gs.map((g, i) => `<button type="button" data-g="${i}" class="${i === penG ? "on" : ""}" style="background-image:url(f/${g[0]}.webp)" aria-label="Görsel ${i + 1}"></button>`).join("")}</div>` : ""}</div>
      <div class="up-bilgi">
        <span class="up-kat">${u.kat}</span>
        <h3>${u.ad}</h3>
        <div class="up-fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        <div class="up-etiket"><span>Renk: ${u.renk}</span></div>
        <div class="up-etiket"><span>Beden</span><button class="rehber-ac" type="button" data-rehber>Kalıp rehberi</button></div>
        <div class="rehber ${rehberAcik ? "on" : ""}"><table><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Kol boyu</th></tr>${BEDEN.map((b, i) => `<tr><td>${b}</td><td>${96 + i * 6} cm</td><td>${82 + i * 6} cm</td><td>${63 + i} cm</td></tr>`).join("")}</table><p>${u.kalip} kalıp. Model 1,86 m boyunda, M beden giyiyor.</p></div>
        <div class="bedenler">${bedenHTML(BEDEN, penB, u.yok || [])}</div>
        <button class="btn tam" type="button" data-pekle>Sepete ekle</button>
        <div class="up-hizmet"><span>2.500 TL üzeri ücretsiz kargo, 1 iş gününde kargoda</span><span>Ücretsiz paça tadilatı · 30 gün ücretsiz iade</span></div>
        <table class="up-detay"><tr><td>Kumaş</td><td>${u.kumas}</td></tr><tr><td>Kalıp</td><td>${u.kalip}</td></tr><tr><td>Bakım</td><td>${bakim}</td></tr><tr><td>Üretim</td><td>İstanbul atölyesi</td></tr></table>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const g = e.target.closest("[data-g]"); if (g) { penG = +g.dataset.g; penCiz(); return; }
    if (e.target.closest("[data-rehber]")) { rehberAcik = !rehberAcik; $(".rehber", $("#urun-pen")).classList.toggle("on", rehberAcik); return; }
    const b = e.target.closest(".bedenler button"); if (b) { penB = b.dataset.b; $$(".up-bilgi .bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce beden seç"); titret($(".up-bilgi .bedenler")); return; }
      sepeteEkle({ key: penU.id, ad: penU.ad, beden: penB, f: penU.f, liste: penU.f, g: `f/${penU.i}.webp`, x: 50, y: 34, z: 1.3, not: penU.renk });
      penKapat(); setTimeout(sepetAc, 300);
    }
  });

  // ---------- KOLEKSİYON LİSTESİ ----------
  const katBol = $("#kategoriler"), katListe = $("#kat-liste"), oniz = $("#kat-onizleme"), onizImg = $$("img", oniz);
  let hx = 0, hy = 0, cx = 0, cy = 0, katRaf = 0, onizAcik = false;
  function katDongu() {
    cx += (hx - cx) * 0.14; cy += (hy - cy) * 0.14;
    oniz.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) translate(-50%,-50%)`;
    // önizleme yerine oturunca döngü uyur; fare hareketi yeniden başlatır
    katRaf = Math.abs(hx - cx) + Math.abs(hy - cy) > 0.5 ? requestAnimationFrame(katDongu) : 0;
  }
  function katHedef(e) {
    const r = katBol.getBoundingClientRect();
    hx = r.width * 0.64 + (e.clientX - r.left - r.width / 2) * 0.18;
    hy = e.clientY - r.top;
  }
  katListe.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || mobil()) return;
    katHedef(e);
    const a = e.target.closest("a[data-k]");
    if (!a) return;
    if (!onizAcik) { cx = hx; cy = hy + 30; onizAcik = true; oniz.classList.add("on"); katListe.classList.add("uzerinde"); }
    if (!a.classList.contains("on")) {
      $$("a", katListe).forEach((x) => x.classList.toggle("on", x === a));
      onizImg.forEach((im, i) => im.classList.toggle("on", i === +a.dataset.k));
    }
    if (!katRaf) katRaf = requestAnimationFrame(katDongu);
  });
  katListe.addEventListener("pointerleave", () => {
    onizAcik = false; oniz.classList.remove("on"); katListe.classList.remove("uzerinde");
    $$("a", katListe).forEach((x) => x.classList.remove("on"));
  });

  // ---------- LOOKBOOK ----------
  const serit = $("#serit");
  $("#looklar").innerHTML = LOOK.map((l, i) => {
    const top = l.p.reduce((t, p) => t + p.f, 0);
    return `<article class="look" data-i="${i}" tabindex="0" aria-label="${l.ad}, görünümü incele">
      <div class="lk-g"><img ${GW(l.m) ? `src="f/${l.m}.webp" srcset="f/k/${l.m}.webp 640w, f/${l.m}.webp ${GW(l.m)}w" sizes="(max-width:820px) calc(68vw + 48px), calc(min(70vh, 640px) * 2 / 3 + 48px)"` : `src="f/${l.m}.webp"`} alt="${l.ad}" draggable="false" loading="lazy" decoding="async">${l.p.map((p) => `<span class="nokta" style="left:${p.x}%;top:${p.y}%"></span>`).join("")}</div>
      <div class="lk-alt"><span>${l.ad}</span><span class="soluk">${l.p.length} parça · ${tl(top)}</span></div>
    </article>`;
  }).join("");
  const looklar = $$(".look");
  const lkImg = looklar.map((l) => $(".lk-g img", l));
  let lbRaf = 0;
  function lbGuncelle() {
    lbRaf = 0;
    const sw = serit.scrollWidth, cw = serit.clientWidth, sl = serit.scrollLeft;
    const c = $("#lb-cubuk-i");
    c.style.width = Math.min(100, (cw / sw) * 100) + "%";
    c.style.left = (sl / sw) * 100 + "%";
    if (azHareket) return;
    const sr = serit.getBoundingClientRect(), mid = sr.left + cw / 2;
    looklar.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      // katman yalnızca ekrana yakın görünümlerde (tüm görünümler kalıcı katman olunca iOS'ta GPU belleği şişiyordu)
      if (r.right < sr.left - 100 || r.left > sr.right + 100) { if (lkImg[i]._wc) { lkImg[i].style.willChange = ""; lkImg[i]._wc = 0; } return; }
      if (!lkImg[i]._wc) { lkImg[i].style.willChange = "transform"; lkImg[i]._wc = 1; }
      const d = Math.max(-1, Math.min(1, (r.left + r.width / 2 - mid) / cw));
      lkImg[i].style.transform = `translate(${(-d * 22).toFixed(1)}px,0)`;
    });
  }
  const lbIste = () => { if (!lbRaf) lbRaf = requestAnimationFrame(lbGuncelle); };
  serit.addEventListener("scroll", lbIste, { passive: true });
  addEventListener("resize", lbIste);
  const solBosluk = () => parseFloat(getComputedStyle(serit).paddingLeft) || 0;
  function lbAktif() {
    const sl = serit.scrollLeft; let en = 0, fark = Infinity;
    looklar.forEach((l, i) => { const f = Math.abs(l.offsetLeft - solBosluk() - sl); if (f < fark) { fark = f; en = i; } });
    return en;
  }
  const lbGit = (i) => { i = Math.max(0, Math.min(LOOK.length - 1, i)); serit.scrollTo({ left: looklar[i].offsetLeft - solBosluk(), behavior: azHareket ? "auto" : "smooth" }); };
  $("#lb-ileri").onclick = () => lbGit(lbAktif() + 1);
  $("#lb-geri").onclick = () => lbGit(lbAktif() - 1);
  // fare ile sürükleme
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
    const kay = () => { if (Math.abs(v) < 0.4) return; serit.scrollLeft -= v; v *= 0.93; atalet = requestAnimationFrame(kay); };
    if (!azHareket) kay();
    setTimeout(() => (suruklendi = false), 0);
  });
  serit.addEventListener("click", (e) => { if (suruklendi) return; const l = e.target.closest(".look"); if (l) stlAc(+l.dataset.i); });
  serit.addEventListener("keydown", (e) => { const l = e.target.closest(".look"); if (l && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); stlAc(+l.dataset.i); } });
  lbGuncelle();

  // ---------- GÖRÜNÜMÜ AL ----------
  let stlI = 0;
  const secim = {};
  const stlKey = (l, j) => `${l.m}-${j}`;
  function stlAc(i) {
    stlI = i; stlCiz(true);
    menuKapat();
    document.body.classList.add("stl-acik"); $("#stl").setAttribute("aria-hidden", "false");
  }
  function stlKapat() { document.body.classList.remove("stl-acik"); $("#stl").setAttribute("aria-hidden", "true"); lbGit(stlI); }
  function stlCiz(ilk) {
    const l = LOOK[stlI], img = $("#stl-img");
    img.src = `f/${l.m}.webp`; img.alt = l.ad;
    if (!ilk && !azHareket) { img.classList.remove("gecis"); void img.offsetWidth; img.classList.add("gecis"); }
    $("#stl-nokta").innerHTML = l.p.map((p, j) => `<button type="button" class="hs ${p.x > 58 ? "sag-et" : ""}" data-j="${j}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.ad}"><span class="et">${p.ad} · ${tl(p.f)}</span></button>`).join("");
    $("#stl-no").textContent = `Görünüm ${stlI + 1} / ${LOOK.length}`;
    $("#stl-ad").textContent = l.ad;
    $("#stl-liste").innerHTML = l.p.map((p, j) => `<div class="parca" data-j="${j}">${kr(`f/${l.m}.webp`, p.x, p.y, 2.6, 72 / 96)}<div><div class="ust"><span>${p.ad}<small>${tl(p.f)}</small></span><button class="ekle" type="button" data-ekle="${j}">Ekle</button></div><div class="bedenler" data-j="${j}">${bedenHTML(OLCEK[TIP[p.t]], secim[stlKey(l, j)])}</div></div></div>`).join("");
    $("#stl-liste").scrollTop = 0;
    stlAlt();
  }
  function stlAlt() {
    const l = LOOK[stlI], top = l.p.reduce((t, p) => t + p.f, 0);
    $("#stl-alt").innerHTML = `<div class="toplam"><span>Görünümün tamamı<small>Birlikte alındığında %10 indirim</small></span><span><s>${tl(top)}</s>${tl(top * 0.9)}</span></div><button class="btn tam" type="button" id="stl-hepsi">Tümünü sepete ekle</button>`;
    $$("#stl-nokta .hs").forEach((h) => h.classList.toggle("secili", !!secim[stlKey(l, +h.dataset.j)]));
  }
  function parcaEkle(j, indirim) {
    const l = LOOK[stlI], p = l.p[j], b = secim[stlKey(l, j)] || (TIP[p.t] === "std" ? "Std" : null);
    if (!b) return false;
    sepeteEkle({ key: stlKey(l, j), ad: p.ad, beden: b, f: indirim ? p.f * 0.9 : p.f, liste: p.f, g: `f/${l.m}.webp`, x: p.x, y: p.y, z: 2.6, not: indirim ? "Görünüm %10" : "" });
    return true;
  }
  const isik = (j) => {
    $$("#stl-nokta .hs").forEach((n) => n.classList.toggle("isik", +n.dataset.j === j));
    $$("#stl-liste .parca").forEach((p) => p.classList.toggle("isik", +p.dataset.j === j));
    $("#stl-liste").classList.toggle("isikli", j >= 0);
  };
  $("#stl").addEventListener("click", (e) => {
    const bb = e.target.closest(".bedenler button");
    if (bb) { const j = +bb.parentElement.dataset.j; secim[stlKey(LOOK[stlI], j)] = bb.dataset.b; $$("button", bb.parentElement).forEach((x) => x.classList.toggle("on", x === bb)); stlAlt(); return; }
    const ek = e.target.closest("[data-ekle]");
    if (ek) { const j = +ek.dataset.ekle; if (!parcaEkle(j, false)) { bildir("Önce beden seç"); titret($(`.parca[data-j="${j}"]`)); } else bildir(`${LOOK[stlI].p[j].ad} sepete eklendi`); return; }
    if (e.target.id === "stl-hepsi") {
      const l = LOOK[stlI], eksik = l.p.map((p, j) => (secim[stlKey(l, j)] || TIP[p.t] === "std" ? -1 : j)).filter((j) => j >= 0);
      if (eksik.length) { bildir(eksik.length === 1 ? "Bir parça için beden seç" : `${eksik.length} parça için beden seç`); eksik.forEach((j) => titret($(`.parca[data-j="${j}"]`))); $(`.parca[data-j="${eksik[0]}"]`).scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
      l.p.forEach((p, j) => parcaEkle(j, true));
      bildir(`${l.ad} görünümü sepete eklendi`);
      stlKapat(); setTimeout(sepetAc, 350);
      return;
    }
    const hs = e.target.closest(".hs");
    if (hs) { const r = $(`.parca[data-j="${hs.dataset.j}"]`); if (r) r.scrollIntoView({ block: "nearest", behavior: "smooth" }); isik(+hs.dataset.j); return; }
    if (e.target.closest("#stl-kapat")) return stlKapat();
    if (e.target.closest("#stl-geri")) { stlI = (stlI - 1 + LOOK.length) % LOOK.length; return stlCiz(); }
    if (e.target.closest("#stl-ileri")) { stlI = (stlI + 1) % LOOK.length; return stlCiz(); }
    if (e.target.id === "stl-sahne") stlKapat();
  });
  $("#stl").addEventListener("mouseover", (e) => { const h = e.target.closest(".hs, .parca"); isik(h ? +h.dataset.j : -1); });
  $("#stl").addEventListener("mouseleave", () => isik(-1));

  // ---------- KAPSÜL ----------
  const ksSec = { ceket: "c1", ust: "u1", alt: "a1" };
  let ksUst = null, ksAlt = null;
  const opBul = (id) => KAPSUL.flatMap((g) => g.ops).find((o) => o.id === id);
  $("#ks-secim").innerHTML = KAPSUL.map((g) => `<div class="ks-grup" data-g="${g.k}"><div class="ks-grup-bas"><span>${g.ad}</span><span data-gs="${g.k}"></span></div>
    <div class="ks-kucukler">${g.ops.map((o) => `<button type="button" class="ks-k" data-id="${o.id}" aria-label="${o.ad}" title="${o.ad}"><img src="f/${o.g}.webp" alt="" loading="lazy"></button>`).join("")}</div></div>`).join("");
  $("#ks-ust").innerHTML = bedenHTML(BEDEN, null);
  $("#ks-alt").innerHTML = bedenHTML(BEL, null);
  function ksPano(g, ilk) {
    const o = opBul(ksSec[g]), pano = $(`.ks-pano[data-g="${g}"]`);
    const eski = $$("img", pano);
    const im = new Image();
    im.src = `f/${o.g}.webp`; im.alt = o.ad;
    if (!ilk && !azHareket) im.className = "gel";
    pano.appendChild(im);
    if (ilk || azHareket) eski.forEach((x) => x.remove());
    else setTimeout(() => eski.forEach((x) => x.remove()), 720);
  }
  function ksCiz() {
    $$(".ks-k").forEach((t) => t.classList.toggle("on", Object.values(ksSec).includes(t.dataset.id)));
    KAPSUL.forEach((g) => { const o = opBul(ksSec[g.k]); $(`[data-gs="${g.k}"]`).textContent = `${o.ad} · ${tl(o.f)}`; });
    const top = KAPSUL.reduce((t, g) => t + opBul(ksSec[g.k]).f, 0);
    $("#ks-toplam").innerHTML = `<span>3 parça</span><span><s>${tl(top)}</s><b>${tl(top * 0.9)}</b></span>`;
  }
  $("#ks-secim").addEventListener("click", (e) => {
    const t = e.target.closest(".ks-k"); if (!t) return;
    const g = t.closest(".ks-grup").dataset.g;
    if (ksSec[g] === t.dataset.id) return;
    ksSec[g] = t.dataset.id; ksPano(g); ksCiz();
  });
  $("#ks-karistir").onclick = () => {
    KAPSUL.forEach((g, i) => {
      const digerleri = g.ops.filter((o) => o.id !== ksSec[g.k]);
      ksSec[g.k] = digerleri[(Math.random() * digerleri.length) | 0].id;
      setTimeout(() => ksPano(g.k), azHareket ? 0 : i * 90);
    });
    ksCiz();
  };
  $(".ks-panel").addEventListener("click", (e) => {
    const b = e.target.closest(".ks-beden .bedenler button");
    if (b) { if (b.parentElement.id === "ks-ust") ksUst = b.dataset.b; else ksAlt = b.dataset.b; $$("button", b.parentElement).forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.id !== "ks-ekle") return;
    if (!ksUst || !ksAlt) { bildir(!ksUst ? "Üst beden seç" : "Bel ölçüsü seç"); titret($(!ksUst ? "#ks-ust" : "#ks-alt")); return; }
    KAPSUL.forEach((g) => { const o = opBul(ksSec[g.k]); sepeteEkle({ key: "ks-" + o.id, ad: o.ad, beden: g.k === "alt" ? ksAlt : ksUst, f: o.f * 0.9, liste: o.f, g: `f/${o.g}.webp`, x: 50, y: 40, not: "Kapsül %10" }); });
    bildir("Kapsül sepete eklendi");
    setTimeout(sepetAc, 300);
  });
  KAPSUL.forEach((g) => ksPano(g.k, true));
  ksCiz();

  // ---------- BÜLTEN ----------
  $("#bulten").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#bulten-eposta").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(v)) { bildir("Geçerli bir e-posta adresi yaz"); return; }
    $("#bulten-eposta").value = "";
    bildir("Teşekkürler, bültene kaydoldun");
  });

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    const B = document.body.classList;
    if (e.key === "Escape") {
      if (B.contains("pen-acik")) return penKapat();
      if (B.contains("sepet-acik")) return sepetKapat();
      if (B.contains("stl-acik")) return stlKapat();
      if (B.contains("menu-acik")) return menuKapat();
      return;
    }
    if (B.contains("pen-acik") || B.contains("sepet-acik")) return;
    if (B.contains("stl-acik")) {
      if (e.key === "ArrowRight") { stlI = (stlI + 1) % LOOK.length; stlCiz(); }
      if (e.key === "ArrowLeft") { stlI = (stlI - 1 + LOOK.length) % LOOK.length; stlCiz(); }
    }
  });

  // ---------- GİRİŞ HAREKETLERİ ----------
  const gozcu = "IntersectionObserver" in window && !azHareket
    ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("gor"); gozcu.unobserve(en.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: 0.08 })
    : null;
  $$(".rv, .rv-img").forEach((el) => (gozcu ? gozcu.observe(el) : el.classList.add("gor")));

  sepetCiz();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("yuklendi")));
})();
