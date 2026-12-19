/* KATMAN giysi kütüphanesi: tüm ürünler SVG ile çizilir, fotoğraf yok */
(() => {
"use strict";
const W = 400, H = 480;
// ---------- renk yardımcıları
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
const lum = (h) => { const [r, g, b] = hx(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
const olc = (h, f, s) => { const c = hx(h).map((v) => v * f); const m = (c[0] + c[1] + c[2]) / 3; return hex(c.map((v) => m + (v - m) * s)); };
const f3 = (n) => +n.toFixed(3);

// yol aynalama (x -> 400 - x), yalnız mutlak M L C Q komutları
const ayna = (d) => {
  let cmd = "", k = 0;
  return d.replace(/[A-Za-z]|-?\d*\.?\d+/g, (t) => {
    if (/[A-Za-z]/.test(t)) { cmd = t; k = 0; return t; }
    let v = +t;
    if ("MLCQ".includes(cmd) && k % 2 === 0) v = W - v;
    k++;
    return String(+v.toFixed(2));
  });
};
const ayna1 = (ek) => ek.replace(/translate\((-?[\d.]+),/, (m, x) => `translate(${-x},`);
const aynaIz = (list, dy = 0, kat = 0.9) => list.map(([d, t, w, op, bl, ek = ""]) => {
  let e = ayna1(ek);
  if (dy) e = e.includes('transform="') ? e.replace('transform="', `transform="translate(0,${dy}) `) : e + ` transform="translate(0,${dy})"`;
  return [ayna(d), t, w, op * kat, bl, e];
});

const RENKLER = {
  yulaf: { ad: "Yulaf", c: "#D3C6AE" },
  krem: { ad: "Krem", c: "#EAE5D8" },
  antrasit: { ad: "Antrasit", c: "#424448" },
  lacivert: { ad: "Lacivert", c: "#28324D" },
  orman: { ad: "Orman", c: "#33553F" },
  melanj: { ad: "Gri melanj", c: "#A9ABAD", melanj: true },
  siyah: { ad: "Siyah", c: "#232427" },
};

function palet(rk) {
  const R = RENKLER[rk], b = R.c, L = lum(b), koyu = L < 0.2;
  return {
    b, L, koyu, melanj: !!R.melanj,
    s1: olc(b, 0.84, 1.06),
    s2: olc(b, 0.66, 1.12),
    s3: olc(b, koyu ? 0.5 : 0.46, 1.18),
    h1: mix(b, "#fff", koyu ? 0.13 : 0.26),
    h2: mix(b, "#fff", koyu ? 0.26 : 0.5),
    ko: koyu ? 0.5 : 1,
    ao: koyu ? 1.75 : 0.9,
  };
}

// ---------- çizim tuvali
function Tuval(P) { this.P = P; this.d = []; this.o = []; this.u = []; this.n = 0; }
Tuval.prototype.ton = function (t) {
  const P = this.P;
  return ({ k: [P.s2, P.ko], kk: [P.s3, P.ko], a: [P.h1, P.ao], aa: [P.h2, P.ao], s: ["#000", 1], w: ["#fff", 1] })[t];
};
Tuval.prototype.izler = function (list) {
  const kova = {};
  for (const [d, t, w, op, bl = 3, ek = ""] of list) {
    const [c, m] = this.ton(t);
    const n = d.match(/-?\d*\.?\d+/g).map(Number), xs = [], ys = [];
    for (let i = 0; i < n.length - 1; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); }
    const bw = Math.max(...xs) - Math.min(...xs), bh = Math.max(...ys) - Math.min(...ys);
    const sc = bw < 1.5 || bh < 1.5 ? c : `url(#t${t}${bh > bw ? "v" : "h"})`;
    (kova[bl] = kova[bl] || []).push(`<path d="${d}" stroke="${sc}" stroke-opacity="${f3(Math.min(1, op * m))}" stroke-width="${w}" ${ek}/>`);
  }
  return Object.keys(kova).map((bl) => `<g filter="url(#b${bl})" fill="none" stroke-linecap="round" stroke-linejoin="round">${kova[bl].join("")}</g>`).join("");
};
Tuval.prototype.klip = function (d) { const id = "k" + this.n++; this.d.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`); return id; };
// parça: taban renk + hacim gradyanı + kırışıklar + yalnız siluet kenarında koyulaşma
Tuval.prototype.parca = function (d, o = {}) {
  const P = this.P, id = this.klip(d);
  if (o.birlik !== false) this.u.push(d);
  let s = `<path d="${d}" fill="${o.fill || P.b}"/>`;
  if (o.desen) s += `<path d="${d}" fill="url(#${o.desen})"/>`;
  if (o.g !== "") s += `<path d="${d}" fill="url(#${o.g || "gv"})"/>`;
  s += `<g clip-path="url(#${id})">`;
  if (o.ic) s += o.ic;
  if (o.iz) s += this.izler(o.iz);
  const eo = o.eo ?? 0.42;
  if (eo) s += `<path d="${o.ed || d}" fill="none" stroke="${P.s3}" stroke-opacity="${f3(eo * P.ko)}" stroke-width="${o.ew ?? 30}" stroke-linecap="round" filter="url(#b${o.eb ?? 4})"/>`;
  if (o.son) s += o.son;
  s += `</g>`;
  if (o.ust) s += o.ust;
  this.o.push(s);
  return id;
};
Tuval.prototype.ekle = function (s) { this.o.push(s); };
Tuval.prototype.dikis = function (d, o = {}) {
  const P = this.P;
  const kesik = o.kesik ? ` stroke-dasharray="${o.kesik}"` : "";
  return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${P.s3}" stroke-opacity="${f3(Math.min(1, (o.op ?? 0.5) * P.ko))}" stroke-width="${o.w ?? 1.2}"${kesik}/>` +
    `<path d="${d}" stroke="${P.h1}" stroke-opacity="${f3((o.ho ?? 0.3) * (P.koyu ? 0.4 : 1))}" stroke-width="${(o.w ?? 1.2) * 0.6}" transform="translate(${o.dx ?? 0.8},${o.dy ?? 0.7})"${kesik}/></g>`;
};
// büzgü kırışıkları (ribanaya girerken): kısa dikey kıvrımlar
const buzgu = (xs, y, boy, ton = 1) => {
  const l = [];
  xs.forEach((x, i) => {
    const b = boy * (0.7 + ((i * 37) % 10) / 22);
    l.push([`M${x},${y} Q${x + 2.5},${y - b * 0.5} ${x - 1},${y - b}`, "k", 4.5, 0.3 * ton, 2]);
    l.push([`M${x + 5},${y} Q${x + 7.5},${y - b * 0.45} ${x + 4},${y - b * 0.85}`, "a", 3.5, 0.2 * ton, 2]);
  });
  return l;
};
// askı kancası (krom)
Tuval.prototype.kanca = function (y0 = 84) {
  const d = `M200,${y0} L200,26 C200,13 211,6 217.5,10.5 C220,12.5 221,13.5 221.4,15`;
  this.o.push(`<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#4f5358" stroke-width="5"/><path d="${d}" stroke="url(#krom)" stroke-width="3.8"/><path d="M199.1,${y0} L199.1,27 C199.1,15.5 207,9.5 213,9.6" stroke="#fff" stroke-opacity=".75" stroke-width="1"/></g>`);
};

// ---------- sweatshirt ailesi
const GOVDE = "M172,76 C148,84 122,98 100,116 C106,138 110,160 112,186 C108,256 108,338 110,402 Q155,410 200,409 Q245,410 290,402 C292,338 292,256 288,186 C290,160 294,138 300,116 C278,98 252,84 228,76 Q200,88 172,76 Z";
const GOVDE_KENAR = "M100,116 C106,138 110,160 112,186 C108,256 108,338 110,402 Q155,410 200,409 Q245,410 290,402 C292,338 292,256 288,186 C290,160 294,138 300,116";
const KOL = "M100,114 C82,124 66,142 59,172 C52,238 50,304 51,371 Q77,378 104,371 C106,302 110,244 118,190 C112,162 107,138 100,114 Z";
const KOL_KENAR = "M100,114 C82,124 66,142 59,172 C52,238 50,304 51,371 M104,371 C106,302 110,244 118,190";
const MANSET = "M52,367 Q77,374 101,367 C100,383 99,398 98,411 Q77,416 55,411 C54,398 53,383 52,367 Z";
const ETEK = "M113,396 Q200,405 287,396 C287,413 286,426 285,438 Q200,445 115,438 C114,426 113,413 113,396 Z";
const OMUZ_DIKIS = "M100,115 C106,138 111,162 117.5,190";

const govdeIz = (o = {}) => [
  ["M128,112 C142,140 152,176 158,220", "k", 16, 0.3, 4],
  ["M140,108 C154,138 164,174 170,214", "a", 11, 0.22, 4],
  ["M272,114 C258,144 248,180 243,224", "k", 16, 0.26, 4],
  ["M260,110 C247,140 236,176 230,218", "a", 10, 0.17, 4],
  ["M116,182 C132,196 146,214 154,238", "k", 8, 0.34, 3],
  ["M122,176 C138,190 152,206 160,228", "a", 5, 0.16, 2],
  ["M284,182 C268,198 256,216 248,240", "k", 8, 0.3, 3],
  ["M146,244 C144,292 148,342 146,392", "k", 15, o.cep ? 0.12 : 0.22, 4],
  ["M159,240 C159,292 161,342 159,390", "a", 10, 0.15, 4],
  ["M254,248 C256,300 252,350 255,394", "k", 15, o.cep ? 0.12 : 0.22, 4],
  ["M241,252 C241,300 239,350 242,392", "a", 9, 0.13, 4],
  ["M200,150 C197,220 203,290 200,370", "k", 30, 0.06, 5],
  ["M112,397 Q200,408 288,397", "kk", 10, 0.55, 2],
  ["M118,383 Q200,393 282,383", "a", 10, 0.24, 3],
  ...(o.cep ? [] : buzgu([134, 153, 171, 190, 210, 229, 247, 265], 404, 22)),
  ["M118,184 C110,250 107,318 104,372", "kk", 22, 0.4, 4, 'transform="translate(9,2)"'],
  ["M282,184 C290,250 293,318 296,372", "kk", 16, 0.28, 4, 'transform="translate(-7,2)"'],
];
const kolIz = (arka) => [
  ["M70,150 C66,200 64,250 64,300", "a", 14, 0.13, 4],
  ["M106,192 C90,210 74,222 52,232", "k", 7, 0.26, 3, arka ? 'transform="translate(0,14)"' : ""],
  ["M106,181 C90,199 74,211 54,221", "a", 5, 0.15, 2, arka ? 'transform="translate(0,14)"' : ""],
  ["M104,254 C88,264 70,272 48,278", "k", 6, 0.2, 2],
  ["M48,341 Q60,349 72,344 Q86,338 100,347", "k", 5, 0.34, 2],
  ["M48,333 Q60,341 72,336 Q86,330 100,339", "a", 4, 0.2, 2],
  ["M47,357 Q62,363 76,358 Q90,354 101,361", "k", 5, 0.3, 2],
  ["M46,367 Q73,375 101,368", "kk", 7, 0.5, 2],
  ["M113,196 C109,262 107,322 104,366", "kk", 10, 0.26, 3],
  ...buzgu([58, 73, 89], 372, 14, 0.8),
];
const mansetIz = [["M52,370 Q77,377 101,370", "kk", 8, 0.62, 2], ["M55,409 Q77,414 98,409", "a", 2.5, 0.3, 1]];

function sweatTaban(T, o) {
  T.parca(ETEK, { desen: "rib", g: "grib", eo: 0.3, ew: 12, eb: 3, iz: [["M113,400 Q200,409 287,400", "kk", 9, 0.62, 2], ["M116,436 Q200,443 284,436", "a", 2.5, 0.25, 1]] });
  T.parca(GOVDE, { iz: [...govdeIz({ cep: !!o.cep }), ...(o.govdeEk || [])], ed: GOVDE_KENAR, ew: 34, eo: 0.42, ust: o.govdeUst || "" });
  if (o.cep) o.cep(T);
  T.parca(MANSET, { desen: "rib", g: "grib", eo: 0.28, ew: 10, eb: 3, iz: mansetIz });
  T.parca(ayna(MANSET), { desen: "rib", g: "grib", eo: 0.28, ew: 10, eb: 3, iz: aynaIz(mansetIz, 0, 1) });
  const kIz = kolIz(o.arka);
  T.parca(KOL, { g: "gsl", ed: KOL_KENAR, eo: 0.42, ew: 26, iz: kIz, ust: T.dikis(OMUZ_DIKIS, { op: 0.32, ho: 0.2 }) });
  T.parca(ayna(KOL), { g: "gsr", ed: ayna(KOL_KENAR), eo: 0.45, ew: 26, iz: aynaIz(kIz, 8, 0.95), ust: T.dikis(ayna(OMUZ_DIKIS), { dx: -0.8, op: 0.32, ho: 0.2 }) });
}

// kanguru cep
const CEP = "M150,280 L250,280 C258,302 266,322 272,338 L274,404 Q200,412 126,404 L128,338 C134,322 142,302 150,280 Z";
function kanguru(T) {
  const P = T.P;
  const solK = "M150,281 C142,303 134,323 128,339", sagK = "M250,281 C258,303 266,323 272,339";
  T.ekle(`<g filter="url(#b2)" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.55 * P.ko)}" stroke-width="5"><path d="${solK}" transform="translate(-3,1)"/><path d="${sagK}" transform="translate(3,1)"/></g>`);
  T.parca(CEP, {
    eo: 0.16, ew: 12,
    iz: [
      ["M138,370 Q200,384 262,370", "k", 14, 0.18, 4],
      ["M146,355 Q200,366 254,355", "a", 10, 0.14, 4],
      ["M150,284 L250,284", "kk", 7, 0.3, 2],
      [solK, "kk", 12, 0.34, 3, 'transform="translate(6,3)"'],
      [sagK, "kk", 12, 0.34, 3, 'transform="translate(-6,3)"'],
      ["M126,399 Q200,409 274,399", "kk", 10, 0.5, 2],
      ...buzgu([140, 160, 181, 202, 222, 243, 262], 404, 18, 0.9),
    ],
    ust:
      `<g fill="none" stroke-linecap="round"><path d="${solK}" stroke="${P.s3}" stroke-opacity="${f3(0.75 * P.ko)}" stroke-width="2" transform="translate(-1,0)"/><path d="${sagK}" stroke="${P.s3}" stroke-opacity="${f3(0.75 * P.ko)}" stroke-width="2" transform="translate(1,0)"/>` +
      `<path d="${solK}" stroke="${P.h2}" stroke-opacity="${f3(0.42 * P.ao)}" stroke-width="1.8" transform="translate(1.6,0.4)"/><path d="${sagK}" stroke="${P.h2}" stroke-opacity="${f3(0.32 * P.ao)}" stroke-width="1.8" transform="translate(-1.6,0.4)"/>` +
      `<path d="M150,279.5 L250,279.5" stroke="${P.s3}" stroke-opacity="${f3(0.55 * P.ko)}" stroke-width="1.6"/></g>` +
      T.dikis("M154,286 L246,286 M155,287 C147,309 139,327 134,342 M245,287 C253,309 261,327 266,342", { kesik: "3 2.4", w: 1.05, op: 0.5 }) +
      T.dikis("M154,291 L246,291", { kesik: "3 2.4", w: 1, op: 0.35 }),
  });
}

// kapüşon
const KAP_DIS = "M146,100 C138,72 146,48 168,38 C182,32 218,32 232,38 C254,48 262,72 254,100 Q200,114 146,100 Z";
const KAP_AGIZ = "M173,50 C186,43 214,43 227,50 C237,74 228,100 200,124 C172,100 163,74 173,50 Z";
function kapusonOn(T, fermuar) {
  const P = T.P;
  T.parca(KAP_DIS, {
    eo: 0.38, ew: 22, ed: "M146,100 C138,72 146,48 168,38 C182,32 218,32 232,38 C254,48 262,72 254,100",
    iz: [
      ["M153,70 C157,84 163,95 172,105", "k", 9, 0.34, 3],
      ["M247,70 C243,84 237,95 228,105", "k", 9, 0.3, 3],
      ["M170,38 Q200,32 230,38", "a", 6, 0.3, 2],
      ["M150,95 Q200,111 250,95", "kk", 12, 0.4, 3],
      ["M160,56 C154,68 152,82 156,94", "a", 7, 0.2, 3],
      ["M240,56 C246,68 248,82 244,94", "a", 6, 0.12, 3],
    ],
  });
  T.parca(KAP_AGIZ, {
    fill: P.s3, g: "gi", eo: 0.5, ew: 16, eb: 3,
    iz: [["M184,98 Q200,114 216,98", "a", 8, 0.2, 3], ["M186,58 Q200,52 214,58", "s", 14, 0.25, 4], ["M180,70 C178,84 184,98 194,110", "a", 5, 0.1, 2]],
  });
  T.kanca(108);
  const kb = `<g fill="none" stroke-linejoin="round"><path d="${KAP_AGIZ}" stroke="${P.b}" stroke-width="9"/><path d="${KAP_AGIZ}" stroke="url(#gv)" stroke-width="9"/>` +
    `<path d="${KAP_AGIZ}" stroke="${P.h2}" stroke-opacity="${f3(0.4 * P.ao)}" stroke-width="2" transform="translate(200,84) scale(.955,.965) translate(-200,-84)" filter="url(#b1)"/>` +
    `<path d="${KAP_AGIZ}" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="1.5" transform="translate(200,84) scale(1.075,1.05) translate(-200,-84)" filter="url(#b1)"/></g>` +
    `<g transform="translate(200,84) scale(1.04,1.03) translate(-200,-84)">${T.dikis(KAP_AGIZ, { kesik: "2.6 2.2", w: 0.9, op: 0.4 })}</g>`;
  T.ekle(kb);
  if (!fermuar) T.ekle(`<path d="M200,125 C193,119 187,112 182,105" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="2" filter="url(#b1)"/>`);
  const kord = (x0, d, uc) => {
    const ucu = `<path d="${uc}" stroke="#4d5156" stroke-width="5.6"/><path d="${uc}" stroke="url(#krom)" stroke-width="4.4"/>`;
    return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#000" stroke-opacity=".26" stroke-width="6" transform="translate(2.5,3.5)" filter="url(#b2)"/>${ucu}` +
      `<path d="${d}" stroke="${P.s1}" stroke-width="5.4"/><path d="${d}" stroke="${P.h1}" stroke-opacity="${f3(0.6 * P.ao)}" stroke-width="2" transform="translate(-0.9,0)"/>` +
      `<circle cx="${x0}" cy="110" r="3.9" fill="#55595e"/><circle cx="${x0}" cy="110" r="3.2" fill="url(#kromR)"/><circle cx="${x0}" cy="110" r="1.7" fill="${P.s3}"/></g>`;
  };
  T.ekle(kord(179, "M179,111 C177,138 174,166 176,192", "M176,192 L176.4,206"));
  T.ekle(kord(221, "M221,111 C224,142 227,172 225,203", "M225,203 L224.6,217"));
}
function kapusonArka(T) {
  const KA = "M148,98 C140,72 150,48 170,40 C186,34 214,34 230,40 C250,48 260,72 252,98 C258,140 242,190 200,216 C158,190 142,140 148,98 Z";
  T.parca(KA, {
    eo: 0.4, ew: 24,
    iz: [
      ["M168,60 C164,98 170,146 186,190", "k", 12, 0.24, 4],
      ["M232,60 C236,100 230,146 214,192", "k", 12, 0.2, 4],
      ["M186,48 C182,98 188,146 196,198", "a", 10, 0.17, 4],
      ["M156,88 C160,118 170,146 180,166", "a", 6, 0.13, 3],
      ["M171,42 Q200,36 229,42", "a", 6, 0.26, 2],
      ["M200,196 C192,204 186,206 178,204", "k", 5, 0.2, 2],
    ],
    ust: T.dikis("M200,36 C201,88 200,156 200,214", { w: 1.3 }) + T.dikis("M196,38 C197,90 196,156 196,208", { kesik: "2.6 2.2", w: 0.9, op: 0.35 }),
  });
}

// yuvarlak yaka ribanası
const bz = (p, t) => { const u = 1 - t; return [u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6], u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7]]; };
function ribCizgi(dis, ic, n, P, op = 0.38) {
  let s = "", s2 = "";
  for (let h = 0; h < dis.length; h++) for (let i = 0; i <= n; i++) {
    const t = i / n, t2 = Math.min(1, t + 0.35 / n), a = bz(dis[h], t), b = bz(ic[h], t), a2 = bz(dis[h], t2), b2 = bz(ic[h], t2);
    s += `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} `;
    s2 += `M${a2[0].toFixed(1)},${a2[1].toFixed(1)} L${b2[0].toFixed(1)},${b2[1].toFixed(1)} `;
  }
  return `<path d="${s}" stroke="${P.s2}" stroke-opacity="${f3(op * P.ko)}" stroke-width="1.1" fill="none"/><path d="${s2}" stroke="${P.h1}" stroke-opacity="${f3(0.25 * P.ao)}" stroke-width=".7" fill="none"/>`;
}
function yuvarlakYaka(T, o) {
  const P = T.P;
  T.parca(o.IC, { fill: P.s3, g: "gi", eo: 0.5, ew: 10, eb: 3 });
  if (o.etiket) T.ekle(o.etiket);
  T.kanca(o.ky || 92);
  T.parca(o.YAKA, { g: "grib", eo: 0.25, ew: 6, eb: 2, ic: ribCizgi(o.dis, o.ic, 13, P), iz: [[o.alt, "kk", 4, 0.3, 1]] });
  if (o.v) T.parca("M193,114 L207,114 L200,128 Z", { desen: "rib", g: "", eo: 0.25, ew: 4, eb: 2, ust: T.dikis("M193,114 L200,128 L207,114", { w: 1, op: 0.45 }) });
  T.ekle(T.dikis(o.dikisYol, { kesik: "2.6 2.2", w: 0.9, op: 0.42 }));
}
function arkaYaka(T, y) {
  const P = T.P;
  T.parca(`M172,${y - 1} Q200,${y + 7} 228,${y - 1} Q200,${y - 8} 172,${y - 1} Z`, { fill: P.s3, g: "gi", eo: 0.45, ew: 6, eb: 2 });
  const dis = [[166, y + 4, 183, y + 9.5, 217, y + 9.5, 234, y + 4]], ic = [[172, y - 1, 186, y + 3, 214, y + 3, 228, y - 1]];
  T.parca(`M166,${y + 4} C183,${y + 9.5} 217,${y + 9.5} 234,${y + 4} L228,${y - 1} C214,${y + 3} 186,${y + 3} 172,${y - 1} Z`, { g: "grib", eo: 0.25, ew: 5, eb: 2, ic: ribCizgi(dis, ic, 24, P) });
  T.ekle(T.dikis(`M166,${y + 7} C183,${y + 12.5} 217,${y + 12.5} 234,${y + 7}`, { kesik: "2.6 2.2", w: 0.9, op: 0.42 }));
}

// ---------- tipler
const TIPLER = {};
TIPLER.hoodie = (T, yuz) => {
  if (yuz === "on") {
    sweatTaban(T, { cep: kanguru, govdeEk: [["M150,104 Q200,126 250,104", "kk", 20, 0.42, 4]] });
    kapusonOn(T, false);
  } else {
    T.kanca(60);
    sweatTaban(T, { arka: true, govdeEk: [["M150,100 C146,146 160,196 200,226 C240,196 254,146 250,100", "kk", 18, 0.45, 4, 'transform="translate(4,8)"']] });
    kapusonArka(T);
  }
};

TIPLER.zip = (T, yuz) => {
  const P = T.P;
  if (yuz === "arka") return TIPLER.hoodie(T, "arka");
  const cepL = "M195,280 L152,280 C144,302 136,322 130,338 L128,404 Q162,409 195,410 Z";
  const cep = (T) => {
    for (const sag of [false, true]) {
      const d = sag ? ayna(cepL) : cepL;
      const k = sag ? "M248,281 C256,303 264,323 270,339" : "M152,281 C144,303 136,323 130,339";
      const fl = sag ? 'transform="translate(400,0) scale(-1,1)"' : "";
      T.ekle(`<path d="${k}" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="5" filter="url(#b2)" transform="translate(${sag ? 3 : -3},1)"/>`);
      T.parca(d, {
        eo: 0.16, ew: 12,
        iz: [["M136,366 Q165,378 195,374", "k", 14, 0.16, 4, fl], [k, "kk", 12, 0.32, 3, `transform="translate(${sag ? -6 : 6},3)"`], ["M128,400 Q160,408 195,406", "kk", 9, 0.45, 2, fl]],
        ust: `<path d="${k}" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.75 * P.ko)}" stroke-width="2" transform="translate(${sag ? 1 : -1},0)"/><path d="${k}" fill="none" stroke="${P.h2}" stroke-opacity="${f3(0.36 * P.ao)}" stroke-width="1.8" transform="translate(${sag ? -1.6 : 1.6},0.4)"/>` +
          T.dikis(sag ? "M205,286 L246,286 M245,287 C253,309 261,327 266,342" : "M154,286 L195,286 M155,287 C147,309 139,327 134,342", { kesik: "3 2.4", w: 1.05, op: 0.5 }),
      });
    }
  };
  sweatTaban(T, { cep, govdeEk: [["M150,104 Q200,126 250,104", "kk", 20, 0.42, 4], ["M193,128 L193,436", "kk", 6, 0.32, 2], ["M207,128 L207,436", "kk", 6, 0.3, 2], ["M189,128 L189,436", "a", 4, 0.16, 2]] });
  T.ekle(`<g><rect x="195.6" y="122" width="8.8" height="318" fill="${P.s1}"/><path d="M200,126 L200,438" stroke="#3a3d42" stroke-width="5" stroke-dasharray="1.7 1.5"/><path d="M200,126 L200,438" stroke="#c7cbd0" stroke-opacity=".75" stroke-width="2.2" stroke-dasharray="1.7 1.5" transform="translate(-.6,0)"/>` +
    `<path d="M195.6,122 L195.6,440 M204.4,122 L204.4,440" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="1"/></g>`);
  kapusonOn(T, true);
  T.ekle(`<g><path d="M196,124 h8 v11 q-4,3 -8,0 z" fill="#5a5e64"/><path d="M196.6,124.5 h6.8 v9.6 q-3.4,2.4 -6.8,0 z" fill="url(#krom)"/>` +
    `<g transform="rotate(-4 200 134)"><rect x="196.8" y="134" width="6.4" height="21" rx="2.4" fill="#4d5156"/><rect x="197.4" y="134.6" width="5.2" height="19.8" rx="2" fill="url(#krom)"/><rect x="198.6" y="148" width="2.6" height="3.6" rx="1.2" fill="#2c2f33"/></g></g>`);
};

TIPLER.crew = (T, yuz) => {
  if (yuz === "on") {
    sweatTaban(T, { govdeEk: [["M162,100 Q200,134 238,100", "kk", 12, 0.3, 3], ["M156,114 Q200,150 244,114", "a", 9, 0.15, 4], ["M160,128 Q200,160 240,128", "k", 10, 0.12, 4]] });
    yuvarlakYaka(T, {
      IC: "M177,78 C181,93 190,101 200,101 C210,101 219,93 223,78 Q200,70 177,78 Z",
      YAKA: "M166,79 C170,99 184,113 200,114 C216,113 230,99 234,79 C230,77 226,77 223,78 C219,93 210,101 200,101 C190,101 181,93 177,78 C173,77 169,77 166,79 Z",
      dis: [[166, 79, 170, 99, 184, 113, 200, 114], [200, 114, 216, 113, 230, 99, 234, 79]],
      ic: [[177, 78, 181, 93, 190, 101, 200, 101], [200, 101, 210, 101, 219, 93, 223, 78]],
      alt: "M168,82 C172,100 186,112 200,113 C214,112 228,100 232,82",
      v: true,
      dikisYol: "M167,82 C171,102 185,116 200,117 C215,116 229,102 233,82",
    });
  } else {
    T.kanca(84);
    sweatTaban(T, { arka: true, govdeEk: [["M166,88 Q200,98 234,88", "kk", 10, 0.3, 3]] });
    arkaYaka(T, 76);
  }
};

// ---------- tişört
const TEE_GOVDE = "M172,78 C148,84 120,92 94,102 C104,130 112,160 116,190 C113,280 113,360 115,428 Q158,434 200,431 Q242,434 285,428 C287,360 287,280 284,190 C288,160 296,130 306,102 C280,92 252,84 228,78 Q200,90 172,78 Z";
const TEE_KENAR = "M94,102 C104,130 112,160 116,190 C113,280 113,360 115,428 Q158,434 200,431 Q242,434 285,428 C287,360 287,280 284,190 C288,160 296,130 306,102";
const TEE_KOL = "M94,101 C76,110 62,128 54,152 C49,172 47,196 47,218 Q80,229 112,232 C113,218 114,204 116,190 C110,158 104,128 94,101 Z";
const TEE_KOL_KENAR = "M94,101 C76,110 62,128 54,152 C49,172 47,196 47,218 Q80,229 112,232 C113,218 114,204 116,190";
TIPLER.tee = (T, yuz) => {
  const P = T.P;
  const on = yuz === "on";
  if (!on) T.kanca(84);
  const iz = [
    ["M130,110 C144,148 156,198 164,258", "k", 15, 0.32, 4],
    ["M143,108 C157,148 168,196 176,252", "a", 11, 0.24, 4],
    ["M270,112 C256,154 246,204 240,266", "k", 15, 0.28, 4],
    ["M258,110 C245,150 235,198 228,256", "a", 10, 0.18, 4],
    ["M117,196 C134,218 146,244 154,280", "k", 9, 0.34, 3],
    ["M123,192 C140,212 152,236 160,270", "a", 5, 0.15, 2],
    ["M283,196 C266,220 254,246 247,284", "k", 9, 0.3, 3],
    ["M146,296 C144,346 148,390 145,428", "k", 14, 0.24, 4],
    ["M159,292 C159,346 161,390 159,428", "a", 9, 0.17, 4],
    ["M256,302 C258,354 253,396 257,430", "k", 14, 0.24, 4],
    ["M243,306 C243,354 241,396 244,430", "a", 9, 0.14, 4],
    ["M200,170 C197,250 203,330 200,410", "k", 26, 0.07, 5],
    ["M186,430 Q188,414 184,398", "k", 6, 0.22, 2],
    ["M222,430 Q219,412 224,396", "k", 6, 0.2, 2],
    ["M118,420 Q200,432 282,420", "a", 7, 0.14, 3],
    ["M116,190 C113,260 113,330 114,400", "kk", 20, 0.55, 3, 'transform="translate(7,0)"'],
    ["M284,190 C287,260 287,330 286,400", "kk", 15, 0.42, 3, 'transform="translate(-6,0)"'],
    ...(on ? [["M164,96 Q200,128 236,96", "kk", 11, 0.32, 3], ["M158,112 Q200,146 242,112", "a", 9, 0.16, 4], ["M162,126 Q200,158 238,126", "k", 10, 0.14, 4]] : [["M168,86 Q200,96 232,86", "kk", 10, 0.3, 3]]),
  ];
  T.parca(TEE_GOVDE, { iz, ed: TEE_KENAR, eo: 0.42, ew: 32, ust: T.dikis("M117,419 Q158,425 200,422 Q242,425 283,419", { kesik: "3 2.3", w: 1, op: 0.45 }) + T.dikis("M117,414 Q158,420 200,417 Q242,420 283,414", { kesik: "3 2.3", w: 1, op: 0.35 }) });
  const kIz = [
    ["M90,110 C78,120 68,136 62,158", "a", 9, 0.22, 3],
    ["M66,168 C62,188 60,204 60,216", "a", 10, 0.15, 3],
    ["M113,198 C99,198 84,204 70,216", "k", 8, 0.32, 3],
    ["M107,170 C94,175 82,184 72,196", "k", 6, 0.22, 2],
    ["M113,192 C112,206 111,218 111,230", "kk", 10, 0.36, 3],
    ["M48,214 Q80,225 112,228", "k", 6, 0.2, 2],
  ];
  const kolDikis = "M48,208 Q80,219 113,222";
  T.parca(TEE_KOL, { g: "gsl", ed: TEE_KOL_KENAR, eo: 0.4, ew: 24, iz: kIz, ust: T.dikis("M94,102 C104,130 112,160 115.5,190") + T.dikis(kolDikis, { kesik: "3 2.3", w: 1, op: 0.45 }) });
  T.parca(ayna(TEE_KOL), { g: "gsr", ed: ayna(TEE_KOL_KENAR), eo: 0.44, ew: 24, iz: aynaIz(kIz, 4), ust: T.dikis(ayna("M94,102 C104,130 112,160 115.5,190"), { dx: -0.8 }) + T.dikis(ayna(kolDikis), { kesik: "3 2.3", w: 1, op: 0.45 }) });
  if (on) {
    const lbl = `<g><rect x="193" y="79" width="14" height="8" rx="1" fill="${P.koyu ? "#e9e5dc" : "#2a2a2c"}" opacity=".9"/><path d="M196,82.4 h8 M197.5,84.4 h5" stroke="${P.koyu ? "#555" : "#cfcac0"}" stroke-width=".8"/></g>`;
    yuvarlakYaka(T, {
      IC: "M179,78 C183,90 191,97 200,97 C209,97 217,90 221,78 Q200,71 179,78 Z",
      YAKA: "M170,79 C174,95 186,105 200,106 C214,105 226,95 230,79 C227,77 224,77 221,78 C217,90 209,97 200,97 C191,97 183,90 179,78 C176,77 173,77 170,79 Z",
      dis: [[170, 79, 174, 95, 186, 105, 200, 106], [200, 106, 214, 105, 226, 95, 230, 79]],
      ic: [[179, 78, 183, 90, 191, 97, 200, 97], [200, 97, 209, 97, 217, 90, 221, 78]],
      alt: "M171,82 C175,97 187,106 200,107 C213,106 225,97 229,82",
      etiket: lbl, ky: 90,
      dikisYol: "M171,82 C175,98 187,108 200,109 C213,108 225,98 229,82",
    });
  } else arkaYaka(T, 76);
};

// ---------- şişme mont
TIPLER.puffer = (T, yuz) => {
  const P = T.P;
  const on = yuz === "on";
  const dikisY = [128, 168, 208, 248, 288, 328, 370];
  let sol = "", sag = "";
  const yy = [166, ...dikisY.slice(1), 420];
  for (let i = 1; i < yy.length; i++) sol += ` Q100,${(yy[i - 1] + yy[i]) / 2} 112,${yy[i]}`;
  for (let i = yy.length - 1; i > 0; i--) sag += ` Q300,${(yy[i - 1] + yy[i]) / 2} 288,${yy[i - 1]}`;
  const KEN = `M108,102 C112,124 112,146 112,166${sol} Q200,428 288,420${sag} C288,146 288,124 292,102`;
  const G = `M166,88 C146,90 124,96 108,102 C112,124 112,146 112,166${sol} Q200,428 288,420${sag} C288,146 288,124 292,102 C276,96 254,90 234,88 Q200,95 166,88 Z`;
  const bantlar = [64, ...dikisY, 436];
  let bant = "";
  for (let i = 0; i < bantlar.length - 1; i++) { const a = bantlar[i], b = bantlar[i + 1]; bant += `<path d="M90,${a} Q200,${a + 7} 310,${a} L310,${b} Q200,${b + 7} 90,${b} Z" fill="url(#gbaf)"/>`; }
  const dikisler = dikisY.map((y) => `M104,${y} Q200,${y + 7} 296,${y}`).join(" ");
  const parilti = [
    ["M126,140 C148,200 166,300 176,410", "aa", 32, 0.16, 5],
    ["M250,132 C238,212 232,310 234,404", "a", 18, 0.08, 5],
    ...dikisY.map((y) => [`M124,${y + 16} Q158,${y + 19} 192,${y + 21}`, "aa", 7, 0.42, 2]),
    ...dikisY.map((y) => [`M210,${y + 23} Q244,${y + 21} 278,${y + 18}`, "a", 5, 0.14, 2]),
    ["M112,166 C110,250 110,340 112,418", "kk", 18, 0.3, 4, 'transform="translate(9,0)"'],
  ];
  T.parca(G, {
    eo: 0.42, ew: 30, ed: KEN, ic: bant, iz: parilti,
    son: `<path d="${dikisler}" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.75 * P.ko)}" stroke-width="1.6"/><path d="${dikisler}" fill="none" stroke="${P.h1}" stroke-opacity="${f3(0.25 * P.ao)}" stroke-width="1" transform="translate(0,1.6)"/>`,
  });
  T.parca("M110,417 Q200,425 290,417 L290,434 Q200,442 110,434 Z", { fill: P.s1, g: "grib", eo: 0.3, ew: 8, eb: 2, iz: [["M110,418 Q200,426 290,418", "kk", 5, 0.5, 1]] });
  if (on) {
    for (const s of [1, -1]) {
      const x = (v) => (s > 0 ? v : W - v);
      T.ekle(`<g fill="none" stroke-linecap="round"><path d="M${x(138)},284 L${x(152)},356" stroke="${P.s3}" stroke-opacity="${f3(0.85 * P.ko)}" stroke-width="2.4"/><path d="M${x(138)},284 L${x(152)},356" stroke="${P.h2}" stroke-opacity="${f3(0.3 * P.ao)}" stroke-width="1" transform="translate(${s * 2},0)"/>` +
        `<rect x="${x(138) - 2}" y="282" width="4" height="10" rx="1.6" fill="url(#krom)" transform="rotate(${s * -11} ${x(138)} 282)"/></g>`);
    }
    T.ekle(`<g><rect x="196.4" y="58" width="7.2" height="378" fill="${mix(P.s3, "#000", 0.3)}"/><path d="M200,60 L200,434" stroke="#6b6f75" stroke-width="3.4" stroke-dasharray="1.2 1.3"/><path d="M196.4,58 L196.4,436 M203.6,58 L203.6,436" stroke="#000" stroke-opacity=".35" stroke-width="1"/></g>`);
  }
  let ks = "";
  const ky = [146, 186, 226, 266, 306, 348, 392];
  for (let i = 1; i < ky.length; i++) ks += ` Q${i === ky.length - 1 ? 59 : 56},${(ky[i - 1] + ky[i]) / 2} ${i === ky.length - 1 ? 65 : 67},${ky[i]}`;
  const KOLP = `M108,100 C88,104 76,120 70,146${ks} Q91,398 118,392 L118,166 C116,144 114,122 108,100 Z`;
  const KOLK = `M108,100 C88,104 76,120 70,146${ks} M118,392 L118,166`;
  let kb = "";
  const kbs = [92, ...ky.slice(0, -1), 404];
  for (let i = 0; i < kbs.length - 1; i++) { const a = kbs[i], b = kbs[i + 1]; kb += `<path d="M50,${a + 4} Q91,${a + 8} 132,${a - 2} L132,${b - 2} Q91,${b + 8} 50,${b + 4} Z" fill="url(#gbaf)"/>`; }
  const kd = ky.slice(0, -1).map((y) => `M64,${y + 4} Q91,${y + 8} 120,${y - 2}`).join(" ");
  const kIz = [["M84,126 C78,196 78,296 82,384", "aa", 12, 0.2, 4], ["M117,170 C117,250 117,330 117.5,388", "kk", 12, 0.3, 4], ...ky.slice(0, -1).map((y) => [`M72,${y + 18} Q86,${y + 21} 100,${y + 20}`, "aa", 6, 0.4, 2])];
  const kolSon = (d) => `<path d="${d}" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.75 * P.ko)}" stroke-width="1.5"/>`;
  const MANS = "M66,390 Q91,396 117,390 L116,405 Q91,410 67,405 Z";
  T.parca(MANS, { fill: P.s1, g: "grib", eo: 0.3, ew: 6, eb: 2 });
  T.parca(ayna(MANS), { fill: P.s1, g: "grib", eo: 0.3, ew: 6, eb: 2 });
  T.parca(KOLP, { g: "gsl", ed: KOLK, eo: 0.42, ew: 26, ic: kb, iz: kIz, son: kolSon(kd) });
  T.parca(ayna(KOLP), { g: "gsr", ed: ayna(KOLK), eo: 0.45, ew: 26, ic: kb.replace(/d="([^"]+)"/g, (m, d) => `d="${ayna(d)}"`), iz: aynaIz(kIz, 0), son: kolSon(ayna(kd)) });
  const YAKA = "M163,96 C161,80 163,66 168,57 Q200,51 232,57 C237,66 239,80 237,96 Q200,103 163,96 Z";
  T.parca(YAKA, {
    eo: 0.38, ew: 16, ic: `<path d="M150,55 Q200,61 250,55 L250,77 Q200,83 150,77 Z" fill="url(#gbaf)"/><path d="M150,77 Q200,83 250,77 L250,104 Q200,110 150,104 Z" fill="url(#gbaf)"/>`,
    son: `<path d="M163,77 Q200,83 237,77" fill="none" stroke="${P.s3}" stroke-opacity="${f3(0.7 * P.ko)}" stroke-width="1.4"/>`,
  });
  T.parca(on ? "M168,57 Q200,51 232,57 Q200,66 168,57 Z" : "M168,57 Q200,51 232,57 Q200,61 168,57 Z", { fill: mix(P.s3, "#000", 0.35), g: "gi", eo: 0.35, ew: 4, eb: 2 });
  T.kanca(on ? 61 : 58);
  if (on) T.ekle(`<g><rect x="196.4" y="58" width="7.2" height="40" fill="${mix(P.s3, "#000", 0.3)}"/><path d="M200,60 L200,98" stroke="#6b6f75" stroke-width="3.4" stroke-dasharray="1.2 1.3"/>` +
    `<path d="M196,60 h8 v10 q-4,3 -8,0 z" fill="#4f5358"/><path d="M196.6,60.5 h6.8 v8.6 q-3.4,2.2 -6.8,0 z" fill="url(#krom)"/><rect x="197.2" y="69" width="5.6" height="17" rx="2" fill="#44484d"/><rect x="197.8" y="69.6" width="4.4" height="15.8" rx="1.7" fill="url(#krom)"/></g>`);
};

// ---------- gömlek ceket
function dugme(x, y, P, r) {
  const c = P.koyu ? "#111" : P.L > 0.6 ? "#3b2f26" : "#1b1816";
  return `<g><circle cx="${x + 0.6}" cy="${y + 1.1}" r="${r}" fill="#000" opacity=".35" filter="url(#b1)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#dugmeR)"/>` +
    `<circle cx="${x}" cy="${y}" r="${r * 0.62}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".6"/><circle cx="${x - r * 0.28}" cy="${y}" r=".7" fill="#000" opacity=".75"/><circle cx="${x + r * 0.28}" cy="${y}" r=".7" fill="#000" opacity=".75"/></g>`;
}
TIPLER.overshirt = (T, yuz) => {
  const P = T.P;
  const on = yuz === "on";
  const G = "M170,80 C148,86 124,94 104,102 C110,126 116,152 120,178 C118,268 118,356 120,434 Q200,439 280,434 C282,356 282,268 280,178 C284,152 290,126 296,102 C276,94 252,86 230,80 Q200,94 170,80 Z";
  const GK = "M104,102 C110,126 116,152 120,178 C118,268 118,356 120,434 Q200,439 280,434 C282,356 282,268 280,178 C284,152 290,126 296,102";
  const KOLO = "M104,102 C84,110 70,132 64,166 C58,246 56,316 58,380 L110,380 C112,316 116,248 122,178 C116,150 110,124 104,102 Z";
  const KOLOK = "M104,102 C84,110 70,132 64,166 C58,246 56,316 58,380 M110,380 C112,316 116,248 122,178";
  const MAN = "M57,377 L111,377 L110,420 L58,420 Z";
  if (!on) T.kanca(84);
  const iz = [
    ["M130,114 C142,148 152,188 158,238", "k", 11, 0.32, 3],
    ["M141,112 C153,148 163,188 169,234", "a", 7, 0.2, 3],
    ["M270,116 C258,152 250,194 244,244", "k", 11, 0.28, 3],
    ["M122,184 C138,198 148,214 156,236", "k", 6, 0.32, 2],
    ["M278,184 C262,198 252,214 244,236", "k", 6, 0.28, 2],
    ["M150,256 C148,316 152,376 150,430", "k", 10, 0.2, 3],
    ["M162,254 C162,316 164,376 162,430", "a", 6, 0.14, 3],
    ["M250,260 C252,326 248,386 252,430", "k", 10, 0.2, 3],
    ["M120,178 C118,258 118,330 116,380", "kk", 18, 0.58, 3, 'transform="translate(7,0)"'],
    ["M280,178 C282,258 282,330 284,380", "kk", 13, 0.42, 3, 'transform="translate(-6,0)"'],
    ...(on ? [["M156,118 L200,102 L244,118", "kk", 13, 0.36, 3], ["M211,104 L211,436", "kk", 5, 0.36, 2]] : [["M110,130 Q200,144 290,130", "kk", 6, 0.3, 2], ["M162,100 Q200,112 238,100", "kk", 11, 0.36, 3]]),
  ];
  let ust = T.dikis("M122,427 Q200,431 278,427", { kesik: "3 2.3", w: 1, op: 0.45 });
  if (!on) {
    ust += T.dikis("M106,126 Q200,140 294,126") + T.dikis("M106,122 Q200,136 294,122", { kesik: "3 2.3", w: 0.9, op: 0.4 });
    ust += `<g fill="none"><path d="M190,135 L189,198" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="1.4"/><path d="M210,135 L211,198" stroke="${P.s3}" stroke-opacity="${f3(0.5 * P.ko)}" stroke-width="1.4"/></g>` +
      T.izler([["M192,138 L191,204", "kk", 6, 0.35, 2], ["M212,138 L213,204", "kk", 6, 0.3, 2], ["M186,138 L186,198", "a", 4, 0.2, 2]]);
  }
  T.parca(G, { desen: "twill", iz, ed: GK, eo: 0.42, ew: 32, ust });
  if (on) {
    const cep = (s) => {
      const X = (v) => (s > 0 ? v : W - v);
      const fl = s < 0 ? 'transform="translate(400,0) scale(-1,1)"' : "";
      const C = `M${X(128)},176 L${X(178)},176 L${X(178)},232 L${X(153)},238 L${X(128)},232 Z`;
      const K = `M${X(124)},164 L${X(182)},164 L${X(182)},186 L${X(153)},193 L${X(124)},186 Z`;
      T.parca(C, { desen: "twill", eo: 0.2, ew: 8, eb: 3, iz: [["M128,194 L178,194", "kk", 10, 0.35, 3, fl], ["M134,222 L172,222", "a", 6, 0.12, 3, fl]], ust: T.dikis(`M${X(131)},179 L${X(131)},230 L${X(153)},235 L${X(175)},230 L${X(175)},179`, { kesik: "2.6 2.2", w: 0.9, op: 0.45 }) });
      T.ekle(`<path d="${K}" fill="#000" opacity=".3" filter="url(#b2)" transform="translate(1,3)"/>`);
      T.parca(K, { desen: "twill", eo: 0.2, ew: 6, eb: 2, iz: [["M124,166 L182,166", "a", 4, 0.22, 2, fl]], ust: T.dikis(`M${X(127)},167 L${X(127)},184 L${X(153)},190 L${X(179)},184 L${X(179)},167`, { kesik: "2.6 2.2", w: 0.9, op: 0.45 }) + dugme(X(153), 183, P, 4.2) });
    };
    cep(1); cep(-1);
    T.parca("M190,98 L210,98 L210,436 L190,436 Z", { desen: "twill", g: "", eo: 0.15, ew: 5, eb: 2, ust: T.dikis("M191.8,102 L191.8,434 M208.2,102 L208.2,434", { kesik: "2.6 2.2", w: 0.85, op: 0.42 }) + `<path d="M210,98 L210,436" stroke="${P.s3}" stroke-opacity="${f3(0.55 * P.ko)}" stroke-width="1.3"/>` + [110, 164, 222, 280, 338, 396].map((y) => dugme(200, y, P, 4.8)).join("") });
  }
  const kIz = [["M100,110 C86,120 76,138 71,164", "a", 9, 0.22, 3], ["M76,182 C70,246 70,312 73,368", "a", 11, 0.15, 4], ["M62,256 C76,264 92,268 110,262", "k", 5, 0.26, 2], ["M60,300 C74,306 90,310 110,304", "k", 5, 0.22, 2], ["M58,368 Q84,374 110,368", "k", 6, 0.3, 2], ["M118,188 C114,258 112,320 110,376", "kk", 10, 0.3, 3]];
  T.parca(MAN, { desen: "twill", g: "grib", eo: 0.25, ew: 8, eb: 3, iz: [["M57,379 L111,379", "kk", 6, 0.5, 2]], ust: T.dikis("M60,417 L108,417 M60,380 L108,380", { kesik: "2.6 2.2", w: 0.85, op: 0.4 }) + dugme(99, 398, P, 4) });
  T.parca(ayna(MAN), { desen: "twill", g: "grib", eo: 0.25, ew: 8, eb: 3, iz: [[ayna("M57,379 L111,379"), "kk", 6, 0.5, 2]], ust: T.dikis(ayna("M60,417 L108,417 M60,380 L108,380"), { kesik: "2.6 2.2", w: 0.85, op: 0.4 }) + dugme(301, 398, P, 4) });
  T.parca(KOLO, { g: "gsl", desen: "twill", ed: KOLOK, eo: 0.42, ew: 24, iz: kIz, ust: T.dikis("M104,103 C110,126 116,152 121.5,178") + T.dikis("M98,377 L95,350", { w: 1 }) });
  T.parca(ayna(KOLO), { g: "gsr", desen: "twill", ed: ayna(KOLOK), eo: 0.45, ew: 24, iz: aynaIz(kIz, 8), ust: T.dikis(ayna("M104,103 C110,126 116,152 121.5,178"), { dx: -0.8 }) + T.dikis(ayna("M98,377 L95,350"), { w: 1 }) });
  if (on) {
    T.parca("M168,84 C170,71 185,65 200,65 C215,65 230,71 232,84 L226,90 C222,80 212,76 200,76 C188,76 178,80 174,90 Z", { g: "gi", fill: P.s1, eo: 0.3, ew: 6, eb: 2 });
    T.kanca(78);
    const YS = "M200,97 C190,89 180,83 171,78 C166,91 160,108 156,126 C171,117 187,107 200,97 Z";
    T.ekle(`<g opacity=".38" filter="url(#b2)" transform="translate(2,4)"><path d="${YS}"/><path d="${ayna(YS)}"/></g>`);
    T.parca(YS, { desen: "twill", eo: 0.25, ew: 8, eb: 2, iz: [["M171,80 C166,93 161,108 158,122", "a", 4, 0.25, 2]], ust: T.dikis("M196,99 C186,94 176,96 162,119", { kesik: "2.4 2", w: 0.8, op: 0.4 }) });
    T.parca(ayna(YS), { desen: "twill", eo: 0.25, ew: 8, eb: 2, ust: T.dikis(ayna("M196,99 C186,94 176,96 162,119"), { kesik: "2.4 2", w: 0.8, op: 0.4 }) });
  } else {
    T.parca("M166,82 C172,72 186,68 200,68 C214,68 228,72 234,82 L238,98 Q200,108 162,98 Z", { desen: "twill", eo: 0.3, ew: 10, eb: 3, iz: [["M164,96 Q200,106 236,96", "kk", 5, 0.4, 2], ["M170,78 Q200,70 230,78", "a", 4, 0.22, 2]] });
  }
};

// ---------- polar (tüylü)
TIPLER.fleece = (T, yuz, rk) => {
  const P = T.P;
  const on = yuz === "on";
  const bc = rk === "yulaf" || rk === "krem" ? "#5a3d2b" : mix(P.b, "#000", 0.62);
  const G = "M166,88 C146,92 126,98 108,106 C112,128 116,150 118,174 C116,262 116,346 118,420 Q200,428 282,420 C284,346 284,262 282,174 C284,150 288,128 292,106 C274,98 254,92 234,88 Q200,96 166,88 Z";
  const GK = "M108,106 C112,128 116,150 118,174 C116,262 116,346 118,420 Q200,428 282,420 C284,346 284,262 282,174 C284,150 288,128 292,106";
  const KOLF = "M108,104 C88,110 76,128 70,156 C64,226 62,310 64,388 Q90,393 116,388 C116,310 118,236 120,176 C118,150 114,126 108,104 Z";
  const KOLFK = "M108,104 C88,110 76,128 70,156 C64,226 62,310 64,388 M116,388 C116,310 118,236 120,176";
  if (!on) T.kanca(58);
  const iz = [
    ["M132,118 C144,152 154,194 160,244", "k", 15, 0.3, 4], ["M145,114 C157,150 167,192 173,240", "a", 11, 0.22, 4],
    ["M268,120 C256,156 248,198 242,248", "k", 15, 0.26, 4],
    ["M150,258 C148,314 152,370 150,414", "k", 14, 0.2, 4], ["M252,262 C254,320 250,376 254,414", "k", 14, 0.2, 4],
    ["M118,412 Q200,423 282,412", "kk", 9, 0.5, 2],
    ["M118,174 C116,258 116,330 116,388", "kk", 20, 0.55, 3, 'transform="translate(8,0)"'],
    ["M282,174 C284,258 284,330 284,388", "kk", 15, 0.42, 3, 'transform="translate(-7,0)"'],
  ];
  let ust = "";
  if (on) for (const s of [1, -1]) { const X = (v) => (s > 0 ? v : W - v); ust += `<path d="M${X(136)},282 C${X(139)},304 ${X(143)},326 ${X(148)},350" fill="none" stroke="${bc}" stroke-width="4" stroke-linecap="round"/><path d="M${X(136)},282 C${X(139)},304 ${X(143)},326 ${X(148)},350" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.2" transform="translate(-.8,0)"/>`; }
  T.ekle(`<g filter="url(#tuy)">`);
  T.parca(G, { iz, ed: GK, eo: 0.42, ew: 34, ust });
  const kIz = [["M98,114 C84,124 76,142 71,168", "a", 9, 0.24, 3], ["M76,186 C71,250 71,316 74,376", "a", 12, 0.17, 4], ["M64,266 C78,274 94,278 112,272", "k", 6, 0.24, 2], ["M117,188 C114,258 114,324 114,384", "kk", 10, 0.3, 3]];
  T.parca(KOLF, { g: "gsl", ed: KOLFK, eo: 0.42, ew: 26, iz: kIz });
  T.parca(ayna(KOLF), { g: "gsr", ed: ayna(KOLFK), eo: 0.45, ew: 26, iz: aynaIz(kIz, 10) });
  T.parca("M164,90 C162,74 164,62 170,54 Q200,48 230,54 C236,62 238,74 236,90 Q200,98 164,90 Z", { eo: 0.4, ew: 16, iz: [["M164,88 Q200,96 236,88", "kk", 8, 0.4, 2], ["M172,60 Q200,55 228,60", "a", 6, 0.2, 2]] });
  T.ekle(`</g>`);
  const biye = (d) => T.parca(d, { fill: bc, g: "gn", eo: 0.25, ew: 5, eb: 2 });
  biye("M116,415 Q200,423 284,415 L284,430 Q200,438 116,430 Z");
  biye("M64,384 Q90,389 116,384 L116,397 Q90,402 65,397 Z");
  biye(ayna("M64,384 Q90,389 116,384 L116,397 Q90,402 65,397 Z"));
  T.parca(on ? "M170,54 Q200,48 230,54 Q200,64 170,54 Z" : "M170,54 Q200,48 230,54 Q200,59 170,54 Z", { fill: mix(P.s3, "#000", 0.3), g: "gi", eo: 0.35, ew: 4, eb: 2 });
  T.ekle(`<path d="M170,54 Q200,48 230,54" fill="none" stroke="${bc}" stroke-width="4.4" stroke-linecap="round"/>`);
  if (on) {
    T.kanca(62);
    T.parca("M217,148 L262,145 C266,168 266,190 262,211 L219,213 C215,190 215,168 217,148 Z", { fill: bc, g: "gn", eo: 0.35, ew: 8, eb: 2, iz: [["M218,210 L262,208", "s", 6, 0.3, 2]], ust: `<path d="M222,156 L257,154" stroke="#1a1a1a" stroke-width="2.6" stroke-dasharray="1 1"/><rect x="254" y="152" width="4" height="9" rx="1.5" fill="url(#krom)"/><path d="M219,150 L262,147" stroke="#fff" stroke-opacity=".2" stroke-width="1"/>` });
    T.ekle(`<g><rect x="196" y="54" width="8" height="376" fill="${bc}"/><path d="M200,56 L200,428" stroke="#1d1d1f" stroke-width="3.6" stroke-dasharray="1.4 1.3"/><path d="M200,56 L200,428" stroke="#d0d3d6" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="1.4 1.3"/>` +
      `<path d="M196,56 h8 v10 q-4,3 -8,0 z" fill="#4f5358"/><path d="M196.6,56.5 h6.8 v8.6 q-3.4,2.2 -6.8,0 z" fill="url(#krom)"/><rect x="197.2" y="65" width="5.6" height="16" rx="2" fill="#44484d"/><rect x="197.8" y="65.6" width="4.4" height="14.8" rx="1.7" fill="url(#krom)"/></g>`);
  }
};

// ---------- SVG çıktısı
function defs(P, tip, T) {
  const { s2, s3, h1, h2, ko, ao } = P;
  const st = (o, c, a) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${f3(Math.min(1, a))}"/>`;
  const bl = [0, 1.1, 2.4, 4.6, 8.5, 15].map((s, i) => (i ? `<filter id="b${i}" filterUnits="userSpaceOnUse" x="-40" y="-40" width="480" height="560"><feGaussianBlur stdDeviation="${s}"/></filter>` : "")).join("");
  const nz = (id, rgb, seed, fr, k, b) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency="${fr}" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} ${k} 0 0 0 ${b}"/></filter>`;
  return `<defs>${bl}
<linearGradient id="gv" x1="0" x2="1">${st(0, s3, 0.42 * ko)}${st(0.14, s2, 0.12 * ko)}${st(0.36, h1, 0.17 * ao)}${st(0.52, h1, 0.08 * ao)}${st(0.72, s2, 0)}${st(0.9, s2, 0.2 * ko)}${st(1, s3, 0.45 * ko)}</linearGradient>
<linearGradient id="gsl" x1="0" x2="1">${st(0, s3, 0.26 * ko)}${st(0.3, h1, 0.1 * ao)}${st(0.55, h1, 0.03 * ao)}${st(0.8, s2, 0.1 * ko)}${st(1, s3, 0.3 * ko)}</linearGradient>
<linearGradient id="gsr" x1="0" x2="1">${st(0, s3, 0.42 * ko)}${st(0.3, h1, 0.08 * ao)}${st(0.55, s2, 0)}${st(0.82, s2, 0.2 * ko)}${st(1, s3, 0.42 * ko)}</linearGradient>
<linearGradient id="gy" x1="0" y1="0" x2="0" y2="1">${st(0, h1, 0.14 * ao)}${st(0.3, h1, 0)}${st(0.7, s2, 0)}${st(1, s3, 0.26 * ko)}</linearGradient>
<radialGradient id="gl" cx=".42" cy=".34" r=".55">${st(0, h2, 0.2 * ao)}${st(0.55, h1, 0.05 * ao)}${st(1, h1, 0)}</radialGradient>
<linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">${st(0, "#000", 0.5)}${st(0.55, "#000", 0.18)}${st(1, "#000", 0)}</linearGradient>
<linearGradient id="grib" x1="0" x2="1">${st(0, s3, 0.32 * ko)}${st(0.3, h1, 0.12 * ao)}${st(0.7, s2, 0.06 * ko)}${st(1, s3, 0.36 * ko)}</linearGradient>
<linearGradient id="gbaf" x1="0" y1="0" x2="0" y2="1">${st(0, s3, 0.95)}${st(0.12, s2, 0.5)}${st(0.36, h2, 0.42 * ao)}${st(0.5, h1, 0.2 * ao)}${st(0.78, s2, 0.38)}${st(1, s3, 0.9)}</linearGradient>
<linearGradient id="gn" x1="0" y1="0" x2="1" y2="1">${st(0, "#fff", 0.2)}${st(0.35, "#fff", 0.04)}${st(0.7, "#000", 0.1)}${st(1, "#000", 0.32)}</linearGradient>
<linearGradient id="krom" x1="0" x2="1">${st(0, "#5c6066", 1)}${st(0.32, "#eef0f2", 1)}${st(0.55, "#9a9ea4", 1)}${st(0.78, "#f8f9fa", 1)}${st(1, "#686c72", 1)}</linearGradient>
<radialGradient id="kromR" cx=".35" cy=".3" r=".8">${st(0, "#ffffff", 1)}${st(0.4, "#c3c7cc", 1)}${st(1, "#5d6167", 1)}</radialGradient>
<radialGradient id="dugmeR" cx=".35" cy=".3" r=".75">${st(0, "#fff", 0.38)}${st(0.45, "#fff", 0.06)}${st(1, "#000", 0.3)}</radialGradient>
<pattern id="rib" width="3.3" height="60" patternUnits="userSpaceOnUse"><rect width="1.3" height="60" fill="${s2}" fill-opacity="${f3(0.38 * ko)}"/><rect x="1.8" width=".9" height="60" fill="${h1}" fill-opacity="${f3(0.28 * ao)}"/></pattern>
<pattern id="twill" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width="3.2" height="1.1" fill="${s3}" fill-opacity="${f3(0.13 * ko)}"/></pattern>
${nz("nk", 0, 7, P.melanj ? 1.25 : 1.4, P.melanj ? 3.2 : 3, P.melanj ? -1.25 : -1.5)}${nz("na", 1, 13, P.melanj ? 1.25 : 1.4, 3, P.melanj ? -1.3 : -1.6)}
<filter id="nh" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".35 1.1" numOctaves="3" seed="5"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 0 -1.15"/></filter>
<filter id="tuy" filterUnits="userSpaceOnUse" x="-20" y="-20" width="440" height="520"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="tuyD" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="turbulence" baseFrequency=".42" numOctaves="3" seed="21"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.6 0 0 0 -.62"/></filter>
<filter id="tuyA" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="33"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 3 0 0 0 -1.5"/></filter>
${["k", "kk", "a", "aa", "s", "w"].map((t) => { const c = T.ton(t)[0]; return ["v", "h"].map((y) => `<linearGradient id="t${t}${y}" x1="0" y1="0" x2="${y === "h" ? 1 : 0}" y2="${y === "v" ? 1 : 0}"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".24" stop-color="${c}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join(""); }).join("")}
<clipPath id="ALL">${T.u.map((d) => `<path d="${d}"/>`).join("")}</clipPath>
</defs>`;
}

function giysiSvg(tip, rk, yuz) {
  const P = palet(rk);
  const T = new Tuval(P);
  TIPLER[tip](T, yuz, rk);
  const birlik = T.u.map((d) => `<path d="${d}"/>`).join("");
  const golge = `<g filter="url(#b5)" opacity=".24" transform="translate(8,12)">${birlik}</g><g filter="url(#b2)" opacity=".2" transform="translate(1.5,3.5)">${birlik}</g>`;
  let doku = `<rect width="${W}" height="${H}" fill="url(#gl)"/><rect width="${W}" height="${H}" fill="url(#gy)"/>`;
  if (tip === "puffer") doku += `<rect width="${W}" height="${H}" filter="url(#na)" opacity=".05"/>`;
  else if (P.melanj) doku += `<rect width="${W}" height="${H}" filter="url(#nk)" opacity=".32"/><rect width="${W}" height="${H}" filter="url(#na)" opacity=".3"/><rect width="${W}" height="${H}" filter="url(#nh)" opacity=".14"/>`;
  else doku += `<rect width="${W}" height="${H}" filter="url(#nk)" opacity="${P.koyu ? 0.12 : 0.1}"/><rect width="${W}" height="${H}" filter="url(#na)" opacity="${P.koyu ? 0.07 : 0.1}"/>`;
  if (tip === "fleece") doku += `<rect width="${W}" height="${H}" filter="url(#tuyD)" opacity="${P.koyu ? 0.38 : 0.2}"/><rect width="${W}" height="${H}" filter="url(#tuyA)" opacity="${P.L < 0.36 ? 0.1 : 0.24}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs(P, tip, T)}${golge}${T.d.join("")}${T.o.join("")}<g clip-path="url(#ALL)">${doku}</g></svg>`;
}

function siluetSvg(tip, yon) {
  const T = new Tuval(palet("melanj"));
  TIPLER[tip](T, "on", "melanj");
  const birlik = T.u.map((d) => `<path d="${d}"/>`).join("");
  const g = yon === "sag"
    ? `<stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".72"/>`
    : `<stop offset="0" stop-color="#000" stop-opacity=".72"/><stop offset=".55" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="s" x1="60" x2="340" gradientUnits="userSpaceOnUse">${g}</linearGradient></defs><g fill="url(#s)">${birlik}</g></svg>`;
}

const onbellek = new Map();
function url(anahtar, uret) {
  if (!onbellek.has(anahtar)) onbellek.set(anahtar, URL.createObjectURL(new Blob([uret()], { type: "image/svg+xml" })));
  return onbellek.get(anahtar);
}
window.KatmanCiz = {
  RENKLER, W, H,
  giysi: (tip, rk, yuz = "on") => url(`${tip}|${rk}|${yuz}`, () => giysiSvg(tip, rk, yuz)),
  siluet: (tip, yon) => url(`s|${tip}|${yon}`, () => siluetSvg(tip, yon)),
  svg: giysiSvg,
};
})();

/* KATMAN sayfa davranışları: askı rayı, ızgara, ürün sayfası, sepet */
(() => {
"use strict";
if (!document.getElementById("ray-raf")) return;
const C = window.KatmanCiz;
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
  dongu: { ad: "Döngü Hoodie", tip: "hoodie", kat: "hoodie", fiyat: 2490, gram: "420 g/m² ağır pamuk", yapi: "3 iplik şardonlu, içi fırçalı", kalip: "Düşük omuz, bol kesim" },
  rota: { ad: "Rota Fermuarlı Hoodie", tip: "zip", kat: "hoodie", fiyat: 2790, gram: "420 g/m² ağır pamuk", yapi: "3 iplik şardonlu, metal fermuar", kalip: "Düşük omuz, rahat kesim" },
  temel: { ad: "Temel Sweatshirt", tip: "crew", kat: "sweat", fiyat: 1990, gram: "380 g/m² pamuk", yapi: "3 iplik, V ribanalı yaka", kalip: "Rahat kesim" },
  agir: { ad: "Ağır Tişört", tip: "tee", kat: "tisort", fiyat: 990, gram: "280 g/m² süprem", yapi: "Kalın yaka ribanası, çift iğne etek", kalip: "Bol kesim, düşük omuz" },
  kusak: { ad: "Kuşak Şişme Mont", tip: "puffer", kat: "dis", fiyat: 5490, gram: "Geri dönüştürülmüş dolgu", yapi: "Su itici dış yüz, dikişli kanallar", kalip: "Normal kesim, dik yaka" },
  atolye: { ad: "Atölye Gömlek Ceket", tip: "overshirt", kat: "dis", fiyat: 3290, gram: "340 g/m² kalın dimi", yapi: "Kapaklı göğüs cepleri, korozo düğme", kalip: "Rahat kesim" },
  yayla: { ad: "Yayla Polar", tip: "fleece", kat: "dis", fiyat: 2890, gram: "Yüksek tüylü polar", yapi: "Kıvırcık tüy, naylon biye ve cep", kalip: "Kısa, bol kesim" },
};
const RAF = [["kusak", "lacivert"], ["atolye", "antrasit"], ["dongu", "orman"], ["dongu", "yulaf"], ["temel", "lacivert"], ["agir", "krem"], ["rota", "melanj"], ["yayla", "yulaf"], ["agir", "siyah"], ["temel", "krem"], ["yayla", "antrasit"]];
const GECE = [["dongu", "antrasit"], ["kusak", "siyah"], ["rota", "lacivert"], ["atolye", "siyah"], ["yayla", "orman"], ["temel", "siyah"], ["agir", "antrasit"]];
const URUN = [], ID = {};
const setEkle = (liste, set) => liste.forEach(([m, r], i) => { const u = { id: `${m}-${r}`, m, r, set, i, n: liste.length, renk: C.RENKLER[r].ad, ...MODEL[m] }; URUN.push(u); ID[u.id] = u; });
setEkle(RAF, "raf"); setEkle(GECE, "gece");
const setUrun = (set) => URUN.filter((u) => u.set === set);
const gorsel = (u, yuz = "on") => C.giysi(u.tip, u.r, yuz);

// ---------- bildirim
let bz;
function bildir(m) { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bz); bz = setTimeout(() => b.classList.remove("on"), 2600); }

// ---------- askı rayı
const askiHTML = (u) =>
  `<button class="aski" type="button" data-id="${u.id}" aria-label="${u.ad}, ${u.renk}, ${TL(u.fiyat)}">` +
  `<span class="a-don"><img class="a-g" src="${gorsel(u)}" alt="" width="400" height="480" draggable="false">` +
  `<img class="a-isik a-sol" src="${C.siluet(u.tip, "sol")}" alt="" width="400" height="480" draggable="false"><img class="a-isik a-sag" src="${C.siluet(u.tip, "sag")}" alt="" width="400" height="480" draggable="false"></span>` +
  `<span class="etiket"><i></i>${TL(u.fiyat)}</span></button>`;

class Ray {
  constructor(kok, set, o = {}) {
    this.kok = kok; this.iz = $(".ray-iz", kok); this.o = o; this.set = set;
    this.urunler = setUrun(set);
    this.iz.innerHTML = this.urunler.map(askiHTML).join("");
    this.el = $$(".aski", this.iz).map((b) => ({ b, don: b.firstElementChild, sol: $(".a-sol", b), sag: $(".a-sag", b), sw: 0, sv: 0, z: -1, dis: false }));
    this.off = 0; this.offT = 0; this.fx = 0; this.mx = 0; this.ust = false; this.yog = 0;
    this.gorunur = true; this.surukle = null; this.engel = false; this.ilk = true; this.mod = "";
    this.nokta = o.nokta ? $(o.nokta) : null;
    if (this.nokta) this.nokta.innerHTML = this.urunler.map(() => "<i></i>").join("");
    this.bagla();
    new IntersectionObserver((g) => { this.gorunur = g[0].isIntersecting; }, { rootMargin: "120px" }).observe(o.gozle || kok);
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
        this.kirli = true;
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
      if (b) urunAc(b.dataset.id, b);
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
    this.iz.addEventListener("scroll", () => { this.kirli = true; }, { passive: true });
  }
  kaydirTo(off) {
    off = kis(off, this.minOff, 0);
    if (this.mod === "pin") {
      const p = this.minOff ? off / this.minOff : 0;
      scrollTo({ top: this.pinBas + p * this.pinLen, behavior: "instant" });
    } else this.offT = off;
  }
  tick(now) {
    if (!this.gorunur || !this.mod) return;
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
      const g = (Math.abs(a) / 70) * (this.o.koyu ? 0.95 : 0.8);
      e.sag.style.opacity = a > 0 ? g.toFixed(3) : "0";
      e.sol.style.opacity = a < 0 ? g.toFixed(3) : "0";
    }
    if (this.o.spot) this.o.spot.style.transform = `translate3d(${this.fx.toFixed(1)}px,0,0)`;
  }
  tickKaydir(now) {
    if (!this.merkez) return;
    const sl = this.iz.scrollLeft, v = sl - (this.sonSl ?? sl);
    this.sonSl = sl;
    let hareket = Math.abs(v) > 0.05 || this.kirli;
    this.el.forEach((e) => { if (Math.abs(e.sw) > 0.02 || Math.abs(e.sv) > 0.02) hareket = true; });
    if (!hareket) return;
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
      const g = (Math.abs(a) / 70) * 0.85;
      e.sag.style.opacity = a > 0 ? g.toFixed(3) : "0";
      e.sol.style.opacity = a < 0 ? g.toFixed(3) : "0";
    }
    if (this.nokta && this.sonNokta !== enYakin) { $$("i", this.nokta).forEach((n, i) => n.classList.toggle("on", i === enYakin)); this.sonNokta = enYakin; }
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
const dongu = (t) => { raylar.forEach((r) => r.tick(t)); requestAnimationFrame(dongu); };
requestAnimationFrame(dongu);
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
const RENK_TON = (u) => C.RENKLER[u.r].c;
function kartHTML(u, k, animasyonsuz) {
  const kardes = URUN.filter((x) => x.m === u.m);
  return `<article class="kart" data-id="${u.id}" style="${animasyonsuz ? "animation:none" : `animation-delay:${Math.min(k, 8) * 55}ms`}">` +
    `<div class="k-medya"><button class="k-gorsel" type="button" aria-label="${u.ad}, ${u.renk}: ayrıntıları aç">` +
    `<span class="k-cevir"><img class="k-on" src="${gorsel(u)}" alt="${u.ad}, ${u.renk}, önden" loading="lazy" width="400" height="480"><img class="k-arka" src="${gorsel(u, "arka")}" alt="" loading="lazy" width="400" height="480"></span></button>` +
    `<div class="k-alt-alan" role="group" aria-label="Hızlı ekle"><span>Hızlı ekle</span>${["S", "M", "L", "XL"].map((b) => `<button type="button" data-beden="${b}" aria-label="${b} beden sepete ekle">${b}</button>`).join("")}</div>` +
    `<button class="k-arti" type="button" aria-label="Hızlı ekle">+</button></div>` +
    `<div class="k-bilgi"><div><h3>${u.ad}</h3><p>${u.renk}</p></div><b>${TL(u.fiyat)}</b></div>` +
    `<div class="k-renk">${kardes.map((x) => `<button type="button" data-renk="${x.id}" class="${x.id === u.id ? "on" : ""}" aria-label="${x.renk}" title="${x.renk}"><i style="background:${RENK_TON(x)}"></i></button>`).join("")}</div></article>`;
}
function izgaraCiz() {
  const liste = filtre === "tumu" ? setUrun("raf") : filtre === "gece" ? setUrun("gece") : URUN.filter((u) => u.kat === filtre);
  let html = liste.map((u, k) => kartHTML(u, k)).join("");
  if (filtre === "tumu") html += `<article class="kart kart-gece" style="animation-delay:${8 * 55}ms"><h3>Gece serisi</h3><p>Yedi parça, koyu tonlar. Aynı ağır pamuk.</p><a class="btn lime" href="#gece">Seriye bak</a></article>`;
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
  if (e.target.closest(".k-gorsel")) urunAc(u.id, e.target.closest(".k-gorsel"));
});
const filtreGit = (f) => { if (f && f !== filtre) { filtre = f; izgaraCiz(); } };
$$("[data-filtre]").forEach((a) => a.addEventListener("click", () => { filtreGit(a.dataset.filtre); menuKapat(); }));
$("#seri-gor").addEventListener("click", () => { filtreGit("gece"); $("#parcalar").scrollIntoView({ behavior: azalt ? "auto" : "smooth" }); });

// ---------- ürün sayfası
const sayfa = $("#sayfa"), perde = $("#perde"), salla = $("#s-salla"), cevir = $("#s-cevir");
let aktif = null, beden = null, sonOdak = null;
function kilit(on) { document.body.classList.toggle("kilit", on); }
function canlan(sinif) { salla.classList.remove("gir", "sal"); void salla.offsetWidth; salla.classList.add(sinif); }
function doldur(u) {
  aktif = u; beden = null;
  $("#s-on").src = gorsel(u); $("#s-arka").src = gorsel(u, "arka");
  $("#s-on").alt = `${u.ad}, ${u.renk}, önden`; $("#s-arka").alt = `${u.ad}, ${u.renk}, arkadan`;
  $("#s-no").textContent = `${iki(u.i + 1)} / ${iki(u.n)}`;
  $("#s-ad").textContent = `${u.ad}, ${u.renk}`;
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
function urunAc(id, kaynak) {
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
  const liste = setUrun(aktif.set);
  doldur(liste[(aktif.i + adim + liste.length) % liste.length]);
  canlan("gir");
}
$("#s-kapat").addEventListener("click", sayfaKapat);
$("#s-onceki").addEventListener("click", () => gez(-1));
$("#s-sonraki").addEventListener("click", () => gez(1));
$("#s-yuz").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (cevir.classList.contains("arka") !== (b.dataset.yuz === "arka")) { yuzSec(b.dataset.yuz); canlan("sal"); } });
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
    ? sepet.map((s, i) => { const u = ID[s.id]; return `<div class="ck-oge" data-i="${i}"><div class="ck-gorsel"><img src="${gorsel(u)}" alt="" width="400" height="480"></div><div><h4>${u.ad}</h4><p>${u.renk} · ${s.beden}</p><div class="ck-adet"><button type="button" data-islem="-" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-islem="+" aria-label="Artır">+</button></div></div><div class="ck-sag"><b>${TL(u.fiyat * s.adet)}</b><button class="ck-sil" type="button" data-islem="sil">Kaldır</button></div></div>`; }).join("")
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
