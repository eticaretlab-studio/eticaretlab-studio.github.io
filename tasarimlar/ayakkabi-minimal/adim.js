(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const mobil = () => innerWidth <= 820;
  const sakin = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const kucuk = (s) => s.toLocaleLowerCase("tr");
  // Telefonda bellek: büyük görsellerin f/k/ altında 640 px kopyası var; tarayıcı srcset ile ekrana uygun olanı seçer
  const KV = (x) => /^[lp]\d+$/.test(x) || x === "l3k" || x === "p11k";
  const GEN = (x) => (x === "l3k" ? 770 : x === "p11k" ? 840 : x[0] === "l" ? 1100 : 1000);
  const K = (x) => (KV(x) ? `f/k/${x}.webp` : `f/${x}.webp`);
  const SET = (x) => `f/k/${x}.webp 640w, f/${x}.webp ${GEN(x)}w`;
  const resim = (x, sz) => (KV(x) ? `src="${K(x)}" srcset="${SET(x)}" sizes="${sz}"` : `src="f/${x}.webp"`);
  const KART_S = "(max-width:820px) 64vw, (max-width:1000px) 37vw, 24vw";
  // dokunmatikte kartın ikinci (üzerine gelince) görseli hiç görünmez; yüklenmez
  const FARE = matchMedia("(hover:hover)").matches;

  // ---------- VERİ ----------
  const ARALIK = { E: [39, 46], K: [35, 41], U: [36, 45] };
  const CINS = { E: "Erkek", K: "Kadın", U: "Unisex" };
  const TUR = { KOSU: "Koşu", SOKAK: "Sneaker", KLASIK: "Klasik", TOPUK: "Topuklu" };
  const URUN = [
    { id: "tas", ad: "Taş Low", kat: "SOKAK", cins: "U", f: 2890, img: ["p2", "p4", "p3", "p5"], renk: "Kum / Beyaz", rz: "Yeni", ak: ["sokak"], ac: "Süet ve deri karışımı gövde, turuncu topuk detayı. Hafif kauçuk taban, gün boyu rahat." },
    { id: "hiz", ad: "Hız 3", kat: "KOSU", cins: "U", f: 3490, e: 3990, img: ["p8", "p7", "p9"], renk: "Grafit / Volt", ak: ["kosu", "sokak"], ac: "Nefes alan örgü üst yüz, yüksek geri dönüşlü köpük taban. Günlük koşu ve tempo antrenmanı için." },
    { id: "kolaj", ad: "Kolaj Chunky", kat: "SOKAK", cins: "U", f: 3190, img: ["p1", "p1d"], renk: "Çok renkli", rz: "Çok satan", ak: ["sokak"], ac: "Süet, file ve deri parçalardan gövde, kırmızı bağcık. Kalın ve hafif taban." },
    { id: "orgu", ad: "Örgü Slip-on", kat: "SOKAK", cins: "U", f: 2290, img: ["p6", "p6d"], renk: "Haki", ak: ["kosu", "sokak"], ac: "Bağcıksız örgü gövde, topukta çekme bandı. Yumuşak ve kalın köpük taban." },
    { id: "wing", ad: "Wingtip Brogue", kat: "KLASIK", cins: "E", f: 3990, img: ["p11k", "p11d"], renk: "Taba", ak: ["klasik", "davet"], ac: "Tam brogue işçilikli dana derisi, kösele taban, deri astar." },
    { id: "derby", ad: "Konyak Derby", kat: "KLASIK", cins: "E", f: 3590, img: ["p15", "p15d"], renk: "Konyak", rz: "Çok satan", ak: ["klasik", "davet"], ac: "Delikli burun detaylı parlak deri. Ofisten akşam yemeğine aynı çift." },
    { id: "turkuaz", ad: "Turkuaz Oxford", kat: "KLASIK", cins: "U", f: 3290, e: 3790, img: ["p12", "p12d"], renk: "Turkuaz", ak: ["klasik", "sokak"], ac: "Boyalı deri, doğal kösele taban ve mumlu bağcık." },
    { id: "chukka", ad: "Denim Chukka", kat: "KLASIK", cins: "E", f: 3390, img: ["p18", "p18d"], renk: "İndigo", ak: ["klasik", "sokak"], ac: "Denim gövde, krep taban. Bileği saran kısa bot formu." },
    { id: "loafer", ad: "Tokalı Loafer", kat: "KLASIK", cins: "K", f: 2490, img: ["p14", "p14d"], renk: "Buz mavisi süet", ak: ["klasik"], ac: "Süet gövde, metal toka, alçak topuk. Ofiste bütün gün." },
    { id: "cicek", ad: "Çiçek Stiletto", kat: "TOPUK", cins: "K", f: 2790, img: ["p10k", "p10d"], renk: "Mavi saten", rz: "Yeni", ak: ["topuklu", "davet"], ac: "Çiçek baskılı saten, 10 cm ince topuk, sivri burun." },
    { id: "inci", ad: "İnci Bantlı Topuklu", kat: "TOPUK", cins: "K", f: 2990, img: ["p17k"], renk: "Ekru", ak: ["topuklu", "davet"], ac: "İnci işlemeli bilek bandı, 7 cm topuk. Düğün ve davetler için." },
    { id: "dolgu", ad: "Dolgu Sandalet", kat: "TOPUK", cins: "K", f: 1990, e: 2490, img: ["p13", "p13d"], renk: "Çiçek desen", ak: ["topuklu"], ac: "Desenli kumaş bantlar, süet kaplı dolgu topuk, ayarlanabilir toka." },
    { id: "gece", ad: "Gece Stiletto", kat: "TOPUK", cins: "K", f: 2590, img: ["l2k", "l2"], renk: "Siyah süet", ak: ["topuklu", "davet"], ac: "Süet gövde, 9 cm topuk, tokalı bilek bandı." },
    { id: "sling", ad: "File Slingback", kat: "TOPUK", cins: "K", f: 2290, img: ["l3k", "l3"], renk: "Siyah file", rz: "Yeni", ak: ["topuklu"], ac: "Taşlı file gövde, 5 cm kitten topuk, arkası açık." },
    { id: "kare", ad: "Kare Topuk Sandalet", kat: "TOPUK", cins: "K", f: 2190, img: ["l5k", "l5"], renk: "Beyaz", ak: ["topuklu"], ac: "İnce deri bantlar, 6 cm blok topuk. Çorapla da giyilir." },
    { id: "bilek", ad: "Bilekten Bağlı Sandalet", kat: "TOPUK", cins: "K", f: 2390, img: ["l6k", "l6"], renk: "Siyah", ak: ["topuklu", "davet"], ac: "İnce deri bantlar, 8 cm topuk. Beyaz çorapla iyi gider." },
    { id: "spot", ad: "Rugan Stiletto", kat: "TOPUK", cins: "K", f: 2690, img: ["l7k", "l7"], renk: "Siyah rugan", ak: ["topuklu", "davet"], ac: "Rugan deri, 10 cm topuk, sivri burun." },
  ];
  URUN.forEach((u) => {
    const [a, b] = ARALIK[u.cins];
    u.numaralar = [];
    for (let n = a; n <= b; n++) u.numaralar.push(n);
    let h = 7;
    for (const c of u.id) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
    const r = () => (h = (Math.imul(h, 1664525) + 1013904223) >>> 0) / 4294967296;
    u.stok = {};
    u.numaralar.forEach((n) => { const x = r(); u.stok[n] = x < 0.14 ? 0 : x < 0.3 ? 1 + Math.floor(r() * 2) : 3 + Math.floor(r() * 9); });
  });
  const bul = (id) => URUN.find((u) => u.id === id);

  const AKTIVITE = [
    { k: "kosu", ad: "Koşu", img: "p9" },
    { k: "sokak", ad: "Sokak", img: "p6" },
    { k: "klasik", ad: "Klasik", img: "p12" },
    { k: "topuklu", ad: "Topuklu", img: "p10k" },
    { k: "davet", ad: "Davet", img: "l7" },
  ];
  const FILTRE = { tumu: { ad: "Tümü", f: () => true }, kadin: { ad: "Kadın", f: (u) => u.cins !== "E" }, erkek: { ad: "Erkek", f: (u) => u.cins !== "K" } };
  AKTIVITE.forEach((a) => (FILTRE[a.k] = { ad: a.ad, f: (u) => u.ak.includes(a.k) }));
  const TABLO = [[35, "22,0", "4", "5", "2,5"], [36, "22,7", "4,5", "6", "3,5"], [37, "23,3", "5", "6,5", "4"], [38, "24,0", "6", "7,5", "5"], [39, "24,7", "6,5", "8", "5,5"], [40, "25,3", "7", "9", "6,5"], [41, "26,0", "8", "9,5", "7"], [42, "26,7", "8,5", "10,5", "8"], [43, "27,3", "9,5", "11", "9"], [44, "28,0", "10", "12", "9,5"], [45, "28,7", "11", "12,5", "10,5"], [46, "29,3", "12", "13,5", "11"]];

  // ---------- GENEL ----------
  let bt;
  function bildir(m) { const b = $("#bildirim"); b.innerHTML = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); }
  const acik = (s) => document.body.classList.contains(s);

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 2000;
  const SPREY = { key: "sprey", ad: "Su itici bakım spreyi", f: 249, alt: "200 ml" };
  function sepeteEkle(u, n) {
    const key = `${u.id}-${n}`, v = sepet.find((s) => s.key === key);
    v ? v.adet++ : sepet.push({ key, id: u.id, n, ad: u.ad, alt: `EU ${n} · ${u.renk}`, f: u.f, img: u.img[0], adet: 1 });
    sepetCiz();
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0), adet = sepet.reduce((t, s) => t + s.adet, 0);
    $("#sepet-say").textContent = adet;
    $("#ck-say").textContent = adet ? `(${adet})` : "";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = `${kalan ? `Ücretsiz kargo için <b>${tl(kalan)}</b> daha ekle` : "Kargo ücretsiz"}<div class="ck-pist"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    if (!sepet.length) {
      $("#ck-liste").innerHTML = `<div class="ck-bos">Sepetin şu an boş.<br><a class="btn" href="#yeni" data-ck-git>Yeni gelenlere göz at</a></div>`;
      $("#ck-alt").innerHTML = "";
      return;
    }
    const cs = !sepet.some((s) => s.key === "sprey");
    $("#ck-liste").innerHTML = sepet.map((s, i) => `<div class="ck-s">${s.img ? `<img src="${K(s.img)}" alt="">` : `<span class="ck-ph" style="width:76px;height:95px;background:var(--zem)"></span>`}<div><b>${s.ad}</b><small>${s.alt}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><span class="ck-f">${tl(s.f * s.adet)}</span></div>`).join("")
      + (cs ? `<div class="ck-cs"><span>Bununla iyi gider: ${SPREY.ad}, ${tl(SPREY.f)}</span><button data-cs>Ekle</button></div>` : "");
    $("#ck-alt").innerHTML = `<div class="ck-t"><span>Ara toplam</span><span>${tl(top)}</span></div><button class="btn tam" id="odeme">Ödemeye geç</button><p class="ck-not">Ücretsiz numara değişimi · 30 gün iade</p>`;
  }
  $("#ck-liste").addEventListener("click", (e) => {
    if (e.target.closest("[data-ck-git]")) { sepetKapat(); return; }
    if (e.target.closest("[data-cs]")) { sepet.push({ ...SPREY, adet: 1 }); sepetCiz(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const i = +b.dataset.a, s = sepet[i];
    s.adet += +b.dataset.d;
    if (s.adet < 1) sepet.splice(i, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.closest("#odeme")) bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  function sepetAc() { kapatHepsi(); document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); }
  function sepetKapat() { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); }
  $("#sepet-btn").onclick = sepetAc;
  $("#ck-kapat").onclick = sepetKapat;
  sepetCiz();

  // ---------- ÜRÜN PENCERESİ ----------
  const pd = { u: null, gi: 0, n: null };
  const stokNot = (u, n) => {
    if (!n) return "";
    const s = u.stok[n];
    return s <= 2 ? `EU ${n} için son ${s} çift` : "Stokta · 1-3 iş gününde kargoda";
  };
  function pdCiz() {
    const u = pd.u, cok = u.img.length > 1, ind = u.e ? Math.round((1 - u.f / u.e) * 100) : 0;
    $("#pen-ic").innerHTML = `<button class="kapat pen-kapat" data-kapat aria-label="Kapat"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button>
      <div class="pd-galeri"><div class="pd-buyuk">${u.img.map((x, j) => `<img ${resim(x, "(max-width:820px) 100vw, 560px")} decoding="async" alt="${j ? "" : u.ad}" class="${j === pd.gi ? "on" : ""}" draggable="false">`).join("")}</div>
        ${cok ? `<div class="pd-kucuk">${u.img.map((x, j) => `<button data-g="${j}" class="${j === pd.gi ? "on" : ""}" aria-label="Görsel ${j + 1}"><img src="${K(x)}" alt=""></button>`).join("")}</div>` : ""}</div>
      <div class="pd-bilgi">
        <p class="pd-ust">${CINS[u.cins]} · ${TUR[u.kat]}${u.rz ? " · " + u.rz : ""}</p>
        <h3>${u.ad}</h3>
        <p class="pd-fiyat${ind ? " ind" : ""}"><span>${tl(u.f)}</span>${ind ? `<s>${tl(u.e)}</s>` : ""}</p>
        <p class="pd-ac">${u.ac}</p>
        <p class="pd-renk"><span>Renk:</span> ${u.renk}</p>
        <div class="pd-num-ust"><span>Numara (EU)</span><button data-rehber aria-expanded="false">Numara rehberi</button></div>
        <div class="pd-rehber" id="pd-rehber"><table><thead><tr><th>EU</th><th>Ayak (cm)</th><th>US Erkek</th><th>US Kadın</th><th>UK</th></tr></thead><tbody>${TABLO.filter((r) => u.numaralar.includes(r[0])).map((r) => `<tr><td>${r.join("</td><td>")}</td></tr>`).join("")}</tbody></table><p>Arada kalırsan bir büyük numarayı seç. Numara değişimi ücretsiz.</p></div>
        <div class="pd-numaralar" data-nums>${u.numaralar.map((n) => `<button data-n="${n}" class="${n === pd.n ? "on" : ""}" ${u.stok[n] ? "" : "disabled"} aria-label="EU ${n}${u.stok[n] ? "" : ", tükendi"}">${n}</button>`).join("")}</div>
        <p class="pd-stok" data-stok></p>
        <button class="btn tam" data-ekle>Sepete ekle</button>
        <ul class="pd-guven"><li>2.000 TL üzeri ücretsiz kargo</li><li>30 gün içinde ücretsiz iade</li><li>Numara değişimi ücretsiz</li></ul>
      </div>`;
    stokYaz();
  }
  function stokYaz() {
    const el = $("[data-stok]", $("#pen-ic")); if (!el) return;
    el.textContent = stokNot(pd.u, pd.n);
    el.classList.toggle("az", !!pd.n && pd.u.stok[pd.n] <= 2);
  }
  let sonOdak = null;
  function urunAc(u) {
    if (!u) return;
    sonOdak = document.activeElement;
    kapatHepsi();
    Object.assign(pd, { u, gi: 0, n: null });
    pdCiz();
    document.body.classList.add("pen-acik");
    $("#pen").setAttribute("aria-hidden", "false");
    const ic = $("#pen-ic"); ic.scrollTop = 0; const b = $(".pd-bilgi", ic); if (b) b.scrollTop = 0;
    setTimeout(() => { const k = $("[data-kapat]", ic); if (k) k.focus({ preventScroll: true }); }, 60);
  }
  function penKapat() {
    if (!acik("pen-acik")) return;
    document.body.classList.remove("pen-acik");
    $("#pen").setAttribute("aria-hidden", "true");
    if (sonOdak && sonOdak.focus) sonOdak.focus({ preventScroll: true });
  }
  $("#pen-ic").addEventListener("click", (e) => {
    if (!pd.u) return;
    const ic = $("#pen-ic");
    if (e.target.closest("[data-kapat]")) { penKapat(); return; }
    const g = e.target.closest("[data-g]");
    if (g) { pd.gi = +g.dataset.g; $$(".pd-buyuk img", ic).forEach((x, k) => x.classList.toggle("on", k === pd.gi)); $$("[data-g]", ic).forEach((x, k) => x.classList.toggle("on", k === pd.gi)); return; }
    const nb = e.target.closest("[data-n]");
    if (nb) { pd.n = +nb.dataset.n; $$("[data-n]", ic).forEach((b) => b.classList.toggle("on", b === nb)); stokYaz(); return; }
    const rb = e.target.closest("[data-rehber]");
    if (rb) { const on = $("#pd-rehber").classList.toggle("on"); rb.setAttribute("aria-expanded", on); return; }
    if (e.target.closest("[data-ekle]")) {
      if (!pd.n) {
        const w = $("[data-nums]", ic); w.classList.remove("titre"); void w.offsetWidth; w.classList.add("titre");
        const s = $("[data-stok]", ic); s.textContent = "Önce numaranı seç"; s.classList.add("az");
        return;
      }
      sepeteEkle(pd.u, pd.n);
      penKapat();
      setTimeout(sepetAc, 260);
    }
  });
  $("#perde").onclick = () => kapatHepsi();
  function kapatHepsi() { penKapat(); sepetKapat(); araKapat(); menuKapat(); }

  // ---------- ÜRÜN KARTI ----------
  function kartHTML(u, i) {
    const ind = u.e ? Math.round((1 - u.f / u.e) * 100) : 0;
    const et = ind ? `<span class="k-et ind">−%${ind}</span>` : u.rz ? `<span class="k-et">${u.rz}</span>` : "";
    return `<article class="kart" data-id="${u.id}" style="--i:${i}">
      <div class="k-g${u.img.length > 1 ? "" : " tek"}" role="button" tabindex="0" aria-label="${u.ad} incele">
        <img class="a" ${resim(u.img[0], KART_S)} alt="${u.ad}" loading="lazy" decoding="async" draggable="false">${u.img[1] && FARE ? `<img class="b" ${resim(u.img[1], KART_S)} alt="" loading="lazy" decoding="async" draggable="false">` : ""}
        ${et}
        <div class="k-hizli"><small>Hızlı ekle · EU</small><div>${u.numaralar.map((n) => `<button data-hn="${n}" ${u.stok[n] ? "" : "disabled"} aria-label="EU ${n} sepete ekle">${n}</button>`).join("")}</div></div>
        <button class="k-arti" data-arti aria-label="${u.ad} hızlı ekle">+</button>
      </div>
      <div class="k-b"><div><b>${u.ad}</b><span>${u.renk}</span></div><span class="k-f${ind ? " ind" : ""}">${tl(u.f)}${ind ? `<s>${tl(u.e)}</s>` : ""}</span></div>
    </article>`;
  }
  function kartTik(e) {
    const kart = e.target.closest(".kart"); if (!kart) return;
    const u = bul(kart.dataset.id);
    const hn = e.target.closest("[data-hn]");
    if (hn) { sepeteEkle(u, +hn.dataset.hn); bildir(`${u.ad} · EU ${hn.dataset.hn} sepete eklendi`); return; }
    if (e.target.closest(".k-hizli")) return;
    if (e.target.closest(".k-g,.k-b")) urunAc(u);
  }
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("k-g")) { e.preventDefault(); urunAc(bul(e.target.closest(".kart").dataset.id)); }
  });

  // ---------- 1. YÖRÜNGE ----------
  const yr = $("#yorunge"), pin = $("#yr-pin"), sahne = $("#yr-sahne"), baslik = $("#yr-baslik");
  const OR = ["tas", "hiz", "cicek", "wing", "kolaj", "turkuaz", "loafer", "orgu", "derby", "dolgu"].map(bul);
  const N = OR.length;
  sahne.appendChild(baslik);
  sahne.insertAdjacentHTML("beforeend", OR.map((u, i) => `<div class="yr-kart" data-i="${i}"><img ${resim(u.img[0], "(max-width:820px) 280px, 270px")} alt="${u.ad}" draggable="false" decoding="async"></div>`).join(""));
  const kartlar = $$(".yr-kart", sahne);
  let poz = 0, hedef = 0, mod = "bekle", hiz = 0, sonEtk = performance.now() + 1800, kaydirTur = 0, sonKT = 0, kaydirZaman = 0, onde = -1, sonP = null, yrGorunur = true, uzerinde = false, geo = {}, basH = 56;
  function olc() {
    const ust = $(".demo-serit").offsetHeight + $(".duyuru").offsetHeight + $("#bas").offsetHeight;
    document.documentElement.style.setProperty("--ust", ust + "px");
    basH = $("#bas").offsetHeight;
    const W = pin.clientWidth, H = pin.clientHeight, mb = mobil();
    const altH = $(".yr-alt").offsetHeight || 64;
    let kw, kh, bfs, tp, cy, ry;
    if (mb) {
      // mobil: başlık üstte, ön kart başlık ile alt yazı arasında ortada
      bfs = W * 0.27; tp = H * 0.07;
      const ust1 = tp + 0.8 * bfs + 22, alt1 = H - altH - 22;
      kw = Math.min(W * 0.66, (alt1 - ust1 - 30) / 1.25, 280); kh = kw * 1.25;
      ry = kh * 0.18;
      cy = (ust1 + alt1) / 2 - ry;
    } else {
      // masaüstü: arka kartlar başlığın arkasından geçer, ön kart alt yazının üstünde biter
      kw = kis(Math.min(W * (W < 1000 ? 0.2 : 0.165), H * 0.33), 150, 270); kh = kw * 1.25;
      bfs = Math.min(W * 0.165, H * 0.3);
      const gap = 30, tp0 = H * 0.065;
      const ryHam = (H - altH - gap - tp0 - 0.5 * bfs - 0.69 * kh) / 2;
      ry = kis(ryHam, kh * 0.14, kh * 0.52);
      cy = H - altH - gap - ry - 0.5 * kh;
      if (ryHam > ry) cy -= (ryHam - ry);
      tp = cy - ry - 0.19 * kh - 0.5 * bfs;
    }
    geo = { W, H, kw, kh, cy, ry, mb, rx: mb ? W * 0.54 : Math.min(W * 0.4, 580) };
    sahne.style.setProperty("--kw", kw + "px");
    sahne.style.setProperty("--cy", cy + "px");
    baslik.style.setProperty("--bfs", bfs + "px");
    baslik.style.setProperty("--bt", Math.max(10, tp) + "px");
    sonP = null;
    markaOlc();
  }
  function ciz() {
    const P = poz + kaydirTur;
    if (sonP !== null && Math.abs(P - sonP) < 1e-5) return;
    sonP = P;
    const yeni = ((Math.round(P) % N) + N) % N, yakin = Math.abs(P - Math.round(P)) < 0.15;
    kartlar.forEach((el, i) => {
      let d = (((i - P) % N) + N) % N;
      if (d > N / 2) d -= N;
      const th = (d / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), t = (c + 1) / 2;
      const sc = 0.38 + 0.62 * Math.pow(t, 1.6);
      const bl = Math.max(0, (1 - t) * 3 - 0.8);
      el.style.transform = `perspective(1500px) translate3d(${(s * geo.rx).toFixed(1)}px,${(c * geo.ry).toFixed(1)}px,0) rotateY(${(-s * 26).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      el.style.filter = bl > 0.1 && FARE ? `blur(${bl.toFixed(1)}px)` : "none";
      el.style.zIndex = 10 + Math.round(t * 100);
      const op = geo.mb ? kis((t - 0.3) / 0.4, 0, 1) : 0.3 + 0.7 * Math.pow(t, 0.8);
      el.style.opacity = op.toFixed(2);
      el.style.visibility = op < 0.01 ? "hidden" : "";
      el.classList.toggle("on", i === yeni && yakin);
    });
    if (yeni !== onde) { onde = yeni; bilgiCiz(); }
  }
  function bilgiCiz() {
    const u = OR[onde]; if (!u) return;
    $("#yr-bilgi").innerHTML = `<span class="yb"><b>${u.ad}</b><span class="yb-f">${tl(u.f)}</span><span class="yb-l">İncele</span></span>`;
    $("#yr-bilgi").setAttribute("aria-label", `${u.ad}, ${tl(u.f)}. İncele`);
  }
  function git(adim) { const P = poz + kaydirTur; hedef = Math.round(P) + adim - kaydirTur; mod = "hedef"; sonEtk = performance.now(); uyan(); }
  function gitKart(i) { const P = poz + kaydirTur; let d = (((i - P) % N) + N) % N; if (d > N / 2) d -= N; hedef = poz + d; mod = "hedef"; sonEtk = performance.now(); uyan(); }
  function kaydirOku() {
    let p = 0;
    if (!mobil()) {
      const r = yr.getBoundingClientRect(), max = yr.offsetHeight - pin.offsetHeight;
      p = max > 0 ? kis((basH - r.top) / max, 0, 1) : 0;
    }
    kaydirTur = p * 3;
    if (Math.abs(kaydirTur - sonKT) > 0.0005) {
      sonKT = kaydirTur; kaydirZaman = performance.now();
      if (mod !== "surukle" && mod !== "atalet") mod = "kaydir";
    }
  }
  let sonT = performance.now(), dRaf = 0, otoT = 0;
  // Döngü yalnızca yörünge ekrandayken ve bir şey hareket ederken döner; durunca uyur
  function uyan() {
    if (dRaf || !yrGorunur || document.hidden) return;
    sonT = performance.now(); dRaf = requestAnimationFrame(dongu);
  }
  function dongu(t) {
    dRaf = 0;
    const dt = Math.min(0.05, Math.max(0, (t - sonT) / 1000));
    sonT = t;
    kaydirOku();
    if (mod === "atalet") {
      poz += hiz * dt;
      hiz *= Math.pow(0.04, dt);
      if (Math.abs(hiz) < 0.6) { hedef = Math.round(poz + kaydirTur + hiz * 0.25) - kaydirTur; mod = "hedef"; }
    } else if (mod === "hedef") {
      poz += (hedef - poz) * (1 - Math.exp(-dt * 7));
      if (Math.abs(hedef - poz) < 0.002) { poz = hedef; mod = "bekle"; sonEtk = t; }
    } else if (mod === "kaydir") {
      if (t - kaydirZaman > 180) { hedef = Math.round(poz + kaydirTur) - kaydirTur; mod = "hedef"; sonEtk = t; }
    } else if (mod === "bekle") {
      if (t - sonEtk > 2600 && !uzerinde && !sakin) mod = "oto";
    } else if (mod === "oto") {
      if (yrGorunur && !uzerinde && !document.hidden && !acik("pen-acik") && !acik("sepet-acik")) {
        const fr = poz + kaydirTur - Math.floor(poz + kaydirTur);
        poz += dt * 0.5 * (0.14 + 0.86 * Math.pow(Math.sin(Math.PI * fr), 2));
      }
    }
    if (yrGorunur) ciz();
    let devam = yrGorunur && !document.hidden;
    if (devam && mod === "bekle") {
      devam = false; clearTimeout(otoT);
      if (!uzerinde && !sakin) otoT = setTimeout(uyan, Math.max(40, 2620 - (t - sonEtk)));
    } else if (devam && mod === "oto" && (uzerinde || acik("pen-acik") || acik("sepet-acik"))) devam = false;
    if (devam) dRaf = requestAnimationFrame(dongu);
  }
  let px0 = 0, poz0 = 0, sonX = 0, sonXT = 0, tasindi = false, basKart = null;
  sahne.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    px0 = sonX = e.clientX; sonXT = performance.now(); poz0 = poz; tasindi = false; hiz = 0;
    basKart = e.target.closest(".yr-kart");
    mod = "surukle"; uyan();
    try { sahne.setPointerCapture(e.pointerId); } catch (er) { /* yok */ }
    sahne.classList.add("tut");
  });
  sahne.addEventListener("pointermove", (e) => {
    if (mod !== "surukle") return;
    const dx = e.clientX - px0;
    if (Math.abs(dx) > 6) tasindi = true;
    const birim = Math.max(140, geo.rx * 0.8);
    poz = poz0 - dx / birim;
    const now = performance.now(), ddt = (now - sonXT) / 1000;
    if (ddt > 0.004) { hiz = hiz * 0.5 + (-(e.clientX - sonX) / birim / ddt) * 0.5; sonX = e.clientX; sonXT = now; }
  });
  function birak(iptal) {
    if (mod !== "surukle") return;
    sahne.classList.remove("tut");
    sonEtk = performance.now(); uyan();
    if (!tasindi) {
      mod = "hedef"; hedef = poz;
      if (!iptal && basKart) {
        const i = +basKart.dataset.i, P = poz + kaydirTur;
        let d = (((i - P) % N) + N) % N; if (d > N / 2) d -= N;
        if (Math.abs(d) < 0.5) urunAc(OR[i]); else gitKart(i);
      } else hedef = Math.round(poz + kaydirTur) - kaydirTur;
      return;
    }
    if (performance.now() - sonXT > 120) hiz = 0;
    hiz = kis(hiz, -12, 12);
    mod = "atalet";
  }
  sahne.addEventListener("pointerup", () => birak(false));
  sahne.addEventListener("pointercancel", () => birak(true));
  sahne.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
      e.preventDefault();
      poz += e.deltaX / 360;
      mod = "kaydir"; kaydirZaman = performance.now(); sonEtk = kaydirZaman; uyan();
    }
  }, { passive: false });
  sahne.addEventListener("mouseover", (e) => { uzerinde = !!e.target.closest(".yr-kart.on"); if (!uzerinde) uyan(); });
  sahne.addEventListener("mouseleave", () => { uzerinde = false; uyan(); });
  $("#yr-geri").onclick = () => git(-1);
  $("#yr-ileri").onclick = () => git(1);
  $("#yr-bilgi").onclick = () => urunAc(OR[onde]);
  new IntersectionObserver((es) => es.forEach((e) => { yrGorunur = e.isIntersecting; if (yrGorunur) { sonP = null; uyan(); } })).observe(pin);
  // masaüstünde kaydırma yörüngeyi döndürür; pencere/sepet kapanınca otomatik dönüş sürer
  addEventListener("scroll", uyan, { passive: true });
  document.addEventListener("visibilitychange", uyan);
  new MutationObserver(uyan).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  // ---------- 2. YENİ GELENLER RAYI ----------
  const ray = $("#ray");
  ray.innerHTML = ["tas", "cicek", "kolaj", "sling", "hiz", "inci", "chukka", "kare"].map((id, i) => kartHTML(bul(id), i)).join("");
  ray.addEventListener("click", kartTik);
  function rayCubuk() {
    const w = ray.clientWidth / ray.scrollWidth, max = ray.scrollWidth - ray.clientWidth;
    const p = max > 0 ? ray.scrollLeft / max : 0, i = $("#ray-i");
    i.style.width = Math.min(100, w * 100) + "%";
    i.style.left = p * (1 - w) * 100 + "%";
    $("#ray-geri").disabled = p < 0.01;
    $("#ray-ileri").disabled = p > 0.99;
  }
  ray.addEventListener("scroll", rayCubuk, { passive: true });
  const rayAdim = () => { const k = $(".kart", ray); return k ? (k.offsetWidth + 8) * 2 : 400; };
  $("#ray-geri").onclick = () => ray.scrollBy({ left: -rayAdim(), behavior: "smooth" });
  $("#ray-ileri").onclick = () => ray.scrollBy({ left: rayAdim(), behavior: "smooth" });
  let rBas = false, rTas = false, rx0 = 0, rs0 = 0, rv = 0, rLx = 0, rLt = 0, rRaf = 0;
  ray.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest(".k-hizli")) return;
    cancelAnimationFrame(rRaf);
    rBas = true; rTas = false; rx0 = rLx = e.clientX; rs0 = ray.scrollLeft; rLt = performance.now(); rv = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!rBas) return;
    const dx = e.clientX - rx0;
    if (!rTas && Math.abs(dx) > 5) { rTas = true; ray.classList.add("tut"); }
    if (!rTas) return;
    ray.scrollLeft = rs0 - dx;
    const now = performance.now(), d = now - rLt;
    if (d > 0) { rv = rv * 0.4 + ((e.clientX - rLx) / d) * 0.6; rLx = e.clientX; rLt = now; }
  });
  addEventListener("pointerup", () => {
    if (!rBas) return;
    rBas = false;
    if (!rTas) return;
    ray.classList.remove("tut");
    if (performance.now() - rLt > 100) rv = 0;
    let v = rv * 16;
    const kay = () => { if (Math.abs(v) < 0.4) return; ray.scrollLeft -= v; v *= 0.93; rRaf = requestAnimationFrame(kay); };
    if (!sakin) kay();
  });
  ray.addEventListener("click", (e) => { if (rTas) { e.stopImmediatePropagation(); e.preventDefault(); rTas = false; } }, true);
  rayCubuk();

  // ---------- 3. STÜDYODAN SOKAĞA ----------
  const figHTML = (id, img, pos, sz) => { const u = bul(id); return `<figure class="ed-f"><div class="ed-g rv" data-ed="${id}"><div class="ed-p"><img ${resim(img, sz)} alt="${u.ad}" loading="lazy" decoding="async" style="object-position:${pos}"></div></div><figcaption><button data-ed="${id}">${u.ad}</button><span>${tl(u.f)}</span></figcaption></figure>`; };
  $("#ed-iki").innerHTML = figHTML("kare", "l5", "40% 50%", "50vw") + figHTML("bilek", "l6", "50% 60%", "50vw");
  $("#ed-uc").insertAdjacentHTML("beforeend", figHTML("gece", "l2", "50% 40%", "(max-width:820px) 50vw, 34vw") + figHTML("spot", "l7", "60% 50%", "(max-width:820px) 50vw, 34vw"));
  $("#sahnede").addEventListener("click", (e) => { const b = e.target.closest("[data-ed]"); if (b) urunAc(bul(b.dataset.ed)); });

  // ---------- 4. NEREDE GİYECEKSİN? ----------
  const sayi = (k) => URUN.filter(FILTRE[k].f).length;
  $("#ku-liste").innerHTML = AKTIVITE.map((a) => `<li><button data-ak="${a.k}"><b>${a.ad}</b><small>${sayi(a.k)} model<i>→</i></small></button></li>`).join("");
  const yuzen = $("#ku-yuzen");
  yuzen.innerHTML = AKTIVITE.map((a) => `<img src="${K(a.img)}" alt="" data-ak="${a.k}" loading="lazy" decoding="async">`).join("");
  let yx = 0, yy = 0, hx = 0, hy = 0, yAktif = false, yRaf = 0;
  const yDongu = () => {
    yx += (hx - yx) * 0.16; yy += (hy - yy) * 0.16;
    yuzen.style.transform = `translate3d(${yx.toFixed(1)}px,${yy.toFixed(1)}px,0)`;
    if (yAktif || Math.abs(hx - yx) > 0.5) yRaf = requestAnimationFrame(yDongu);
  };
  const kuListe = $("#ku-liste");
  kuListe.addEventListener("mousemove", (e) => {
    const w = yuzen.offsetWidth, h = yuzen.offsetHeight;
    hx = e.clientX + 36 + w > innerWidth - 12 ? e.clientX - w - 36 : e.clientX + 36;
    hy = kis(e.clientY - h / 2, 12, innerHeight - h - 12);
    if (!yAktif) { yAktif = true; yx = hx; yy = hy; yuzen.classList.add("on"); cancelAnimationFrame(yRaf); yRaf = requestAnimationFrame(yDongu); }
    const b = e.target.closest("[data-ak]");
    if (b) $$("img", yuzen).forEach((im) => im.classList.toggle("on", im.dataset.ak === b.dataset.ak));
  });
  kuListe.addEventListener("mouseleave", () => { yAktif = false; yuzen.classList.remove("on"); });
  kuListe.addEventListener("click", (e) => { const b = e.target.closest("[data-ak]"); if (b) filtreSec(b.dataset.ak, true); });
  let kuSec = "kosu";
  $("#ku-sekme").innerHTML = AKTIVITE.map((a) => `<button role="tab" data-ak="${a.k}">${a.ad}</button>`).join("");
  function kuMobil() {
    const a = AKTIVITE.find((x) => x.k === kuSec);
    $$("#ku-sekme button").forEach((b) => { const on = b.dataset.ak === kuSec; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $("#ku-kart").innerHTML = `<div class="kk-g"><img ${resim(a.img, "(max-width:820px) calc(100vw - 40px), 420px")} alt="${a.ad}" loading="lazy" decoding="async"></div><div class="kk-b"><b>${a.ad}</b><span>${sayi(a.k)} modeli gör</span></div>`;
  }
  $("#ku-sekme").onclick = (e) => { const b = e.target.closest("[data-ak]"); if (!b) return; kuSec = b.dataset.ak; kuMobil(); };
  $("#ku-kart").onclick = (e) => { e.preventDefault(); filtreSec(kuSec, true); };
  kuMobil();

  // ---------- 5. KOLEKSİYON ----------
  let filtre = "tumu", hepsi = false;
  const ILK = 12, FS = ["tumu", "kadin", "erkek", ...AKTIVITE.map((a) => a.k)];
  function filtreCiz() {
    $("#filtre").innerHTML = FS.map((k) => `<button role="tab" data-f="${k}" class="${k === filtre ? "on" : ""}" aria-selected="${k === filtre}">${FILTRE[k].ad}<sup>${sayi(k)}</sup></button>`).join("");
  }
  function izgaraCiz() {
    const l = URUN.filter(FILTRE[filtre].f), g = hepsi ? l : l.slice(0, ILK);
    $("#izgara").innerHTML = g.length ? g.map(kartHTML).join("") : `<p class="bos">Bu seçimde model yok.</p>`;
    const d = $("#ko-daha");
    d.parentElement.hidden = l.length <= g.length;
    d.textContent = `Daha fazla göster (${l.length - g.length})`;
  }
  function filtreSec(k, kaydir) {
    if (!FILTRE[k]) return;
    filtre = k; hepsi = false;
    filtreCiz(); izgaraCiz();
    const b = $(`#filtre [data-f="${k}"]`); if (b) b.scrollIntoView({ block: "nearest", inline: "center" });
    if (kaydir) $("#koleksiyon").scrollIntoView({ behavior: sakin ? "auto" : "smooth" });
  }
  $("#filtre").onclick = (e) => { const b = e.target.closest("[data-f]"); if (b) filtreSec(b.dataset.f, false); };
  $("#ko-daha").onclick = () => { hepsi = true; izgaraCiz(); };
  $("#izgara").addEventListener("click", kartTik);
  filtreCiz(); izgaraCiz();
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-filtre]");
    if (a) { menuKapat(); filtreSec(a.dataset.filtre, false); return; }
    const m = e.target.closest(".mmenu a"); if (m) menuKapat();
    const d = e.target.closest("[data-demo]"); if (d) { e.preventDefault(); bildir("Demo: bu sayfa tasarımda gösterilmiyor"); }
  });

  // ---------- MENÜ, ARAMA ----------
  function menuKapat() { document.body.classList.remove("menu-acik"); $("#menu-btn").setAttribute("aria-expanded", "false"); $("#mmenu").setAttribute("aria-hidden", "true"); }
  $("#menu-btn").onclick = () => {
    const on = !acik("menu-acik");
    if (on) { kapatHepsi(); const t = Math.max(0, $("#bas").getBoundingClientRect().bottom); $("#mmenu").style.top = t + "px"; $("#mmenu").style.maxHeight = innerHeight - t + "px"; document.body.classList.add("menu-acik"); } else menuKapat();
    $("#menu-btn").setAttribute("aria-expanded", on); $("#mmenu").setAttribute("aria-hidden", !on);
  };
  const araIn = $("#ara-in");
  function araCiz() {
    const q = kucuk(araIn.value.trim());
    const l = q ? URUN.filter((u) => kucuk(`${u.ad} ${u.renk} ${TUR[u.kat]} ${CINS[u.cins]}`).includes(q)) : ["tas", "hiz", "cicek", "derby", "sling", "kolaj"].map(bul);
    $("#ara-sonuc").innerHTML = l.length ? l.slice(0, 6).map((u) => `<button data-ara-u="${u.id}"><img src="${K(u.img[0])}" alt="" loading="lazy" decoding="async"><b>${u.ad}</b><span>${tl(u.f)}</span></button>`).join("") : `<p class="ara-bos">“${araIn.value.trim()}” için sonuç yok.</p>`;
  }
  function araAc() { kapatHepsi(); document.body.classList.add("ara-acik"); $("#ara").setAttribute("aria-hidden", "false"); araCiz(); setTimeout(() => araIn.focus(), 80); }
  function araKapat() { if (!acik("ara-acik")) return; document.body.classList.remove("ara-acik"); $("#ara").setAttribute("aria-hidden", "true"); }
  $("#ara-btn").onclick = araAc;
  $("[data-ara]").onclick = araAc;
  $("#ara-kapat").onclick = araKapat;
  araIn.addEventListener("input", araCiz);
  $("#ara-sonuc").addEventListener("click", (e) => { const b = e.target.closest("[data-ara-u]"); if (b) urunAc(bul(b.dataset.araU)); });
  $("#hesap-btn").onclick = () => bildir("Demo: hesap sayfası bu tasarımda yok");
  $("#bulten").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $("#bulten-e").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { bildir("Geçerli bir e-posta adresi yaz"); return; }
    $("#bulten-e").value = "";
    bildir("Teşekkürler, bültene kaydoldun");
  });

  // ---------- GÖRÜNME, PARALAKS ----------
  const go = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); go.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rv,.rv-t").forEach((el) => go.observe(el));
  const edP = $$(".ed-g");
  let pRaf = 0;
  function paralaks() {
    pRaf = 0;
    if (sakin || mobil()) return;
    const ih = innerHeight;
    edP.forEach((g) => {
      const r = g.getBoundingClientRect();
      if (r.bottom < -50 || r.top > ih + 50) return;
      const p = (r.top + r.height / 2 - ih / 2) / (ih / 2 + r.height / 2);
      g.firstElementChild.style.setProperty("--py", (-kis(p, -1, 1) * 28).toFixed(1) + "px");
    });
  }
  addEventListener("scroll", () => { if (!pRaf) pRaf = requestAnimationFrame(paralaks); }, { passive: true });

  // ---------- ALT MARKA ----------
  function markaOlc() {
    const m = $(".alt-marka"); if (!m) return;
    m.style.setProperty("--afs", "100px");
    const s = m.firstElementChild, w = s ? s.getBoundingClientRect().width : 0;
    if (w) m.style.setProperty("--afs", ((m.clientWidth * 0.995) / w) * 100 + "px");
  }

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (acik("pen-acik")) penKapat(); else if (acik("sepet-acik")) sepetKapat(); else if (acik("ara-acik")) araKapat(); else if (acik("menu-acik")) menuKapat();
      return;
    }
    if (acik("pen-acik") || acik("sepet-acik") || acik("ara-acik")) return;
    const a = document.activeElement, tag = a ? a.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const r = pin.getBoundingClientRect();
    if (r.bottom < 160 || r.top > innerHeight - 160) return;
    if (e.key === "ArrowRight") { e.preventDefault(); git(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); git(-1); }
    else if (e.key === "Enter" && a === sahne) { e.preventDefault(); urunAc(OR[onde]); }
  });

  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { olc(); rayCubuk(); paralaks(); uyan(); }, 80); });
  olc();
  ciz();
  paralaks();
  uyan();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { olc(); rayCubuk(); uyan(); });
})();
