(() => {
  "use strict";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const sinir = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const govde = document.body.classList;
  // Küçük görünen görseller için hafif kopyalar (f/kk 320px, f/k 640px); büyük kullanımlar f/ aslını alır
  const fotoK = (id) => `f/kk/${id}.webp`;
  const GEN = { p13k: 580, p1k: 340, p1p: 360, p4k: 800 }; // aslı 1000px'ten dar olanlar: yalnız gerçekten var olan kopyalar listelenir
  const SS = (id, sizes) => { const w = GEN[id] || 1000; return `src="f/${id}.webp" srcset="f/kk/${id}.webp 320w, ${w > 640 ? `f/k/${id}.webp 640w, ` : ""}f/${id}.webp ${w}w" sizes="${sizes}"`; };
  const KART_S = "(max-width:820px) 48vw, 25vw";
  const fareVar = matchMedia("(hover: hover)").matches; // dokunmatikte üzerine gelme görseli hiç görünmez, yüklenmez

  const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const parlaklik = (h) => { const [r, g, b] = hex2rgb(h); return (0.3 * r + 0.59 * g + 0.11 * b) / 255; };

  // ---------- VERİ ----------
  const RUJ_F = 449;
  const RUJ = [
    { k: "R01", ad: "Kiraz Likörü", r: "#8E1230", not: "Şaraba çalan derin kiraz. Tek katta yoğun." },
    { k: "R02", ad: "Opera Kırmızısı", r: "#C4142F", not: "Mavi alt tonlu klasik kırmızı." },
    { k: "R03", ad: "Mercan", r: "#DA4A3A", not: "Turuncuya kayan canlı mercan. Bronz tende çok iyi durur." },
    { k: "R04", ad: "Çıplak Gül", r: "#BE7268", not: "Gül kurusu nude. Her gün, her ten için." },
    { k: "R05", ad: "Karamel", r: "#A8634E", not: "Sıcak kahve nude. Altın aydınlatıcıyla iyi gider." },
    { k: "R06", ad: "Fuşya", r: "#CF2A72", not: "Canlı pembe. Tek başına bir look." },
    { k: "R07", ad: "Erik", r: "#5E1A34", not: "Koyu mürdüm. Gece için." },
    { k: "R08", ad: "Şampanya Pembe", r: "#DE8C98", not: "Yumuşak pembe. Parlak bitişte en güzel hâli." },
  ];
  const BITIS = {
    mat: { ad: "Mat", k: 0.94, c: 0.85, bl: 0.8, p: 0 },
    saten: { ad: "Saten", k: 1, c: 0.95, bl: 0, p: 0.18 },
    parlak: { ad: "Parlak", k: 1, c: 1.1, bl: 0, p: 0.5 },
  };
  const G0 = 0.146; // p9 dudak bölgesinin ortalama gri parlaklığı
  // p9.webp (1000×1250) üzerinde çizilen dudak yolları: dar = parlaklık katmanı, geniş = renk katmanı
  const DUDAK_DAR = "M-10 -10 L230 -10 L296 12 L376 36 L444 62 L498 86 L552 110 L610 150 L664 200 L720 248 L770 296 L812 342 L840 388 L860 428 L842 436 L805 416 L762 458 L724 466 L694 446 L652 414 L560 398 L500 390 L470 398 L380 392 L300 372 L200 355 L100 347 L-10 345Z M-10 788 L60 773 L150 759 L300 731 L462 698 L560 675 L666 649 L770 615 L838 580 L870 567 L890 570 L898 584 L886 644 L872 670 L806 754 L730 898 L616 1000 L574 1018 L524 1070 L488 1084 L430 1122 L370 1124 L326 1152 L314 1182 L234 1222 L174 1262 L-10 1262Z";
  const DUDAK_GENIS = "M-10 -10 L240 -10 L300 8 L380 30 L450 56 L510 82 L570 108 L628 150 L686 203 L745 252 L797 300 L845 350 L876 398 L902 440 L870 452 L808 428 L762 466 L720 478 L688 454 L650 420 L560 402 L500 394 L470 402 L380 395 L300 375 L200 358 L100 350 L-10 348Z M-10 786 L60 771 L150 757 L300 729 L462 696 L560 673 L666 647 L770 612 L838 576 L880 560 L925 562 L946 590 L928 642 L895 686 L862 728 L824 778 L782 848 L742 912 L692 970 L640 1020 L590 1050 L545 1088 L497 1104 L445 1136 L377 1140 L334 1164 L320 1194 L244 1234 L184 1262 L-10 1262Z";

  const URUN = [
    { id: "ipek", ad: "İpek Ruj", k: "dudak", tur: "Dudak · Ruj", f: RUJ_F, img: "p3", h: "m7", et: "Çok satan", ton: RUJ.map((r) => [r.ad, r.r]), d: "Tek katta yoğun renk veren, kurutmayan ruj. Mat, saten ve parlak bitişte 8 ton; 16 saate kadar kalıcı." },
    { id: "cam", ad: "Cam Parlatıcı", k: "dudak", tur: "Dudak · Parlatıcı", f: 349, img: "p6", h: "m6", et: "Yeni", ton: [["Şeffaf", "#E9C9C3"], ["Gül", "#D07A86"], ["Fuşya", "#CF2A72"], ["Kiraz", "#A3192F"]], d: "Yapışmayan, cam gibi parlak bir bitiş. Hyalüronik asit dudakları dolgun ve nemli gösterir." },
    { id: "saten", ad: "Saten Ruj", k: "dudak", tur: "Dudak · Ruj", f: 429, img: "p4k", h: "m10", ton: [["Gül Kurusu", "#B9756B"], ["Karamel", "#A8634E"], ["Erik", "#5E1A34"], ["Şampanya Pembe", "#DE8C98"]], d: "Hafif saten parlaklık ve gün boyu nem. Her gün için yumuşak, ten tonlarına yakın renkler." },
    { id: "pastel", ad: "Pastel Ruj", k: "dudak", tur: "Dudak · Ruj", f: 399, e: 469, img: "p11", h: "p5", ton: [["Pudra Pembe", "#F0A7B8"], ["Mercan", "#EE6F6A"], ["Neon Mercan", "#F7584A"]], d: "Kremsi doku, yarı mat bitiş. Açık ve canlı bahar tonları." },
    { id: "simli", ad: "Simli Parlatıcı", k: "dudak", tur: "Dudak · Parlatıcı", f: 379, img: "p16", h: "m5", ton: [["Altın", "#D9A46A"], ["Gül", "#D98C8C"], ["Şampanya", "#E8C3A4"]], d: "İnce altın ve gül pigmentli jel parlatıcı. Tek başına ya da rujun üzerine sür." },
    { id: "palet", ad: "Gece Yarısı Far Paleti", k: "goz", tur: "Göz · 35 renk", f: 899, img: "p15", h: "m1", et: "Yeni", ton: [["Gece", "#3A2340"], ["Gün batımı", "#D9603B"], ["Pastel", "#9FC9E6"]], d: "Mat, saten ve metalik 35 renk. Yüksek pigment, kolay dağılan doku." },
    { id: "nude", ad: "Nude Far Paleti", k: "goz", tur: "Göz · 12 renk", f: 649, img: "p13k", h: "m4", ton: [["Sıcak", "#B88A5A"], ["Soğuk", "#8E7A80"]], d: "Günlük kullanım için 12 nude ve bronz ton. Mat ve ışıltılı dokular bir arada." },
    { id: "liner", ad: "Likit Eyeliner", k: "goz", tur: "Göz · Eyeliner", f: 329, img: "p12", h: "m8", ton: [["Siyah", "#141014"], ["Kahve", "#4A2E22"], ["Kobalt", "#2A4FB0"]], d: "Keçe uçlu, suya dayanıklı likit eyeliner. İnce bir çizgiden keskin bir kanada kadar." },
    { id: "allik", ad: "Krem Allık", k: "ten", tur: "Ten · Allık", f: 459, img: "p1k", h: "m11", ton: [["Şeftali", "#E8977A"], ["Gül", "#D9788A"], ["Bronz", "#B0704A"]], d: "Cilde eriyen krem allık. Yanaklara doğal, sağlıklı bir renk verir." },
    { id: "bronz", ad: "Bronzlaştırıcı Pudra", k: "ten", tur: "Ten · Pudra", f: 489, img: "p1p", h: "p1", ton: [["Açık", "#C99470"], ["Orta", "#A8714C"], ["Koyu", "#7A4B2E"]], d: "İpeksi bronzlaştırıcı pudra. Yüzün hatlarını yumuşakça belirginleştirir." },
    { id: "set3", ad: "İpek Ruj Seti · 3'lü", k: "set", tur: "Set · Hediye kutusunda", f: 1090, e: 1290, img: "p10", h: "p2", ton: [["Gece seti", "#6E2A2E"], ["Nude seti", "#B88378"]], d: "Üç tamamlayıcı İpek Ruj tonu, altın kapsüllerde ve hediye kutusunda." },
    { id: "firca", ad: "Fırça Seti · 8 parça", k: "set", tur: "Set · Aksesuar", f: 749, img: "p14", h: "m2", ton: [["Siyah", "#1A1416"], ["Gül altın", "#C99A86"]], d: "Ten, göz ve dudak için 8 profesyonel fırça. Sentetik vegan kıllar, saklama kılıfıyla." },
  ];
  const URUN_ID = Object.fromEntries(URUN.map((u) => [u.id, u]));
  const KUL = {
    dudak: "Dudak kalemiyle sınırı belirle, ortadan dışa doğru uygula. Daha yoğun renk için ikinci kat sür.",
    goz: "Far bazından sonra göz kapağına fırçayla uygula, geçişleri temiz bir fırçayla yumuşat.",
    ten: "Elmacık kemiklerine ve yüzün dış hatlarına fırçayla ya da parmak uçlarıyla dağıt.",
    set: "Ürünleri ayrı ayrı ya da birlikte kullan. Fırçaları ılık su ve hafif şampuanla yıka, yatay kurut.",
  };
  const ICERIK = {
    dudak: "Vegan formül. Jojoba yağı, shea yağı ve E vitamini içerir. Paraben ve parfüm içermez.",
    goz: "Vegan formül, yüksek pigment. Talk ve paraben içermez; göz çevresinde test edilmiştir.",
    ten: "Vegan formül. Skualan ve niasinamid içerir, gözenek tıkamaz.",
    set: "Ürün ayrıntıları kutudaki kartta yer alır. Fırçalarda sentetik vegan kıl kullanılır.",
  };
  const LOOK = [
    { m: "m3", ad: "Altın Toz", alt: "Turkuaz simli göz, kadife kırmızı dudak.", op: "50% 35%", u: [["palet", 0], ["ipek", 1], ["bronz", 2]] },
    { m: "m6", ad: "Neon Pop", alt: "Gün batımı tonlarında göz, fuşya parlak dudak.", op: "50% 40%", u: [["palet", 1], ["cam", 2], ["liner", 2]] },
    { m: "m7", ad: "Klasik Kırmızı", alt: "Kanatlı eyeliner, kiraz kırmızısı dudak.", op: "50% 40%", u: [["liner", 0], ["ipek", 0], ["nude", 0]] },
    { m: "m9", ad: "Pembe Duman", alt: "Fuşya dumanlı göz, gül nude dudak.", op: "60% 50%", u: [["palet", 1], ["saten", 0], ["allik", 1]] },
    { m: "m1", ad: "Mor Işık", alt: "Mor ve elektrik mavisi far, karamel nude dudak.", op: "50% 35%", u: [["palet", 0], ["saten", 1], ["bronz", 1]] },
    { m: "m2", ad: "Suluboya", alt: "Pastel geçişli göz, yumuşak kahve dudak.", op: "50% 40%", u: [["palet", 2], ["saten", 1], ["firca", 0]] },
  ];
  const LOOK_IND = 0.1;

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2600); };
  const kilitGuncelle = () => govde.toggle("kilit", govde.contains("pen-acik") || govde.contains("sepet-acik"));

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ liste: k.f, ...k, adet: 1 });
    sepetCiz();
  }
  function sepetCiz() {
    const adet = sepet.reduce((t, s) => t + s.adet, 0);
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const liste = sepet.reduce((t, s) => t + s.liste * s.adet, 0);
    $("#sepet-say").textContent = adet;
    $("#ck-say").textContent = adet ? `(${adet})` : "";
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan > 0 ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı.` : `<b>Kargo ücretsiz.</b> Siparişin ücretsiz gönderilecek.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><div class="r">${s.img ? `<img src="${s.img}" alt="">` : `<i class="sw" style="background:${s.sw}"></i>`}</div><div><b>${s.ad}</b><small>${s.not}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><span>${tl(s.f * s.adet)}</span></div>`).join("")
      : `<div class="ck-bos"><b>Sepetin boş.</b>Çok satanlara göz at ya da bir ruj tonu dene.<br><a class="alt-cizgi" href="#urunler" data-sepet-kapat>Alışverişe başla</a></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `<div class="s"><span>Ara toplam</span><span>${tl(liste)}</span></div>${liste - top > 0.5 ? `<div class="s ind"><span>Look indirimi</span><span>−${tl(liste - top)}</span></div>` : ""}<div class="s t"><span>Toplam</span><span>${tl(top)}</span></div><p>${kalan > 0 ? "Kargo ücreti ödeme adımında hesaplanır." : "Kargo ücretsiz."}</p><button class="btn tam" data-odeme>Ödemeye geç</button>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    if (e.target.closest("[data-sepet-kapat]")) { sepetKapat(); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d;
    if (s.adet < 1) sepet.splice(+b.dataset.a, 1);
    sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.closest("[data-odeme]")) bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor."); });
  function sepetAc() { menuKapat(); govde.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); kilitGuncelle(); setTimeout(() => $("#ck-kapat").focus({ preventScroll: true }), 50); }
  function sepetKapat() { govde.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); kilitGuncelle(); }
  $("#sepet-btn").addEventListener("click", sepetAc);
  $("#ck-kapat").addEventListener("click", sepetKapat);
  $("#perde").addEventListener("click", () => { sepetKapat(); penKapat(); });
  sepetCiz();

  // ---------- MENÜ ----------
  const menuBtn = $("#menu-btn");
  function menuKapat() { govde.remove("menu-acik"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", (e) => { e.stopPropagation(); const a = !govde.contains("menu-acik"); govde.toggle("menu-acik", a); menuBtn.setAttribute("aria-expanded", String(a)); });
  document.addEventListener("click", (e) => { if (govde.contains("menu-acik") && !e.target.closest("#bas")) menuKapat(); });

  // ---------- FİLTRE ve bağlantılar ----------
  function filtrele(k) {
    $$("#filtre button").forEach((b) => b.classList.toggle("on", b.dataset.k === k));
    $$("#izgara .uk").forEach((kart) => { kart.classList.toggle("gizli", k !== "hepsi" && kart.dataset.k !== k); kart.classList.add("gor"); });
  }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) filtrele(b.dataset.k); });
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filtre]");
    if (f) { filtrele(f.dataset.filtre); menuKapat(); return; }
    const d = e.target.closest("[data-demo]");
    if (d) { e.preventDefault(); bildir("Demo: bu sayfa tasarımda yer almıyor."); return; }
    if (e.target.closest(".menu a")) menuKapat();
  });

  // ---------- ÜRÜN IZGARASI ----------
  const uSec = {};
  const fiyatHTML = (u) => `${tl(u.f)}${u.e ? `<s>${tl(u.e)}</s>` : ""}`;
  const noktaHTML = (u) => {
    const gorunen = u.ton.slice(0, 6);
    return gorunen.map((x, j) => `<button data-t="${j}" class="${j ? "" : "on"}" style="background:${x[1]}" aria-label="${x[0]}" title="${x[0]}"></button>`).join("") + (u.ton.length > 6 ? `<span class="fazla">+${u.ton.length - 6}</span>` : "");
  };
  $("#izgara").innerHTML = URUN.map((u) => `<article class="uk" data-id="${u.id}" data-k="${u.k}">
      <div class="uk-g"><img class="on-g" ${SS(u.img, KART_S)} alt="${u.ad}" loading="lazy" decoding="async">${u.h ? `<img class="arka" ${fareVar ? SS(u.h, KART_S) : `data-ss="${u.h}"`} alt="" loading="lazy" decoding="async">` : ""}
        ${u.et ? `<span class="etiket">${u.et}</span>` : ""}
        <button class="hizli" data-hizli aria-label="${u.ad} sepete ekle"><span class="yazi">Hızlı ekle</span><span class="arti">+</span></button></div>
      <div class="uk-b"><span class="uk-ad">${u.ad}</span><span class="uk-fiyat${u.e ? " ind" : ""}">${fiyatHTML(u)}</span><span class="uk-ton">${u.ton[0][0]}</span><div class="noktalar">${noktaHTML(u)}</div></div>
    </article>`).join("");
  function tonSec(kart, j) {
    const u = URUN_ID[kart.dataset.id];
    uSec[u.id] = j;
    $$(".noktalar button", kart).forEach((b, i) => b.classList.toggle("on", i === j));
    $(".uk-ton", kart).textContent = u.ton[j][0];
  }
  $("#izgara").addEventListener("click", (e) => {
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = URUN_ID[kart.dataset.id];
    const nb = e.target.closest("[data-t]"); if (nb) { tonSec(kart, +nb.dataset.t); return; }
    const hz = e.target.closest("[data-hizli]");
    if (hz) {
      const j = uSec[u.id] || 0;
      sepeteEkle({ key: `${u.id}-${j}`, ad: u.ad, not: u.ton[j][0], f: u.f, img: fotoK(u.img) });
      hz.classList.add("tamam"); $(".yazi", hz).textContent = "Eklendi";
      setTimeout(() => { hz.classList.remove("tamam"); $(".yazi", hz).textContent = "Hızlı ekle"; }, 1400);
      bildir(`${u.ad} · ${u.ton[j][0]} sepete eklendi.`);
      return;
    }
    penAc(u, uSec[u.id] || 0);
  });
  $("#izgara").addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const i = e.target.closest(".uk-g")?.querySelector("img[data-ss]"); if (!i) return;
    i.sizes = KART_S; i.srcset = `f/kk/${i.dataset.ss}.webp 320w, f/k/${i.dataset.ss}.webp 640w, f/${i.dataset.ss}.webp 1000w`; i.src = `f/${i.dataset.ss}.webp`; i.removeAttribute("data-ss");
  });
  $("#izgara").addEventListener("mouseover", (e) => { const nb = e.target.closest("[data-t]"); if (nb && !nb.classList.contains("on")) tonSec(nb.closest(".uk"), +nb.dataset.t); });

  // ---------- ÜRÜN PENCERESİ ----------
  let penU = null, penT = 0, penG = 0, penOnce = null;
  function penAc(u, t = 0) {
    penOnce = document.activeElement;
    penU = u; penT = t; penG = 0; penCiz();
    menuKapat();
    govde.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false"); kilitGuncelle();
    setTimeout(() => { const k = $("#urun-pen [data-kapat]"); if (k) k.focus({ preventScroll: true }); }, 60);
  }
  function penKapat() {
    if (!govde.contains("pen-acik")) return;
    govde.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); kilitGuncelle();
    if (penOnce && penOnce.focus) penOnce.focus({ preventScroll: true });
  }
  function penCiz() {
    const u = penU, t = u.ton[penT], gorsel = [u.img, u.h].filter(Boolean);
    $("#urun-pen").innerHTML = `<div class="up-g"><img src="f/${gorsel[penG]}.webp" alt="${u.ad}" data-up-img>${gorsel.length > 1 ? `<div class="up-kucuk">${gorsel.map((g, i) => `<button data-g="${i}" class="${i === penG ? "on" : ""}" aria-label="${i + 1}. görsel"><img src="${fotoK(g)}" alt=""></button>`).join("")}</div>` : ""}</div>
      <div class="up-b">
        <button class="metin-btn kapat" data-kapat>Kapat</button>
        <span class="ust-yazi">${u.tur}</span>
        <h3>${u.ad}</h3>
        <div class="up-fiyat${u.e ? " ind" : ""}">${fiyatHTML(u)}</div>
        <p class="up-kisa">${u.d}</p>
        <div class="up-ton-bas">${u.k === "set" ? "Seçenek" : "Ton"}: <b data-up-ton>${t[0]}</b></div>
        <div class="up-tonlar">${u.ton.map((x, j) => `<button data-pt="${j}" class="${j === penT ? "on" : ""}" style="background:${x[1]}" aria-label="${x[0]}" title="${x[0]}"></button>`).join("")}</div>
        ${u.id === "ipek" ? `<button class="up-link" data-dene>Ruj tonlarında dene</button>` : ""}
        <button class="btn tam" data-pekle>Sepete ekle · ${tl(u.f)}</button>
        <p class="up-mikro">750 TL üzeri ücretsiz kargo · 14 gün ücretsiz iade</p>
        <details><summary>Kullanım</summary><p>${KUL[u.k]}</p></details>
        <details><summary>İçerik</summary><p>${ICERIK[u.k]}</p></details>
        <details><summary>Kargo ve iade</summary><p>1 iş günü içinde kargoda. 750 TL üzeri siparişlerde kargo ücretsiz, 14 gün içinde ücretsiz iade.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) { penKapat(); return; }
    const g = e.target.closest("[data-g]");
    if (g) { penG = +g.dataset.g; $("[data-up-img]").src = `f/${[penU.img, penU.h][penG]}.webp`; $$(".up-kucuk button").forEach((b) => b.classList.toggle("on", b === g)); return; }
    const pt = e.target.closest("[data-pt]");
    if (pt) { penT = +pt.dataset.pt; $$(".up-tonlar button").forEach((b) => b.classList.toggle("on", b === pt)); $("[data-up-ton]").textContent = penU.ton[penT][0]; return; }
    if (e.target.closest("[data-dene]")) { rSec = penT; rujUygula(); penKapat(); $("#renk").scrollIntoView({ behavior: azHareket ? "auto" : "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) {
      const u = penU, t = u.ton[penT];
      const kart = $(`.uk[data-id="${u.id}"]`); if (kart) tonSec(kart, Math.min(penT, 5));
      sepeteEkle({ key: `${u.id}-${penT}`, ad: u.ad, not: t[0], f: u.f, img: fotoK(u.img) });
      penKapat(); setTimeout(sepetAc, 280);
    }
  });

  // ---------- RUJ TONLARI: önce / sonra ----------
  const maskeURL = (d, r) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='1250' viewBox='0 0 1000 1250'><filter id='f' x='-10%' y='-10%' width='120%' height='120%'><feGaussianBlur stdDeviation='${r}'/></filter><path d='${d}' fill='#fff' filter='url(#f)'/></svg>`)}")`;
  const mDar = maskeURL(DUDAK_DAR, 6), mGenis = maskeURL(DUDAK_GENIS, 9);
  [["#d-lum", mDar], ["#d-parla", mDar], ["#d-renk", mGenis]].forEach(([s, m]) => { const el = $(s); el.style.webkitMaskImage = m; el.style.maskImage = m; });
  let rSec = 3, rBitis = "saten";
  $("#tonlar").innerHTML = RUJ.map((r, i) => `<button class="ton-btn" role="radio" aria-checked="false" data-i="${i}" style="--r:${r.r}" aria-label="${r.k} ${r.ad}" title="${r.ad}"></button>`).join("");
  function rujUygula() {
    const r = RUJ[rSec], b = BITIS[rBitis];
    const k = Math.max(0.4, ((parlaklik(r.r) * b.k - 0.5) / b.c + 0.5) / G0); // kontrast sonrası ortalama parlaklık hedef tona otursun
    $("#d-lum").style.filter = `grayscale(1) brightness(${k.toFixed(2)}) contrast(${b.c}) blur(${b.bl}px)`;
    $("#d-renk").style.backgroundColor = r.r;
    $("#d-parla").style.opacity = b.p;
    $("#rk-ad").textContent = r.ad;
    $("#rk-kod").textContent = r.k;
    $("#rk-not").textContent = r.not;
    $("#rk-fiyat").textContent = tl(RUJ_F);
    $$("#tonlar .ton-btn").forEach((x, i) => { x.classList.toggle("on", i === rSec); x.setAttribute("aria-checked", String(i === rSec)); });
    $$("#bitis button").forEach((x) => x.classList.toggle("on", x.dataset.b === rBitis));
  }
  $("#tonlar").addEventListener("click", (e) => {
    const b = e.target.closest(".ton-btn"); if (!b) return;
    rSec = +b.dataset.i; rujUygula();
    if (ayir > 85) ayirAnim(42, 900);
  });
  $("#bitis").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; rBitis = b.dataset.b; rujUygula(); });
  $("#rk-ekle").addEventListener("click", () => {
    const r = RUJ[rSec], b = BITIS[rBitis];
    sepeteEkle({ key: `ipek-${r.k}-${rBitis}`, ad: "İpek Ruj", not: `${r.k} ${r.ad} · ${b.ad}`, f: RUJ_F, sw: r.r });
    bildir(`İpek Ruj · ${r.ad} sepete eklendi.`);
  });
  const dudak = $("#dudak"), etOnce = $(".d-et.once", dudak), etSonra = $(".d-et.sonra", dudak);
  let ayir = 100, dSur = false, dAnim = 0;
  function ayirKoy(v) {
    ayir = sinir(v, 0, 100);
    dudak.style.setProperty("--ayir", ayir + "%");
    etOnce.style.opacity = ayir > 14 ? 1 : 0;
    etSonra.style.opacity = ayir < 86 ? 1 : 0;
  }
  function ayirAnim(h, sure = 1500) {
    cancelAnimationFrame(dAnim);
    if (azHareket) { ayirKoy(h); return; }
    const bas = ayir, t0 = performance.now();
    const ad = (t) => { const p = Math.min(1, (t - t0) / sure), e = 1 - Math.pow(1 - p, 4); ayirKoy(bas + (h - bas) * e); if (p < 1) dAnim = requestAnimationFrame(ad); };
    dAnim = requestAnimationFrame(ad);
  }
  const dTasi = (e) => { const r = dudak.getBoundingClientRect(); ayirKoy(((e.clientX - r.left) / r.width) * 100); };
  dudak.addEventListener("pointerdown", (e) => {
    dSur = true; cancelAnimationFrame(dAnim); dudak.classList.add("surukle");
    try { dudak.setPointerCapture(e.pointerId); } catch (_) {}
    if (e.pointerType === "mouse") dTasi(e);
  });
  dudak.addEventListener("pointermove", (e) => { if (dSur) dTasi(e); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => dudak.addEventListener(ev, () => { dSur = false; dudak.classList.remove("surukle"); }));
  $("#ayirac").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { ayirKoy(ayir - 5); e.preventDefault(); }
    if (e.key === "ArrowRight") { ayirKoy(ayir + 5); e.preventDefault(); }
  });
  ayirKoy(100);
  rujUygula();
  // 0.45 eşiği, dudak alanı ekrandan çok uzunsa (yatay telefon) hiç tutmuyordu; o zaman alan ekranın yarısını kaplayınca başlar
  const ilkGorus = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && (e.intersectionRatio >= 0.449 || (e.boundingClientRect.height * 0.45 > innerHeight && e.intersectionRect.height >= innerHeight * 0.5))) { ilkGorus.disconnect(); setTimeout(() => ayirAnim(42), 300); } }), { threshold: [0, 0.1, 0.2, 0.3, 0.45] });
  ilkGorus.observe(dudak);

  // ---------- LOOK'LAR ----------
  let lAktif = 0;
  const lookUrun = (l) => l.u.map(([id, t]) => ({ u: URUN_ID[id], t }));
  $("#lk-liste").innerHTML = LOOK.map((l, i) => `<li><button data-i="${i}" aria-pressed="false">${l.ad}</button></li>`).join("");
  function lookFoto(l) {
    const imgs = $$("#lk-foto .lk-img"), on = imgs.find((i) => i.classList.contains("on")) || imgs[0], arka = imgs.find((i) => i !== on);
    const yol = `f/${l.m}.webp`;
    if (on.getAttribute("src") === yol) { on.alt = `${l.ad} look'u`; return; }
    arka.style.objectPosition = l.op;
    arka.alt = `${l.ad} look'u`; on.alt = "";
    const goster = () => { if (LOOK[lAktif] !== l) return; arka.classList.add("on"); on.classList.remove("on"); };
    if (arka.getAttribute("src") === yol && arka.complete) requestAnimationFrame(goster);
    else { arka.onload = goster; arka.src = yol; }
  }
  function lookCiz() {
    const l = LOOK[lAktif], us = lookUrun(l), top = us.reduce((s, x) => s + x.u.f, 0);
    $$("#lk-liste button").forEach((b, i) => { b.classList.toggle("on", i === lAktif); b.setAttribute("aria-pressed", String(i === lAktif)); });
    $("#lk-alt").textContent = l.alt;
    $("#lk-urunler").innerHTML = us.map(({ u, t }, j) => `<div class="lk-u" data-j="${j}"><img src="${fotoK(u.img)}" alt=""><span><b>${u.ad}</b><small>${u.ton[t][0]}</small></span><span class="f">${tl(u.f)}</span><button class="ekle" data-ekle="${j}" aria-label="${u.ad} sepete ekle">+</button></div>`).join("");
    $("#lk-ekle").textContent = `Look'u sepete ekle · ${tl(top * (1 - LOOK_IND))}`;
    $("#lk-not").textContent = `Ayrı ayrı ${tl(top)}. Üç ürün birlikte %10 indirimli.`;
    lookFoto(l);
  }
  $("#lk-liste").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lAktif = +b.dataset.i; lookCiz(); });
  $("#lk-urunler").addEventListener("click", (e) => {
    const l = LOOK[lAktif], us = lookUrun(l);
    const ek = e.target.closest("[data-ekle]");
    if (ek) {
      const { u, t } = us[+ek.dataset.ekle];
      sepeteEkle({ key: `${u.id}-${t}`, ad: u.ad, not: u.ton[t][0], f: u.f, img: fotoK(u.img) });
      ek.textContent = "✓"; setTimeout(() => (ek.textContent = "+"), 1300);
      bildir(`${u.ad} · ${u.ton[t][0]} sepete eklendi.`);
      return;
    }
    const satir = e.target.closest(".lk-u"); if (!satir) return;
    const { u, t } = us[+satir.dataset.j]; penAc(u, t);
  });
  $("#lk-ekle").addEventListener("click", () => {
    const l = LOOK[lAktif];
    lookUrun(l).forEach(({ u, t }) => sepeteEkle({ key: `look-${l.m}-${u.id}-${t}`, ad: u.ad, not: `${u.ton[t][0]} · ${l.ad} look'u`, f: u.f * (1 - LOOK_IND), liste: u.f, img: fotoK(u.img) }));
    bildir(`${l.ad} look'u sepete eklendi.`);
    setTimeout(sepetAc, 350);
  });
  lookCiz();

  // ---------- BÜLTEN ----------
  $("#bulten").addEventListener("submit", (e) => {
    e.preventDefault();
    const g = $("#bl-eposta");
    if (!/^\S+@\S+\.\S+$/.test(g.value.trim())) { bildir("Geçerli bir e-posta adresi yaz."); g.focus(); return; }
    g.value = ""; bildir("Teşekkürler, bültene kaydoldun. (Demo)");
  });

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (govde.contains("pen-acik")) penKapat();
    else if (govde.contains("sepet-acik")) sepetKapat();
    else if (govde.contains("menu-acik")) { menuKapat(); menuBtn.focus(); }
  });

  // ---------- DEV YAZI: genişliğe sığdır ----------
  function sigdir() {
    $$("[data-sigdir]").forEach((el) => {
      const s = el.firstElementChild; if (!s) return;
      const cs = getComputedStyle(el);
      const hedef = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = "100px";
      const w = s.getBoundingClientRect().width;
      if (w > 0 && hedef > 0) el.style.fontSize = ((100 * hedef) / w).toFixed(2) + "px";
    });
  }
  let sigRaf = 0, sonGenislik = innerWidth;
  sigdir();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sigdir);
  addEventListener("resize", () => { if (innerWidth === sonGenislik) return; sonGenislik = innerWidth; cancelAnimationFrame(sigRaf); sigRaf = requestAnimationFrame(sigdir); });

  // ---------- GÖRÜNÜRLÜK ----------
  const gorIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); gorIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$("[data-gor], .gimg").forEach((el) => gorIO.observe(el));
  $$("#izgara .uk").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; gorIO.observe(el); });
})();
