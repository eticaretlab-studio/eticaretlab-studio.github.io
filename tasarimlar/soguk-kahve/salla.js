/* Salla · soğuk kahve demo tasarımı */
"use strict";
(() => {
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const E = {
  o: t => 1 - Math.pow(1 - t, 3),
  i: t => t * t * t,
};
const AZ = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tl = n => n.toLocaleString("tr-TR") + " TL";
const f1 = v => Math.round(v * 10) / 10;
const foto = ad => `u/${ad}.webp`;

/* ---------- veri ---------- */
const URUNLER = [
  { id: "klasik", tur: "shake", ad: "Klasik Soğuk Latte", fiyat: 95, foto: "sise-klasik", alt: "Klasik Soğuk Latte, 330 ml cam şişe", etiket: "Çok satan",
    not: "Çift shot espresso, tam yağlı süt", aciklama: "Soğuk demlenmiş espresso ve taze tam yağlı süt, buzla sallanıp şişelendi. Şekersiz, yumuşak ve tam kıvamında.",
    detay: ["330 ml cam şişe", "+4 °C’de sakla, 5 gün taze", "Şeker ilavesiz"], secenek: ["Tekli", "6’lı koli"] },
  { id: "karamel", tur: "shake", ad: "Tuzlu Karamel Shake", fiyat: 110, foto: "sise-karamel", alt: "Tuzlu Karamel Shake, 330 ml cam şişe",
    not: "Ev yapımı karamel, deniz tuzu", aciklama: "Bakır kazanda pişen karamel, bir tutam deniz tuzu ve çift shot espresso. Tatlı ama yormayan bir denge.",
    detay: ["330 ml cam şişe", "+4 °C’de sakla, 5 gün taze", "Gerçek karamel, aroma yok"], secenek: ["Tekli", "6’lı koli"] },
  { id: "findik", tur: "shake", ad: "Fındıklı Shake", fiyat: 110, foto: "sise-findik", alt: "Fındıklı Shake, cam şişe ve bütün fındıklar",
    not: "Giresun fındığı, çift shot", aciklama: "Taş değirmende ezilmiş Giresun fındığı ve espresso. Kavrulmuş, kremsi ve hafif tuzlu.",
    detay: ["330 ml cam şişe", "Fındık içerir", "+4 °C’de sakla, 5 gün taze"], secenek: ["Tekli", "6’lı koli"] },
  { id: "cikolata", tur: "shake", ad: "Bitter Çikolata Shake", fiyat: 115, foto: "sise-cikolata", alt: "Bitter Çikolata Shake, cam şişe ve bitter çikolata parçaları", etiket: "Yeni",
    not: "%70 bitter, çift shot espresso", aciklama: "Yüzde yetmiş bitter çikolata ve yoğun espresso. Koyu, kadifemsi ve tam bir öğleden sonra kurtarıcısı.",
    detay: ["330 ml cam şişe", "Süt ve kakao içerir", "+4 °C’de sakla, 5 gün taze"], secenek: ["Tekli", "6’lı koli"] },
  { id: "kavrum", tur: "paket", ad: "Salla Kavrum 250\u00a0g", fiyat: 349, foto: "paket-torba", alt: "Salla Kavrum 250 g kraft paket ve kahve çekirdekleri", etiket: "Yeni",
    not: "Brezilya Cerrado, kakao ve fındık", aciklama: "Soğuk demlemeye göre orta-koyu kavrulmuş tek menşeli Brezilya. Kakao, fındık ve karamel notaları sütle çok iyi anlaşır.",
    detay: ["Salı kavrulur, aynı gün kargoda", "Tek yönlü valfli kraft paket", "Soğuk demleme için 1:8 oran önerilir"], secenek: ["Çekirdek", "Soğuk demleme", "Filtre"] },
  { id: "harman", tur: "paket", ad: "Soğuk Demleme Harmanı 500\u00a0g", fiyat: 579, foto: "paket-uzun", alt: "Soğuk Demleme Harmanı 500 g kraft paket",
    not: "Kalın öğütüm, 18 saatlik demleme", aciklama: "Kolombiya ve Etiyopya’nın harmanı. Kalın öğütülür, 18 saat soğukta demlenince yoğun ve az asitli bir konsantre verir.",
    detay: ["Kalın öğütülmüş olarak gelir", "1 paketten yaklaşık 2,5 litre konsantre", "Tek yönlü valfli kraft paket"], secenek: ["Soğuk demleme", "Çekirdek"] },
  { id: "shaker", tur: "set", ad: "Salla Shaker 500\u00a0ml", fiyat: 449, foto: "shaker", alt: "Salla Shaker 500 ml, şeffaf tritan gövde ve kapak",
    not: "Tritan gövde, sızdırmaz kapak", aciklama: "Kırılmayan tritan gövde, süzgeçli kapak ve sızdırmaz tıpa. Bulaşık makinesinde rahatça yıkanır.",
    detay: ["500 ml kapasite", "BPA içermez", "Süzgeçli üç parçalı kapak"] },
  { id: "set", tur: "set", ad: "Başlangıç Seti", fiyat: 849, eski: 988, foto: "set", alt: "Başlangıç Seti: shaker, 250 g kraft paket kahve ve iki şişe soğuk latte", etiket: "%14 indirim",
    not: "Shaker, 250 g kahve ve 2 hazır shake", aciklama: "Evde ilk shake’in için gereken her şey: Salla Shaker, 250 g taze kavrum ve tadına bakman için iki şişe Klasik Soğuk Latte.",
    detay: ["Salla Shaker 500 ml", "Salla Kavrum 250 g", "2 × Klasik Soğuk Latte 330 ml"] },
];
const UR = Object.fromEntries(URUNLER.map(p => [p.id, p]));
const TUR_AD = { shake: "Hazır shake", paket: "Paket kahve", set: "Shaker seti" };
const resim = (ad, alt = "", lazy = true) => `<img src="${foto(ad)}" alt="${alt}" width="960" height="960"${lazy ? ' loading="lazy"' : ""} decoding="async">`;

/* ---------- tost ---------- */
const tostEl = $("#tost");
let tostZ;
function tost(m) {
  tostEl.textContent = m;
  tostEl.classList.add("acik");
  clearTimeout(tostZ);
  tostZ = setTimeout(() => tostEl.classList.remove("acik"), 2600);
}

/* ---------- katman yönetimi ---------- */
const perde = $("#perde");
const yigin = [];
let odakDon = null;
function ac(el, kapatFn) {
  if (!yigin.length) odakDon = document.activeElement;
  yigin.push({ el, kapatFn });
  perde.hidden = false;
  requestAnimationFrame(() => perde.classList.add("acik"));
  el.classList.add("acik");
  el.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("kilit");
  setTimeout(() => el.focus({ preventScroll: true }), 60);
}
function kapat() {
  const s = yigin.pop();
  if (!s) return;
  s.el.classList.remove("acik");
  s.el.setAttribute("aria-hidden", "true");
  if (s.kapatFn) s.kapatFn();
  if (!yigin.length) {
    perde.classList.remove("acik");
    setTimeout(() => { if (!yigin.length) perde.hidden = true; }, 400);
    document.documentElement.classList.remove("kilit");
    if (odakDon && odakDon.focus) odakDon.focus({ preventScroll: true });
  }
}
perde.addEventListener("click", () => { while (yigin.length) kapat(); });
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (yigin.length) kapat();
  else if (mmenu.classList.contains("acik")) menuKapat();
});

/* ---------- mobil menü ---------- */
const mmenu = $("#mmenu"), menuBtn = $("#menu-btn");
function menuKapat() {
  mmenu.classList.remove("acik");
  mmenu.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Menüyü aç");
}
menuBtn.addEventListener("click", () => {
  const a = !mmenu.classList.contains("acik");
  mmenu.classList.toggle("acik", a);
  mmenu.setAttribute("aria-hidden", String(!a));
  menuBtn.setAttribute("aria-expanded", String(a));
  menuBtn.setAttribute("aria-label", a ? "Menüyü kapat" : "Menüyü aç");
});
$$("#mmenu a").forEach(a => a.addEventListener("click", menuKapat));

/* demo düğmeleri */
document.addEventListener("click", e => {
  const d = e.target.closest("[data-demo]");
  if (!d) return;
  e.preventDefault();
  tost(`${d.dataset.demo} bu demoda gösterim amaçlı`);
});

/* ---------- ürün ızgarası ---------- */
const izgara = $("#izgara"), filtre = $("#filtre"), filtrePil = $("#filtre-pil");
let aktifFiltre = "hepsi";
const artiSVG = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
function izgaraCiz() {
  const l = URUNLER.filter(p => aktifFiltre === "hepsi" || p.tur === aktifFiltre);
  izgara.innerHTML = l.map((p, k) => `<article class="kart" style="--i:${k}">
<div class="kart-ust"><button class="kart-gorsel" data-ac="${p.id}" aria-label="${p.ad} ayrıntıları">${p.etiket ? `<span class="rozet${p.etiket === "Yeni" ? " r-yeni" : ""}">${p.etiket}</span>` : ""}${resim(p.foto)}</button>
<button class="hizli" data-ekle="${p.id}" aria-label="${p.ad} sepete ekle">${artiSVG}<span>Sepete ekle</span></button></div>
<div class="kart-bilgi"><h3><button data-ac="${p.id}">${p.ad}</button></h3><p>${p.not}</p><span class="fiyat">${p.eski ? `<s>${tl(p.eski)}</s>` : ""}${tl(p.fiyat)}</span></div>
</article>`).join("");
}
function pilYerlestir() {
  const b = $("button.on", filtre);
  if (!b) return;
  filtrePil.style.width = b.offsetWidth + "px";
  filtrePil.style.transform = `translateX(${b.offsetLeft}px)`;
}
function filtreSec(f) {
  aktifFiltre = f;
  $$("button", filtre).forEach(b => { const on = b.dataset.f === f; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); });
  pilYerlestir();
  izgaraCiz();
}
filtre.addEventListener("click", e => { const b = e.target.closest("button[data-f]"); if (b) filtreSec(b.dataset.f); });
document.addEventListener("click", e => {
  const a = e.target.closest("[data-filtre]");
  if (a) filtreSec(a.dataset.filtre);
});
izgara.addEventListener("click", e => {
  const ek = e.target.closest("[data-ekle]");
  if (ek) { const p = UR[ek.dataset.ekle]; sepeteEkle({ key: p.id, id: p.id, ad: p.ad, fiyat: p.fiyat, adet: 1, foto: p.foto, detay: p.secenek ? p.secenek[0] : TUR_AD[p.tur] }); tost(`${p.ad} sepete eklendi`); return; }
  const a = e.target.closest("[data-ac]");
  if (a) modalAc(UR[a.dataset.ac]);
});

/* ---------- ürün penceresi ---------- */
const modal = $("#modal");
let mUrun = null, mAdet = 1, mSecenek = 0;
function modalFiyat() {
  const p = mUrun;
  let f = p.fiyat;
  if (p.tur === "shake" && mSecenek === 1) f = Math.round(p.fiyat * 6 * .9);
  $("#modal-fiyat").innerHTML = tl(f) + (p.eski ? `<s>${tl(p.eski)}</s>` : "") + (p.tur === "shake" && mSecenek === 1 ? `<s>${tl(p.fiyat * 6)}</s>` : "");
  return f;
}
function modalAc(p) {
  mUrun = p; mAdet = 1; mSecenek = 0;
  $("#modal-gorsel").innerHTML = resim(p.foto, p.alt, false);
  $("#modal-tur").textContent = TUR_AD[p.tur];
  $("#modal-ad").textContent = p.ad;
  $("#modal-aciklama").textContent = p.aciklama;
  $("#modal-detay").innerHTML = p.detay.map(d => `<li>${d}</li>`).join("");
  const sc = $("#modal-secenek");
  sc.innerHTML = p.secenek ? p.secenek.map((s, k) => `<button class="${k ? "" : "on"}" data-k="${k}" aria-pressed="${!k}">${s}${p.tur === "shake" && k ? " (%10 indirim)" : ""}</button>`).join("") : "";
  sc.hidden = !p.secenek;
  $("#m-adet").textContent = "1";
  modalFiyat();
  ac(modal);
}
$("#modal-secenek").addEventListener("click", e => {
  const b = e.target.closest("button[data-k]");
  if (!b) return;
  mSecenek = +b.dataset.k;
  $$("#modal-secenek button").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
  modalFiyat();
});
$("#m-eksi").addEventListener("click", () => { mAdet = Math.max(1, mAdet - 1); $("#m-adet").textContent = mAdet; });
$("#m-arti").addEventListener("click", () => { mAdet = Math.min(20, mAdet + 1); $("#m-adet").textContent = mAdet; });
$("#modal-kapat").addEventListener("click", kapat);
modal.addEventListener("click", e => { if (e.target === modal) kapat(); });
$("#modal-ekle").addEventListener("click", () => {
  const p = mUrun, f = modalFiyat(), sec = p.secenek ? p.secenek[mSecenek] : TUR_AD[p.tur];
  sepeteEkle({ key: p.id + "-" + mSecenek, id: p.id, ad: p.ad, fiyat: f, adet: mAdet, foto: p.foto, detay: sec });
  kapat();
  tost(`${p.ad} sepete eklendi`);
});

/* ---------- sepet ---------- */
const KARGO_ESIK = 600;
const sepetEl = $("#sepet"), sepetListe = $("#sepet-liste"), sepetSay = $("#sepet-say"), sepetBtn = $("#sepet-btn");
let sepet = [];
try { sepet = JSON.parse(localStorage.getItem("salla-sepet") || "[]"); } catch (e) { sepet = []; }
if (!Array.isArray(sepet)) sepet = [];
const kaydet = () => { try { localStorage.setItem("salla-sepet", JSON.stringify(sepet)); } catch (e) { /* demo */ } };
function sepetFoto(it) {
  if (it.foto) return it.foto;
  if (it.id && UR[it.id]) return UR[it.id].foto;
  const k = String(it.key || "");
  if (k.startsWith("ozel-") && TAT[k.split("-")[1]]) return "bardak-" + k.split("-")[1];
  if (k.startsWith("kutu")) return "kutu";
  return "sise-klasik";
}
function sepetCiz() {
  const adet = sepet.reduce((s, x) => s + x.adet, 0), top = sepet.reduce((s, x) => s + x.adet * x.fiyat, 0);
  sepetSay.textContent = adet;
  $("#sepet-toplam").textContent = tl(top);
  const kalan = KARGO_ESIK - top;
  $("#kargo-yazi").innerHTML = top === 0 ? "600 TL üzeri kargo bedava" : kalan > 0 ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : "<b>Kargo bedava</b>, soğuk zincirle geliyor";
  $("#kargo-dolu").style.transform = `scaleX(${clamp(top / KARGO_ESIK, 0, 1)})`;
  sepetListe.innerHTML = sepet.length ? sepet.map((x, k) => `<div class="s-urun"><div class="s-gorsel">${resim(sepetFoto(x))}</div>
<div><p class="s-ad">${x.ad}</p><p class="s-detay">${x.detay || ""}</p></div>
<div class="s-sag"><strong>${tl(x.fiyat * x.adet)}</strong><div class="adet"><button data-k="${k}" data-d="-1" aria-label="${x.ad} azalt">−</button><span>${x.adet}</span><button data-k="${k}" data-d="1" aria-label="${x.ad} arttır">+</button></div></div></div>`).join("")
    : `<div class="sepet-bos"><b>Sepetin boş</b>Buz gibi bir shake ile başlamaya ne dersin?</div>`;
}
function sepeteEkle(it) {
  const v = sepet.find(x => x.key === it.key);
  if (v) v.adet += it.adet; else sepet.push(it);
  kaydet(); sepetCiz();
  sepetBtn.classList.remove("zip"); void sepetBtn.offsetWidth; sepetBtn.classList.add("zip");
}
sepetListe.addEventListener("click", e => {
  const b = e.target.closest("button[data-k]");
  if (!b) return;
  const x = sepet[+b.dataset.k];
  x.adet += +b.dataset.d;
  if (x.adet <= 0) sepet.splice(+b.dataset.k, 1);
  kaydet(); sepetCiz();
});
sepetBtn.addEventListener("click", () => { sepetCiz(); ac(sepetEl); });
$("#sepet-kapat").addEventListener("click", kapat);
$("#odeme").addEventListener("click", () => tost(sepet.length ? "Demo mağaza: ödeme adımı bu tasarımda kapalı" : "Sepetin boş, önce bir shake seç"));

/* ---------- shake atölyesi ---------- */
const TAT = {
  klasik: { ad: "Klasik", fiyat: 95 },
  karamel: { ad: "Karamel", fiyat: 110 },
  findik: { ad: "Fındık", fiyat: 110 },
  cikolata: { ad: "Çikolata", fiyat: 115 },
};
const SUT = { inek: ["inek sütü", 0], yulaf: ["yulaf sütü", 15], badem: ["badem sütü", 15] };
const EK = { shot: ["ekstra shot", 20], krema: ["krema", 15], sos: ["sos", 10] };
const yap = { tat: "klasik", boy: "orta", sut: "inek", ek: new Set() };
const yapFotolar = $$(".yap-foto"), yapCip = $("#yap-cipler");
let fiyatGoster = 95, fiyatAnim, oncekiZ;
function yapFiyat() {
  return TAT[yap.tat].fiyat + (yap.boy === "buyuk" ? 20 : 0) + SUT[yap.sut][1] + [...yap.ek].reduce((s, k) => s + EK[k][1], 0);
}
const buyukHarf = s => s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1);
function yapGuncelle() {
  const t = TAT[yap.tat];
  /* tat değişince fotoğraflar üst üste çapraz geçiş yapar */
  const yeni = yapFotolar.find(im => im.dataset.tat === yap.tat), eski = yapFotolar.find(im => im.classList.contains("on"));
  if (yeni && yeni !== eski) {
    clearTimeout(oncekiZ);
    yapFotolar.forEach(im => im.classList.remove("onceki"));
    if (eski) eski.classList.replace("on", "onceki");
    yeni.classList.add("on");
    oncekiZ = setTimeout(() => yapFotolar.forEach(im => im.classList.remove("onceki")), 900);
  }
  const boyAd = yap.boy === "buyuk" ? "Büyük" : "Orta";
  const ekl = [...yap.ek].map(k => EK[k][0]);
  yapCip.innerHTML = [`${boyAd} · ${yap.boy === "buyuk" ? "550" : "400"} ml`, buyukHarf(SUT[yap.sut][0]), ...ekl.map(e => "+ " + buyukHarf(e))].map(x => `<span>${x}</span>`).join("");
  $("#yap-ozet").textContent = `${boyAd} ${t.ad} shake, ${SUT[yap.sut][0]}${ekl.length ? ", " + ekl.join(", ") : ""}`;
  const hedef = yapFiyat(), bas = fiyatGoster, t0 = performance.now();
  cancelAnimationFrame(fiyatAnim);
  const adim = now => {
    const k = AZ ? 1 : clamp((now - t0) / 450, 0, 1);
    fiyatGoster = Math.round(lerp(bas, hedef, E.o(k)));
    $("#yap-fiyat").textContent = tl(fiyatGoster);
    if (k < 1) fiyatAnim = requestAnimationFrame(adim);
  };
  fiyatAnim = requestAnimationFrame(adim);
}
function grupSec(kap, sec, fn) {
  kap.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", kap).forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
    fn(b.dataset[sec]);
  });
}
grupSec($("#tatlar"), "tat", v => { if (v !== yap.tat) { yap.tat = v; yapGuncelle(); } });
grupSec($("#boy"), "boy", v => { yap.boy = v; yapGuncelle(); });
grupSec($("#sut"), "sut", v => { yap.sut = v; yapGuncelle(); });
$("#ekstra").addEventListener("click", e => {
  const b = e.target.closest("button[data-ek]");
  if (!b) return;
  const k = b.dataset.ek, on = !yap.ek.has(k);
  on ? yap.ek.add(k) : yap.ek.delete(k);
  b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
  yapGuncelle();
});
$("#yap-ekle").addEventListener("click", () => {
  const t = TAT[yap.tat], ekl = [...yap.ek].sort();
  const key = ["ozel", yap.tat, yap.boy, yap.sut, ...ekl].join("-");
  sepeteEkle({ key, ad: `${t.ad} shake (kendin yap)`, fiyat: yapFiyat(), adet: 1, foto: "bardak-" + yap.tat,
    detay: `${yap.boy === "buyuk" ? "Büyük 550 ml" : "Orta 400 ml"} · ${SUT[yap.sut][0]}${ekl.length ? " · " + ekl.map(k => EK[k][0]).join(", ") : ""}` });
  tost(`${t.ad} shake’in sepete eklendi`);
});

/* ---------- abonelik ---------- */
grupSec($("#siklik"), "s", v => {
  const el = $("#kutu-fiyat");
  el.textContent = v === "2" ? "799 TL" : "849 TL";
  el.classList.remove("zip"); void el.offsetWidth; el.classList.add("zip");
});
$("#kutu-btn").addEventListener("click", () => {
  const iki = $("#siklik .on").dataset.s === "2";
  sepeteEkle({ key: "kutu-" + (iki ? 2 : 4), id: null, ad: "Salla Kutusu", fiyat: iki ? 799 : 849, adet: 1, foto: "kutu", detay: iki ? "Abonelik · 2 haftada bir" : "Abonelik · ayda bir" });
  tost("Salla Kutusu sepete eklendi, ilk kutu bu hafta yola çıkar");
});

/* ---------- bülten ---------- */
$("#bulten-form").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#bulten-e").value.trim();
  if (!/^\S+@\S+\.\S+$/.test(v)) { tost("Geçerli bir e-posta adresi yaz"); return; }
  $("#bulten-e").value = "";
  tost("Kaydın alındı, ilk tadım notu yakında gelir");
});

/* =================================================================
   Çikolata damla kenarı: başlığın altından sarkan, yavaşça uzayıp
   salınan SVG yolu
   ================================================================= */
const Damla = (() => {
  const svg = $("#damla"), yol = $("#damla-yol"), isik = $("#damla-isik"), golgeYol = $("#damla-golge");
  /* gen: salınım genliği. Kullanıcı bir süre dokunmayınca damlalar yavaşça durulur (0), döngü uyur */
  let W = 0, D = [], t = 0, uz = 1, hedef = 1, gen = 1;
  const B = 5;
  function kur() {
    W = document.documentElement.clientWidth;
    const mob = W < 700;
    svg.setAttribute("viewBox", `0 0 ${W} 170`);
    let s = 9;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    D = [
      { x: mob ? 22 : 42, w: mob ? 40 : 64, L: mob ? 62 : 116, f: .32, ph: 1.1 },
      { x: W - (mob ? 26 : 54), w: mob ? 36 : 58, L: mob ? 52 : 98, f: .28, ph: 2.6 },
    ];
    let x = mob ? 70 : 120;
    while (x < W - (mob ? 64 : 116)) {
      const w = (mob ? 10 : 12) + r() * (mob ? 13 : 20), uzun = r() < .3;
      D.push({ x: x + w / 2, w, L: (uzun ? 30 : 6) + r() * (uzun ? 44 : 24), f: .22 + r() * .45, ph: r() * 6.28 });
      x += w * 1.7 + 22 + r() * (mob ? 44 : 86);
    }
    D.sort((a, b) => b.x - a.x);
  }
  function ciz() {
    let d = `M-4 -2 L${W + 4} -2 L${W + 4} ${B}`, h = "";
    for (const q of D) {
      const L = q.L * uz * (.84 + .16 * gen * Math.sin(t * q.f + q.ph)) + 4;
      const w = q.w, fl = w * .5, rb = Math.min(w * .44, L * .5), n = Math.min(w * .29, rb * .82);
      const yc = B + L - rb, yn = B + (yc - B) * .42;
      const wob = gen * Math.sin(t * q.f * 1.6 + q.ph * 2) * w * .09, bx = q.x + wob, x = q.x;
      d += ` L${f1(x + w / 2 + fl)} ${B} C${f1(x + n + fl * .4)} ${B} ${f1(x + n)} ${f1(B + (yn - B) * .35)} ${f1(x + n + wob * .3)} ${f1(yn)}`
        + ` C${f1(x + n + wob * .6)} ${f1(yc - rb * .9)} ${f1(bx + rb)} ${f1(yc - rb * .75)} ${f1(bx + rb)} ${f1(yc)}`
        + ` C${f1(bx + rb)} ${f1(yc + rb * .56)} ${f1(bx + rb * .56)} ${f1(yc + rb)} ${f1(bx)} ${f1(yc + rb)}`
        + ` C${f1(bx - rb * .56)} ${f1(yc + rb)} ${f1(bx - rb)} ${f1(yc + rb * .56)} ${f1(bx - rb)} ${f1(yc)}`
        + ` C${f1(bx - rb)} ${f1(yc - rb * .75)} ${f1(x - n + wob * .6)} ${f1(yc - rb * .9)} ${f1(x - n + wob * .3)} ${f1(yn)}`
        + ` C${f1(x - n)} ${f1(B + (yn - B) * .35)} ${f1(x - n - fl * .4)} ${B} ${f1(x - w / 2 - fl)} ${B}`;
      if (L > 14) h += ` M${f1(bx - rb * .52)} ${f1(yc - rb * .05)} Q${f1(bx - rb * .55)} ${f1(yc + rb * .3)} ${f1(bx - rb * .28)} ${f1(yc + rb * .5)}`;
      if (L > 46) h += ` M${f1(x - n * .4)} ${B + 9} L${f1(x - n * .44 + wob * .3)} ${f1(yn + (yc - yn) * .15)}`;
    }
    d += ` L-4 ${B} Z`;
    yol.setAttribute("d", d);
    golgeYol.setAttribute("d", d);
    isik.setAttribute("d", h);
  }
  return {
    kur,
    hedefle(v) { hedef = v; },
    /* true dönerse bir sonraki karede de çizilmeli */
    tik(dt, etkin) {
      const g = etkin ? 1 : 0;
      gen += (g - gen) * Math.min(1, dt * 2.2);
      if (Math.abs(g - gen) < .002) gen = g;
      uz += (hedef - uz) * Math.min(1, dt * 2.5);
      if (Math.abs(hedef - uz) < 5e-4) uz = hedef;
      if (gen > 0) t += dt;
      ciz();
      return gen > 0 || uz !== hedef;
    },
    sabit() { uz = hedef; ciz(); },
  };
})();

/* =================================================================
   Sahne: kaydırmayla ileri geri oynatılan ürün videosu.
   Kareler (v/k001…k349) önceden yüklenir, kaydırma ilerlemesine göre
   tuvale çizilir.
   ================================================================= */
const Sahne = (() => {
  const N = 349, KAYNAK = 800;
  const kap = $("#sahne"), yapis = $("#yapis"), alan = $("#sahne-alan"), cv = $("#sahne-cv"), zemin = $("#sahne-zemin");
  const c = cv.getContext("2d"), zc = zemin.getContext("2d");
  const metinler = $$(".metin"), noktalar = $$("#noktalar button"), dolu = $("#nokta-dolu"), ipucu = $("#ipucu");
  const kartlar = $$(".malz", alan);
  const yol = i => `v/k${String(i).padStart(3, "0")}.webp`;
  let W = 1, H = 1, S = 1, X = 0, Y = 0, mobil = false, basY = 64;
  const KN = { l: .24, r: 0, t: 0, b: 0 }; /* kenar yumuşatma oranları */
  let P = 0, Pt = 0, T = 0, aktif = 0, gorunur = true, cizilen = 0, statikKare = 0;
  /* kg: kartların süzülme genliği (boşta durulur); uyandir: uyuyan çizim döngüsünü başlatır */
  let kg = 1, uyandir = () => {};
  const fare = { x: 0, y: 0, tx: 0, ty: 0 };

  /* ---- kaydırma ilerlemesi <-> kare ---- */
  const P0 = .015, P1 = .955;
  const kareOf = p => 1 + (N - 1) * clamp((p - P0) / (P1 - P0), 0, 1);
  const pOf = f => P0 + (P1 - P0) * (f - 1) / (N - 1);
  const SINIR = [pOf(120.5), pOf(240.5)];
  const STATIK = [120, 240, 349];
  const bolum = p => (p < SINIR[0] ? 0 : p < SINIR[1] ? 1 : 2);

  /* kamera yavaşça yaklaşırken masa çizgisi aşağı kayar; zemin de onu izler */
  const UFUK = [[1, 593], [60, 607], [120, 614], [180, 620], [240, 625], [280, 628], [300, 630], [349, 634]];
  function ufuk(f) {
    for (let k = 1; k < UFUK.length; k++) {
      const a = UFUK[k - 1], b = UFUK[k];
      if (f <= b[0]) return lerp(a[1], b[1], (f - a[0]) / (b[0] - a[0]));
    }
    return UFUK[UFUK.length - 1][1];
  }

  /* ---- yükleme: önce ilk kare, sonra her 4. kare, sonra aradakiler ---- */
  const durum = new Uint8Array(N + 1); /* 0 bekliyor, 1 iniyor, 2 hazır, 3 hata */
  let kuyruk = [], calisan = 0, esz = 0, basladi = false, yuklu = 0;
  const tasarruf = !!(navigator.connection && navigator.connection.saveData);
  function sira() {
    if (AZ) return STATIK.slice();
    const s = [];
    for (let i = 5; i <= N; i += 4) s.push(i);
    s.push(N);
    for (let i = 3; i <= N; i += 4) s.push(i);
    if (!tasarruf) for (let i = 2; i <= N; i += 2) s.push(i);
    return s;
  }
  /* Bellek: kareler sıkıştırılmış (webp blob) tutulur, yalnızca çizilecek
     birkaç kare açılır. 349 açık kare ~900 MB eder ve iPhone'da sekmeyi çökertir. */
  const blob = new Array(N + 1);
  const acik = new Map(); /* kare -> açılmış görüntü (en çok ACIK_EN adet) */
  const ACIK_EN = 14;
  let acilan = 0, istenen = 0;
  const bitmapVar = typeof createImageBitmap === "function";
  function ac(i) {
    if (bitmapVar) return createImageBitmap(blob[i]);
    return new Promise((tamam, hata) => {
      const im = new Image(), u = URL.createObjectURL(blob[i]);
      im.onload = () => { URL.revokeObjectURL(u); tamam(im); };
      im.onerror = e => { URL.revokeObjectURL(u); hata(e); };
      im.src = u;
    });
  }
  function birak(i) {
    const b = acik.get(i);
    if (b && b.close) b.close();
    acik.delete(i);
  }
  function acKare(i) {
    if (acik.has(i) || durum[i] !== 2 || acilan >= 2) return;
    acilan++;
    acik.set(i, null);
    ac(i).then(b => {
      acilan--;
      if (!acik.has(i)) { if (b.close) b.close(); return; }
      acik.delete(i); acik.set(i, b);
      if (i === 1 && !kucukHazir) { kucukYap(b); zeminCiz(cizilen || 1); }
      while (acik.size > ACIK_EN) {
        const eski = acik.keys().next().value;
        if (eski === istenen) { const v = acik.get(eski); acik.delete(eski); acik.set(eski, v); continue; }
        birak(eski);
      }
      if (istenen) { const k = istenen; cizilen = cizilen === k ? 0 : cizilen; ciz(k); }
    }, () => { acilan--; acik.delete(i); });
  }
  function indir(i) {
    durum[i] = 1; calisan++;
    const bitti = b => {
      calisan--;
      if (b) { blob[i] = b; durum[i] = 2; yuklu++; geldi(i); } else durum[i] = 3;
      pompala();
    };
    fetch(yol(i)).then(r => (r.ok ? r.blob() : null)).then(bitti, () => bitti(null));
  }
  function pompala() {
    if (!basladi) return;
    while (calisan < esz && kuyruk.length) {
      const i = kuyruk.shift();
      if (!durum[i]) indir(i);
    }
  }
  function basla() {
    if (basladi) return;
    basladi = true; esz = 6;
    pompala();
  }
  /* kaydırılan yerde kare yoksa yakındakileri öne al */
  let sonOncelik = 0;
  function oncele(f) {
    if (f === sonOncelik) return;
    sonOncelik = f;
    basla();
    for (const d of [4, 3, -2, 2, -1, 1, 0]) {
      const j = f + d;
      if (j >= 1 && j <= N && !durum[j]) kuyruk.unshift(j);
    }
    pompala();
  }
  function geldi(i) {
    if (i === 1) { acKare(1); if (!AZ) setTimeout(basla, 0); }
    if (AZ) statik(true);
    /* döngü uyurken, gösterilenden daha yakın bir kare indiyse bir kez çiz */
    else if (gorunur) { const h = Math.round(kareOf(P)); if (Math.abs(i - h) < Math.abs(cizilen - h)) uyandir(); }
  }

  /* ---- çizim ---- */
  function enYakin(f) {
    if (durum[f] === 2) return f;
    for (let d = 1; d < N; d++) {
      const a = f - d, b = f + d;
      if (a >= 1 && durum[a] === 2) return a;
      if (b <= N && durum[b] === 2) return b;
    }
    return 0;
  }
  function ciz(f) {
    const i = enYakin(f);
    if (!i) return;
    istenen = i;
    if (i === cizilen) return;
    const b = acik.get(i);
    if (!b) {
      acKare(i);
      /* açılana kadar elde açık olan en yakın kare gösterilir */
      let en = 0, ed = 1e9;
      for (const [k, v] of acik) if (v && Math.abs(k - i) < ed) { ed = Math.abs(k - i); en = k; }
      if (!en || en === cizilen || ed > 6) return;
      cizilen = en;
      c.imageSmoothingQuality = "high";
      c.drawImage(acik.get(en), 0, 0, cv.width, cv.height);
      if (!cv.classList.contains("hazir")) cv.classList.add("hazir");
      zeminCiz(en);
      return;
    }
    cizilen = i;
    c.imageSmoothingQuality = "high";
    c.drawImage(b, 0, 0, cv.width, cv.height);
    /* kaydırma yönündeki sonraki kareleri önceden aç */
    for (const d of [1, -1, 2, 3]) { const j = i + d; if (j >= 1 && j <= N) acKare(j); }
    if (!cv.classList.contains("hazir")) cv.classList.add("hazir");
    zeminCiz(i);
  }
  /* zemin: ilk karedeki duvar ve masa çok küçültülüp (yumuşak bulanıklık)
     kenar pikselleri uzatılarak sahnenin geri kalanına yayılır */
  const ZK = 40, kucuk = document.createElement("canvas");
  let kucukHazir = false;
  /* kenarı bir piksel tekrarlanmış küçük kopya: uzatılan kenar şeritleri
     örneklenirken komşu pikselden renk sızmasın */
  function kucukYap(ilk) {
    const ara = document.createElement("canvas"), ac = ara.getContext("2d");
    const ic = document.createElement("canvas"), icc = ic.getContext("2d"), kc = kucuk.getContext("2d");
    ara.width = ara.height = 160;
    ic.width = ic.height = ZK;
    kucuk.width = kucuk.height = ZK + 2;
    ac.imageSmoothingQuality = icc.imageSmoothingQuality = "high";
    ac.drawImage(ilk, 0, 0, KAYNAK, KAYNAK, 0, 0, 160, 160);
    icc.drawImage(ara, 0, 0, 160, 160, 0, 0, ZK, ZK);
    kc.imageSmoothingEnabled = false;
    kc.drawImage(ic, 1, 1);
    kc.drawImage(ic, 0, 0, 1, ZK, 0, 1, 1, ZK);
    kc.drawImage(ic, ZK - 1, 0, 1, ZK, ZK + 1, 1, 1, ZK);
    kc.drawImage(kucuk, 0, 1, ZK + 2, 1, 0, 0, ZK + 2, 1);
    kc.drawImage(kucuk, 0, ZK, ZK + 2, 1, 0, ZK + 1, ZK + 2, 1);
    kucukHazir = true;
  }
  /* önce kenarları dışarı uzatılmış ilk kare çizilir; sonra videonun
     saydamlaştığı bantlarda kenar rengi içeri doğru azalarak bindirilir.
     Böylece video zemine karışırken altında hep aynı duvar rengi kalır. */
  function zeminCiz(f) {
    if (!kucukHazir) return;
    const im = kucuk, zw = zemin.width, zh = zemin.height, kx = zw / W, ky = zh / H, M = ZK;
    const x = Math.round(X * kx), y = Math.round((Y + (ufuk(f) - UFUK[0][1]) / KAYNAK * S) * ky);
    const s = Math.round(S * kx), sy = Math.round(S * ky), sag = x + s, alt = y + sy;
    /* kaynak: 0 ve M+1 tekrarlanan kenar, 1..M görüntü */
    const sut = [[0, 1, -1, x + 1], [1, M, x, s], [M + 1, 1, sag, zw - sag + 1]];
    const sat = [[0, 1, -1, y + 1], [1, M, y, sy], [M + 1, 1, alt, zh - alt + 1]];
    zc.imageSmoothingQuality = "high";
    zc.globalAlpha = 1;
    zc.clearRect(0, 0, zw, zh);
    for (const a of sut) for (const b of sat) {
      if (a[3] > 0 && b[3] > 0) zc.drawImage(im, a[0], b[0], a[1], b[1], a[2], b[2], a[3], b[3]);
    }
    const yum = t => 1 - t * t * (3 - 2 * t);
    const bl = Math.round(s * KN.l), br = Math.round(s * KN.r), bt = Math.round(sy * KN.t), bb = Math.round(sy * KN.b);
    /* bantlar köşelerde de kesintisiz olsun diye tüm genişlik/yükseklik boyunca çizilir */
    const dik = (kx_, dx) => { for (const b of sat) if (b[3] > 0) zc.drawImage(im, kx_, b[0], 1, b[1], dx, b[2], 1, b[3]); };
    const yat = (ky_, dy) => { for (const a of sut) if (a[3] > 0) zc.drawImage(im, a[0], ky_, a[1], 1, a[2], dy, a[3], 1); };
    for (let i = 0; i < bl; i++) { zc.globalAlpha = yum((i + .5) / bl); dik(0, x + i); }
    for (let i = 0; i < br; i++) { zc.globalAlpha = yum((i + .5) / br); dik(M + 1, sag - i - 1); }
    for (let i = 0; i < bt; i++) { zc.globalAlpha = yum((i + .5) / bt); yat(0, y + i); }
    for (let i = 0; i < bb; i++) { zc.globalAlpha = yum((i + .5) / bb); yat(M + 1, alt - i - 1); }
    zc.globalAlpha = 1;
  }

  function boyut() {
    const r = yapis.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    mobil = innerWidth <= 860;
    if (mobil) {
      S = Math.round(Math.min(W * 1.1, H * .54));
      X = Math.round((W - S) / 2); Y = 0;
    } else {
      S = Math.round(Math.min(H * 1.06, W * .66));
      X = Math.round(W - S); Y = Math.round(H - S);
    }
    Object.assign(alan.style, { left: X + "px", top: Y + "px", width: S + "px", height: S + "px" });
    /* kenar yumuşatma: video sahnenin içinde kalan her kenarda zemine karışır */
    KN.l = mobil ? (X > 0 ? .12 : 0) : .24;
    KN.r = X + S < W - 1 ? .12 : 0;
    KN.t = Y > 0 ? .1 : 0;
    KN.b = mobil ? .08 : (Y + S < H - 1 ? .1 : 0);
    for (const k in KN) alan.style.setProperty("--f" + k, KN[k] * 100 + "%");
    yapis.style.setProperty("--metin-ust", Math.round(Y + S * .96) + "px");
    yapis.style.setProperty("--alan-alt", Math.round(Y + S) + "px");
    const dpr = Math.min(2, devicePixelRatio || 1), px = Math.round(clamp(S * dpr, Math.min(S, 1200), 1200));
    cv.width = cv.height = px;
    zemin.width = Math.ceil(W / 6); zemin.height = Math.ceil(H / 6);
    cizilen = 0;
    basY = parseFloat(getComputedStyle(yapis).top) || 0;
    zeminCiz(1);
    kartYerles();
    uyandir(); /* tuval boyutu değişince temizlenir: uyuyan döngü yeniden çizsin */
  }

  /* ---- malzeme kartları (karelerde 170–240 arası, shaker'ın çevresinde) ---- */
  const KART = [
    { cx: .15, cy: .40, gir: 166, cik: 234, dx: -50, dy: 70, r0: -14, r1: -5, d: 1 },
    { cx: .86, cy: .25, gir: 172, cik: 238, dx: 60, dy: 60, r0: 12, r1: 4, d: .6 },
    { cx: .86, cy: .71, gir: 178, cik: 242, dx: 70, dy: 90, r0: 16, r1: 6, d: 1.2 },
  ];
  function kartYerles() {
    /* kart boyu videoyla birlikte ölçeklenir; dar videoda kartlar yanlara açılır */
    alan.style.setProperty("--kart-w", Math.round(clamp(S * (mobil ? .25 : .2), 80, 172)) + "px");
    const acil = mobil ? clamp((W - S) / (2 * S), 0, .2) : 0;
    kartlar.forEach((el, i) => {
      const k = KART[i], w = el.offsetWidth, h = el.offsetHeight, m = mobil ? 8 : 18;
      const cx = k.cx + Math.sign(k.cx - .5) * acil;
      const x = clamp(X + cx * S - w / 2, m, W - w - m), y = clamp(Y + k.cy * S - h / 2, m, H - h - m);
      el.style.left = Math.round(x - X) + "px";
      el.style.top = Math.round(y - Y) + "px";
    });
  }
  function kartGuncelle(f) {
    kartlar.forEach((el, i) => {
      const k = KART[i], it = E.o(clamp((f - k.gir) / 16, 0, 1)), ot = E.i(clamp((f - k.cik) / 12, 0, 1)), op = it * (1 - ot);
      if (op <= .002) { if (el._g) { el.style.opacity = "0"; el.style.visibility = "hidden"; el._g = false; } return; }
      const fl = AZ ? 0 : kg * Math.sin(T * 1.1 + i * 2.1) * 5, par = (f - 205) / 70 * -.05 * S * k.d;
      const tx = (1 - it) * k.dx + fare.x * 10 * k.d, ty = (1 - it) * k.dy - ot * 90 + par + fl + fare.y * 6 * k.d;
      const r = lerp(k.r0, k.r1, it) + ot * (i - 1) * 10 + (AZ ? 0 : kg * Math.sin(T * .8 + i) * 1.2), s = .8 + .2 * it;
      el.style.transform = `translate3d(${f1(tx)}px,${f1(ty)}px,0) rotate(${f1(r)}deg) scale(${s.toFixed(3)})`;
      el.style.opacity = op.toFixed(3);
      el.style.visibility = "visible";
      el._g = true;
    });
  }

  function metinGuncelle(p) {
    const i = bolum(p);
    dolu.style.transform = `scaleY(${Math.round(p * 1000) / 1000})`;
    ipucu.classList.toggle("gizle", p > .015);
    if (i === aktif) return;
    aktif = i;
    metinler.forEach((m, k) => {
      m.classList.toggle("on", k === i);
      m.classList.toggle("ust", k < i);
      m.setAttribute("aria-hidden", String(k !== i));
      $$("a,button", m).forEach(a => a.tabIndex = k === i ? 0 : -1);
    });
    noktalar.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-current", k === i ? "step" : "false"); });
  }

  function olc() {
    const r = kap.getBoundingClientRect(), span = kap.offsetHeight - yapis.offsetHeight;
    Pt = clamp((basY - r.top) / Math.max(1, span), 0, 1);
    Damla.hedefle(r.bottom - yapis.offsetHeight * .4 > basY ? 1 : .42);
  }
  const kaydirY = p => kap.getBoundingClientRect().top + scrollY - basY + p * (kap.offsetHeight - yapis.offsetHeight);

  function statik(zorla) {
    P = Pt;
    metinGuncelle(P);
    const b = bolum(P), f = STATIK[b];
    if (!zorla && f === statikKare && cizilen === f) return;
    statikKare = f;
    ciz(f);
    kartGuncelle(b === 1 ? 214 : f);
  }

  noktalar.forEach(b => b.addEventListener("click", () => {
    const v = [0, pOf(204), 1][+b.dataset.git];
    scrollTo({ top: kaydirY(v) + (v === 1 ? -2 : 0), behavior: AZ ? "auto" : "smooth" });
  }));
  alan.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = alan.getBoundingClientRect();
    fare.tx = clamp(((e.clientX - r.left) / r.width - .5) * 2, -1, 1);
    fare.ty = clamp(((e.clientY - r.top) / r.height - .5) * 2, -1, 1);
    uyandir();
  });
  alan.addEventListener("pointerleave", () => { fare.tx = 0; fare.ty = 0; uyandir(); });
  new IntersectionObserver(es => es.forEach(e => { gorunur = e.isIntersecting; if (gorunur) uyandir(); }), { rootMargin: "60px" }).observe(kap);

  /* ilk kare hemen; geri kalanı sayfa yüklendikten sonra */
  kuyruk = sira();
  indir(1);
  if (document.readyState === "complete") setTimeout(basla, 0);
  else { addEventListener("load", () => setTimeout(basla, 0), { once: true }); setTimeout(basla, 2500); }

  return {
    boyut, olc, statik,
    uyandirici(fn) { uyandir = fn; },
    /* true dönerse bir sonraki karede de çizilmeli: kaydırma oturana, fare izi
       durulana ve kartlar dinlenene kadar; sonra döngü uyur */
    tik(dt, etkin) {
      const k = 1 - Math.pow(.0009, dt);
      P += (Pt - P) * k;
      if (Math.abs(Pt - P) < 1e-5) P = Pt;
      const g = etkin ? 1 : 0;
      kg += (g - kg) * Math.min(1, dt * 2.2);
      if (Math.abs(g - kg) < .002) kg = g;
      if (kg > 0) T += dt;
      fare.x += (fare.tx - fare.x) * Math.min(1, dt * 4);
      fare.y += (fare.ty - fare.y) * Math.min(1, dt * 4);
      if (Math.abs(fare.tx - fare.x) < 1e-3) fare.x = fare.tx;
      if (Math.abs(fare.ty - fare.y) < 1e-3) fare.y = fare.ty;
      if (!gorunur) { P = Pt; metinGuncelle(P); return false; }
      metinGuncelle(P);
      const fk = kareOf(P), f = Math.round(fk);
      if (!durum[f]) oncele(f);
      ciz(f);
      kartGuncelle(fk);
      const kartVar = kartlar.some(el => el._g);
      return P !== Pt || fare.x !== fare.tx || fare.y !== fare.ty || (kartVar && (kg > 0 || g > 0));
    },
    /* galeri görselleri ve testler için */
    test: {
      kareY: f => kaydirY(pOf(f)),
      hazir: f => durum[f] === 2,
      cizilen: () => cizilen,
      yuklu: () => yuklu,
    },
  };
})();

/* ---------- başlatma ---------- */
filtreSec("hepsi");
sepetCiz();
yapGuncelle();
Damla.kur();
Sahne.boyut();
Sahne.olc();
window.__salla = Sahne.test;

let rz;
addEventListener("resize", () => {
  clearTimeout(rz);
  rz = setTimeout(() => { Damla.kur(); Sahne.boyut(); Sahne.olc(); pilYerlestir(); if (AZ) { Damla.sabit(); Sahne.statik(true); } }, 120);
});
addEventListener("scroll", () => Sahne.olc(), { passive: true });
if (document.fonts && document.fonts.load) {
  Promise.all([document.fonts.load('800 64px "Funnel Display"'), document.fonts.load('600 10px "Onest"'), document.fonts.load('500 10px "Onest"')])
    .then(() => { Sahne.boyut(); pilYerlestir(); if (AZ) Sahne.statik(true); }).catch(() => {});
}

if (AZ) {
  Damla.sabit();
  Sahne.statik(true);
  let bek = false;
  addEventListener("scroll", () => {
    if (bek) return;
    bek = true;
    requestAnimationFrame(() => { bek = false; Sahne.statik(false); Damla.sabit(); });
  }, { passive: true });
} else {
  /* Tek çizim döngüsü; yalnızca bir şey hareket ederken döner. Kullanıcı
     ETKIN_MS boyunca dokunmazsa damla ve kart salınımı yumuşakça durulur ve
     döngü uyur (iPhone'da pil ve ısınma). Kaydırma, imleç, dokunma uyandırır. */
  const ETKIN_MS = 2500;
  let son = 0, id = 0, sonEtk = performance.now();
  const dongu = now => {
    id = 0;
    const dt = son ? Math.min(.05, Math.max(0, (now - son) / 1000)) : 1 / 60;
    son = now;
    const etkin = !document.hidden && now - sonEtk < ETKIN_MS;
    const a = Damla.tik(dt, etkin), b = Sahne.tik(dt, etkin);
    if (a || b) id = requestAnimationFrame(dongu); else son = 0;
  };
  const uyandir = () => { if (!id) id = requestAnimationFrame(dongu); };
  const etkinlik = () => { sonEtk = performance.now(); uyandir(); };
  for (const o of ["scroll", "wheel", "pointermove", "pointerdown", "touchstart", "keydown", "resize"]) addEventListener(o, etkinlik, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) etkinlik(); });
  Sahne.uyandirici(uyandir);
  uyandir();
}
})();
