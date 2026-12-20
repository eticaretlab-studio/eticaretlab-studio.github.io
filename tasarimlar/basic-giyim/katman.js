/* KATMAN sayfa davranışları: askı rayı, ızgara, ürün sayfası, sepet */
(() => {
"use strict";
if (!document.getElementById("ray-raf")) return;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TL = (n) => n.toLocaleString("tr-TR") + " TL";
const kis = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const yumus = (t) => t * t * (3 - 2 * t);
const iki = (n) => String(n).padStart(2, "0");
const azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
const kaba = matchMedia("(hover: none), (pointer: coarse)");
const kaydirMi = () => azalt || kaba.matches || innerWidth < 760;
const ESIK = 3000;

// ---------- ürünler
const MODEL = {
  dongu: { ad: "Döngü Hoodie", kat: "hoodie", fiyat: 2490, gram: "420 g/m² ağır pamuk", yapi: "3 iplik şardonlu, kanguru cep", kalip: "Düşük omuz, bol kesim" },
  rota: { ad: "Rota Fermuarlı Hoodie", kat: "hoodie", fiyat: 2790, gram: "420 g/m² ağır pamuk", yapi: "3 iplik şardonlu, metal fermuar", kalip: "Düşük omuz, rahat kesim" },
  taban: { ad: "Taban Sweatshirt", kat: "sweat", fiyat: 1990, gram: "380 g/m² pamuk", yapi: "3 iplik, ribanalı yaka ve etek", kalip: "Rahat kesim" },
  agir: { ad: "Ağır Tişört", kat: "tisort", fiyat: 990, gram: "280 g/m² süprem", yapi: "Kalın yaka ribanası, çift iğne etek", kalip: "Bol kesim, düşük omuz" },
  kusak: { ad: "Kuşak Şişme Mont", kat: "dis", fiyat: 5490, gram: "Geri dönüştürülmüş dolgu", yapi: "Su itici dış yüz, fermuarlı cepler", kalip: "Normal kesim, dik yaka" },
  atolye: { ad: "Atölye Gömlek Ceket", kat: "dis", fiyat: 3290, gram: "340 g/m² kalın dimi", yapi: "Kapaklı göğüs cepleri, düğmeli ön", kalip: "Rahat kesim" },
  kuzu: { ad: "Kuzu Polar Ceket", kat: "dis", fiyat: 2890, gram: "Kıvırcık tüylü kuzu polar", yapi: "Dik yaka, boydan fermuar", kalip: "Rahat kesim" },
};
// renk: [model, renk adı, renk tonu, ön en/boy, ön kanca x, arka en/boy, arka kanca x]
const RENK = {
  "hoodie-yesil": ["dongu", "Orman", "#24382D", 0.7253, 0.491, 0.6976, 0.49],
  "hoodie-yulaf": ["dongu", "Yulaf", "#DCC8B0", 0.7136, 0.49, 0.7025, 0.487],
  "hoodie-siyah": ["dongu", "Siyah", "#1B1B1C", 0.6962, 0.493, 0.6187, 0.492],
  "zip-antrasit": ["rota", "Antrasit", "#4C4B4E", 0.6954, 0.489, 0.6867, 0.489],
  "sweat-lacivert": ["taban", "Lacivert", "#1F2639", 0.6965, 0.495, 0.7196, 0.493],
  "sweat-gri": ["taban", "Gri melanj", "#A8A8A8", 0.7053, 0.495, 0.7098, 0.489],
  "tisort-kum": ["agir", "Kum", "#E0CEB6", 0.7302, 0.495, 0.7838, 0.494],
  "tisort-siyah": ["agir", "Siyah", "#1B1B1C", 0.7431, 0.493, 0.744, 0.494],
  "mont-lacivert": ["kusak", "Lacivert", "#2E354E", 0.8838, 0.496, 0.7783, 0.493],
  "gomlek-antrasit": ["atolye", "Antrasit", "#434345", 0.7152, 0.502, 0.7342, 0.489],
  "polar-kahve": ["kuzu", "Kahve", "#4A3222", 0.7892, 0.493, 0.7739, 0.489],
};
const SET = {
  raf: ["mont-lacivert", "gomlek-antrasit", "hoodie-yesil", "hoodie-yulaf", "sweat-lacivert", "tisort-kum", "zip-antrasit", "polar-kahve", "tisort-siyah", "sweat-gri", "hoodie-siyah"],
  gece: ["hoodie-siyah", "mont-lacivert", "zip-antrasit", "gomlek-antrasit", "polar-kahve", "sweat-lacivert", "tisort-siyah", "hoodie-yesil"],
};
const ID = {};
const URUN = Object.entries(RENK).map(([id, [m, renk, ton, ...o]]) => (ID[id] = { id, m, renk, ton, o, ...MODEL[m] }));
const setUrun = (set) => SET[set].map((id) => ID[id]);
const kardes = (u) => URUN.filter((x) => x.m === u.m);
// fotoğraflar: u/<id>-on|arka[-k].webp, kanca ucu görselin en üstünde
const foto = (u, yuz = "on", tam) => `u/${u.id}-${yuz}${tam ? "" : "-k"}.webp`;
const olc = (u, yuz = "on") => (yuz === "arka" ? { eb: u.o[2], kx: u.o[3] } : { eb: u.o[0], kx: u.o[1] });
const kucukImg = (u, yuz, ek) => { const { eb, kx } = olc(u, yuz); return `<img src="${foto(u, yuz)}" width="${Math.round(560 * eb)}" height="560" style="--kx:${kx}" decoding="async" ${ek}>`; };

// ---------- bildirim
let bz;
function bildir(m) { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bz); bz = setTimeout(() => b.classList.remove("on"), 2600); }

// ---------- askı rayı
const askiHTML = (u, koyu) => {
  const { eb, kx } = olc(u), k = foto(u);
  return `<button class="aski" type="button" data-id="${u.id}" aria-label="${u.ad}, ${u.renk}, ${TL(u.fiyat)}" style="--eb:${eb};--kx:${kx};--m:url(${k})">` +
    `<span class="a-don"><img class="a-g" src="${k}" srcset="${k} 1x, ${foto(u, "on", 1)} 2x" alt="" width="${Math.round(560 * eb)}" height="560" draggable="false" decoding="async"${koyu ? ' loading="lazy"' : ""}>` +
    (koyu ? '<i class="a-isik a-kenar"></i><i class="a-isik a-parla"></i>' : "") +
    `<i class="a-isik a-sol"></i><i class="a-isik a-sag"></i></span>` +
    `<span class="etiket"><i></i>${TL(u.fiyat)}</span></button>`;
};
const LAMBA = [0.18, 0.5, 0.82];
let dRaf = 0; // ray döngüsü (aşağıda dongu/uyandir)

class Ray {
  constructor(kok, set, o = {}) {
    this.kok = kok; this.iz = $(".ray-iz", kok); this.o = o; this.set = set;
    this.urunler = setUrun(set);
    this.iz.innerHTML = this.urunler.map((u) => askiHTML(u, o.koyu)).join("");
    this.el = $$(".aski", this.iz).map((b) => ({ b, don: b.firstElementChild, sol: $(".a-sol", b), sag: $(".a-sag", b), kenar: $(".a-kenar", b), parla: $(".a-parla", b), sw: 0, sv: 0, z: -1, dis: false }));
    this.off = 0; this.offT = 0; this.fx = 0; this.mx = 0; this.ust = false; this.yog = 0;
    this.gorunur = true; this.surukle = null; this.engel = false; this.ilk = true; this.mod = "";
    this.nokta = o.nokta ? $(o.nokta) : null;
    if (this.nokta) this.nokta.innerHTML = this.urunler.map(() => "<i></i>").join("");
    this.bagla();
    new IntersectionObserver((g) => { this.gorunur = g[0].isIntersecting; uyandir(); }, { rootMargin: "120px" }).observe(o.gozle || kok);
  }
  kur() {
    const eski = this.mod;
    this.mod = kaydirMi() ? "kaydir" : this.o.pin ? "pin" : "serbest";
    const hedef = this.o.wHedef || this.kok;
    if (this.mod === "kaydir") {
      hedef.style.removeProperty("--w");
      this.kok.style.removeProperty("--ust");
      this.el.forEach((e) => { e.b.style.transform = ""; e.b.style.visibility = ""; });
      if (this.o.pin) $("#ust").style.height = "";
      requestAnimationFrame(() => {
        this.w = this.el[0].b.offsetWidth;
        this.merkez = this.el.map((e) => e.b.offsetLeft + this.w / 2);
        this.s = this.merkez[1] - this.merkez[0];
        if (eski !== "kaydir") { const i = this.o.bas ?? 0; this.iz.scrollLeft = this.merkez[i] - this.iz.clientWidth / 2; this.sonSl = this.iz.scrollLeft; }
        this.kirli = true; uyandir();
      });
      return;
    }
    this.cw = this.kok.clientWidth;
    let w;
    const dik = innerHeight > innerWidth * 1.05;
    if (this.o.pin) w = kis(Math.min(this.cw * (dik ? 0.44 : this.cw < 1000 ? 0.29 : 0.245), (this.kok.clientHeight - 30) / 1.25), 150, 400);
    else w = kis(this.cw * (this.cw < 1000 ? 0.2 : 0.17), 150, 250);
    this.w = w;
    hedef.style.setProperty("--w", w.toFixed(1) + "px");
    if (this.o.pin) this.kok.style.setProperty("--ust", kis((this.kok.clientHeight - w * 1.3) * 0.3, 10, 130).toFixed(0) + "px");
    this.s = w * (this.o.aralik || 0.7);
    const top = (this.el.length - 1) * this.s + w, kenar = Math.max(18, this.cw * 0.03);
    if (top <= this.cw - kenar * 2) { this.pad = (this.cw - top) / 2; this.minOff = 0; }
    else { this.pad = kenar; this.minOff = this.cw - top - kenar * 2; }
    if (this.o.pin) {
      this.pinLen = Math.round(-this.minOff * 1.2);
      const g = $("#ust");
      g.style.height = `calc(100svh - var(--bas-h) + ${this.pinLen}px)`;
      this.pinBas = g.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bas-h"));
    }
    this.offT = kis(this.offT, this.minOff, 0);
    uyandir();
    if (this.ilk) {
      this.ilk = false;
      this.off = this.offT + (azalt ? 0 : this.cw * 0.75);
      this.fx = this.cw / 2;
    }
  }
  bagla() {
    const k = this.kok;
    k.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || this.mod === "kaydir") return;
      const r = this.iz.getBoundingClientRect();
      this.mx = e.clientX - r.left;
      this.ust = e.clientY > r.top - 30 && e.clientY < r.top + this.w * 1.28;
      uyandir();
    });
    k.addEventListener("pointerleave", () => { this.ust = false; });
    k.addEventListener("pointerdown", (e) => {
      if (this.mod === "kaydir" || e.button !== 0 || e.pointerType === "touch") return;
      this.surukle = { x0: e.clientX, off0: this.offT, son: e.clientX, v: 0, oynadi: false };
    });
    addEventListener("pointermove", (e) => {
      const s = this.surukle;
      if (!s) return;
      const dx = e.clientX - s.x0;
      if (!s.oynadi && Math.abs(dx) > 6) { s.oynadi = true; this.kok.classList.add("suruk"); }
      if (!s.oynadi) return;
      s.v = e.clientX - s.son; s.son = e.clientX;
      this.kaydirTo(s.off0 + dx);
    });
    addEventListener("pointerup", () => {
      const s = this.surukle;
      if (!s) return;
      this.surukle = null; this.kok.classList.remove("suruk");
      if (s.oynadi) {
        this.engel = true; setTimeout(() => (this.engel = false), 0);
        if (this.mod === "serbest") this.kaydirTo(this.offT + s.v * 9);
      }
    });
    k.addEventListener("click", (e) => {
      if (this.engel) { e.preventDefault(); e.stopPropagation(); return; }
      const b = e.target.closest(".aski");
      if (b) urunAc(b.dataset.id, b, this.set);
    }, true);
    k.addEventListener("wheel", (e) => {
      if (this.mod === "kaydir") return;
      const yatay = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!yatay) return;
      const d = e.deltaX || e.deltaY;
      const once = this.offT;
      this.kaydirTo(this.offT - d);
      if (this.offT !== once || this.mod === "pin") e.preventDefault();
    }, { passive: false });
    this.iz.addEventListener("focusin", (e) => {
      const b = e.target.closest(".aski");
      if (!b || this.mod === "kaydir") return;
      const i = this.el.findIndex((x) => x.b === b);
      this.kaydirTo(this.cw / 2 - (this.pad + i * this.s + this.w / 2));
      this.ust = true; this.odakI = i;
    });
    this.iz.addEventListener("focusout", () => { this.ust = false; this.odakI = null; });
    this.iz.addEventListener("scroll", () => { this.kirli = true; uyandir(); }, { passive: true });
    k.addEventListener("pointerdown", uyandir, { passive: true });
  }
  kaydirTo(off) {
    off = kis(off, this.minOff, 0);
    if (this.mod === "pin") {
      const p = this.minOff ? off / this.minOff : 0;
      scrollTo({ top: this.pinBas + p * this.pinLen, behavior: "instant" });
    } else this.offT = off;
    uyandir();
  }
  // dönüşe göre yan gölge; gece rayında lamba ve takip ışığına göre aydınlatma
  isik(e, a, kat, L) {
    const g = (Math.abs(a) / 70) * kat;
    e.sag.style.opacity = a > 0 ? g.toFixed(3) : "0";
    e.sol.style.opacity = a < 0 ? g.toFixed(3) : "0";
    if (e.parla) { e.parla.style.opacity = L.toFixed(3); e.kenar.style.opacity = (1 - 0.5 * L).toFixed(3); }
  }
  // true: bir sonraki kareye de ihtiyaç var (askılar hafifçe sallanıyor); false: hareket yok, döngü uyuyabilir
  tick(now) {
    if (!this.gorunur || !this.mod) return false;
    if (this.mod === "kaydir") return this.tickKaydir(now);
    let p;
    if (this.mod === "pin") {
      p = this.pinLen > 0 ? kis((scrollY - this.pinBas) / this.pinLen, 0, 1) : 0;
      this.offT = this.minOff * p;
    } else p = this.minOff ? this.offT / this.minOff : 0;
    if (this.o.ilerleme) this.o.ilerleme.style.transform = `scaleX(${(0.08 + 0.92 * p).toFixed(4)})`;
    const once = this.off;
    this.off += (this.offT - this.off) * (azalt ? 1 : 0.1);
    const vOff = this.off - once;
    let fxT = this.cw / 2 + Math.sin(now * 0.00032) * this.cw * 0.06;
    if (this.odakI != null) fxT = this.pad + this.odakI * this.s + this.off + this.w / 2;
    else if (this.ust) fxT = this.mx;
    const onceFx = this.fx;
    this.fx += (fxT - this.fx) * (this.ust ? 0.16 : 0.04);
    const vFx = this.fx - onceFx;
    this.yog += ((this.ust ? 1 : 0) - this.yog) * 0.07;
    const y = this.yog, R = this.s * lerp(1.9, 1.35, y), maxA = lerp(54, 66, y), sc = lerp(0.03, 0.07, y), per = Math.round(this.w * 4.4);
    for (let i = 0; i < this.el.length; i++) {
      const e = this.el[i];
      const x = this.pad + i * this.s + this.off;
      const d = x + this.w / 2 - this.fx;
      const es = yumus(Math.min(1, Math.abs(d) / R));
      const a = -Math.sign(d) * es * maxA;
      const yakin = Math.max(0, 1 - Math.abs(d) / (this.s * 1.4));
      e.sv += -vFx * 0.028 * yakin * y - vOff * 0.016 - e.sw * 0.013;
      e.sv *= 0.935;
      e.sw = kis(e.sw + e.sv, -9, 9);
      const dis = x > this.cw + 60 || x + this.w < -60;
      if (dis && e.dis) continue;
      e.dis = dis;
      const salla = azalt ? 0 : e.sw + Math.sin(now * 0.0015 + i * 1.7) * 0.8 * (1 - es);
      e.b.style.transform = `translate3d(${x.toFixed(1)}px,0,0) rotate(${salla.toFixed(2)}deg)`;
      e.don.style.transform = `perspective(${per}px) rotateY(${a.toFixed(2)}deg) scale(${(1 + sc * (1 - es)).toFixed(4)})`;
      const z = 1000 - Math.round(Math.abs(d));
      if (z !== e.z) { e.b.style.zIndex = z; e.z = z; }
      let L = 0;
      if (e.parla) {
        const mx = x + this.w / 2;
        L = Math.max(0, 1 - Math.abs(d) / (this.s * 1.3));
        for (const l of LAMBA) L = Math.max(L, 0.5 * Math.max(0, 1 - Math.abs(mx - l * this.cw) / (this.cw * 0.14)));
      }
      this.isik(e, a, this.o.koyu ? 0.95 : 0.8, L);
    }
    if (this.o.spot) this.o.spot.style.transform = `translate3d(${this.fx.toFixed(1)}px,0,0)`;
    return true;
  }
  tickKaydir() {
    if (!this.merkez) return false;
    const sl = this.iz.scrollLeft, v = sl - (this.sonSl ?? sl);
    this.sonSl = sl;
    let hareket = Math.abs(v) > 0.05 || this.kirli;
    this.el.forEach((e) => { if (Math.abs(e.sw) > 0.02 || Math.abs(e.sv) > 0.02) hareket = true; });
    if (!hareket) return false;
    this.kirli = false;
    const m = sl + this.iz.clientWidth / 2, R = this.s * 1.05, per = Math.round(this.w * 4.2);
    let enYakin = 0, enD = 1e9;
    for (let i = 0; i < this.el.length; i++) {
      const e = this.el[i];
      const d = this.merkez[i] - m;
      if (Math.abs(d) < enD) { enD = Math.abs(d); enYakin = i; }
      const es = yumus(Math.min(1, Math.abs(d) / R));
      const a = -Math.sign(d) * es * 58;
      if (!azalt) { e.sv += -v * 0.012 - e.sw * 0.014; e.sv *= 0.93; e.sw = kis(e.sw + e.sv, -7, 7); } else e.sw = 0;
      e.don.style.transform = `perspective(${per}px) rotateZ(${e.sw.toFixed(2)}deg) rotateY(${a.toFixed(2)}deg) scale(${(1 + 0.05 * (1 - es)).toFixed(4)})`;
      const z = 1000 - Math.round(Math.abs(d));
      if (z !== e.z) { e.b.style.zIndex = z; e.z = z; }
      this.isik(e, a, 0.85, 0.9 * Math.max(0, 1 - Math.abs(d) / (this.s * 1.1)));
    }
    if (this.nokta && this.sonNokta !== enYakin) { $$("i", this.nokta).forEach((n, i) => n.classList.toggle("on", i === enYakin)); this.sonNokta = enYakin; }
    return true;
  }
}

const raylar = [
  new Ray($("#ray-raf"), "raf", { pin: true, aralik: 0.68, ilerleme: $("#ray-ilerleme"), nokta: "#noktalar-raf", bas: 3, gozle: $("#ust") }),
  new Ray($("#ray-gece"), "gece", { aralik: 0.74, koyu: true, spot: $("#spot-takip"), wHedef: $("#gece-sahne"), nokta: "#noktalar-gece", bas: 1, gozle: $("#gece") }),
];
function duzen() {
  document.documentElement.classList.toggle("kaydir", kaydirMi());
  $("#gece-not").textContent = kaba.matches ? "Kaydırarak gezin, ışığın altındaki parçaya dokunun." : "Işığın altındaki parçaya tıklayın, ön ve arkasına bakın.";
  raylar.forEach((r) => r.kur());
}
duzen();
let rz;
addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(duzen, 140); });
kaba.addEventListener?.("change", duzen);
// tek döngü: raylar görünür ve hareketliyken döner; ekran dışında, sekme gizliyken ya da her şey durunca uyur
function dongu(t) {
  dRaf = 0;
  let devam = false;
  raylar.forEach((r) => { if (r.tick(t)) devam = true; });
  if (devam && !document.hidden) dRaf = requestAnimationFrame(dongu);
}
function uyandir() { if (!dRaf && !document.hidden) dRaf = requestAnimationFrame(dongu); }
document.addEventListener("visibilitychange", uyandir);
addEventListener("scroll", uyandir, { passive: true });
uyandir();
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { duzen(); setTimeout(() => document.documentElement.classList.add("hazir"), 120); });

// ---------- başlık rengi
const bas = $("#bas");
let bk = false;
const basGuncelle = () => {
  bk = false;
  const h = bas.offsetHeight + 2;
  const koyu = [$("#gece"), $(".alt")].some((el) => { const r = el.getBoundingClientRect(); return r.top < h && r.bottom > h; });
  const giris = $("#ust").getBoundingClientRect();
  bas.classList.toggle("koyu", koyu);
  bas.classList.toggle("acik", !koyu && giris.bottom < h);
};
addEventListener("scroll", () => { if (!bk) { bk = true; requestAnimationFrame(basGuncelle); } }, { passive: true });
basGuncelle();

// ---------- ızgara
let filtre = "tumu";
const renkDugme = (u, secili, sinif = "") => `<button type="button" data-renk="${u.id}" class="${u.id === secili ? "on" : ""}${sinif}" aria-label="${u.renk}" aria-pressed="${u.id === secili}" title="${u.renk}"><i style="background:${u.ton}"></i></button>`;
function kartHTML(u, k, animasyonsuz) {
  return `<article class="kart" data-id="${u.id}" style="${animasyonsuz ? "animation:none" : `animation-delay:${Math.min(k, 8) * 55}ms`}">` +
    `<div class="k-medya"><button class="k-gorsel" type="button" aria-label="${u.ad}, ${u.renk}: ayrıntıları aç">` +
    `<span class="k-cevir">${kucukImg(u, "on", `class="k-on" alt="${u.ad}, ${u.renk}, önden" loading="lazy"`)}${kucukImg(u, "arka", 'class="k-arka" alt="" loading="lazy"')}</span></button>` +
    `<div class="k-alt-alan" role="group" aria-label="Hızlı ekle"><span>Hızlı ekle</span>${["S", "M", "L", "XL"].map((b) => `<button type="button" data-beden="${b}" aria-label="${b} beden sepete ekle">${b}</button>`).join("")}</div>` +
    `<button class="k-arti" type="button" aria-label="Hızlı ekle">+</button></div>` +
    `<div class="k-bilgi"><div><h3>${u.ad}</h3><p>${u.renk}</p></div><b>${TL(u.fiyat)}</b></div>` +
    `<div class="k-renk">${kardes(u).map((x) => renkDugme(x, u.id)).join("")}</div></article>`;
}
function izgaraCiz() {
  const liste = filtre === "tumu" ? setUrun("raf") : filtre === "gece" ? setUrun("gece") : setUrun("raf").filter((u) => u.kat === filtre);
  let html = liste.map((u, k) => kartHTML(u, k)).join("");
  if (filtre === "tumu") html += `<article class="kart kart-gece" style="animation-delay:${8 * 55}ms"><h3>Gece serisi</h3><p>Sekiz parça, koyu tonlar. Akşamlar için ağır kumaşlar.</p><a class="btn lime" href="#gece">Seriye bak</a></article>`;
  $("#izgara").innerHTML = html;
  $("#izgara-not").textContent = `${liste.length} parça · ${kaba.matches ? "dokunarak ön ve arkasına bakın" : "üzerine gelince arkasını görün"}`;
  $$("#filtre button").forEach((b) => { const on = b.dataset.f === filtre; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
}
izgaraCiz();
$("#filtre").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && b.dataset.f !== filtre) { filtre = b.dataset.f; izgaraCiz(); } });
$("#izgara").addEventListener("click", (e) => {
  const kart = e.target.closest(".kart");
  if (!kart || !kart.dataset.id) return;
  const u = ID[kart.dataset.id];
  const r = e.target.closest("[data-renk]");
  if (r) { if (r.dataset.renk !== u.id) { kart.outerHTML = kartHTML(ID[r.dataset.renk], 0, true); } return; }
  const bd = e.target.closest("[data-beden]");
  if (bd) { sepeteEkle(u, bd.dataset.beden); kart.classList.remove("hizli-acik"); bildir(`Sepete eklendi: ${u.ad}, ${u.renk} · ${bd.dataset.beden}`); return; }
  if (e.target.closest(".k-arti")) { kart.classList.add("hizli-acik"); return; }
  if (e.target.closest(".k-gorsel")) urunAc(u.id, e.target.closest(".k-gorsel"), filtre === "gece" ? "gece" : "raf");
});
const filtreGit = (f) => { if (f && f !== filtre) { filtre = f; izgaraCiz(); } };
$$("[data-filtre]").forEach((a) => a.addEventListener("click", () => { filtreGit(a.dataset.filtre); menuKapat(); }));
$("#seri-gor").addEventListener("click", () => { filtreGit("gece"); $("#parcalar").scrollIntoView({ behavior: azalt ? "auto" : "smooth" }); });

// ---------- ürün sayfası
const sayfa = $("#sayfa"), perde = $("#perde"), salla = $("#s-salla"), cevir = $("#s-cevir");
let aktif = null, liste = [], sira = 0, beden = null, sonOdak = null;
function kilit(on) { document.body.classList.toggle("kilit", on); }
function canlan(sinif) { salla.classList.remove("gir", "sal"); void salla.offsetWidth; salla.classList.add(sinif); }
// önce önbellekteki küçük görsel, büyük fotoğraf çözülünce onunla değiştirilir
function fotoAta(img, u, yuz) {
  const { eb, kx } = olc(u, yuz), tam = foto(u, yuz, 1);
  img.style.setProperty("--kx", kx);
  img.width = Math.round(1100 * eb); img.height = 1100;
  img.dataset.tam = tam;
  img.src = foto(u, yuz);
  img.alt = `${u.ad}, ${u.renk}, ${yuz === "on" ? "önden" : "arkadan"}`;
  const y = new Image();
  y.src = tam;
  y.decode().then(() => { if (img.dataset.tam === tam) img.src = tam; }, () => {});
}
function renkGoster(u) {
  aktif = u;
  const i = liste.indexOf(u);
  if (i >= 0) sira = i;
  fotoAta($("#s-on"), u, "on"); fotoAta($("#s-arka"), u, "arka");
  $("#s-no").textContent = `${iki(sira + 1)} / ${iki(liste.length)}`;
  $("#s-renk-ad").textContent = u.renk;
  $("#s-renk").innerHTML = kardes(u).map((x) => renkDugme(x, u.id)).join("");
}
function doldur(u) {
  beden = null;
  renkGoster(u);
  $("#s-ad").textContent = u.ad;
  $("#s-fiyat").textContent = TL(u.fiyat);
  yuzSec("on");
  $$("#s-beden button").forEach((b) => b.classList.remove("on"));
  const ek = $("#s-ekle"); ek.textContent = "Sepete ekle"; ek.classList.remove("tamam");
  $("#s-detay").innerHTML = [["Kumaş", u.gram], ["Yapı", u.yapi], ["Kalıp", u.kalip], ["Kargo", "1-2 iş günü, 3.000 TL üzeri ücretsiz"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
}
function yuzSec(y) {
  cevir.classList.toggle("arka", y === "arka");
  $$("#s-yuz button").forEach((b) => { const on = b.dataset.yuz === y; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
}
function urunAc(id, kaynak, set = "raf") {
  liste = setUrun(set);
  sira = Math.max(0, liste.indexOf(ID[id]));
  doldur(ID[id]);
  sonOdak = kaynak || document.activeElement;
  sayfa.scrollTop = 0;
  sayfa.classList.add("on"); perde.classList.add("on"); sayfa.setAttribute("aria-hidden", "false"); kilit(true);
  canlan("gir");
  setTimeout(() => sayfa.focus({ preventScroll: true }), 60);
}
function sayfaKapat() {
  if (!sayfa.classList.contains("on")) return false;
  sayfa.classList.remove("on"); sayfa.setAttribute("aria-hidden", "true");
  if (!$("#cekmece").classList.contains("on")) { perde.classList.remove("on"); kilit(false); }
  sonOdak?.focus?.({ preventScroll: true });
  return true;
}
function gez(adim) {
  sira = (sira + adim + liste.length) % liste.length;
  doldur(liste[sira]);
  canlan("gir");
}
$("#s-kapat").addEventListener("click", sayfaKapat);
$("#s-onceki").addEventListener("click", () => gez(-1));
$("#s-sonraki").addEventListener("click", () => gez(1));
$("#s-yuz").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (cevir.classList.contains("arka") !== (b.dataset.yuz === "arka")) { yuzSec(b.dataset.yuz); canlan("sal"); } });
$("#s-renk").addEventListener("click", (e) => { const b = e.target.closest("[data-renk]"); if (!b || b.dataset.renk === aktif.id) return; renkGoster(ID[b.dataset.renk]); canlan("sal"); });
$("#s-beden").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; beden = b.textContent; $$("#s-beden button").forEach((x) => x.classList.toggle("on", x === b)); });
$("#s-ekle").addEventListener("click", () => {
  if (!beden) { const sb = $("#s-beden"); sb.classList.remove("titre"); void sb.offsetWidth; sb.classList.add("titre"); bildir("Önce bedeninizi seçin"); return; }
  sepeteEkle(aktif, beden);
  const ek = $("#s-ekle"); ek.textContent = "Sepete eklendi"; ek.classList.add("tamam");
  bildir(`Sepete eklendi: ${aktif.ad}, ${aktif.renk} · ${beden}`);
  setTimeout(() => { ek.textContent = "Sepete ekle"; ek.classList.remove("tamam"); }, 1800);
});
// sayfada kaydırarak gezinme (dokunmatik)
let sx = null;
$("#s-sahne").addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
$("#s-sahne").addEventListener("touchend", (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) gez(dx < 0 ? 1 : -1); });

// ---------- sepet
const sepet = [];
function sepeteEkle(u, b, adet = 1) {
  const k = sepet.find((s) => s.id === u.id && s.beden === b);
  if (k) k.adet += adet; else sepet.push({ id: u.id, beden: b, adet });
  sepetCiz();
  const sb = $("#sepet-btn"); sb.classList.remove("sepet-zipla"); void sb.offsetWidth; sb.classList.add("sepet-zipla");
}
function sepetCiz() {
  const say = sepet.reduce((a, s) => a + s.adet, 0);
  const top = sepet.reduce((a, s) => a + ID[s.id].fiyat * s.adet, 0);
  $("#sepet-say").textContent = say;
  $("#ck-baslik").textContent = `Sepet (${say})`;
  const kalan = Math.max(0, ESIK - top);
  const kg = $("#ck-kargo");
  kg.classList.toggle("tam", !kalan && top > 0);
  kg.innerHTML = (top === 0 ? `${TL(ESIK)} üzeri siparişlerde kargo ücretsiz` : kalan ? `Ücretsiz kargoya <b>${TL(kalan)}</b> kaldı` : "Kargo bizden, siparişiniz ücretsiz gönderilecek") +
    `<div class="bar"><i style="transform:scaleX(${Math.min(1, top / ESIK).toFixed(3)})"></i></div>`;
  $("#ck-liste").innerHTML = sepet.length
    ? sepet.map((s, i) => { const u = ID[s.id]; return `<div class="ck-oge" data-i="${i}"><div class="ck-gorsel">${kucukImg(u, "on", 'alt=""')}</div><div><h4>${u.ad}</h4><p>${u.renk} · ${s.beden}</p><div class="ck-adet"><button type="button" data-islem="-" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-islem="+" aria-label="Artır">+</button></div></div><div class="ck-sag"><b>${TL(u.fiyat * s.adet)}</b><button class="ck-sil" type="button" data-islem="sil">Kaldır</button></div></div>`; }).join("")
    : `<div class="ck-bos"><p>Sepetiniz şimdilik boş.</p><button class="btn koyu" type="button" data-islem="don">Askıya dön</button></div>`;
  $("#ck-alt").innerHTML = sepet.length ? `<div class="ck-toplam"><span>Ara toplam</span><span>${TL(top)}</span></div><small>Kargo ve indirimler ödeme adımında hesaplanır.</small><button class="btn koyu" type="button" id="odeme">Ödemeye geç</button>` : "";
}
sepetCiz();
function cekmeceAc() { const c = $("#cekmece"); c.classList.add("on"); c.setAttribute("aria-hidden", "false"); perde.classList.add("on"); kilit(true); setTimeout(() => c.focus({ preventScroll: true }), 60); }
function cekmeceKapat() {
  const c = $("#cekmece");
  if (!c.classList.contains("on")) return false;
  c.classList.remove("on"); c.setAttribute("aria-hidden", "true");
  if (!sayfa.classList.contains("on")) { perde.classList.remove("on"); kilit(false); }
  return true;
}
$("#sepet-btn").addEventListener("click", cekmeceAc);
$("#ck-kapat").addEventListener("click", cekmeceKapat);
$("#ck-liste").addEventListener("click", (e) => {
  const b = e.target.closest("[data-islem]");
  if (!b) return;
  if (b.dataset.islem === "don") { cekmeceKapat(); sayfaKapat(); $("#ust").scrollIntoView({ behavior: azalt ? "auto" : "smooth" }); return; }
  const i = +b.closest(".ck-oge").dataset.i, s = sepet[i];
  if (b.dataset.islem === "+") s.adet++;
  else if (b.dataset.islem === "-") { s.adet--; if (!s.adet) sepet.splice(i, 1); }
  else sepet.splice(i, 1);
  sepetCiz();
});
$("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
perde.addEventListener("click", () => { if (!cekmeceKapat()) sayfaKapat(); else if (sayfa.classList.contains("on")) sayfaKapat(); });

// ---------- menü, demo düğmeleri, bülten, klavye
const mm = $("#mmenu"), mb = $("#menu-btn");
function menuKapat() { if (!mm.classList.contains("on")) return false; mm.classList.remove("on"); mm.setAttribute("aria-hidden", "true"); mb.setAttribute("aria-expanded", "false"); kilit(false); return true; }
mb.addEventListener("click", () => { mm.classList.add("on"); mm.setAttribute("aria-hidden", "false"); mb.setAttribute("aria-expanded", "true"); kilit(true); });
$("#mm-kapat").addEventListener("click", menuKapat);
$$("#mmenu nav a").forEach((a) => a.addEventListener("click", menuKapat));
$$("[data-demo]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); bildir(`Demo: ${b.dataset.demo.toLocaleLowerCase("tr-TR")} bu tasarımda gösterilmiyor`); }));
$("#bulten").addEventListener("submit", (e) => {
  e.preventDefault();
  const i = $("#bulten-e");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())) { bildir("Geçerli bir e-posta adresi yazın"); i.focus(); return; }
  i.value = ""; bildir("Teşekkürler, yeni renklerde ilk siz duyacaksınız");
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if (!sayfaKapat()) if (!cekmeceKapat()) menuKapat(); }
  if (sayfa.classList.contains("on") && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("input")) gez(e.key === "ArrowRight" ? 1 : -1);
});
})();
