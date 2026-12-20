(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobil = () => innerWidth <= 820;
  const body = document.body;
  const yeniden = (el, s) => { if (!el) return; el.classList.remove(s); void el.offsetWidth; el.classList.add(s); };

  // ---------- VERİ ----------
  const YAS = [
    { ad: "0–2", cm: "50–92 cm", renk: "#F5BFCC", yazi: "#17171F", img: "l16", op: "50% 55%", u: "tulum", alt: "Gri triko tulumlu gülen bebek" },
    { ad: "2–4", cm: "92–104 cm", renk: "#F6C744", yazi: "#17171F", img: "l15", op: "50% 55%", u: "cizgili", alt: "Çizgili tişörtlü yürümeye başlayan çocuk" },
    { ad: "4–6", cm: "104–116 cm", renk: "#2E7A56", yazi: "#FFFFFF", img: "l10", op: "50% 35%", u: "kot", alt: "Kollarını kaldırmış kot etekli kız" },
    { ad: "6–8", cm: "116–128 cm", renk: "#E3542F", yazi: "#FFFFFF", img: "l7", op: "50% 55%", u: "saten", alt: "Mürdüm saten elbiseli kız" },
    { ad: "8–12", cm: "128–152 cm", renk: "#2338A3", yazi: "#FFFFFF", img: "l3", op: "50% 35%", u: "kargo", alt: "Kargo pantolonlu genç kız" },
  ];
  const BEDEN = [
    ["0–3 ay", "3–6 ay", "6–12 ay", "12–18 ay", "18–24 ay"],
    ["2–3 yaş", "3–4 yaş"],
    ["4–5 yaş", "5–6 yaş"],
    ["6–7 yaş", "7–8 yaş"],
    ["8–9 yaş", "9–10 yaş", "10–11 yaş", "11–12 yaş"],
  ];
  const BOY = { "0–3 ay": "50–56", "3–6 ay": "62–68", "6–12 ay": "74–80", "12–18 ay": "86", "18–24 ay": "92", "2–3 yaş": "98", "3–4 yaş": "104", "4–5 yaş": "110", "5–6 yaş": "116", "6–7 yaş": "122", "7–8 yaş": "128", "8–9 yaş": "134", "9–10 yaş": "140", "10–11 yaş": "146", "11–12 yaş": "152" };
  const yasAraligi = (s) => `${YAS[s[0]].ad.split("–")[0]}–${YAS[s[s.length - 1]].ad.split("–")[1]} yaş`;
  const bedenler = (u) => u.s.flatMap((i) => BEDEN[i]);

  const URUN = [
    { id: "tul", ad: "Yıldız tozu tül elbise", f: 1290, s: [1, 2], etk: "Yeni", kumas: "Astar %100 organik pamuk", d: "Kat kat yumuşak tül etek, içi organik pamuk astarlı. Parıltılar yıkamada dökülmez; arkadan gizli fermuarlı.", r: [{ ad: "Gece mavisi", k: "#2E3A6B", i: "l2", h: "l1", op: "50% 55%" }] },
    { id: "mont", ad: "Kuzu peluş mont", f: 1490, s: [1, 2, 3], etk: "Yeni", kumas: "Dış %100 polyester peluş, astar %100 pamuk", d: "Aplikeli kuzu peluş mont. Çıtçıtlı ön kapama, içi pamuk astar; eldiven askısı var.", r: [{ ad: "Krem", k: "#EFE3CF", i: "p5", op: "40% 50%" }] },
    { id: "pelus", ad: "Peluş kollu yelek ve tayt", f: 799, s: [3, 4], kumas: "%100 geri dönüştürülmüş polar", d: "Peluş kollu yelek ve şeritli tayt. Kulak ısıtıcı hediye.", r: [{ ad: "Siyah-beyaz", k: "#2A2A2E", i: "l4", op: "35% 40%" }] },
    { id: "doku", ad: "Kabartma dokulu elbise", f: 990, s: [0, 1, 2], etk: "Yeni", kumas: "%100 organik pamuk", d: "Kabartma dokulu kumaş, fiyonk detaylı bel. Özel günlerin elbisesi.", r: [{ ad: "Ekru", k: "#EFE7DA", i: "p1", op: "50% 50%" }, { ad: "Pudra", k: "#E8BFB3", i: "p6", op: "50% 50%" }] },
    { id: "kazak", ad: "Triko kazak ve chino", f: 899, s: [1, 2], kumas: "%100 pamuk triko", d: "Gömlek yakalı triko kazak ve bej chino pantolon. Dizlerde esner.", r: [{ ad: "İndigo", k: "#4F6F9E", i: "l12", op: "60% 45%" }] },
    { id: "saten", ad: "Saten parti elbisesi", f: 1090, s: [3, 4], kumas: "Astar %100 pamuk", d: "Parlak saten yüzey, kloş etek ve pamuk astar; bütün gün kaşındırmaz.", r: [{ ad: "Mürdüm", k: "#6D2C45", i: "l7", op: "55% 60%" }] },
    { id: "hastane", ad: "Hastane çıkışı seti", f: 1190, s: [0], kumas: "%100 organik pamuk", d: "Triko bere, tulum, battaniye ve aslan uyku arkadaşı. Hediye kutusunda gelir.", r: [{ ad: "Bej", k: "#CDBFAE", i: "p8", op: "50% 50%" }] },
    { id: "body", ad: "Organik body seti, 3'lü", f: 399, s: [0], etk: "Çok satan", kumas: "%100 organik pamuk", d: "Zarf yaka, alttan nikelsiz çıtçıtlı üç body. Etiketler kaşındırmasın diye baskılı.", r: [{ ad: "Hayvan desenli", k: "#DCE8EC", i: "p2", op: "50% 50%" }, { ad: "Pastel", k: "#F2A9B5", i: "p3", op: "50% 40%" }] },
    { id: "tulum", ad: "Organik pamuk tulum", f: 549, s: [0], kumas: "%100 organik pamuk", d: "Ayak ucuna kadar fermuarlı, gece bez değişimine uygun. Fermuar ucunda çene koruması var.", r: [{ ad: "Gri melanj", k: "#B9B5AE", i: "l16", op: "50% 55%" }, { ad: "Lacivert", k: "#22345C", i: "l8", op: "50% 65%" }] },
    { id: "ayi", ad: "Ayıcık nakışlı sweat takım", f: 749, s: [0, 1], kumas: "%95 pamuk, %5 elastan", d: "İçi şardonlu sweatshirt ve beli lastikli eşofman altı.", r: [{ ad: "Lacivert", k: "#1F2D4A", i: "l9", op: "50% 25%" }] },
    { id: "cizgili", ad: "Çizgili tişört ve şort", f: 459, e: 599, s: [0, 1], kumas: "%100 organik pamuk", d: "Çizgili süprem tişört ve beli ipli petrol şort.", r: [{ ad: "Petrol", k: "#1F6B63", i: "l15", op: "50% 55%" }] },
    { id: "harf", ad: "Harf desenli poplin takım", f: 699, s: [0, 1], kumas: "%100 pamuk poplin", d: "Kısa kollu gömlek ve şort; nefes alan poplin, hindistan cevizi düğmeler.", r: [{ ad: "Siyah", k: "#1B1B1F", i: "l14", op: "50% 60%" }] },
    { id: "sort", ad: "Askılı keten şort", f: 479, s: [0, 1], kumas: "%100 keten", d: "Çapraz askılı keten şort, ahşap düğmeler. Askılar ayarlanabilir.", r: [{ ad: "Hardal", k: "#C98A2E", i: "p4", op: "60% 50%" }] },
    { id: "fiyonk", ad: "Fiyonklu tül elbise", f: 749, s: [0], kumas: "Astar %100 organik pamuk", d: "Kırmızı fiyonk detaylı, kat kat tül etekli elbise.", r: [{ ad: "Beyaz", k: "#F6F3EE", i: "p9", op: "60% 50%" }] },
    { id: "yelek", ad: "Kruvaze yelek takımı", f: 1190, s: [1, 2, 3, 4], kumas: "Astar %100 pamuk", d: "Yelek, gömlek, pantolon ve papyon: bayram ve düğünler için dört parça. Gömlek ütü istemez.", r: [{ ad: "Bordo", k: "#5A2E35", i: "l5", op: "50% 45%" }, { ad: "Taş gri", k: "#8B8178", i: "l6", op: "62% 50%" }] },
    { id: "kot", ad: "Papatya nakışlı kot etek", f: 589, s: [1, 2, 3], kumas: "%100 pamuk denim", d: "Önden düğmeli papatya nakışlı kot etek ve fitilli pamuk atlet.", r: [{ ad: "Kot mavi", k: "#2F7F8A", i: "l10", op: "50% 40%" }] },
    { id: "polo", ad: "Çapa desenli polo", f: 389, s: [2, 3, 4], kumas: "%100 organik pamuk pike", d: "Mini çapa desenli pike polo; yaka formunu yıkamada korur.", r: [{ ad: "Lacivert", k: "#1D2C55", i: "l11", h: "l11k", op: "50% 75%" }] },
    { id: "dalga", ad: "Dalga desenli sweatshirt", f: 649, s: [3, 4], etk: "Çok satan", kumas: "%100 organik pamuk", d: "Renkli dalga desenli oversize sweatshirt, ribanalı kol ağzı.", r: [{ ad: "Renkli", k: "#E9A23B", i: "l13", op: "40% 85%" }] },
    { id: "kargo", ad: "Kargo paraşüt pantolon", f: 729, s: [4], kumas: "%100 pamuk gabardin", d: "Bol paça kargo pantolon, paçada büzgü ipi ve yan cepler.", r: [{ ad: "Antrasit", k: "#6B6B68", i: "l3", op: "50% 40%" }] },
  ];
  const YENI = ["mont", "saten", "doku", "kazak", "tul", "body", "dalga", "hastane"];
  const urunBul = (id) => URUN.find((u) => u.id === id);

  const SET = [
    { k: "ust", ad: "Üst", p: [
      { id: "u1", ad: "Çizgili tişört", f: 349, i: "l15", x: 52, y: 51, z: 2.4 },
      { id: "u2", ad: "Çapa desenli polo", f: 389, i: "l11", x: 52, y: 37, z: 2.6 },
      { id: "u3", ad: "Dalga sweatshirt", f: 549, i: "l13", x: 42, y: 74, z: 2.2 },
      { id: "u4", ad: "Triko kazak", f: 499, i: "l12", x: 60, y: 46, z: 2.4 } ] },
    { k: "alt", ad: "Alt", p: [
      { id: "a1", ad: "Petrol şort", f: 329, i: "l15", x: 49, y: 71, z: 2.6 },
      { id: "a2", ad: "Bej keten şort", f: 359, i: "l11", x: 51, y: 59, z: 2.6 },
      { id: "a3", ad: "Papatya kot etek", f: 429, i: "l10", x: 51, y: 84, z: 2.4 },
      { id: "a4", ad: "Askılı keten şort", f: 479, i: "p4", x: 64, y: 72, z: 2 } ] },
    { k: "aks", ad: "Aksesuar", p: [
      { id: "k1", ad: "Fiyonklu toka ikilisi", f: 129, i: "l1", x: 47, y: 24, z: 3.2 },
      { id: "k2", ad: "Peluş kulak ısıtıcı", f: 249, i: "l4", x: 30, y: 12, z: 3.2 },
      { id: "k3", ad: "Cırtlı sandalet", f: 549, i: "l11", x: 54, y: 85, z: 3 },
      { id: "k4", ad: "Yeşil sneaker", f: 699, i: "l15", x: 50, y: 92, z: 2.8 } ] },
  ];
  const TIK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';

  // Görselin (x,y) odak noktasını, en-boy oranı A (genişlik/yükseklik) olan kutunun ortasına z yakınlıkla yerleştirir
  const AR = (i) => (i[0] === "l" ? 1.5 : 1.25);
  // Telefonda bellek: f/k/ altında 640 px kopyalar; tarayıcı srcset ile ekran boyuna uygun olanı seçer
  const BUYUK = /^[lpx]\d+$/;
  const KUCUK = (i) => (BUYUK.test(i) ? `f/k/${i}.webp` : `f/${i}.webp`);
  const SET_W = (i) => `f/k/${i}.webp 640w, f/${i}.webp ${i[0] === "l" ? 1100 : 1000}w`;
  const KART_S = "(max-width:820px) 46vw, (max-width:1000px) 31vw, 24vw";
  const YF_S = "(max-width:820px) 100vw, 42vw";
  const resim = (i, s) => (BUYUK.test(i) ? `src="${KUCUK(i)}" srcset="${SET_W(i)}" sizes="${s}"` : `src="f/${i}.webp"`);
  function kirp(it, A = 1, kucuk) {
    const ar = AR(it.i), z = it.z, w = z * 100, h = z * ar * A * 100;
    const L = Math.min(0, Math.max(100 - w, 50 - it.x * z));
    const T = Math.min(0, Math.max(100 - h, 50 - it.y * z * ar * A));
    // Telefonda kırpılmış karolar küçük kopyayı kullanır (yakınlaştırılmış küçük karede fark görünmez, bellek yarıya iner)
    const zz = (v) => Math.round(z * v);
    const kay = kucuk ? `src="${KUCUK(it.i)}"` : resim(it.i, `(max-width:820px) 100px, (max-width:1000px) ${zz(32)}vw, ${zz(15)}vw`);
    return `<img class="kirp" ${kay} alt="" draggable="false" decoding="async" style="width:${w.toFixed(1)}%;left:${L.toFixed(2)}%;top:${T.toFixed(2)}%">`;
  }

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const kilitle = () => body.classList.toggle("kilit", body.classList.contains("sepet-acik") || body.classList.contains("pen-acik"));

  // Menü (mobil)
  const menuKapat = () => { body.classList.remove("menu-acik"); $("#menu-ac").setAttribute("aria-expanded", "false"); $("#menu-ac").textContent = "Menü"; };
  $("#menu-ac").onclick = () => {
    const ac = !body.classList.contains("menu-acik");
    body.classList.toggle("menu-acik", ac); $("#menu-ac").setAttribute("aria-expanded", ac); $("#menu-ac").textContent = ac ? "Kapat" : "Menü";
  };
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) menuKapat(); });
  $("#ara-btn").onclick = () => bildir("Demo: arama bu tasarımda kapalı");
  $("#hesap-btn").onclick = () => bildir("Demo: hesap sayfası bu tasarımda yok");

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750, PAKET = 49;
  let hediye = false;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
  }
  function sepetCiz() {
    const net = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const liste = sepet.reduce((t, s) => t + s.liste * s.adet, 0);
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    const paket = hediye && sepet.length ? PAKET : 0;
    $("#sepet-say").textContent = adet;
    $("#ck-baslik").textContent = adet ? `Sepet (${adet})` : "Sepet";
    const kalan = Math.max(0, UCRETSIZ - net);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `Kargo ücretsiz`) + `<div class="c"><i style="width:${Math.min(100, (net / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${s.crop ? kirp(s.crop, 72 / 90, true) : `<img src="${s.img}" alt="" style="object-position:${s.op || "50% 50%"}">`}</div><div><b class="ad">${s.ad}</b><small>${s.beden}${s.not ? " · " + s.not : ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Artır">+</button></span></div><div class="ck-fiyat">${tl(s.f * s.adet)}${s.liste > s.f ? `<s>${tl(s.liste * s.adet)}</s>` : ""}</div></div>`).join("")
      : `<div class="ck-bos"><b>Sepetin boş.</b>Yeni sezon parçalarına göz at.<br><a class="alti" href="#yeni" data-ck-kapat>Yeni gelenler</a></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `<label class="hd-sec"><input type="checkbox" id="hd-sec" ${hediye ? "checked" : ""}><span>Hediye paketi ekle · ${tl(PAKET)}<small>Fiyatsız fatura ve not kartıyla</small></span></label>
         <div class="sat"><span>Ara toplam</span><span>${tl(liste)}</span></div>${liste > net ? `<div class="sat"><span>İndirim</span><span>−${tl(liste - net)}</span></div>` : ""}${paket ? `<div class="sat"><span>Hediye paketi</span><span>${tl(paket)}</span></div>` : ""}<div class="sat"><span>Kargo</span><span>${kalan ? "Ödeme adımında" : "Ücretsiz"}</span></div>
         <div class="sat t"><span>Toplam</span><span>${tl(net + paket)}</span></div><button class="btn koyu tam" id="odeme">Ödemeye geç</button>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    if (e.target.closest("[data-ck-kapat]")) { sepetKapat(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("change", (e) => { if (e.target.id === "hd-sec") { hediye = e.target.checked; sepetCiz(); } });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { menuKapat(); body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); kilitle(); };
  const sepetKapat = () => { body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); kilitle(); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };

  // ---------- ÜRÜN KARTI ----------
  const renkSec = {};
  function kartHTML(u, yasI) {
    const ri = renkSec[u.id] || 0, r = u.r[ri];
    const bl = yasI != null ? BEDEN[yasI] : bedenler(u);
    const etk = u.e ? `%${Math.round((1 - u.f / u.e) * 100)}` : u.etk;
    return `<article class="uk" data-id="${u.id}">
      <div class="uk-g">
        <img class="g1" ${resim(r.i, KART_S)} alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${r.op || "50% 50%"}">
        <img class="g2" ${resim(r.h || r.i + "d", KART_S)} alt="" loading="lazy" decoding="async">
        ${etk ? `<span class="etk${u.e ? " ind" : ""}">${etk}</span>` : ""}
        <button class="hizli-ac" data-ac aria-label="${u.ad} hızlı ekle" aria-expanded="false"><span>Hızlı ekle</span><i>+</i></button>
        <div class="hizli"><span>Beden seç</span><div class="hz-b">${bl.map((b) => `<button data-hb="${b}">${b}</button>`).join("")}</div></div>
      </div>
      <div class="uk-b"><h3>${u.ad}</h3><span class="fy${u.e ? " ind" : ""}">${u.e ? `<s>${tl(u.e)}</s><b>${tl(u.f)}</b>` : tl(u.f)}</span></div>
      <div class="renkler">${u.r.map((x, i) => `<button data-ri="${i}" class="${i === ri ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}${u.r.length > 1 ? `<small>${u.r.length} renk</small>` : ""}</div>
    </article>`;
  }
  function renkDegis(kart, i) {
    const u = urunBul(kart.dataset.id), r = u.r[i];
    if ((renkSec[u.id] || 0) === i) return;
    renkSec[u.id] = i;
    $$(".renkler button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    const g1 = $(".g1", kart), g2 = $(".g2", kart);
    const yaz = (el, i) => { if (BUYUK.test(i)) { el.sizes = KART_S; el.srcset = SET_W(i); } else el.removeAttribute("srcset"); el.src = KUCUK(i); };
    yaz(g1, r.i); g1.style.objectPosition = r.op || "50% 50%";
    yaz(g2, r.h || r.i + "d");
  }
  const kapatHizli = () => $$(".uk.acik").forEach((k) => { k.classList.remove("acik"); $("[data-ac]", k).setAttribute("aria-expanded", "false"); });
  function kartTik(e) {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = urunBul(kart.dataset.id), ri = renkSec[u.id] || 0;
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    if (e.target.closest("[data-ac]")) { const acik = kart.classList.contains("acik"); kapatHizli(); if (!acik) { kart.classList.add("acik"); $("[data-ac]", kart).setAttribute("aria-expanded", "true"); } return; }
    const hb = e.target.closest("[data-hb]");
    if (hb) {
      const r = u.r[ri];
      sepeteEkle({ key: u.id + ri, ad: u.ad, beden: hb.dataset.hb, f: u.f, liste: u.e || u.f, img: KUCUK(r.i), op: r.op, not: r.ad });
      kart.classList.remove("acik"); yeniden($("#sepet-btn"), "titre");
      bildir(`Sepete eklendi · ${u.ad}, ${hb.dataset.hb}`);
      return;
    }
    if (e.target.closest(".hizli")) return;
    penAc(u, ri);
  }
  function kartHover(e) { const rb = e.target.closest("[data-ri]"); if (rb && !rb.classList.contains("on")) renkDegis(rb.closest(".uk"), +rb.dataset.ri); }
  const fareCik = (e) => { const k = e.target.closest(".uk.acik"); if (k && !k.contains(e.relatedTarget)) { k.classList.remove("acik"); $("[data-ac]", k).setAttribute("aria-expanded", "false"); } };
  ["#yeni-izgara", "#yas-urun"].forEach((s) => { $(s).addEventListener("click", kartTik); $(s).addEventListener("mouseover", kartHover); if (matchMedia("(hover: hover)").matches) $(s).addEventListener("mouseout", fareCik); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".uk.acik")) kapatHizli(); });

  $("#yeni-izgara").innerHTML = YENI.map((id) => kartHTML(urunBul(id))).join("");

  // ---------- YAŞA GÖRE ----------
  let yas = 1, yasHepsi = false, fotoT = 0;
  let aktifImg = $("#yas-img-a"), pasifImg = $("#yas-img-b");
  $("#yas-serit").innerHTML = YAS.map((y, i) => `<button role="tab" id="yas-t${i}" data-y="${i}" aria-selected="${i === yas}" aria-controls="yas-urun" tabindex="${i === yas ? 0 : -1}"><b>${y.ad}</b><span>yaş</span></button>`).join("");
  function fotoDegis(y) {
    const t = ++fotoT, yeni = pasifImg, src = KUCUK(y.img);
    const goster = () => {
      if (t !== fotoT) return;
      yeni.classList.add("on"); aktifImg.classList.remove("on");
      yeni.removeAttribute("aria-hidden"); aktifImg.setAttribute("aria-hidden", "true");
      [aktifImg, pasifImg] = [yeni, aktifImg];
    };
    yeni.alt = y.alt; yeni.style.objectPosition = y.op;
    if (yeni.getAttribute("src") === src && yeni.complete) goster();
    else { yeni.onload = goster; yeni.sizes = YF_S; yeni.srcset = SET_W(y.img); yeni.src = src; }
  }
  function yasCiz(anim) {
    const y = YAS[yas], liste = URUN.filter((u) => u.s.includes(yas) && u.id !== y.u).sort((a, b) => YENI.includes(a.id) - YENI.includes(b.id));
    const goster = yasHepsi ? liste : liste.slice(0, 5);
    const tile = !yasHepsi && liste.length > 5
      ? `<button class="yas-tumu" data-hepsi><b>${y.ad} yaş<br>Tümünü gör</b><span><span>${liste.length + 1} ürün</span><span>→</span></span></button>`
      : `<a class="yas-tumu" href="#set"><b>Set oluştur</b><span><span>3 parçada %20</span><span>→</span></span></a>`;
    const g = $("#yas-urun");
    g.innerHTML = goster.map((u) => kartHTML(u, yas)).join("") + tile;
    const fu = urunBul(y.u);
    $("#yas-say").textContent = `${liste.length + 1} ürün`;
    $("#yas-not").innerHTML = `<span>${y.ad} yaş · ${y.cm}</span><button data-urun="${fu.id}">${fu.ad} · ${tl(fu.f)}</button>`;
    if (anim && !azHareket) g.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" });
  }
  function yasSec(i, odak) {
    if (i === yas) return;
    yas = i; yasHepsi = false;
    const y = YAS[i], sec = $("#yas");
    sec.style.setProperty("--yas-renk", y.renk); sec.style.setProperty("--yas-yazi", y.yazi);
    $$("#yas-serit [role=tab]").forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    if (odak) $(`#yas-t${i}`).focus();
    fotoDegis(y); yasCiz(true);
  }
  $("#yas-serit").addEventListener("click", (e) => { const b = e.target.closest("[data-y]"); if (b) yasSec(+b.dataset.y); });
  $("#yas-serit").addEventListener("keydown", (e) => {
    const m = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (m) { e.preventDefault(); yasSec((yas + m + YAS.length) % YAS.length, true); }
    if (e.key === "Home") { e.preventDefault(); yasSec(0, true); }
    if (e.key === "End") { e.preventDefault(); yasSec(YAS.length - 1, true); }
  });
  $("#yas-urun").addEventListener("click", (e) => { if (e.target.closest("[data-hepsi]")) { yasHepsi = true; yasCiz(true); } });
  $$("[data-yas]").forEach((a) => a.addEventListener("click", () => yasSec(+a.dataset.yas)));
  // Yaş fotoğraflarını yalnızca kullanıcı yaş şeridine yaklaşınca önceden yükle (telefonda bellek)
  let onYuklendi = false;
  const onYukle = () => { if (onYuklendi) return; onYuklendi = true; YAS.forEach((y) => { const i = new Image(); i.sizes = YF_S; i.srcset = SET_W(y.img); i.src = KUCUK(y.img); }); };
  ["pointerenter", "pointerdown", "focusin"].forEach((t) => $("#yas-serit").addEventListener(t, onYukle, { once: true }));

  // ---------- ÜRÜN PENCERESİ ----------
  let penU = null, penR = 0, penB = null;
  function penAc(u, ri = 0) {
    penU = u; penR = ri; penB = null;
    penCiz(); $("#urun-pen").scrollTop = 0; menuKapat(); body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false"); kilitle();
    setTimeout(() => $("#urun-pen [data-kapat]")?.focus({ preventScroll: true }), 60);
  }
  function penKapat() { if (!body.classList.contains("pen-acik")) return; body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); kilitle(); }
  function penCiz() {
    const u = penU, r = u.r[penR], bl = bedenler(u);
    $("#urun-pen").innerHTML = `<div class="up-g"><div class="up-kay" id="up-kay"><img src="f/${r.i}.webp" alt="${u.ad}" style="object-position:${r.op || "50% 50%"}"><img src="f/${r.h || r.i + "d"}.webp" alt="${u.ad}, yakın çekim"></div><span class="up-say" id="up-say">1 / 2</span><div class="up-ok"><button data-kay="-1" aria-label="Önceki görsel">←</button><button data-kay="1" aria-label="Sonraki görsel">→</button></div></div>
      <button class="kapat up-kapat" data-kapat>Kapat</button>
      <div class="up-b">
        <span class="up-ust">${yasAraligi(u.s)}${u.etk ? " · " + u.etk : ""}</span>
        <h3>${u.ad}</h3>
        <div class="up-fiyat">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        <div class="up-sat"><span>Renk: <b>${r.ad}</b></span></div>
        <div class="renkler">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === penR ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}"></button>`).join("")}</div>
        <div class="up-sat"><span>Beden${penB ? `: <b>${penB}</b>` : ""}</span><button class="alti" data-rehber aria-expanded="false">Beden rehberi</button></div>
        <div class="up-rehber" id="up-rehber" hidden><table><tr><th>Beden</th><th>Boy (cm)</th></tr>${bl.map((b) => `<tr><td>${b}</td><td>${BOY[b]}</td></tr>`).join("")}</table></div>
        <div class="up-bedenler">${bl.map((b) => `<button data-b="${b}" class="${b === penB ? "on" : ""}">${b}</button>`).join("")}</div>
        <button class="btn koyu tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        <p class="up-not">750 TL üzeri ücretsiz kargo · 60 gün ücretsiz beden değişimi</p>
        <details open><summary>Ürün detayı</summary><p>${u.d}</p></details>
        <details><summary>Kumaş ve bakım</summary><p>${u.kumas}. 30°C'de ters yüz yıkayın, düşük ısıda ütüleyin.</p></details>
        <details><summary>Kargo ve iade</summary><p>1 iş gününde kargoda. 30 gün içinde ücretsiz iade; küçük gelirse 60 gün içinde beden değişimi.</p></details>
      </div>`;
    const kay = $("#up-kay");
    kay.addEventListener("scroll", () => { $("#up-say").textContent = `${Math.round(kay.scrollLeft / kay.clientWidth) + 1} / 2`; }, { passive: true });
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const k = e.target.closest("[data-kay]"); if (k) { const kay = $("#up-kay"); kay.scrollBy({ left: +k.dataset.kay * kay.clientWidth, behavior: azHareket ? "auto" : "smooth" }); return; }
    const pr = e.target.closest("[data-pr]"); if (pr) { penR = +pr.dataset.pr; penCiz(); return; }
    const rh = e.target.closest("[data-rehber]"); if (rh) { const t = $("#up-rehber"); t.hidden = !t.hidden; rh.setAttribute("aria-expanded", !t.hidden); return; }
    const b = e.target.closest("[data-b]");
    if (b) { penB = b.dataset.b; $$(".up-bedenler button").forEach((x) => x.classList.toggle("on", x === b)); const s =$$(".up-sat > span", $("#urun-pen"))[1]; if (s) s.innerHTML = `Beden: <b>${penB}</b>`; return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce beden seç"); yeniden($(".up-bedenler"), "titre"); return; }
      const r = penU.r[penR];
      sepeteEkle({ key: penU.id + penR, ad: penU.ad, beden: penB, f: penU.f, liste: penU.e || penU.f, img: KUCUK(r.i), op: r.op, not: r.ad });
      penKapat(); setTimeout(sepetAc, 250);
    }
  });
  document.addEventListener("click", (e) => { const t = e.target.closest("[data-urun]"); if (t) penAc(urunBul(t.dataset.urun)); });

  // ---------- SET OLUŞTUR ----------
  const setSec = { ust: null, alt: null, aks: null };
  $("#set-sec").innerHTML = SET.map((g) => `<div class="set-sira" data-g="${g.k}"><h3>${g.ad}<small data-durum>Seçilmedi</small></h3><div class="karolar">${g.p.map((p) => `<button class="karo" data-g="${g.k}" data-sp="${p.id}" aria-pressed="false"><span class="kr">${kirp(p)}<span class="tik">${TIK}</span></span><b>${p.ad}</b><span class="fy">${tl(p.f)}</span></button>`).join("")}</div></div>`).join("");
  $("#set-beden").innerHTML = BEDEN.slice(1).flat().map((b) => `<option value="${b}" ${b === "3–4 yaş" ? "selected" : ""}>${b}</option>`).join("");
  const secilenler = () => SET.map((g) => ({ g, p: g.p.find((p) => p.id === setSec[g.k]) }));
  let oncekiSec = {};
  function setGuncelle() {
    const sec = secilenler(), dolu = sec.filter((x) => x.p), n = dolu.length, oran = n >= 3 ? 0.2 : n === 2 ? 0.1 : 0;
    $$(".karo").forEach((k) => { const on = setSec[k.dataset.g] === k.dataset.sp; k.classList.toggle("on", on); k.setAttribute("aria-pressed", on); });
    $$(".set-sira").forEach((s) => { const p = sec.find((x) => x.g.k === s.dataset.g).p; s.classList.toggle("tamam", !!p); $("[data-durum]", s).textContent = p ? p.ad : "Seçilmedi"; });
    // yalnızca değişen yuvaları yeniden çiz, böylece yeni parça yumuşakça belirir
    const slot = $("#so-slot");
    if (!slot.children.length) slot.innerHTML = SET.map((g) => `<div class="slot" data-g="${g.k}">${g.ad}</div>`).join("");
    sec.forEach(({ g, p }) => { if (oncekiSec[g.k] !== (p && p.id)) { $(`.slot[data-g="${g.k}"]`, slot).innerHTML = p ? kirp(p, 1, true) : g.ad; } });
    oncekiSec = Object.fromEntries(sec.map(({ g, p }) => [g.k, p && p.id]));
    $$("#so-adim i").forEach((i, k) => i.classList.toggle("on", k < n));
    $("#so-durum").textContent = `${n} / 3 parça`;
    $("#so-liste").innerHTML = sec.map(({ g, p }) => (p ? `<li><span>${p.ad}<button data-sil="${g.k}" aria-label="${p.ad} çıkar">Çıkar</button></span><span>${tl(p.f)}</span></li>` : `<li class="bos"><span>${g.ad}</span><span>Seçilmedi</span></li>`)).join("");
    const liste = dolu.reduce((t, x) => t + x.p.f, 0), son = Math.round(liste * (1 - oran));
    $("#so-toplam").innerHTML = `<span>Set toplamı${oran ? `<em>%${oran * 100}</em>` : ""}</span><span>${oran ? `<s>${tl(liste)}</s>` : ""}<b>${tl(son)}</b></span>`;
    $("#set-ekle").disabled = $("#sm-ekle").disabled = n < 2;
    $("#set-ekle").textContent = n < 2 ? (n ? "Bir parça daha seç" : "En az 2 parça seç") : `Seti sepete ekle · ${tl(son)}`;
    $("#sm-kutu").innerHTML = sec.map(({ p }) => `<span class="sm-k">${p ? kirp(p, 1, true) : ""}</span>`).join("");
    $("#sm-yazi").innerHTML = `${n} / 3 parça${oran ? ` · %${oran * 100}` : ""}`;
  }
  $("#set-sec").addEventListener("click", (e) => {
    const t = e.target.closest("[data-sp]"); if (!t) return;
    const g = t.dataset.g, id = t.dataset.sp;
    setSec[g] = setSec[g] === id ? null : id;
    setGuncelle();
    const n = secilenler().filter((x) => x.p).length;
    if (setSec[g] && n === 3) bildir("Set tamam · %20 indirim uygulandı");
  });
  $("#so-liste").addEventListener("click", (e) => { const x = e.target.closest("[data-sil]"); if (x) { setSec[x.dataset.sil] = null; setGuncelle(); } });
  function setSepete() {
    const dolu = secilenler().filter((x) => x.p).map((x) => x.p);
    if (dolu.length < 2) { bildir("Set için en az 2 parça seç"); return; }
    const oran = dolu.length === 3 ? 0.2 : 0.1, liste = dolu.reduce((t, p) => t + p.f, 0);
    sepeteEkle({ key: "set-" + dolu.map((p) => p.id).join("-"), ad: `Set, ${dolu.length} parça (%${oran * 100})`, beden: $("#set-beden").value, f: Math.round(liste * (1 - oran)), liste, crop: dolu[0], not: dolu.map((p) => p.ad).join(", ") });
    setSec.ust = setSec.alt = setSec.aks = null; setGuncelle();
    sepetAc();
  }
  $("#set-ekle").onclick = setSepete; $("#sm-ekle").onclick = setSepete;
  let secGor = false, ozetGor = false;
  const miniGuncelle = () => body.classList.toggle("set-gorunur", secGor && !ozetGor);
  new IntersectionObserver((es) => es.forEach((e) => { secGor = e.isIntersecting; miniGuncelle(); }), { rootMargin: "-15% 0px -15% 0px" }).observe($("#set-sec"));
  new IntersectionObserver((es) => es.forEach((e) => { ozetGor = e.isIntersecting; miniGuncelle(); }), { threshold: 0.25 }).observe($("#set-ozet"));

  // ---------- BÜLTEN ----------
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); $("#bulten-eposta").value = ""; bildir("Teşekkürler · Demo: kayıt gönderilmedi"); });

  // ---------- GÖRÜNÜM ----------
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
  $$(".acilir,.yuksel").forEach((el) => io.observe(el));

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (body.classList.contains("pen-acik")) return penKapat();
    if (body.classList.contains("sepet-acik")) return sepetKapat();
    if (body.classList.contains("menu-acik")) return menuKapat();
    kapatHizli();
  });

  // ---------- BAŞLANGIÇ ----------
  sepetCiz(); yasCiz(false); setGuncelle();
})();
