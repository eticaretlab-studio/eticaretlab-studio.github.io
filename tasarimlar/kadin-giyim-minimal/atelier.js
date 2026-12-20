(() => {
  document.documentElement.classList.add("js");
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const mobil = () => innerWidth <= 820;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BEDEN = ["XS", "S", "M", "L", "XL"];
  const NUMARA = ["36", "37", "38", "39", "40"];
  const TEK = ["Standart"];

  // ---------- VERİ ----------
  const LOOK = [
    { m: "l7", ad: "Haki stüdyo", n: "Yün karışımlı yelek ve midi etek, deri botla.", p: [
      { t: "yelek", ad: "Yün karışımlı yelek", f: 1690, x: 43, y: 38 },
      { t: "etek", ad: "Pliseli midi etek", f: 1290, x: 49, y: 63 },
      { t: "canta", ad: "Kroko desenli mini çanta", f: 1490, x: 55, y: 26, tek: 1 },
      { t: "bot", ad: "Fermuarlı deri bot", f: 1990, x: 46, y: 88, no: 1 } ] },
    { m: "l4", ad: "Beyaz minimal", n: "Kolsuz kalem elbise, omuzda siyah blazer.", p: [
      { t: "elbise", ad: "Kolsuz kalem elbise", f: 990, x: 55, y: 45 },
      { t: "ceket", ad: "Siyah blazer ceket", f: 2190, x: 36, y: 40 },
      { t: "sandalet", ad: "İnce bantlı sandalet", f: 890, x: 46, y: 92, no: 1 } ] },
    { m: "l2", ad: "Siyah çizgi", n: "Fitilli kısa üst ve yüksek bel bol paça pantolon.", p: [
      { t: "ust", ad: "Fitilli crop top", f: 490, x: 55, y: 30 },
      { t: "pantolon", ad: "Yüksek bel bol paça pantolon", f: 1290, x: 60, y: 60 },
      { t: "cizme", ad: "Topuklu çizme", f: 2190, x: 14, y: 87, no: 1 } ] },
    { m: "l6", ad: "Kiremit takım", n: "Keten gömlek ve bağcıklı pantolon, aynı tonda.", p: [
      { t: "gomlek", ad: "Kısa kollu crop gömlek", f: 790, x: 45, y: 30 },
      { t: "pantolon", ad: "Bağcıklı bol pantolon", f: 990, x: 45, y: 66 } ] },
    { m: "l8", ad: "Gece", n: "Kruvaze midi elbise ve sivri burun stiletto.", p: [
      { t: "elbise", ad: "Kruvaze siyah midi elbise", f: 1690, x: 52, y: 40 },
      { t: "stiletto", ad: "Sivri burun stiletto", f: 1390, x: 57, y: 93, no: 1 } ] },
    { m: "l13", ad: "Pazar sabahı", n: "Lila poplin gömlek, açık mavi mom jean.", p: [
      { t: "gomlek", ad: "Lila poplin gömlek", f: 790, x: 53, y: 36 },
      { t: "jean", ad: "Mom fit jean", f: 1190, x: 45, y: 72 } ] },
    { m: "l12", ad: "Beyaz yaz", n: "Halter yaka mini elbise, gümüş sandalet.", p: [
      { t: "elbise", ad: "Halter yaka mini elbise", f: 1090, x: 50, y: 47 },
      { t: "sandalet", ad: "Gümüş bantlı sandalet", f: 990, x: 59, y: 92, no: 1 } ] },
    { m: "l3", ad: "Kırmızı trençkot", n: "Kemerli trençkot ve yün fötr şapka.", p: [
      { t: "sapka", ad: "Yün fötr şapka", f: 690, x: 50, y: 27, tek: 1 },
      { t: "trenc", ad: "Kemerli kırmızı trençkot", f: 2790, x: 58, y: 72 } ] },
  ];
  const URUN = [
    { id: "kusak", ad: "Kuşaklı keten elbise", f: 1290, rz: "Yeni", d: "%100 keten. Önden düğmeli, bele bağlanan kuşak, diz boyu.", r: [
      { ad: "Kiremit", k: "#c4583f", i: "u1", h: "u1b", bz: 1 }, { ad: "Ekru", k: "#e9e2d4", i: "u2", h: "u2d", bz: 1 }, { ad: "Hardal", k: "#d9a02a", i: "u3", h: "u3d", bz: 1 }] },
    { id: "takim", ad: "Yelekli yün takım", f: 2490, rz: "Yeni", d: "Yün karışımlı yelek ve midi etek. Astarlı, iki parça.", r: [
      { ad: "Kahve", k: "#5a4a3a", i: "u9", h: "l7" }, { ad: "Haki", k: "#4e5240", i: "u10", h: "l9" }] },
    { id: "denim", ad: "Kayık yaka denim elbise", f: 990, d: "Yumuşak yıkanmış denim, fırfırlı kayık yaka.", r: [{ ad: "Açık mavi", k: "#8fb0cf", i: "u4", h: "u4d", bz: 1 }] },
    { id: "bluz", ad: "Fitilli kısa kollu bluz", f: 490, d: "Simli fitilli örme, kısa boy.", r: [{ ad: "Lila", k: "#a48bc4", i: "u5", h: "u5d", bz: 1 }] },
    { id: "cizgi", ad: "Çizgili keten pantolon", f: 890, e: 1190, d: "Keten karışımlı, yüksek bel, geniş paça.", r: [{ ad: "Ekru", k: "#efebe3", i: "u6", h: "u6d", bz: 1 }] },
    { id: "poplin", ad: "Poplin gömlek", f: 790, d: "%100 pamuk poplin, bol kesim, düşük omuz.", r: [{ ad: "Beyaz", k: "#f4f3ef", i: "u8", h: "u8d" }] },
    { id: "jog", ad: "Örme jogger", f: 690, rz: "Çok satan", yok: ["XL"], d: "Pamuklu örme, lastikli bel ve paça.", r: [{ ad: "Gri melanj", k: "#b9b9bb", i: "u7", h: "u7d", bz: 1 }] },
    { id: "tulum", ad: "Yaprak desenli tulum", f: 1490, yok: ["XS"], d: "Akışkan viskon, V yaka, geniş paça.", r: [{ ad: "Siyah beyaz", k: "#8d9096", i: "u11", h: "u11d" }] },
  ];
  const HIKAYE = [
    { img: "l9", b: "Yeni sezon", op: "50% 30%", u: { ad: "Yelekli yün takım", f: 2490, x: 52, y: 45 } },
    { img: "l5", b: "Deri", op: "50% 30%", u: { ad: "Deri trençkot", f: 3490, x: 50, y: 60 } },
    { img: "l10", b: "Çanta", op: "60% 30%", u: { ad: "Kroko desenli mini çanta", f: 1490, x: 78, y: 46, tek: 1 } },
    { img: "l11", b: "Ofis", op: "55% 30%", u: { ad: "Gömlek yaka kuşaklı elbise", f: 1590, x: 55, y: 62 } },
    { img: "l14", b: "Denim", op: "50% 40%", u: { ad: "Yüksek bel skinny jean", f: 990, x: 55, y: 62 } },
    { img: "l6", b: "Keten", op: "50% 35%", u: { ad: "Bağcıklı bol pantolon", f: 990, x: 45, y: 66 } },
  ];

  // ---------- YARDIMCILAR ----------
  // küçük kart ve küçük resimlere f/k/ (640 px) varyantı: telefonda çözülen görsel belleği düşer
  const kk = (src) => src.replace(/^f\//, "f/k/");
  const GW = (n) => (/^u\d+d$/.test(n) ? 0 : n[0] === "l" ? 1200 : n[0] === "k" ? 900 : 1000);
  const ssA = (n) => (GW(n) ? `f/k/${n}.webp 640w, f/${n}.webp ${GW(n)}w` : "");
  const ss = (n, sz) => (GW(n) ? `src="f/${n}.webp" srcset="${ssA(n)}" sizes="${sz}"` : `src="f/${n}.webp"`);
  const IZ = "(max-width:820px) 50vw, (max-width:1000px) 33vw, 25vw";
  const imgAta = (img, n) => { if (GW(n)) { img.sizes = IZ; img.srcset = ssA(n); } else img.removeAttribute("srcset"); img.src = `f/${n}.webp`; };
  const th = (src, x, y) => `<i class="th" style="background-image:url(${src});background-position:${x}% ${y}%"></i>`;
  const bedenHTML = (secili, liste, yok = []) => liste.map((b) => `<button data-b="${b}" class="${b === secili ? "on" : ""}" ${yok.includes(b) ? "disabled" : ""}>${b}</button>`).join("");
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };

  // ---------- BAŞLIK, AÇILIŞ, HAREKET ----------
  const bas = $("#bas");
  const kpImgs = $$(".kp-img img");
  Promise.all(kpImgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; }))))
    .then(() => requestAnimationFrame(() => document.body.classList.add("yuklendi")));
  setTimeout(() => document.body.classList.add("yuklendi"), 1800);

  const atImg = $("#at-img"), atolye = $("#atolye");
  function kaydir() {
    const y = scrollY;
    bas.classList.toggle("golge", y > 8);
    if (azHareket) return;
    if (y < innerHeight * 1.2) $$(".kp-img").forEach((k) => (k.style.transform = `translateY(${Math.min(40, y * 0.1)}px)`));
    const r = atolye.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      atImg.style.transform = `translateY(${Math.max(-1, Math.min(1, p)) * -28}px)`;
    }
  }
  addEventListener("scroll", kaydir, { passive: true }); kaydir();

  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" }) : null;
  const gozle = (k = document) => $$("[data-r]", k).forEach((el) => (io && !azHareket ? io.observe(el) : el.classList.add("gor")));

  // arama, hesap, mobil menü
  const araSat = $("#ara-sat");
  const araAc = (ac) => { araSat.classList.toggle("on", ac); araSat.setAttribute("aria-hidden", String(!ac)); if (ac) setTimeout(() => $("#ara-girdi").focus({ preventScroll: true }), 200); };
  $("#ara-btn").onclick = () => araAc(!araSat.classList.contains("on"));
  $("#ara-kapat").onclick = () => araAc(false);
  const araSonuc = () => { araAc(false); bildir("Demo tasarım: arama sonuçları gösterilmiyor"); };
  $("#ara-form").addEventListener("submit", (e) => { e.preventDefault(); araSonuc(); });
  $("#ara-oneri").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { $("#ara-girdi").value = b.textContent; araSonuc(); } });
  const hesap = () => bildir("Demo tasarım: hesap sayfası gösterilmiyor");
  $("#hesap-btn").onclick = hesap;
  const menu = $("#mobil-menu");
  const menuAc = (ac) => { menu.classList.toggle("on", ac); menu.setAttribute("aria-hidden", String(!ac)); document.body.classList.toggle("menu-acik", ac); };
  $("#menu-btn").onclick = () => menuAc(true);
  $("#menu-kapat").onclick = () => menuAc(false);
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) menuAc(false); });
  $("#mm-ara").onclick = () => { menuAc(false); araAc(true); };
  $("#mm-hesap").onclick = () => { menuAc(false); hesap(); };
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); bildir("Teşekkürler, bültene kaydoldun"); });

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 1500;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key && s.beden === k.beden && s.f === k.f);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  const kucukGorsel = (s) => (s.pos ? th(kk(s.img), s.pos[0], s.pos[1]) : `<img class="${s.bz ? "bz" : ""}" src="${/d\.webp$/.test(s.img) ? s.img : kk(s.img)}" alt="" decoding="async">`);
  function sepetCiz() {
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    const ara = sepet.reduce((t, s) => t + s.liste * s.adet, 0);
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = ara - top;
    $("#sepet-say").textContent = adet; $("#ck-say").textContent = adet;
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya ${tl(kalan)} kaldı` : `Kargo ücretsiz`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k">${kucukGorsel(s)}<div>${s.ad}<small>${[s.not, s.beden].filter(Boolean).join(" · ")}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span><button class="sil" data-sil="${i}">Kaldır</button></div><span>${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos">Sepetin şu an boş.<br><button data-git>Yeni gelenlere göz at</button></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `<div class="sat"><span>Ara toplam</span><span>${tl(ara)}</span></div>${ind > 0 ? `<div class="sat ind"><span>Görünüm indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="sat t"><span>Toplam</span><span>${tl(top)}</span></div><button class="btn" id="odeme">Ödemeye geç</button><small>Vergiler dahil · Kapıda ödeme seçeneği</small>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const g = e.target.closest("[data-git]"); if (g) { sepetKapat(); $("#yeni").scrollIntoView({ behavior: azHareket ? "auto" : "smooth" }); return; }
    const sl = e.target.closest("[data-sil]"); if (sl) { sepet.splice(+sl.dataset.sil, 1); sepetCiz(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); menuAc(false); };
  sepetCiz();

  // ---------- YENİ GELENLER ----------
  const renkSec = {};
  $("#izgara").innerHTML = URUN.map((u, n) => {
    const r = u.r[0], bz = r.bz ? "bz" : "";
    const rozet = u.e ? `<span class="uk-rz ind">İndirim</span>` : u.rz ? `<span class="uk-rz">${u.rz}</span>` : "";
    return `<article class="uk" data-id="${u.id}" data-r style="transition-delay:${(n % 4) * 70}ms">
      <div class="uk-gorsel${r.h ? " ikili" : ""}">
        <img class="on-g ${bz}" ${ss(r.i, IZ)} alt="${u.ad}, ${r.ad}" loading="lazy" decoding="async">${r.h ? `<img class="arka ${bz}" ${ss(r.h, IZ)} alt="" loading="lazy" decoding="async">` : ""}
        ${rozet}
        <div class="hizli"><span>Hızlı ekle</span><div>${BEDEN.map((b) => `<button data-hb="${b}" ${(u.yok || []).includes(b) ? "disabled" : ""}>${b}</button>`).join("")}</div></div>
        <button class="uk-arti" data-arti aria-label="${u.ad} seçenekleri">+</button>
      </div>
      <div class="uk-bilgi"><span class="ad">${u.ad}</span><span class="fy ${u.e ? "ind" : ""}">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</span>
        ${u.r.length > 1 ? `<div class="renkler">${u.r.map((x, i) => `<button data-ri="${i}" class="${i ? "" : "on"}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}</div>` : ""}</div>
    </article>`;
  }).join("");
  function renkDegis(kart, i) {
    const u = URUN.find((x) => x.id === kart.dataset.id), r = u.r[i];
    if ((renkSec[u.id] || 0) === i) return;
    renkSec[u.id] = i;
    $$(".renkler button", kart).forEach((b, j) => b.classList.toggle("on", j === i));
    const img = $(".on-g", kart), arka = $(".arka", kart);
    img.classList.add("gecis");
    clearTimeout(kart._t);
    kart._t = setTimeout(() => {
      const bitti = () => img.classList.remove("gecis");
      img.onload = bitti; imgAta(img, r.i); img.alt = `${u.ad}, ${r.ad}`; img.classList.toggle("bz", !!r.bz);
      if (img.complete) bitti();
      if (arka) { if (r.h) { imgAta(arka, r.h); arka.classList.toggle("bz", !!r.bz); arka.style.display = ""; } else arka.style.display = "none"; }
    }, 220);
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN.find((x) => x.id === kart.dataset.id), ri = renkSec[u.id] || 0, r = u.r[ri];
    const rb = e.target.closest("[data-ri]"); if (rb) { renkDegis(kart, +rb.dataset.ri); return; }
    const hb = e.target.closest("[data-hb]");
    if (hb) { sepeteEkle({ key: u.id + ri, ad: u.ad, beden: hb.dataset.hb, f: u.f, liste: u.f, img: `f/${r.i}.webp`, bz: r.bz, not: r.ad }); bildir(`${u.ad} · ${hb.dataset.hb} sepete eklendi`); return; }
    penAc(u, ri);
  });
  $("#izgara").addEventListener("mouseover", (e) => { const rb = e.target.closest("[data-ri]"); if (rb) renkDegis(rb.closest(".uk"), +rb.dataset.ri); });

  // ---------- ÜRÜN PENCERESİ ----------
  const pen = $("#urun-pen");
  let penU = null, penR = 0, penB = null, penG = 0;
  const REHBER = [["XS", "80–84", "62–66", "88–92"], ["S", "84–88", "66–70", "92–96"], ["M", "88–92", "70–74", "96–100"], ["L", "92–98", "74–80", "100–106"], ["XL", "98–104", "80–86", "106–112"]];
  function penAc(u, ri) { penU = u; penR = ri; penB = null; penG = 0; penCiz(); document.body.classList.add("pen-acik"); pen.setAttribute("aria-hidden", "false"); pen.scrollTop = 0; }
  function penKapat() { document.body.classList.remove("pen-acik"); pen.setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, r = u.r[penR], g = [r.i, r.h].filter(Boolean), bz = r.bz ? "bz" : "";
    pen.innerHTML = `<div class="up-gorsel"><button class="up-x" data-kapat aria-label="Kapat">✕</button><img id="up-img" class="${bz}" src="f/${g[penG]}.webp" alt="${u.ad}, ${r.ad}">${g.length > 1 ? `<div class="up-kucuk">${g.map((x, i) => `<button data-g="${i}" class="${i === penG ? "on" : ""}" aria-label="Görsel ${i + 1}"><img class="${bz}" src="${GW(x) ? `f/k/${x}.webp` : `f/${x}.webp`}" alt=""></button>`).join("")}</div>` : ""}</div>
      <div class="up-bilgi">
        <button class="kapat-yazi" data-kapat>Kapat</button>
        <span class="up-etiket">${u.e ? "İndirim" : u.rz || ""}</span>
        <h3>${u.ad}</h3>
        <div class="fiyat ${u.e ? "ind" : ""}">${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}</div>
        <div class="up-sat"><span>Renk: <b>${r.ad}</b></span></div>
        <div class="renkler">${u.r.map((x, i) => `<button data-pr="${i}" class="${i === penR ? "on" : ""}" style="background:${x.k}" aria-label="${x.ad}" title="${x.ad}"></button>`).join("")}</div>
        <div class="up-sat"><span id="up-beden">Beden${penB ? `: <b>${penB}</b>` : ""}</span><button data-rehber>Beden rehberi</button></div>
        <div class="bedenler">${bedenHTML(penB, BEDEN, u.yok || [])}</div>
        <button class="btn" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        <p class="up-not">1.500 TL üzeri ücretsiz kargo · 14 gün ücretsiz iade</p>
        <details open><summary>Ürün detayı</summary><p>${u.d} Modelin boyu 1,74 m, üzerindeki beden S.</p></details>
        <details><summary>Kargo ve iade</summary><p>Siparişin 1 iş günü içinde kargoda. Teslimattan sonra 14 gün içinde ücretsiz iade.</p></details>
        <div class="rehber" id="rehber" aria-hidden="true">
          <button class="kapat-yazi" data-rgeri>Geri</button>
          <h4>Beden rehberi</h4><p>Ölçüler santimetredir.</p>
          <table><thead><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Basen</th></tr></thead><tbody>${REHBER.map((s) => `<tr>${s.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
          <p class="rh-not">Modelimiz 1,74 m boyunda ve S beden giyiyor. İki beden arasında kalırsan büyük olanı seç.</p>
        </div>
      </div>`;
  }
  const rehberAc = (ac) => { const r = $("#rehber"); if (!r) return; r.classList.toggle("on", ac); r.setAttribute("aria-hidden", String(!ac)); if (ac && mobil()) pen.scrollTo({ top: $(".up-bilgi", pen).offsetTop, behavior: "smooth" }); };
  pen.addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    if (e.target.closest("[data-rehber]")) return rehberAc(true);
    if (e.target.closest("[data-rgeri]")) return rehberAc(false);
    const pr = e.target.closest("[data-pr]"); if (pr) { penR = +pr.dataset.pr; penG = 0; penCiz(); return; }
    const gb = e.target.closest("[data-g]"); if (gb) { penG = +gb.dataset.g; const r = penU.r[penR]; $("#up-img").src = `f/${[r.i, r.h][penG]}.webp`; $$(".up-kucuk button", pen).forEach((x, i) => x.classList.toggle("on", i === penG)); return; }
    const b = e.target.closest(".bedenler button"); if (b) { penB = b.dataset.b; $$(".up-bilgi .bedenler button", pen).forEach((x) => x.classList.toggle("on", x === b)); $("#up-beden").innerHTML = `Beden: <b>${penB}</b>`; return; }
    if (e.target.closest("[data-pekle]")) {
      if (!penB) { bildir("Önce beden seç"); return; }
      const r = penU.r[penR];
      sepeteEkle({ key: penU.id + penR, ad: penU.ad, beden: penB, f: penU.f, liste: penU.f, img: `f/${r.i}.webp`, bz: r.bz, not: r.ad });
      penKapat(); setTimeout(sepetAc, 250);
    }
  });
  pen.addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g || e.target.closest(".up-kucuk") || mobil()) return;
    const r = g.getBoundingClientRect(), im = $("#up-img");
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.6)";
  });
  pen.addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("#up-img").style.transform = ""; });

  // ---------- GÖRÜNÜMLER ----------
  const sahne = $("#sahne"), kart = $("#pd-kart");
  let aktif = 0, kartJ = -1;
  const secim = {};
  const anahtar = (l, p) => `${l.m}-${p.t}`;
  const liste = (p) => (p.tek ? TEK : p.no ? NUMARA : BEDEN);
  LOOK.forEach((l) => l.p.forEach((p) => { if (p.tek) secim[anahtar(l, p)] = TEK[0]; }));
  $("#pd-serit").innerHTML = LOOK.map((l, i) => `<button data-i="${i}" aria-label="Görünüm ${i + 1}: ${l.ad}"><img src="f/k/${l.m}.webp" alt="" loading="lazy" decoding="async"></button>`).join("");
  function lookGoster(i, yon = 0) {
    aktif = (i + LOOK.length) % LOOK.length;
    kartKapat();
    const l = LOOK[aktif];
    const k = document.createElement("div");
    k.className = "pd-katman" + (yon && !azHareket ? (yon > 0 ? " gir-ileri" : " gir-geri") : "");
    k.innerHTML = `<img src="f/${l.m}.webp" alt="${l.ad}" draggable="false">` + l.p.map((p, j) => `<button class="nokta" data-j="${j}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.ad}, ${tl(p.f)}"></button>`).join("");
    const eski = $$(".pd-katman", sahne);
    sahne.insertBefore(k, kart);
    const temizle = () => eski.forEach((x) => x.remove());
    if (yon && !azHareket) {
      const img = $("img", k);
      const basla = () => requestAnimationFrame(() => requestAnimationFrame(() => { k.classList.remove("gir-ileri", "gir-geri"); k.classList.add("hazir"); }));
      img.complete ? basla() : (img.onload = img.onerror = basla);
      k.addEventListener("transitionend", (e) => { if (e.target === k) temizle(); });
      setTimeout(temizle, 2200);
    } else { k.classList.add("hazir"); temizle(); }
    bilgiCiz();
    $("#pd-sayac").textContent = `${aktif + 1} / ${LOOK.length}`;
    $$("#pd-serit button").forEach((b, j) => b.classList.toggle("on", j === aktif));
    const on = $(`#pd-serit button[data-i="${aktif}"]`), serit = $("#pd-serit");
    if (on && mobil()) serit.scrollTo({ left: on.offsetLeft - serit.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
  }
  function bilgiCiz() {
    const l = LOOK[aktif], top = l.p.reduce((t, p) => t + p.f, 0);
    $("#pd-bilgi").innerHTML = `<span class="pd-no">Kış 26</span><h3>${l.ad}</h3><p class="pd-not">${l.n}</p>
      <ul class="pd-parca">${l.p.map((p, j) => {
        const s = secim[anahtar(l, p)] || "";
        const opt = (p.tek ? "" : `<option value="" ${s ? "" : "selected"} disabled>Beden</option>`) + liste(p).map((b) => `<option value="${b}" ${b === s ? "selected" : ""}>${b}</option>`).join("");
        return `<li data-j="${j}">${th(`f/${l.m}.webp`, p.x, p.y).replace('class="th"', `class="th" data-odak="${j}"`)}<span class="ad" data-odak="${j}">${p.ad}<small>${tl(p.f)}</small></span><select data-j="${j}" aria-label="${p.ad} beden">${opt}</select></li>`;
      }).join("")}</ul>
      <div class="pd-toplam"><span>Görünümün tamamı</span><span><s>${tl(top)}</s>${tl(top * 0.9)}<em>−%10</em></span></div>
      <button class="btn" id="hepsi">Görünümü sepete ekle</button>
      <p class="pd-ek">Parçalar tek tek de alınabilir, %10 indirim görünümün tamamında geçerli.</p>`;
  }
  function isik(j) {
    const kat = $$(".pd-katman", sahne).pop();
    if (kat) $$(".nokta", kat).forEach((n) => n.classList.toggle("on", +n.dataset.j === j));
    $$("#pd-bilgi li").forEach((li) => li.classList.toggle("on", +li.dataset.j === j));
  }
  function kartAc(j, kaydir = true) {
    const l = LOOK[aktif], p = l.p[j], key = anahtar(l, p);
    kartJ = j;
    kart.innerHTML = `<div class="pk-ust">${th(`f/${l.m}.webp`, p.x, p.y)}<div><b>${p.ad}</b><small>${tl(p.f)}</small></div><button class="pk-x" data-kx aria-label="Kapat">✕</button></div><div class="bedenler">${bedenHTML(secim[key], liste(p))}</div><button class="btn" data-kekle="${j}">Sepete ekle</button>`;
    if (!mobil()) {
      const W = sahne.clientWidth, H = sahne.clientHeight, w = kart.offsetWidth || 220, h = kart.offsetHeight || 170;
      const px = (p.x / 100) * W, py = (p.y / 100) * H, ara = 22;
      let left, top;
      if (W - px - ara >= w + 12) { left = px + ara; top = py - 36; }
      else if (px - ara >= w + 12) { left = px - ara - w; top = py - 36; }
      else { left = px - w / 2; top = py + h + ara + 12 <= H ? py + ara : py - ara - h; }
      left = Math.max(12, Math.min(W - w - 12, left));
      top = Math.max(12, Math.min(H - h - 12, top));
      kart.style.left = left + "px"; kart.style.top = top + "px";
    } else { kart.style.left = kart.style.top = ""; }
    kart.classList.add("on"); kart.setAttribute("aria-hidden", "false");
    isik(j);
    // telefonda kart sahnenin altına sabit: sahne ekrandan uzunsa kart görünmüyordu, görünür alana kaydır
    const r = kart.getBoundingClientRect(), ust = $("#bas").offsetHeight + 8;
    let d = r.bottom > innerHeight - 8 ? r.bottom - innerHeight + 8 : 0;
    if (r.top - d < ust) d = r.top - ust;
    if (kaydir && Math.abs(d) > 2) scrollBy({ top: d, behavior: azHareket ? "auto" : "smooth" });
  }
  function kartKapat() { kartJ = -1; kart.classList.remove("on"); kart.setAttribute("aria-hidden", "true"); isik(-1); }
  const parcaEkle = (j, indirim) => {
    const l = LOOK[aktif], p = l.p[j], key = anahtar(l, p);
    sepeteEkle({ key, ad: p.ad, beden: secim[key], f: indirim ? p.f * 0.9 : p.f, liste: p.f, img: `f/${l.m}.webp`, pos: [p.x, p.y], not: indirim ? "Görünüm %10" : "" });
  };
  kart.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.closest("[data-kx]")) return kartKapat();
    const l = LOOK[aktif];
    const b = e.target.closest(".bedenler button");
    if (b) {
      const p = l.p[kartJ]; secim[anahtar(l, p)] = b.dataset.b;
      $$(".bedenler button", kart).forEach((x) => x.classList.toggle("on", x === b));
      const sel = $(`#pd-bilgi select[data-j="${kartJ}"]`); if (sel) { sel.value = b.dataset.b; sel.closest("li").classList.remove("hata"); }
      return;
    }
    const ek = e.target.closest("[data-kekle]");
    if (ek) {
      const j = +ek.dataset.kekle, p = l.p[j];
      if (!secim[anahtar(l, p)]) { bildir("Önce beden seç"); return; }
      parcaEkle(j, false); bildir(`${p.ad} sepete eklendi`); kartKapat();
    }
  });
  kart.addEventListener("pointerdown", (e) => e.stopPropagation());
  $("#pd-bilgi").addEventListener("change", (e) => {
    const sel = e.target.closest("select"); if (!sel) return;
    const l = LOOK[aktif], j = +sel.dataset.j; secim[anahtar(l, l.p[j])] = sel.value;
    sel.closest("li").classList.remove("hata");
    if (kartJ === j) $$(".bedenler button", kart).forEach((x) => x.classList.toggle("on", x.dataset.b === sel.value));
  });
  $("#pd-bilgi").addEventListener("click", (e) => {
    const o = e.target.closest("[data-odak]"); if (o) { kartAc(+o.dataset.odak); return; }
    if (e.target.id !== "hepsi") return;
    const l = LOOK[aktif], eksik = l.p.map((p, j) => (secim[anahtar(l, p)] ? -1 : j)).filter((j) => j >= 0);
    $$("#pd-bilgi li").forEach((li) => li.classList.toggle("hata", eksik.includes(+li.dataset.j)));
    if (eksik.length) { bildir(eksik.length === l.p.length ? "Her parça için beden seç" : "Kalan parçalar için beden seç"); return; }
    l.p.forEach((p, j) => parcaEkle(j, true));
    bildir("Görünüm %10 indirimle sepete eklendi");
    setTimeout(sepetAc, 350);
  });
  $("#pd-bilgi").addEventListener("mouseover", (e) => { if (kartJ >= 0) return; const li = e.target.closest("li"); isik(li ? +li.dataset.j : -1); });
  $("#pd-bilgi").addEventListener("mouseleave", () => { if (kartJ < 0) isik(-1); });
  $("#geri").onclick = () => lookGoster(aktif - 1, -1);
  $("#ileri").onclick = () => lookGoster(aktif + 1, 1);
  $("#pd-serit").onclick = (e) => { const b = e.target.closest("button"); if (b && +b.dataset.i !== aktif) lookGoster(+b.dataset.i, +b.dataset.i > aktif ? 1 : -1); };
  // dokunma / sürükleme
  let x0 = null, y0 = 0, dx = 0;
  sahne.addEventListener("pointerdown", (e) => { if (e.target.closest(".nokta")) return; x0 = e.clientX; y0 = e.clientY; dx = 0; sahne.classList.add("surukle"); });
  addEventListener("pointermove", (e) => { if (x0 !== null) dx = e.clientX - x0; });
  addEventListener("pointerup", (e) => {
    if (x0 === null) return; sahne.classList.remove("surukle"); x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - y0)) { lookGoster(aktif - Math.sign(dx), -Math.sign(dx)); return; }
    if (Math.abs(dx) < 6 && kartJ >= 0 && !e.target.closest(".nokta")) kartKapat();
  });
  sahne.addEventListener("click", (e) => { const n = e.target.closest(".nokta"); if (n) { const j = +n.dataset.j; kartJ === j ? kartKapat() : kartAc(j); } });
  sahne.addEventListener("mouseover", (e) => { if (kartJ >= 0) return; const n = e.target.closest(".nokta"); isik(n ? +n.dataset.j : -1); });
  addEventListener("resize", () => { if (kartJ >= 0) kartAc(kartJ, false); });
  lookGoster(0);

  // ---------- HİKÂYELER ----------
  const SURE = 6000;
  const izle = $("#izle");
  let hi = 0, hT = 0, hBas = 0, hDur = false, hAcik = false, sheetAcik = false, raf = 0;
  $("#hk-ray").innerHTML = HIKAYE.map((h, i) => `<button class="hk-kart" data-h="${i}" data-r style="transition-delay:${i * 60}ms" aria-label="Hikâye: ${h.b}"><img ${ss(h.img, "(max-width:820px) 46vw, 240px")} alt="" loading="lazy" decoding="async" style="object-position:${h.op}"><span class="hk-k-ust"><i><span style="background-image:url(f/k/${h.img}.webp)"></span></i>${h.b}</span><span class="hk-k-alt">${h.u.ad}<small>${tl(h.u.f)}</small></span></button>`).join("");
  $("#hk-bar").innerHTML = HIKAYE.map(() => `<i><b></b></i>`).join("");
  const calisiyor = () => hAcik && !hDur && !sheetAcik;
  function durum(fn) { const once = calisiyor(), now = performance.now(); fn(); const sonra = calisiyor(); if (once && !sonra) hT += now - hBas; if (!once && sonra) hBas = now; }
  function hikaye(i) {
    if (i >= HIKAYE.length) return izleKapat();
    hi = Math.max(0, i); hT = 0; hBas = performance.now();
    const h = HIKAYE[hi];
    $("#hk-medya").innerHTML = `<img src="f/${h.img}.webp" alt="${h.b}" style="object-position:${h.op}">`;
    $("#hk-baslik").textContent = h.b;
    $("#hk-urun").innerHTML = `${th(`f/${h.img}.webp`, h.u.x, h.u.y)}<div>${h.u.ad}<small>${tl(h.u.f)}</small></div><button id="hk-ekle">Sepete ekle</button>`;
    sheetAcik = false; $("#hk-sheet").classList.remove("on");
    $$("#hk-bar b").forEach((b, j) => (b.style.width = j < hi ? "100%" : "0"));
    const kartEl = $(`.hk-kart[data-h="${hi}"]`); if (kartEl) kartEl.classList.add("izlendi");
  }
  function dongu(t) {
    if (!hAcik) return;
    if (calisiyor()) {
      const g = hT + (t - hBas);
      const bar = $$("#hk-bar b")[hi]; if (bar) bar.style.width = Math.min(100, (g / SURE) * 100) + "%";
      if (g >= SURE) hikaye(hi + 1);
    }
    raf = requestAnimationFrame(dongu);
  }
  function izleAc(i) { hAcik = true; hDur = false; $("#hk-dur").textContent = "Durdur"; izle.classList.add("on"); izle.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; hikaye(i); cancelAnimationFrame(raf); raf = requestAnimationFrame(dongu); }
  function izleKapat() { hAcik = false; izle.classList.remove("on"); izle.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; cancelAnimationFrame(raf); }
  const duraklat = (d) => durum(() => { hDur = d; $("#hk-dur").textContent = d ? "Oynat" : "Durdur"; });
  function sheetAc() {
    const h = HIKAYE[hi], ls = h.u.tek ? TEK : BEDEN;
    $("#hk-sheet").innerHTML = `<div class="hs-ust"><span>${h.u.ad}<small>${tl(h.u.f)}</small></span><button class="kapat-yazi" id="sheet-kapat">Kapat</button></div><div class="bedenler">${bedenHTML(h.u.tek ? TEK[0] : null, ls)}</div><button class="btn" id="sheet-ekle">Sepete ekle</button>`;
    durum(() => { sheetAcik = true; });
    $("#hk-sheet").classList.add("on");
  }
  const sheetKapat = () => { durum(() => { sheetAcik = false; }); $("#hk-sheet").classList.remove("on"); };
  $("#hk-ray").addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (b) izleAc(+b.dataset.h); });
  izle.addEventListener("click", (e) => {
    if (e.target === izle) return izleKapat();
    if (e.target.closest("#hk-x")) return izleKapat();
    if (e.target.closest("#hk-ekle")) return sheetAc();
    if (e.target.closest("#sheet-kapat")) return sheetKapat();
    const b = e.target.closest("#hk-sheet .bedenler button"); if (b) { $$("#hk-sheet .bedenler button").forEach((x) => x.classList.toggle("on", x === b)); return; }
    if (e.target.closest("#sheet-ekle")) {
      const s = $("#hk-sheet .bedenler .on"); if (!s) { bildir("Önce beden seç"); return; }
      const h = HIKAYE[hi];
      sepeteEkle({ key: "hk" + hi, ad: h.u.ad, beden: s.dataset.b, f: h.u.f, liste: h.u.f, img: `f/${h.img}.webp`, pos: [h.u.x, h.u.y], not: "Hikâyeden" });
      sheetKapat(); const t = $("#hk-toast"); t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1600); return;
    }
    if (e.target.closest("#hk-dur")) return duraklat(!hDur);
    if (e.target.closest("#hk-sol") || e.target.closest("#iz-geri")) return hikaye(hi - 1);
    if (e.target.closest("#hk-sag") || e.target.closest("#iz-ileri")) return hikaye(hi + 1);
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden && hAcik && !hDur) duraklat(true); });

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (hAcik) {
      if (e.key === "Escape") izleKapat();
      if (e.key === "ArrowRight") hikaye(hi + 1);
      if (e.key === "ArrowLeft") hikaye(hi - 1);
      return;
    }
    if (e.key === "Escape") {
      if (kartJ >= 0) return kartKapat();
      const r = $("#rehber");
      if (document.body.classList.contains("pen-acik")) return r && r.classList.contains("on") ? rehberAc(false) : penKapat();
      if (document.body.classList.contains("sepet-acik")) return sepetKapat();
      if (menu.classList.contains("on")) return menuAc(false);
      if (araSat.classList.contains("on")) return araAc(false);
      return;
    }
    if (document.body.classList.contains("pen-acik") || document.body.classList.contains("sepet-acik") || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const r = $("#podyum").getBoundingClientRect(); if (r.bottom < 120 || r.top > innerHeight - 120) return;
    if (e.key === "ArrowRight") lookGoster(aktif + 1, 1);
    if (e.key === "ArrowLeft") lookGoster(aktif - 1, -1);
  });

  gozle();
})();
