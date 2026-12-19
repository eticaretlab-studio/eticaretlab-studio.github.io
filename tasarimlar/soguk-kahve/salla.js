/* Salla · soğuk kahve demo tasarımı
   Sahnedeki her şey canvas ve SVG ile çizilir; dışarıdan görsel yüklenmez. */
"use strict";
(() => {
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const E = {
  io: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  o: t => 1 - Math.pow(1 - t, 3),
  i: t => t * t * t,
  ob: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  s: t => t * t * (3 - 2 * t),
};
const AZ = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tl = n => n.toLocaleString("tr-TR") + " TL";
const f1 = v => Math.round(v * 10) / 10;

/* ---------- renk yardımcıları ---------- */
const hex2 = h => { h = h.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const karis = (h, k, t) => { const a = hex2(h); return "#" + a.map((v, i) => Math.round(v + (k[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const koyu = (h, t) => karis(h, [20, 8, 3], t);
const acik = (h, t) => karis(h, [255, 250, 242], t);

/* ---------- gürültü (sıvı mermerlenmesi için) ---------- */
function hash(x, y) {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1, t = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); t += a; f *= 2.03; a *= .5; } return s / t; }

/* ---------- veri ---------- */
const URUNLER = [
  { id: "klasik", tur: "shake", ad: "Klasik Soğuk Latte", fiyat: 95, renk: "#B4855E", kapak: "#3B2116", tat: "KLASİK", ton: "#E2C4A2", etiket: "Çok satan",
    not: "Çift shot espresso, tam yağlı süt", aciklama: "Soğuk demlenmiş espresso ve taze tam yağlı süt, buzla sallanıp şişelendi. Şekersiz, yumuşak ve tam kıvamında.",
    detay: ["330 ml cam şişe", "+4 °C’de sakla, 5 gün taze", "Şeker ilavesiz"], secenek: ["Tekli", "6’lı koli"] },
  { id: "karamel", tur: "shake", ad: "Tuzlu Karamel Shake", fiyat: 110, renk: "#C88B47", kapak: "#C8692F", tat: "KARAMEL", ton: "#EBC9A0",
    not: "Ev yapımı karamel, deniz tuzu", aciklama: "Bakır kazanda pişen karamel, bir tutam deniz tuzu ve çift shot espresso. Tatlı ama yormayan bir denge.",
    detay: ["330 ml cam şişe", "+4 °C’de sakla, 5 gün taze", "Gerçek karamel, aroma yok"], secenek: ["Tekli", "6’lı koli"] },
  { id: "findik", tur: "shake", ad: "Fındıklı Shake", fiyat: 110, renk: "#9B6A47", kapak: "#7A4E2E", tat: "FINDIK", ton: "#DDBFA3",
    not: "Giresun fındığı, çift shot", aciklama: "Taş değirmende ezilmiş Giresun fındığı ve espresso. Kavrulmuş, kremsi ve hafif tuzlu.",
    detay: ["330 ml cam şişe", "Fındık içerir", "+4 °C’de sakla, 5 gün taze"], secenek: ["Tekli", "6’lı koli"] },
  { id: "cikolata", tur: "shake", ad: "Bitter Çikolata Shake", fiyat: 115, renk: "#5B3323", kapak: "#2E1A12", tat: "ÇİKOLATA", ton: "#CDAE96", etiket: "Yeni",
    not: "%70 bitter, çift shot espresso", aciklama: "Yüzde yetmiş bitter çikolata ve yoğun espresso. Koyu, kadifemsi ve tam bir öğleden sonra kurtarıcısı.",
    detay: ["330 ml cam şişe", "Süt ve kakao içerir", "+4 °C’de sakla, 5 gün taze"], secenek: ["Tekli", "6’lı koli"] },
  { id: "kavrum", tur: "paket", ad: "Salla Kavrum 250\u00a0g", fiyat: 349, renk: "#C8692F", mensei: "BREZİLYA CERRADO", gram: "250 g", notalar: "Kakao · Fındık · Karamel", ton: "#E6C9A6", etiket: "Yeni",
    not: "Brezilya Cerrado, kakao ve fındık", aciklama: "Soğuk demlemeye göre orta-koyu kavrulmuş tek menşeli Brezilya. Kakao, fındık ve karamel notaları sütle çok iyi anlaşır.",
    detay: ["Salı kavrulur, aynı gün kargoda", "Tek yönlü valfli kraft paket", "Soğuk demleme için 1:8 oran önerilir"], secenek: ["Çekirdek", "Soğuk demleme", "Filtre"] },
  { id: "harman", tur: "paket", ad: "Soğuk Demleme Harmanı 500\u00a0g", fiyat: 579, renk: "#4F2C1C", mensei: "SALLA HARMANI", gram: "500 g", notalar: "Bitter · Kuru üzüm · Kakao", ton: "#DCC2A4",
    not: "Kalın öğütüm, 18 saatlik demleme", aciklama: "Kolombiya ve Etiyopya’nın harmanı. Kalın öğütülür, 18 saat soğukta demlenince yoğun ve az asitli bir konsantre verir.",
    detay: ["Kalın öğütülmüş olarak gelir", "1 paketten yaklaşık 2,5 litre konsantre", "Tek yönlü valfli kraft paket"], secenek: ["Soğuk demleme", "Çekirdek"] },
  { id: "shaker", tur: "set", ad: "Salla Shaker 500\u00a0ml", fiyat: 449, renk: "#B4855E", ton: "#D9C8B4",
    not: "Tritan gövde, sızdırmaz kapak", aciklama: "Kırılmayan tritan gövde, süzgeçli kapak ve sızdırmaz tıpa. Bulaşık makinesinde rahatça yıkanır.",
    detay: ["500 ml kapasite", "BPA içermez", "Süzgeçli üç parçalı kapak"] },
  { id: "set", tur: "set", ad: "Başlangıç Seti", fiyat: 899, eski: 1049, renk: "#C8692F", ton: "#E4C7A8", etiket: "%14 indirim", mensei: "BREZİLYA CERRADO", gram: "250 g", notalar: "Kakao · Fındık · Karamel",
    not: "Shaker, 250 g kahve ve 2 bardak", aciklama: "Evde ilk shake’in için gereken her şey: Salla Shaker, 250 g taze kavrum ve iki kalın dipli bardak.",
    detay: ["Salla Shaker 500 ml", "Salla Kavrum 250 g", "2 adet 300 ml bardak"] },
];
const UR = Object.fromEntries(URUNLER.map(p => [p.id, p]));
const TUR_AD = { shake: "Hazır shake", paket: "Paket kahve", set: "Shaker seti" };

/* ---------- ürün çizimleri (SVG) ---------- */
let uidN = 0;
const uid = () => "u" + (++uidN);
const camGrad = i => `<linearGradient id="${i}c" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".2" stop-color="#fff" stop-opacity=".07"/><stop offset=".78" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient>`;
const kenarGrad = i => `<linearGradient id="${i}e" x1="0" x2="1"><stop offset="0" stop-color="#1c0c05" stop-opacity=".36"/><stop offset=".2" stop-color="#1c0c05" stop-opacity="0"/><stop offset=".8" stop-color="#1c0c05" stop-opacity="0"/><stop offset="1" stop-color="#1c0c05" stop-opacity=".42"/></linearGradient>`;
const golgeGrad = i => `<radialGradient id="${i}g"><stop offset="0" stop-color="#3B2116" stop-opacity=".34"/><stop offset="1" stop-color="#3B2116" stop-opacity="0"/></radialGradient>`;
const siviGrad = (i, c) => `<linearGradient id="${i}s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${acik(c, .1)}"/><stop offset="1" stop-color="${koyu(c, .3)}"/></linearGradient>`;

function etiketSVG(cx, cy, s = 1) {
  let d = "";
  const n = 15, R = 27 * s, r = 23 * s;
  for (let k = 0; k < n; k++) {
    const a0 = k / n * Math.PI * 2, a1 = (k + .5) / n * Math.PI * 2, a2 = (k + 1) / n * Math.PI * 2;
    if (!k) d = `M${f1(cx + Math.cos(a0) * r)} ${f1(cy + Math.sin(a0) * r)}`;
    d += ` Q${f1(cx + Math.cos(a1) * R * 1.06)} ${f1(cy + Math.sin(a1) * R * 1.06)} ${f1(cx + Math.cos(a2) * r)} ${f1(cy + Math.sin(a2) * r)}`;
  }
  return `<g transform="rotate(-14 ${cx} ${cy})"><path d="${d}Z" fill="#C8692F"/><circle cx="${cx}" cy="${cy}" r="${18 * s}" fill="none" stroke="#FFE7CF" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="2 2.6"/><text x="${cx}" y="${cy + 5 * s}" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="${14 * s}" fill="#FFF4E8">YENİ</text></g>`;
}

function siseSVG(p) {
  const i = uid(), sv = p.renk, kp = p.kapak;
  const g = "M120 76 L180 76 L180 98 C180 116 210 120 210 150 L210 334 Q210 352 192 352 L108 352 Q90 352 90 334 L90 150 C90 120 120 116 120 98 Z";
  const yazi = kp === "#2E1A12" ? "#6B3D28" : kp;
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>${camGrad(i)}${kenarGrad(i)}${golgeGrad(i)}${siviGrad(i, sv)}
<linearGradient id="${i}k" x1="0" x2="1"><stop offset="0" stop-color="${acik(kp, .25)}"/><stop offset=".45" stop-color="${kp}"/><stop offset="1" stop-color="${koyu(kp, .4)}"/></linearGradient>
<linearGradient id="${i}l" x1="0" x2="1"><stop offset="0" stop-color="#D8C3A8"/><stop offset=".22" stop-color="#FBF5EC"/><stop offset=".72" stop-color="#F3E8DA"/><stop offset="1" stop-color="#C9B193"/></linearGradient>
<clipPath id="${i}i"><path d="${g}"/></clipPath></defs>
<ellipse cx="150" cy="354" rx="86" ry="12" fill="url(#${i}g)"/>
<path d="${g}" fill="#fff" fill-opacity=".2"/>
<g clip-path="url(#${i}i)">
<rect x="80" y="104" width="140" height="260" fill="url(#${i}s)"/>
<ellipse cx="150" cy="104" rx="33" ry="4.5" fill="${acik(sv, .28)}"/>
<path d="M92 170 C130 150 160 198 212 166 M92 316 C126 298 168 332 212 302" stroke="${acik(sv, .6)}" stroke-opacity=".35" stroke-width="10" fill="none" stroke-linecap="round"/>
<rect x="80" y="100" width="140" height="260" fill="url(#${i}e)"/>
<rect x="88" y="196" width="124" height="100" fill="url(#${i}l)"/>
<rect x="88" y="196" width="124" height="9" fill="${kp}"/>
<text x="150" y="252" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="39" letter-spacing="-1.6" fill="#3B2116">salla</text>
<text x="150" y="274" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="10" letter-spacing="2.2" fill="${yazi}">${p.tat}</text>
</g>
<rect x="116" y="40" width="68" height="38" rx="7" fill="url(#${i}k)"/>
<path d="M124 46v28M132 46v28M140 46v28M148 46v28M156 46v28M164 46v28M172 46v28" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>
<rect x="118" y="41" width="64" height="6" rx="3" fill="#fff" fill-opacity=".2"/>
<path d="${g}" fill="url(#${i}c)"/>
<path d="M101 154 L101 330" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>
<path d="M199 162 L199 320" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
<path d="${g}" fill="none" stroke="#fff" stroke-opacity=".78" stroke-width="1.6"/>
<path d="${g}" fill="none" stroke="#3B2116" stroke-opacity=".16" stroke-width=".8" transform="translate(0 .7)"/>
<g fill="#fff" fill-opacity=".55"><circle cx="112" cy="318" r="2.2"/><circle cx="191" cy="178" r="1.8"/><circle cx="117" cy="168" r="1.4"/><circle cx="196" cy="327" r="2.4"/><circle cx="186" cy="313" r="1.3"/></g>
</svg>`;
}

function paketSVG(p, yeni) {
  const i = uid(), c = p.renk;
  let z = "M66 36";
  for (let x = 66; x < 224; x += 7.9) z += ` L${f1(x + 3.95)} 29 L${f1(x + 7.9)} 36`;
  z += " L224 64 L66 64 Z";
  const on = "M66 62 L224 62 C226 160 229 262 227 342 L69 342 C65 262 64 160 66 62 Z";
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>${golgeGrad(i)}
<linearGradient id="${i}k" x1="0" x2="1"><stop offset="0" stop-color="#BF915B"/><stop offset=".28" stop-color="#D6AD78"/><stop offset=".75" stop-color="#CFA36D"/><stop offset="1" stop-color="#B08350"/></linearGradient>
<linearGradient id="${i}y" x1="0" x2="1"><stop offset="0" stop-color="#9A7045"/><stop offset="1" stop-color="#7A5733"/></linearGradient>
<linearGradient id="${i}d" x1="0" x2="0" y1="0" y2="1"><stop offset=".72" stop-color="#3B2116" stop-opacity="0"/><stop offset="1" stop-color="#3B2116" stop-opacity=".24"/></linearGradient></defs>
<ellipse cx="160" cy="344" rx="108" ry="13" fill="url(#${i}g)"/>
<path d="M224 62 L248 76 C250 170 252 262 250 332 L227 342 C229 262 226 160 224 62 Z" fill="url(#${i}y)"/>
<path d="M236 70 C238 170 240 262 238 336" stroke="#5E4127" stroke-opacity=".28" stroke-width="1.4" fill="none"/>
<path d="${on}" fill="url(#${i}k)"/>
<path d="${on}" fill="#000" filter="url(#kagit)" opacity=".5"/>
<path d="${z}" fill="#C0925C"/>
<path d="M66 41 H224 M66 46.5 H224 M66 52 H224 M66 57.5 H224" stroke="#7E5A35" stroke-opacity=".3" stroke-width="1.4"/>
<path d="M66 63 H224" stroke="#6E4D2C" stroke-opacity=".4" stroke-width="2"/>
<circle cx="145" cy="92" r="11" fill="#C99F6A" stroke="#8E6840" stroke-opacity=".5" stroke-width="2"/><circle cx="145" cy="92" r="5" fill="none" stroke="#8E6840" stroke-opacity=".45" stroke-width="1.4"/>
<text x="146" y="166" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="52" letter-spacing="-2.4" fill="#3B2116">salla</text>
<text x="146" y="186" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="8.2" letter-spacing="2.4" fill="#3B2116" fill-opacity=".8">SOĞUK DEMLEME KAHVE</text>
<rect x="92" y="206" width="108" height="98" rx="3" fill="#F7EFE3"/>
<path d="M92 209 a3 3 0 0 1 3 -3 h102 a3 3 0 0 1 3 3 v17 h-108 Z" fill="${c}"/>
<text x="146" y="219.5" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="7.6" letter-spacing="1.3" fill="#FFF4E8">${p.mensei}</text>
<text x="146" y="252" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="19" fill="#3B2116">${p.gram}</text>
<text x="146" y="269" text-anchor="middle" font-family="Onest,sans-serif" font-weight="500" font-size="7.6" fill="#3B2116" fill-opacity=".72">${p.notalar}</text>
<path d="M106 283 H186 M114 291 H178" stroke="#3B2116" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/>
<path d="M80 70 C78 160 80 260 82 336" stroke="#fff" stroke-opacity=".16" stroke-width="12" fill="none"/>
<path d="M120 64 C130 120 112 200 126 342 M196 64 C188 140 204 240 194 342" stroke="#6E4D2C" stroke-opacity=".08" stroke-width="2.2" fill="none"/>
<path d="${on}" fill="url(#${i}d)"/>
<path d="${on}" fill="none" stroke="#6E4D2C" stroke-opacity=".35" stroke-width="1"/>
${yeni ? etiketSVG(214, 78) : ""}
</svg>`;
}

function shakerSVG(p) {
  const i = uid(), sv = p.renk;
  const g = "M98 178 L202 178 L194 338 Q193 352 180 352 L120 352 Q107 352 106 338 Z";
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>${camGrad(i)}${kenarGrad(i)}${golgeGrad(i)}${siviGrad(i, sv)}<clipPath id="${i}i"><path d="${g}"/></clipPath></defs>
<ellipse cx="150" cy="354" rx="80" ry="11" fill="url(#${i}g)"/>
<path d="${g}" fill="#fff" fill-opacity=".2"/>
<g clip-path="url(#${i}i)">
<rect x="90" y="214" width="120" height="150" fill="url(#${i}s)"/>
<ellipse cx="150" cy="214" rx="50" ry="6" fill="${acik(sv, .32)}"/>
<path d="M100 252 C130 234 160 272 202 248 M100 302 C136 286 160 322 202 298" stroke="#F4E6D3" stroke-opacity=".42" stroke-width="8" fill="none" stroke-linecap="round"/>
<g fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".65" stroke-width="1.6"><rect x="112" y="200" width="34" height="32" rx="8" transform="rotate(-12 129 216)"/><rect x="152" y="206" width="32" height="30" rx="8" transform="rotate(10 168 221)"/><rect x="128" y="238" width="30" height="28" rx="7" transform="rotate(20 143 252)"/></g>
<rect x="90" y="176" width="120" height="180" fill="url(#${i}e)"/>
</g>
<path d="${g}" fill="url(#${i}c)"/>
<path d="M108 190 L116 338" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>
<path d="${g}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/>
<path d="${g}" fill="none" stroke="#3B2116" stroke-opacity=".18" stroke-width=".8" transform="translate(0 .7)"/>
<rect x="95" y="146" width="110" height="34" rx="4" fill="url(#${i}c)"/>
<path d="M96 157 H204 M96 168 H204" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>
<path d="M96 158 H204 M96 169 H204" stroke="#3B2116" stroke-opacity=".1" stroke-width="1"/>
<rect x="95" y="146" width="110" height="34" rx="4" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>
<path d="M97 146 C99 118 127 106 133 96 L167 96 C173 106 201 118 203 146 Z" fill="url(#${i}c)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>
<path d="M106 140 C110 120 124 110 132 104" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="133" y="66" width="34" height="32" rx="5" fill="url(#${i}c)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>
<path d="M95 146 H205 M97 146 C99 118 127 106 133 96 M203 146 C201 118 173 106 167 96 M133 98 V70 M167 98 V70" stroke="#3B2116" stroke-opacity=".16" stroke-width=".9" fill="none" transform="translate(.6 .6)"/>
</svg>`;
}

function setSVG(p) {
  const ic = (s, x, y, w, h) => s.replace("<svg viewBox", `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox`);
  return `<svg viewBox="0 0 300 380" aria-hidden="true">${ic(paketSVG(p), 78, 54, 236, 300)}${ic(shakerSVG({ renk: "#B4855E" }), -26, 78, 236, 300)}</svg>`;
}

function bardakSVG(renk, krema) {
  const i = uid(), cup = "M86 132 L214 132 L198 336 Q197 350 184 350 L116 350 Q103 350 102 336 Z";
  return `<svg viewBox="0 0 300 380" aria-hidden="true"><defs>${camGrad(i)}${kenarGrad(i)}${golgeGrad(i)}${siviGrad(i, renk)}<clipPath id="${i}i"><path d="${cup}"/></clipPath></defs>
<ellipse cx="150" cy="352" rx="84" ry="11" fill="url(#${i}g)"/>
<g clip-path="url(#${i}i)"><rect x="80" y="156" width="140" height="200" fill="url(#${i}s)"/>
<path d="M90 200 C130 182 160 220 210 196 M90 270 C130 252 160 290 210 266" stroke="#F4E6D3" stroke-opacity=".36" stroke-width="9" fill="none" stroke-linecap="round"/>
<g fill="#fff" fill-opacity=".28" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"><rect x="104" y="150" width="36" height="34" rx="8" transform="rotate(-12 122 167)"/><rect x="150" y="154" width="34" height="32" rx="8" transform="rotate(10 167 170)"/></g>
<rect x="80" y="132" width="140" height="220" fill="url(#${i}e)"/>
<text x="150" y="262" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="34" letter-spacing="-1.4" fill="#FFF7EC" fill-opacity=".9">salla</text></g>
<rect x="161" y="16" width="11" height="300" rx="2" fill="#C8692F" transform="rotate(5 166 166)"/>
<path d="${cup}" fill="url(#${i}c)"/>
<path d="${cup}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6"/>
${krema ? `<path d="M96 132 C92 116 110 110 120 112 C120 96 144 88 154 96 C162 84 190 88 190 104 C202 100 214 112 208 132 Z" fill="#FBF3E8"/>` : ""}
<path d="M82 134 C82 84 126 64 150 64 C174 64 218 84 218 134 Z" fill="url(#${i}c)" stroke="#fff" stroke-opacity=".8" stroke-width="1.5"/>
<ellipse cx="150" cy="134" rx="70" ry="7" fill="#fff" fill-opacity=".45" stroke="#3B2116" stroke-opacity=".15"/>
</svg>`;
}

function kutuSVG() {
  const ic = (s, x, y, w, h) => s.replace("<svg viewBox", `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox`);
  const k = UR;
  return `<svg viewBox="0 0 560 460" aria-label="Salla Kutusu: hazır shake’ler ve paket kahve">
<defs><radialGradient id="kG"><stop offset="0" stop-color="#3B2116" stop-opacity=".32"/><stop offset="1" stop-color="#3B2116" stop-opacity="0"/></radialGradient>
<linearGradient id="kOn" x1="0" x2="1"><stop offset="0" stop-color="#C79A63"/><stop offset=".5" stop-color="#D5AC77"/><stop offset="1" stop-color="#BB8D58"/></linearGradient>
<linearGradient id="kIc" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8E6640"/><stop offset="1" stop-color="#6E4D2E"/></linearGradient></defs>
<ellipse cx="290" cy="428" rx="250" ry="24" fill="url(#kG)"/>
<path class="k-kapak" d="M96 214 L60 120 L300 112 L330 206 Z" fill="#B88A55"/>
<path class="k-kapak" d="M96 214 L60 120 L300 112 L330 206 Z" fill="#000" filter="url(#kagit)" opacity=".4"/>
<path d="M96 214 L470 206 L486 226 L84 236 Z" fill="url(#kIc)"/>
<g class="k-icerik">
${ic(paketSVG(k.kavrum, true), 300, 40, 200, 254)}
${ic(siseSVG(k.karamel), 96, 70, 150, 190)}
${ic(siseSVG(k.cikolata), 168, 86, 150, 190)}
${ic(siseSVG(k.klasik), 236, 98, 150, 190)}
</g>
<path d="M84 236 L486 226 L470 416 L104 424 Z" fill="url(#kOn)"/>
<path d="M84 236 L486 226 L470 416 L104 424 Z" fill="#000" filter="url(#kagit)" opacity=".45"/>
<path d="M486 226 L520 214 L504 400 L470 416 Z" fill="#A27646"/>
<path d="M84 236 L486 226" stroke="#7A5733" stroke-opacity=".5" stroke-width="2"/>
<path d="M260 230 L282 230 L278 420 L256 421 Z" fill="#E9DCC8" opacity=".85"/>
<text x="180" y="338" text-anchor="middle" font-family="Funnel Display,sans-serif" font-weight="800" font-size="54" letter-spacing="-2.4" fill="#3B2116" transform="rotate(-1.2 180 338)">salla</text>
<text x="180" y="362" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="11" letter-spacing="3" fill="#3B2116" fill-opacity=".75" transform="rotate(-1.2 180 362)">KUTUSU</text>
<text x="376" y="330" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="10" letter-spacing="1.6" fill="#3B2116" fill-opacity=".55" transform="rotate(-1.2 376 330)">SOĞUK ZİNCİRLE</text>
<text x="376" y="346" text-anchor="middle" font-family="Onest,sans-serif" font-weight="600" font-size="10" letter-spacing="1.6" fill="#3B2116" fill-opacity=".55" transform="rotate(-1.2 376 346)">KAPINA GELİR</text>
<path d="M486 226 L520 214" stroke="#7A5733" stroke-opacity=".5" stroke-width="2"/>
</svg>`;
}

function gorsel(p, buyuk) {
  if (p.tur === "shake") return siseSVG(p);
  if (p.tur === "paket") return paketSVG(p, p.etiket === "Yeni");
  if (p.id === "set") return setSVG(p);
  return shakerSVG(p);
}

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
  izgara.innerHTML = l.map((p, k) => `<article class="kart" style="--ton:${p.ton};--i:${k}">
<div class="kart-ust"><button class="kart-gorsel" data-ac="${p.id}" aria-label="${p.ad} ayrıntıları">${p.etiket ? `<span class="rozet${p.etiket === "Yeni" ? " r-yeni" : ""}">${p.etiket}</span>` : ""}${gorsel(p)}</button>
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
  if (ek) { const p = UR[ek.dataset.ekle]; sepeteEkle({ key: p.id, id: p.id, ad: p.ad, fiyat: p.fiyat, adet: 1, detay: p.secenek ? p.secenek[0] : TUR_AD[p.tur] }); tost(`${p.ad} sepete eklendi`); return; }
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
  $("#modal-gorsel").innerHTML = gorsel(p);
  $("#modal-gorsel").style.setProperty("--ton", p.ton);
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
  sepeteEkle({ key: p.id + "-" + mSecenek, id: p.id, ad: p.ad, fiyat: f, adet: mAdet, detay: sec });
  kapat();
  tost(`${p.ad} sepete eklendi`);
});

/* ---------- sepet ---------- */
const KARGO_ESIK = 600;
const sepetEl = $("#sepet"), sepetListe = $("#sepet-liste"), sepetSay = $("#sepet-say"), sepetBtn = $("#sepet-btn");
let sepet = [];
try { sepet = JSON.parse(localStorage.getItem("salla-sepet") || "[]"); } catch (e) { sepet = []; }
const kaydet = () => { try { localStorage.setItem("salla-sepet", JSON.stringify(sepet)); } catch (e) { /* demo */ } };
function sepetGorsel(it) {
  if (it.id && UR[it.id]) return gorsel(UR[it.id]);
  return bardakSVG(it.renk || "#B98A63", it.krema);
}
function sepetCiz() {
  const adet = sepet.reduce((s, x) => s + x.adet, 0), top = sepet.reduce((s, x) => s + x.adet * x.fiyat, 0);
  sepetSay.textContent = adet;
  $("#sepet-toplam").textContent = tl(top);
  const kalan = KARGO_ESIK - top;
  $("#kargo-yazi").innerHTML = top === 0 ? "600 TL üzeri kargo bedava" : kalan > 0 ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : "<b>Kargo bedava</b>, soğuk zincirle geliyor";
  $("#kargo-dolu").style.transform = `scaleX(${clamp(top / KARGO_ESIK, 0, 1)})`;
  sepetListe.innerHTML = sepet.length ? sepet.map((x, k) => `<div class="s-urun"><div class="s-gorsel">${sepetGorsel(x)}</div>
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
  klasik: { ad: "Klasik", renk: "#B98A63", fiyat: 95, sos: "#A55E22", girdap: 1 },
  karamel: { ad: "Karamel", renk: "#C68A46", fiyat: 110, sos: "#9A561D", girdap: .9 },
  findik: { ad: "Fındık", renk: "#9A6845", fiyat: 110, sos: "#5E3A22", girdap: .8 },
  cikolata: { ad: "Çikolata", renk: "#5C3424", fiyat: 115, sos: "#2A140B", girdap: .45 },
};
const SUT = { inek: ["inek sütü", 0], yulaf: ["yulaf sütü", 15], badem: ["badem sütü", 15] };
const EK = { shot: ["ekstra shot", 20], krema: ["krema", 15], sos: ["sos", 10] };
const yap = { tat: "klasik", boy: "orta", sut: "inek", ek: new Set() };
const yapSvg = $("#yap-svg"), bardak = $("#yap-bardak"), yuk = $("#sivi-yukselen");
let yukZ, fiyatGoster = 95, fiyatAnim;
function yapRenk() {
  let r = TAT[yap.tat].renk;
  if (yap.ek.has("shot")) r = koyu(r, .14);
  if (yap.sut !== "inek") r = acik(r, .06);
  return r;
}
function yapFiyat() {
  return TAT[yap.tat].fiyat + (yap.boy === "buyuk" ? 20 : 0) + SUT[yap.sut][1] + [...yap.ek].reduce((s, k) => s + EK[k][1], 0);
}
function yapGuncelle(dok) {
  const t = TAT[yap.tat], r = yapRenk();
  if (dok) {
    yapSvg.style.setProperty("--sy", r);
    yuk.classList.remove("yuksel"); void yuk.getBoundingClientRect(); yuk.classList.add("yuksel");
    clearTimeout(yukZ);
    yukZ = setTimeout(() => { yapSvg.style.setProperty("--sv", r); yuk.classList.remove("yuksel"); }, 1080);
    bardak.classList.remove("salla"); void bardak.getBoundingClientRect(); bardak.classList.add("salla");
  }
  yapSvg.style.setProperty("--sos", t.sos);
  bardak.classList.toggle("buyuk", yap.boy === "buyuk");
  bardak.classList.toggle("orta", yap.boy === "orta");
  $("#girdap").style.opacity = t.girdap * (yap.sut === "inek" ? 1 : .8);
  const kr = yap.ek.has("krema"), sos = yap.ek.has("sos");
  $("#yap-krema").classList.toggle("on", kr);
  $("#yap-sos").classList.toggle("on", sos);
  $("#krema-sos").classList.toggle("on", kr && sos);
  $("#krema-findik").classList.toggle("on", kr && yap.tat === "findik");
  $("#krema-talas").classList.toggle("on", kr && yap.tat === "cikolata");
  $("#yap-logo-alt").textContent = `${t.ad.toLocaleUpperCase("tr-TR")} · SOĞUK SHAKE`;
  const boyAd = yap.boy === "buyuk" ? "Büyük" : "Orta";
  $("#yap-not").textContent = yap.boy === "buyuk" ? "Büyük · 550 ml" : "Orta · 400 ml";
  const ekl = [...yap.ek].map(k => EK[k][0]);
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
grupSec($("#tatlar"), "tat", v => { if (v !== yap.tat) { yap.tat = v; yapGuncelle(true); } });
grupSec($("#boy"), "boy", v => { yap.boy = v; yapGuncelle(false); });
grupSec($("#sut"), "sut", v => { yap.sut = v; yapGuncelle(true); });
$("#ekstra").addEventListener("click", e => {
  const b = e.target.closest("button[data-ek]");
  if (!b) return;
  const k = b.dataset.ek, on = !yap.ek.has(k);
  on ? yap.ek.add(k) : yap.ek.delete(k);
  b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
  yapGuncelle(k === "shot");
});
$("#yap-ekle").addEventListener("click", () => {
  const t = TAT[yap.tat], ekl = [...yap.ek].sort();
  const key = ["ozel", yap.tat, yap.boy, yap.sut, ...ekl].join("-");
  sepeteEkle({ key, ad: `${t.ad} shake (kendin yap)`, fiyat: yapFiyat(), adet: 1, renk: yapRenk(), krema: yap.ek.has("krema"),
    detay: `${yap.boy === "buyuk" ? "Büyük 550 ml" : "Orta 400 ml"} · ${SUT[yap.sut][0]}${ekl.length ? " · " + ekl.map(k => EK[k][0]).join(", ") : ""}` });
  tost(`${t.ad} shake’in sepete eklendi`);
});

/* ---------- abonelik ---------- */
$("#kutu-gorsel").innerHTML = kutuSVG();
grupSec($("#siklik"), "s", v => {
  const el = $("#kutu-fiyat");
  el.textContent = v === "2" ? "799 TL" : "849 TL";
  el.classList.remove("zip"); void el.offsetWidth; el.classList.add("zip");
});
$("#kutu-btn").addEventListener("click", () => {
  const iki = $("#siklik .on").dataset.s === "2";
  sepeteEkle({ key: "kutu-" + (iki ? 2 : 4), id: null, ad: "Salla Kutusu", fiyat: iki ? 799 : 849, adet: 1, renk: "#C88B47", detay: iki ? "Abonelik · 2 haftada bir" : "Abonelik · ayda bir" });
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
  let W = 0, D = [], t = 0, uz = 1, hedef = 1;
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
      const L = q.L * uz * (.84 + .16 * Math.sin(t * q.f + q.ph)) + 4;
      const w = q.w, fl = w * .5, rb = Math.min(w * .44, L * .5), n = Math.min(w * .29, rb * .82);
      const yc = B + L - rb, yn = B + (yc - B) * .42;
      const wob = Math.sin(t * q.f * 1.6 + q.ph * 2) * w * .09, bx = q.x + wob, x = q.x;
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
    tik(dt) { t += dt; uz += (hedef - uz) * Math.min(1, dt * 2.5); ciz(); },
    sabit() { uz = hedef; ciz(); },
  };
})();

/* =================================================================
   Sahne: yapışkan alanda kaydırmayla ileri geri oynayan shaker
   ================================================================= */
const Sahne = (() => {
  const kap = $("#sahne"), yapis = $("#yapis"), alan = $("#sahne-alan"), cv = $("#sahne-cv");
  const c = cv.getContext("2d");
  const metinler = $$(".metin"), noktalar = $$("#noktalar button"), dolu = $("#nokta-dolu"), ipucu = $("#ipucu");
  const kartlar = ["#malz-1", "#malz-2", "#malz-3"].map(s => $(s));
  const blobSvg = $("#blob"), blobA = $("#blob-a"), blobB = $("#blob-b");
  let W = 1, H = 1, dpr = 1, u = 1, X0 = 0, YF = 0, mobil = false;
  let aX = 0, aY = 0, basY = 64;
  let P = 0, Pt = 0, T = 0, aktif = 0, gorunur = true, sonCiz = -1;
  const fare = { x: 0, y: 0, tx: 0, ty: 0 };
  const calka = { a: 0, v: 0, rl: 0 };

  /* geometri (dünya birimi; zemin y=0, yukarı eksi) */
  const SH = { H: 300, hb: 68, ht: 82, base: 16, ryT: 12, ryB: 10 };
  const TB = { H: 176, hb: 63, ht: 76, base: 26, ryT: 12, ryB: 10 };
  const icPoly = G => [[-G.ht + 5, -G.H + 2], [G.ht - 5, -G.H + 2], [G.hb - 5, -G.base], [-G.hb + 5, -G.base]];

  /* ---- sıvı tamponu: mermerlenen süt için piksel piksel boyanır ---- */
  const BW = 128, BH = 228, PAD = 22, FW = BW + PAD * 2, FH = BH + PAD * 2, OL = 100 / BW;
  const F = new Float32Array(FW * FH), A = new Float32Array(BW * BH);
  const sivCv = document.createElement("canvas");
  sivCv.width = BW; sivCv.height = BH;
  const sc = sivCv.getContext("2d");
  const img = sc.createImageData(BW, BH);
  const rowX = new Float32Array(BH), colY = new Float32Array(BW);
  const KAH = [], LAT = [], KREM = [238, 219, 193];
  for (let j = 0; j < BH; j++) {
    const t = j / (BH - 1), q = Math.pow(t, .8);
    KAH.push([lerp(78, 26, q), lerp(42, 12, q), lerp(24, 6, q)]);
    LAT.push([lerp(214, 160, t), lerp(170, 110, t), lerp(128, 76, t)]);
  }
  (function alanlar() {
    const G = new Float32Array(FW * FH);
    for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) {
      // büyük girdaplarla bükülmüş ince şeritler: sütün kahvede açtığı damarlar
      const x = i * OL, y = j * OL;
      const q1 = fbm(x * .017, y * .017, 3), q2 = fbm(x * .017 + 5.2, y * .017 + 1.3, 3);
      const fi = y * .05 + x * .012 + q1 * 10 + q2 * 4;
      const serit1 = E.s(clamp((1 - Math.abs(Math.sin(fi)) - .58) / .4, 0, 1));
      const serit2 = E.s(clamp((1 - Math.abs(Math.sin(fi * 2.15 + q2 * 3)) - .8) / .2, 0, 1));
      const bulut = E.s(clamp((fbm(x * .03 + q1 * 2, y * .03 + q2 * 2, 3) - .55) / .25, 0, 1));
      G[j * FW + i] = clamp(serit1 * .9 + serit2 * .42 + bulut * .38, 0, 1);
    }
    // tek geçiş hafif bulanıklık: kenarlar krema gibi yumuşasın
    for (let g = 0; g < 1; g++) {
      const kaynak = g ? F : G, hedef = g ? G : F;
      for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) {
        let s = 0, n = 0;
        for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
          const ii = i + a, jj = j + b;
          if (ii >= 0 && jj >= 0 && ii < FW && jj < FH) { s += kaynak[jj * FW + ii]; n++; }
        }
        hedef[j * FW + i] = s / n;
      }
    }
    // tek geçişte sonuç doğrudan F içinde
    const ie = (8 + 80) / 160 * BW, je = (-140 + 300) / 284 * BH;
    for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) {
      const dx = (i - ie) / BW, dy = (j - je) / BH;
      const d = Math.sqrt(dx * dx * 2.4 + (dy > 0 ? dy * dy * .85 : dy * dy * 2.6));
      A[j * BW + i] = d / .9 + (fbm(i * OL * .07 + 20, j * OL * .07 + 7, 3) - .5) * .45;
    }
  })();
  function siviBoya(m, mix, ag) {
    const d = img.data, amp = (1.2 + 5 * m * (1 - mix) + 5 * ag) / OL, bat = m * 11 / OL;
    for (let j = 0; j < BH; j++) rowX[j] = Math.sin(j * OL * .085 + T * .7) * amp;
    for (let i = 0; i < BW; i++) colY[i] = Math.cos(i * OL * .07 + T * .5) * amp * .7 - bat;
    let o = 0;
    for (let j = 0; j < BH; j++) {
      const kc = KAH[j], lc = LAT[j], rx = rowX[j];
      for (let i = 0; i < BW; i++, o += 4) {
        // çift doğrusal örnekleme: şerit kenarları tırtıksız kalsın
        let fx = i + PAD + rx, fy = j + PAD + colY[i];
        if (fx < 0) fx = 0; else if (fx > FW - 1.001) fx = FW - 1.001;
        if (fy < 0) fy = 0; else if (fy > FH - 1.001) fy = FH - 1.001;
        const x0 = fx | 0, y0 = fy | 0, tx = fx - x0, ty = fy - y0, o0 = y0 * FW + x0;
        const f = (F[o0] * (1 - tx) + F[o0 + 1] * tx) * (1 - ty) + (F[o0 + FW] * (1 - tx) + F[o0 + FW + 1] * tx) * ty;
        const on = clamp((m * 1.35 - A[j * BW + i]) * 6, 0, 1);
        const k = Math.min(1, f * on * .95 + on * .2);
        let r = kc[0] + (KREM[0] - kc[0]) * k, g = kc[1] + (KREM[1] - kc[1]) * k, b = kc[2] + (KREM[2] - kc[2]) * k;
        if (mix > 0) {
          const rs = f * .16;
          r += (lc[0] + (KREM[0] - lc[0]) * rs - r) * mix;
          g += (lc[1] + (KREM[1] - lc[1]) * rs - g) * mix;
          b += (lc[2] + (KREM[2] - lc[2]) * rs - b) * mix;
        }
        d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
      }
    }
    sc.putImageData(img, 0, 0);
  }

  /* ---- hazır çizimler (sprite) ---- */
  let buzSp = [], buzIs = [], torba = null, doku = null;
  const BUZ_S = 58, BUZ_P = 7;
  function yuvarlakDort(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  }
  function yuvarlakCokgen(g, pts, r) {
    const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    g.beginPath();
    const s = mid(pts[n - 1], pts[0]);
    g.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const p1 = pts[i], m = mid(p1, pts[(i + 1) % n]); g.arcTo(p1[0], p1[1], m[0], m[1], r); }
    g.closePath();
  }
  function zarf(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  const BUZ_ACI = [[.58, .66, .1], [.46, -.74, .3], [.74, .34, -.24]];
  /* buz küpü: gerçek 3B küp izdüşümü, yuvarlatılmış kenar, buzlu dolgu ve kırılma çizgileri */
  function buzSprite(k, sadeceIsik) {
    const s = BUZ_S, k2 = u * dpr, cnv = document.createElement("canvas");
    cnv.width = cnv.height = Math.ceil((s + BUZ_P * 2) * k2);
    const g = cnv.getContext("2d");
    g.scale(k2, k2); g.translate(BUZ_P + s / 2, BUZ_P + s / 2);
    g.lineCap = "round"; g.lineJoin = "round";
    const h = s * .335, [ax, ay, az] = BUZ_ACI[k];
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
    const rot = ([X, Y, Z]) => { const y1 = Y * cx - Z * sx, z1 = Y * sx + Z * cx, x2 = X * cy + z1 * sy, z2 = -X * sy + z1 * cy; return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2]; };
    const V = [[-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h], [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]].map(rot);
    const P2 = V.map(v => [v[0], v[1]]);
    const hull = zarf(P2);
    const L = [-.4, -.78, -.48];
    const yuz = FACES.map(f => ({ i: f.slice(0, 4), n: rot(f[4]) })).filter(o => o.n[2] < 0);
    if (!sadeceIsik) {
      yuvarlakCokgen(g, hull, 9);
      const gr = g.createRadialGradient(-4, -4, 2, 0, 0, s * .62);
      gr.addColorStop(0, "rgba(255,255,255,.1)"); gr.addColorStop(.6, "rgba(255,255,255,.22)"); gr.addColorStop(1, "rgba(255,255,255,.5)");
      g.fillStyle = gr; g.fill();
      for (const f of yuz) {
        const br = clamp(f.n[0] * L[0] + f.n[1] * L[1] + f.n[2] * L[2], 0, 1);
        yuvarlakCokgen(g, f.i.map(i => P2[i]), 5);
        g.fillStyle = `rgba(255,255,255,${(.04 + .26 * br * br).toFixed(3)})`; g.fill();
      }
    }
    for (const f of yuz) {
      const q = f.i.map(i => P2[i]), ctr = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
      yuvarlakCokgen(g, q.map(v => [lerp(v[0], ctr[0], .08), lerp(v[1], ctr[1], .08)]), 4);
      g.strokeStyle = `rgba(255,255,255,${sadeceIsik ? .3 : .42})`; g.lineWidth = 1.1; g.stroke();
    }
    yuvarlakCokgen(g, hull, 9);
    g.strokeStyle = "rgba(255,255,255,.92)"; g.lineWidth = 1.8; g.stroke();
    // alt-sağ kenarda kırılma gölgesi
    g.save(); yuvarlakCokgen(g, hull, 9); g.clip();
    g.beginPath(); yuvarlakCokgen(g, hull.map(v => [v[0] + 3.2, v[1] + 3.2]), 9);
    g.strokeStyle = sadeceIsik ? "rgba(255,255,255,.22)" : "rgba(84,46,22,.26)"; g.lineWidth = 3; g.stroke();
    g.restore();
    // parlama
    const tepe = hull.reduce((a, b) => (a[0] + a[1] < b[0] + b[1] ? a : b));
    g.beginPath(); g.moveTo(tepe[0] + 3, tepe[1] + 15); g.quadraticCurveTo(tepe[0] + 2, tepe[1] + 3, tepe[0] + 15, tepe[1] + 3);
    g.strokeStyle = "rgba(255,255,255,.97)"; g.lineWidth = 3; g.stroke();
    g.beginPath(); g.arc(tepe[0] + 20, tepe[1] + 4, 1.4, 0, 7); g.fillStyle = "#fff"; g.fill();
    if (!sadeceIsik) {
      g.fillStyle = "rgba(255,255,255,.6)";
      [[5, 3, 1.6], [10, 9, 1.05], [-6, 11, 1.25], [-11, -3, .9], [2, -9, .8]].forEach(([x, y, rr]) => { g.beginPath(); g.arc(x + k * 2, y - k * 2, rr, 0, 7); g.fill(); });
      g.beginPath(); g.moveTo(-8, 0); g.lineTo(1 + k * 2, 6); g.lineTo(11, 3);
      g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1; g.stroke();
    }
    return cnv;
  }
  function dokuYap() {
    const n = 160, cnv = document.createElement("canvas");
    cnv.width = cnv.height = n;
    const g = cnv.getContext("2d"), im = g.createImageData(n, n);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = Math.random();
      im.data[i] = 70; im.data[i + 1] = 42; im.data[i + 2] = 18; im.data[i + 3] = v * v * 70;
    }
    g.putImageData(im, 0, 0);
    g.strokeStyle = "rgba(255,240,215,.16)"; g.lineWidth = .7;
    for (let k = 0; k < 70; k++) { const x = Math.random() * n, y = Math.random() * n, a = Math.random() * 6.28, l = 3 + Math.random() * 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    g.strokeStyle = "rgba(60,34,14,.14)";
    for (let k = 0; k < 60; k++) { const x = Math.random() * n, y = Math.random() * n, a = Math.random() * 6.28, l = 3 + Math.random() * 8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    return cnv;
  }
  function yazi(g, metin, x, y, font, renk, aralik) {
    g.font = font; g.fillStyle = renk; g.textAlign = "center";
    if ("letterSpacing" in g) g.letterSpacing = aralik || "0px";
    g.fillText(metin, x, y);
    if ("letterSpacing" in g) g.letterSpacing = "0px";
  }
  function torbaSprite() {
    const w = 256, h = 352, k2 = u * dpr, cnv = document.createElement("canvas");
    cnv.width = Math.ceil(w * k2); cnv.height = Math.ceil(h * k2);
    const g = cnv.getContext("2d");
    g.scale(k2, k2);
    // yan körük
    g.beginPath(); g.moveTo(214, 42); g.lineTo(242, 56); g.bezierCurveTo(245, 150, 247, 252, 245, 332); g.lineTo(218, 346); g.bezierCurveTo(220, 252, 217, 150, 214, 42); g.closePath();
    let gr = g.createLinearGradient(214, 0, 246, 0);
    gr.addColorStop(0, "#86603A"); gr.addColorStop(.45, "#A07447"); gr.addColorStop(1, "#73502D");
    g.fillStyle = gr; g.fill();
    g.beginPath(); g.moveTo(229, 50); g.bezierCurveTo(232, 150, 234, 252, 232, 338); g.strokeStyle = "rgba(50,30,14,.3)"; g.lineWidth = 1.2; g.stroke();
    // ön yüz
    const on = new Path2D("M10 42 L214 42 C217 150 220 262 218 346 L14 346 C9 262 8 150 10 42 Z");
    gr = g.createLinearGradient(10, 0, 218, 0);
    gr.addColorStop(0, "#B98955"); gr.addColorStop(.12, "#D1A571"); gr.addColorStop(.5, "#D9B07D"); gr.addColorStop(.84, "#CB9E68"); gr.addColorStop(1, "#A97C4B");
    g.fillStyle = gr; g.fill(on);
    g.save(); g.clip(on);
    const pat = g.createPattern(doku, "repeat");
    if (pat.setTransform) pat.setTransform(new DOMMatrix().scale(.55));
    g.fillStyle = pat; g.fillRect(0, 0, w, h);
    // kırışıklıklar
    g.lineCap = "round";
    [[40, 60, 30, 170, 46, 300, .07], [150, 50, 170, 160, 158, 330, .06], [96, 200, 120, 250, 104, 340, .05]].forEach(([x1, y1, x2, y2, x3, y3, a]) => {
      g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(x2, y2, x3, y3); g.strokeStyle = `rgba(70,44,20,${a})`; g.lineWidth = 3; g.stroke();
      g.beginPath(); g.moveTo(x1 + 3, y1); g.quadraticCurveTo(x2 + 3, y2, x3 + 3, y3); g.strokeStyle = `rgba(255,236,206,${a * 1.4})`; g.lineWidth = 2; g.stroke();
    });
    // ışık ve gölge
    gr = g.createLinearGradient(10, 0, 60, 0); gr.addColorStop(0, "rgba(255,240,215,0)"); gr.addColorStop(.4, "rgba(255,240,215,.2)"); gr.addColorStop(1, "rgba(255,240,215,0)");
    g.fillStyle = gr; g.fillRect(10, 42, 60, 310);
    gr = g.createLinearGradient(150, 0, 220, 0); gr.addColorStop(0, "rgba(60,34,14,0)"); gr.addColorStop(1, "rgba(60,34,14,.22)");
    g.fillStyle = gr; g.fillRect(150, 42, 70, 310);
    gr = g.createLinearGradient(0, 290, 0, 346); gr.addColorStop(0, "rgba(60,34,14,0)"); gr.addColorStop(1, "rgba(60,34,14,.26)");
    g.fillStyle = gr; g.fillRect(0, 290, w, 60);
    gr = g.createLinearGradient(0, 42, 0, 62); gr.addColorStop(0, "rgba(60,34,14,.2)"); gr.addColorStop(1, "rgba(60,34,14,0)");
    g.fillStyle = gr; g.fillRect(0, 42, w, 20);
    g.restore();
    // üst kıvrım bandı (zikzak ağız)
    g.beginPath(); g.moveTo(10, 42); g.lineTo(10, 14);
    for (let x = 10; x < 214; x += 6.8) { g.lineTo(x + 3.4, 8); g.lineTo(Math.min(214, x + 6.8), 14); }
    g.lineTo(214, 42); g.closePath();
    gr = g.createLinearGradient(0, 8, 0, 42); gr.addColorStop(0, "#C69760"); gr.addColorStop(1, "#B5874F");
    g.fillStyle = gr; g.fill();
    for (let y = 17; y < 40; y += 3.3) {
      g.beginPath(); g.moveTo(11, y); g.lineTo(213, y); g.strokeStyle = "rgba(90,60,30,.22)"; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.moveTo(11, y + 1.2); g.lineTo(213, y + 1.2); g.strokeStyle = "rgba(255,236,206,.14)"; g.stroke();
    }
    g.beginPath(); g.moveTo(10, 42.5); g.lineTo(214, 42.5); g.strokeStyle = "rgba(70,44,20,.4)"; g.lineWidth = 1.6; g.stroke();
    // valf
    g.beginPath(); g.arc(112, 74, 11, 0, 7); g.fillStyle = "#C79B66"; g.fill(); g.strokeStyle = "rgba(110,76,40,.55)"; g.lineWidth = 2; g.stroke();
    g.beginPath(); g.arc(112, 74, 5, 0, 7); g.strokeStyle = "rgba(110,76,40,.5)"; g.lineWidth = 1.4; g.stroke();
    // marka
    yazi(g, "salla", 114, 154, '800 64px "Funnel Display", sans-serif', "#3B2116", "-2.6px");
    yazi(g, "SOĞUK DEMLEME KAHVE", 114, 174, '600 8.6px "Onest", sans-serif', "rgba(59,33,22,.82)", "2.4px");
    // etiket
    g.save(); g.translate(114, 250); g.rotate(-.012);
    g.fillStyle = "rgba(60,34,14,.12)"; g.fillRect(-66, -48, 136, 108);
    g.fillStyle = "#F7EFE3"; g.fillRect(-68, -50, 136, 106);
    g.fillStyle = "#C8692F"; g.fillRect(-68, -50, 136, 22);
    yazi(g, "BREZİLYA CERRADO", 0, -35.5, '600 8.6px "Onest", sans-serif', "#FFF4E8", "1.6px");
    yazi(g, "250 g", 0, -4, '800 22px "Funnel Display", sans-serif', "#3B2116");
    yazi(g, "Kakao · Fındık · Karamel", 0, 14, '500 8.6px "Onest", sans-serif', "rgba(59,33,22,.75)");
    g.strokeStyle = "rgba(59,33,22,.16)"; g.lineWidth = 2; g.lineCap = "round";
    g.beginPath(); g.moveTo(-46, 30); g.lineTo(46, 30); g.moveTo(-36, 40); g.lineTo(36, 40); g.stroke();
    g.restore();
    g.strokeStyle = "rgba(100,68,36,.4)"; g.lineWidth = 1; g.stroke(on);
    return cnv;
  }

  function boyut() {
    const r = alan.getBoundingClientRect(), ry = yapis.getBoundingClientRect();
    mobil = innerWidth <= 860;
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    u = mobil ? Math.min(W / 560, H / 700) : Math.min(W / 600, H / 720);
    X0 = W * .5; YF = H * (mobil ? .92 : .87);
    aX = r.left - ry.left; aY = r.top - ry.top;
    blobSvg.setAttribute("viewBox", `0 0 ${f1(ry.width)} ${f1(ry.height)}`);
    basY = parseFloat(getComputedStyle(yapis).top) || 0;
    if (!doku) doku = dokuYap();
    buzSp = [0, 1, 2].map(k => buzSprite(k, false));
    buzIs = [0, 1, 2].map(k => buzSprite(k, true));
    torba = torbaSprite();
    sonCiz = -1;
  }

  const dunya = () => c.setTransform(dpr * u, 0, 0, dpr * u, dpr * X0, dpr * YF);
  const cam = g => { dunya(); c.translate(g.x, g.y); c.rotate(g.rot); };
  const d2 = (g, q) => { const co = Math.cos(g.rot), si = Math.sin(g.rot); return [g.x + q[0] * co - q[1] * si, g.y + q[0] * si + q[1] * co]; };

  function alanAlti(poly, cy) {
    const o = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ai = a[1] >= cy, bi = b[1] >= cy;
      if (ai) o.push(a);
      if (ai !== bi) { const t = (cy - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * t, cy]); }
    }
    let s = 0;
    for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length]; s += a[0] * b[1] - b[0] * a[1]; }
    return Math.abs(s) / 2;
  }
  function yuzey(poly, V) {
    let lo = Infinity, hi = -Infinity;
    for (const q of poly) { lo = Math.min(lo, q[1]); hi = Math.max(hi, q[1]); }
    const hedef = V * alanAlti(poly, lo - 1);
    let a = lo, b = hi;
    for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (alanAlti(poly, m) > hedef) a = m; else b = m; }
    const cy = (a + b) / 2, xs = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length];
      if ((p[1] - cy) * (q[1] - cy) <= 0 && p[1] !== q[1]) xs.push(p[0] + (q[0] - p[0]) * (cy - p[1]) / (q[1] - p[1]));
    }
    if (xs.length < 2) return null;
    return { c: cy, x0: Math.min(...xs), x1: Math.max(...xs) };
  }

  /* ---- cam çizimi ---- */
  function camYol(G) {
    c.beginPath(); c.moveTo(-G.ht, -G.H); c.lineTo(-G.hb, 0);
    c.ellipse(0, 0, G.hb, G.ryB, 0, Math.PI, 0, true);
    c.lineTo(G.ht, -G.H);
    c.ellipse(0, -G.H, G.ht, G.ryT, 0, 0, Math.PI, true);
    c.closePath();
  }
  function icYol(G) {
    c.beginPath(); c.moveTo(-G.ht + 5, -G.H + 2); c.lineTo(-G.hb + 5, -G.base);
    c.ellipse(0, -G.base, G.hb - 5, G.ryB - 1, 0, Math.PI, 0, true);
    c.lineTo(G.ht - 5, -G.H + 2); c.closePath();
  }
  function camArka(G) {
    camYol(G);
    const gr = c.createLinearGradient(-G.ht, 0, G.ht, 0);
    gr.addColorStop(0, "rgba(255,255,255,.34)"); gr.addColorStop(.1, "rgba(255,255,255,.12)"); gr.addColorStop(.5, "rgba(255,250,244,.06)");
    gr.addColorStop(.88, "rgba(255,255,255,.1)"); gr.addColorStop(1, "rgba(255,255,255,.36)");
    c.fillStyle = gr; c.fill();
    c.beginPath(); c.ellipse(0, -G.H, G.ht - 2, G.ryT - 1.5, 0, Math.PI, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1.4; c.stroke();
    c.beginPath(); c.ellipse(0, -G.base, G.hb - 5, G.ryB - 1, 0, Math.PI, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = 1; c.stroke();
    serit(G, .48, .6, -G.H + 10, -G.base - 6, .09, 1);
  }
  function wx(G, y, f) { const t = clamp(-y / G.H, 0, 1); return (G.hb + (G.ht - G.hb) * t) * f; }
  function serit(G, f0, f1_, y0, y1, a, sol) {
    c.beginPath();
    c.moveTo(wx(G, y0, f0) * sol, y0); c.lineTo(wx(G, y1, f0) * sol, y1);
    c.lineTo(wx(G, y1, f1_) * sol, y1); c.lineTo(wx(G, y0, f1_) * sol, y0); c.closePath();
    const gr = c.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, `rgba(255,255,255,0)`); gr.addColorStop(.12, `rgba(255,255,255,${a})`); gr.addColorStop(.85, `rgba(255,255,255,${a})`); gr.addColorStop(1, `rgba(255,255,255,0)`);
    c.fillStyle = gr; c.fill();
  }
  function camOn(G, tint, yazili) {
    // kalın dip
    c.beginPath(); c.moveTo(-G.hb, 0); c.ellipse(0, 0, G.hb, G.ryB, 0, Math.PI, 0, true);
    c.lineTo(G.hb - 4, -G.base); c.ellipse(0, -G.base, G.hb - 4, G.ryB - 1, 0, 0, Math.PI, false); c.closePath();
    let gr = c.createLinearGradient(0, -G.base, 0, G.ryB);
    if (tint) { gr.addColorStop(0, tint); gr.addColorStop(1, "rgba(255,255,255,.3)"); c.globalAlpha *= 1; }
    else { gr.addColorStop(0, "rgba(255,255,255,.32)"); gr.addColorStop(1, "rgba(255,255,255,.14)"); }
    c.fillStyle = gr; c.fill();
    c.beginPath(); c.ellipse(0, -G.base, G.hb - 4, G.ryB - 1, 0, 0, Math.PI, false);
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1.5; c.stroke();
    c.beginPath(); c.ellipse(0, 0, G.hb, G.ryB, 0, 0, Math.PI, false);
    c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 1.6; c.stroke();
    c.beginPath(); c.ellipse(0, .8, G.hb, G.ryB, 0, .15, Math.PI - .15, false);
    c.strokeStyle = "rgba(60,34,18,.25)"; c.lineWidth = 1; c.stroke();
    if (yazili) {
      c.save();
      c.font = '800 30px "Funnel Display", sans-serif'; c.textAlign = "center"; c.fillStyle = "rgba(255,250,242,.82)";
      if ("letterSpacing" in c) c.letterSpacing = "-1px";
      c.fillText("salla", 0, -G.base - 34);
      if ("letterSpacing" in c) c.letterSpacing = "0px";
      c.restore();
    }
    // duvar ışıkları
    const y0 = -G.H + 6, y1 = -G.base - 2;
    serit(G, -1, -.94, y0, y1, .3, 1);
    serit(G, -.88, -.8, y0, y1, .62, 1);
    serit(G, -.64, -.44, y0, y1, .12, 1);
    serit(G, .82, .87, y0, y1, .4, 1);
    serit(G, .95, 1, y0, y1, .26, 1);
    // kenar çizgileri
    c.lineCap = "round";
    c.beginPath(); c.moveTo(-G.ht, -G.H); c.lineTo(-G.hb, 0);
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 1.7; c.stroke();
    c.beginPath(); c.moveTo(G.ht, -G.H); c.lineTo(G.hb, 0);
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1.3; c.stroke();
    c.beginPath(); c.moveTo(-G.ht - 1, -G.H); c.lineTo(-G.hb - 1, 0); c.moveTo(G.ht + 1, -G.H); c.lineTo(G.hb + 1, 0);
    c.strokeStyle = "rgba(70,40,22,.2)"; c.lineWidth = 1; c.stroke();
    // ağız
    c.beginPath(); c.ellipse(0, -G.H, G.ht, G.ryT, 0, 0, Math.PI, false);
    c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 2.2; c.stroke();
    c.beginPath(); c.ellipse(0, -G.H + 1.5, G.ht - 4.5, G.ryT - 1.6, 0, .1, Math.PI - .1, false);
    c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = 1.1; c.stroke();
    c.beginPath(); c.ellipse(0, -G.H, G.ht + .8, G.ryT + .8, 0, 0, Math.PI * 2);
    c.strokeStyle = "rgba(70,40,22,.16)"; c.lineWidth = .9; c.stroke();
    c.beginPath(); c.ellipse(-G.ht * .62, -G.H + 4, 9, 2.4, -.1, 0, 7);
    c.fillStyle = "rgba(255,255,255,.85)"; c.fill();
  }
  function kapakCiz(yOff, a) {
    c.save(); c.globalAlpha = a; c.translate(0, yOff);
    const y0 = -SH.H + 8, y1 = y0 - 44, y2 = y1 - 56, y3 = y2 - 34;
    const cg = (x0, x1, a0, a1) => {
      const gr = c.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, `rgba(255,255,255,${a1})`); gr.addColorStop(.12, `rgba(255,255,255,${a0 * 1.6})`); gr.addColorStop(.5, `rgba(255,252,246,${a0})`);
      gr.addColorStop(.86, `rgba(255,255,255,${a0 * 1.4})`); gr.addColorStop(1, `rgba(255,255,255,${a1})`); return gr;
    };
    // yaka
    c.beginPath(); c.moveTo(-86, y0); c.lineTo(-84, y1); c.ellipse(0, y1, 84, 12, 0, Math.PI, Math.PI * 2); c.lineTo(86, y0); c.ellipse(0, y0, 86, 12, 0, 0, Math.PI, false); c.closePath();
    c.fillStyle = cg(-86, 86, .12, .42); c.fill();
    [y0 - 11, y0 - 22, y0 - 33].forEach((yy, k) => {
      c.beginPath(); c.ellipse(0, yy, 85.5, 12, 0, .05, Math.PI - .05, false);
      c.strokeStyle = k % 2 ? "rgba(70,40,22,.12)" : "rgba(255,255,255,.6)"; c.lineWidth = 1.3; c.stroke();
    });
    c.beginPath(); c.ellipse(0, y0, 86, 12, 0, 0, Math.PI, false); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 1.8; c.stroke();
    // omuz
    c.beginPath(); c.moveTo(-84, y1); c.bezierCurveTo(-82, y1 - 30, -46, y2 + 14, -36, y2); c.lineTo(36, y2); c.bezierCurveTo(46, y2 + 14, 82, y1 - 30, 84, y1);
    c.ellipse(0, y1, 84, 12, 0, 0, Math.PI, false); c.closePath();
    c.fillStyle = cg(-84, 84, .1, .4); c.fill();
    c.beginPath(); c.moveTo(-72, y1 - 6); c.bezierCurveTo(-68, y1 - 28, -46, y2 + 16, -34, y2 + 6);
    c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 3.5; c.lineCap = "round"; c.stroke();
    c.beginPath(); c.ellipse(0, y1, 84, 12, 0, 0, Math.PI, false); c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 1.4; c.stroke();
    // başlık
    c.beginPath(); c.moveTo(-36, y2); c.lineTo(-34, y3); c.ellipse(0, y3, 34, 5, 0, Math.PI, Math.PI * 2); c.lineTo(36, y2); c.ellipse(0, y2, 36, 5, 0, 0, Math.PI, false); c.closePath();
    c.fillStyle = cg(-36, 36, .14, .45); c.fill();
    c.beginPath(); c.ellipse(0, y3, 34, 5, 0, 0, Math.PI * 2); c.fillStyle = "rgba(255,255,255,.3)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 1.4; c.stroke();
    c.beginPath(); c.ellipse(0, y2, 36, 5, 0, 0, Math.PI, false); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1.3; c.stroke();
    // dış hat
    c.beginPath(); c.moveTo(-86.8, y0); c.lineTo(-84.8, y1); c.bezierCurveTo(-82.8, y1 - 30, -46.8, y2 + 14, -36.8, y2); c.lineTo(-34.8, y3);
    c.moveTo(86.8, y0); c.lineTo(84.8, y1); c.bezierCurveTo(82.8, y1 - 30, 46.8, y2 + 14, 36.8, y2); c.lineTo(34.8, y3);
    c.strokeStyle = "rgba(70,40,22,.22)"; c.lineWidth = 1; c.stroke();
    c.beginPath(); c.moveTo(-86, y0); c.lineTo(-84, y1); c.bezierCurveTo(-82, y1 - 30, -46, y2 + 14, -36, y2); c.lineTo(-34, y3);
    c.moveTo(86, y0); c.lineTo(84, y1); c.bezierCurveTo(82, y1 - 30, 46, y2 + 14, 36, y2); c.lineTo(34, y3);
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 1.4; c.stroke();
    c.restore();
  }

  /* ---- sıvı ---- */
  function dalgaYol(yz, sl, ag, t) {
    const mx = (yz.x0 + yz.x1) / 2, x0 = yz.x0 - 80, x1 = yz.x1 + 80, tn = Math.tan(sl), A = 1 + ag * 3.2;
    c.beginPath();
    for (let k = 0; k <= 24; k++) {
      const x = x0 + (x1 - x0) * k / 24;
      const y = yz.c + (x - mx) * tn + Math.sin(x * .075 + t * 3.1) * A * .6 + Math.sin(x * .16 - t * 4.4) * A * .4;
      k ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.lineTo(x1, yz.c + 1200); c.lineTo(x0, yz.c + 1200); c.closePath();
  }
  function disk(yz, sl, ag, t, ic, dis, kopuk) {
    const mx = (yz.x0 + yz.x1) / 2, rx = (yz.x1 - yz.x0) / 2, ry = Math.max(2, rx * .15), A = 1 + ag * 3.2, tn = Math.tan(sl);
    c.beginPath();
    for (let k = 0; k <= 40; k++) {
      const th = k / 40 * Math.PI * 2, x = mx + Math.cos(th) * rx;
      const y = yz.c + Math.sin(th) * ry + (x - mx) * tn + Math.sin(x * .075 + t * 3.1) * A * .6 + Math.sin(x * .16 - t * 4.4) * A * .4;
      k ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath();
    const gr = c.createRadialGradient(mx - rx * .2, yz.c - ry * .4, 1, mx, yz.c, rx);
    gr.addColorStop(0, ic); gr.addColorStop(1, dis);
    c.fillStyle = gr; c.fill();
    c.save(); c.clip();
    c.beginPath(); c.ellipse(mx, yz.c + ry * 1.1, rx * 1.02, ry * 1.25, sl, Math.PI, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = 2; c.stroke();
    if (kopuk > 0) {
      c.fillStyle = `rgba(255,252,246,${.42 * kopuk})`;
      for (let k = 0; k < 14; k++) {
        const a = hash(k, 3) * 6.28, rr = Math.sqrt(hash(k, 9)) * .85;
        c.beginPath(); c.arc(mx + Math.cos(a) * rx * rr, yz.c + Math.sin(a) * ry * rr + (Math.cos(a) * rx * rr) * tn, .8 + hash(k, 5) * 1.8, 0, 7); c.fill();
      }
    }
    c.restore();
    c.beginPath(); c.ellipse(mx, yz.c, rx, ry, sl, Math.PI * 1.05, Math.PI * 1.95);
    c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 1.2; c.stroke();
  }
  function kenarGolge(G, k) {
    const gr = c.createLinearGradient(-G.ht, 0, G.ht, 0);
    gr.addColorStop(0, `rgba(24,10,4,${.46 * k})`); gr.addColorStop(.13, `rgba(24,10,4,${.1 * k})`); gr.addColorStop(.3, "rgba(255,240,222,.07)");
    gr.addColorStop(.56, "rgba(0,0,0,0)"); gr.addColorStop(.86, `rgba(24,10,4,${.14 * k})`); gr.addColorStop(1, `rgba(24,10,4,${.5 * k})`);
    c.fillStyle = gr; c.fillRect(-G.ht, -G.H, G.ht * 2, G.H);
  }
  function buzCiz(x, y, r, s, k, isik) {
    const sp = isik ? buzIs[k % 3] : buzSp[k % 3], S = (BUZ_S + BUZ_P * 2) * s;
    c.save(); c.translate(x, y); c.rotate(r); c.drawImage(sp, -S / 2, -S / 2, S, S); c.restore();
  }

  /* ---- akış (espresso, süt, dökülen shake) ---- */
  const RENK = {
    es: { k: "#21100A", o: "#4A2615", i: "rgba(255,214,180,.55)" },
    sut: { k: "#D8C5AC", o: "#FBF4EA", i: "#FFFFFF" },
    lat: { k: "#8E5C3A", o: "#C79770", i: "rgba(255,240,224,.8)" },
  };
  function akisYol(pts, w, renk, t) {
    if (pts.length < 2) return;
    const L = [], R = [];
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k], q = pts[Math.min(pts.length - 1, k + 1)], o = pts[Math.max(0, k - 1)];
      let dx = q[0] - o[0], dy = q[1] - o[1];
      const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const ww = w * p[2] * (.82 + .18 * Math.sin(p[1] * .05 - t * 15)) / 2;
      L.push([p[0] - dy * ww, p[1] + dx * ww]); R.push([p[0] + dy * ww, p[1] - dx * ww]);
    }
    c.beginPath(); c.moveTo(R[0][0], R[0][1]);
    for (let k = 1; k < R.length; k++) c.lineTo(R[k][0], R[k][1]);
    const e = pts[pts.length - 1];
    c.quadraticCurveTo(e[0] + (e[0] - pts[pts.length - 2][0]) * .4, e[1] + w * .7, L[L.length - 1][0], L[L.length - 1][1]);
    for (let k = L.length - 2; k >= 0; k--) c.lineTo(L[k][0], L[k][1]);
    c.closePath();
    const mx = pts[Math.floor(pts.length / 2)][0];
    const gr = c.createLinearGradient(mx - w, 0, mx + w, 0);
    gr.addColorStop(0, renk.k); gr.addColorStop(.32, renk.o); gr.addColorStop(.43, renk.i); gr.addColorStop(.56, renk.o); gr.addColorStop(1, renk.k);
    c.fillStyle = gr; c.fill();
  }
  function dikAkis(x, yTop, yBot, bas, son, w, renk, t) {
    if (bas <= 0 || son >= 1) return false;
    const y0 = lerp(yTop, yBot, son), y1 = lerp(yTop, yBot, bas);
    if (y1 - y0 < 2) return false;
    const n = Math.max(6, Math.ceil((y1 - y0) / 16)), pts = [];
    for (let k = 0; k <= n; k++) {
      const y = y0 + (y1 - y0) * k / n, s = (y - yTop) / (yBot - yTop);
      pts.push([x + Math.sin(y * .02 + t * 4) * 1.4 * s, y, 1 - .32 * s]);
    }
    akisYol(pts, w, renk, t);
    return bas >= 1;
  }
  function sicrama(x, y, renk, t, g) {
    c.save();
    c.fillStyle = renk;
    for (let k = 0; k < 7; k++) {
      const ph = (t * 1.9 + k / 7) % 1, yon = k % 2 ? 1 : -1;
      const dx = yon * (6 + k * 3.2) * ph * g, dy = -Math.sin(ph * Math.PI) * (14 + k * 2.6) * g;
      c.globalAlpha = .9 * (1 - ph);
      c.beginPath(); c.arc(x + dx, y + dy, (2.6 * (1 - ph) + .8) * g, 0, 7); c.fill();
    }
    c.restore();
  }
  function tac(x, y, sp, renk, tohum) {
    c.save(); c.fillStyle = renk;
    for (let k = 0; k < 9; k++) {
      const an = -Math.PI / 2 + (hash(k, tohum) - .5) * 2.4, hiz = 46 + hash(k + 9, tohum) * 50;
      const dx = Math.cos(an) * hiz * sp, dy = Math.sin(an) * hiz * sp + 120 * sp * sp;
      const r = (1.4 + hash(k + 3, tohum) * 2.6) * (1 - sp * .5);
      c.globalAlpha = Math.min(1, (1 - sp) * 1.6);
      c.beginPath(); c.ellipse(x + dx, y + dy, r, r * 1.25, an + Math.PI / 2, 0, 7); c.fill();
    }
    c.globalAlpha = (1 - sp) * .7;
    c.beginPath(); c.ellipse(x, y, 10 + sp * 34, 3 + sp * 6, 0, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,244,232,.8)"; c.lineWidth = 1.4; c.stroke();
    c.restore();
  }
  function halka(x, y, t, a) {
    for (let k = 0; k < 2; k++) {
      const ph = (t * 1.3 + k * .5) % 1;
      c.beginPath(); c.ellipse(x, y, 8 + ph * 34, 2 + ph * 5, 0, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,246,236,${.4 * (1 - ph) * a})`; c.lineWidth = 1.3; c.stroke();
    }
  }

  /* ---- çikolata parçası (gerçek 3B kutu, ressam algoritması) ---- */
  const FACES = [[0, 1, 2, 3, [0, 0, -1]], [7, 6, 5, 4, [0, 0, 1]], [0, 4, 5, 1, [0, -1, 0]], [1, 5, 6, 2, [1, 0, 0]], [2, 6, 7, 3, [0, 1, 0]], [3, 7, 4, 0, [-1, 0, 0]]];
  function parca(x, y, s, rx, ry, rz, a) {
    const A_ = 34 * s, B_ = 30 * s, C_ = 11 * s;
    const V = [[-A_, -B_, -C_], [A_, -B_, -C_], [A_, B_, -C_], [-A_, B_, -C_], [-A_, -B_, C_], [A_, -B_, C_], [A_, B_, C_], [-A_, B_, C_]];
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
    const rot = ([X, Y, Z]) => { const y1 = Y * cx - Z * sx, z1 = Y * sx + Z * cx, x2 = X * cy + z1 * sy, z2 = -X * sy + z1 * cy; return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2]; };
    const R = V.map(rot), fz = 700;
    const Pp = R.map(([X, Y, Z]) => { const k = fz / (fz + Z); return [x + X * k, y + Y * k]; });
    const L = [-.42, -.74, -.52];
    const yuz = FACES.map(f => {
      const n = rot(f[4]);
      return { i: f.slice(0, 4), n, z: (R[f[0]][2] + R[f[1]][2] + R[f[2]][2] + R[f[3]][2]) / 4, buyuk: f[4][2] !== 0 };
    }).filter(o => o.n[2] < 0).sort((p, q) => q.z - p.z);
    c.save(); c.globalAlpha = a; c.lineJoin = "round";
    for (const f of yuz) {
      const br = clamp(f.n[0] * L[0] + f.n[1] * L[1] + f.n[2] * L[2], 0, 1), k = .18 + .82 * br;
      const p = f.i.map(i => Pp[i]);
      c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < 4; i++) c.lineTo(p[i][0], p[i][1]); c.closePath();
      c.fillStyle = `rgb(${lerp(40, 150, k) | 0},${lerp(19, 90, k) | 0},${lerp(11, 58, k) | 0})`; c.fill();
      c.strokeStyle = "rgba(22,9,4,.4)"; c.lineWidth = .9; c.stroke();
      if (f.buyuk) {
        const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const m01 = mid(p[0], p[1]), m23 = mid(p[2], p[3]), m12 = mid(p[1], p[2]), m30 = mid(p[3], p[0]);
        c.lineCap = "round";
        c.beginPath(); c.moveTo(m01[0], m01[1]); c.lineTo(m23[0], m23[1]); c.moveTo(m12[0], m12[1]); c.lineTo(m30[0], m30[1]);
        c.strokeStyle = "rgba(20,8,3,.55)"; c.lineWidth = 3 * s; c.stroke();
        c.translate(.9 * s, .9 * s);
        c.strokeStyle = `rgba(255,205,165,${.1 + .2 * br})`; c.lineWidth = 1.2 * s; c.stroke();
        c.translate(-.9 * s, -.9 * s);
        const ctr = [(p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2], q = p.map(v => [lerp(v[0], ctr[0], .1), lerp(v[1], ctr[1], .1)]);
        c.beginPath(); c.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) c.lineTo(q[i][0], q[i][1]); c.closePath();
        c.strokeStyle = `rgba(255,210,170,${.08 + .16 * br})`; c.lineWidth = 1.4 * s; c.stroke();
      }
    }
    c.restore();
  }
  function cekirdek(x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.ellipse(1, r * .5, r * .9, r * .28, 0, 0, 7); c.fillStyle = "rgba(59,33,22,.18)"; c.fill();
    const gr = c.createRadialGradient(-r * .3, -r * .4, r * .1, 0, 0, r * 1.2);
    gr.addColorStop(0, "#7E4E2E"); gr.addColorStop(1, "#2A150B");
    c.beginPath(); c.ellipse(0, 0, r * .74, r, 0, 0, 7); c.fillStyle = gr; c.fill();
    c.beginPath(); c.moveTo(0, -r * .86); c.bezierCurveTo(r * .32, -r * .3, -r * .32, r * .3, 0, r * .86);
    c.strokeStyle = "#1A0C05"; c.lineWidth = r * .17; c.lineCap = "round"; c.stroke();
    c.beginPath(); c.ellipse(-r * .3, -r * .35, r * .14, r * .3, .3, 0, 7); c.fillStyle = "rgba(255,220,190,.25)"; c.fill();
    c.restore();
  }
  function golge(x, rx, a, ry) {
    if (a <= 0.01) return;
    const gr = c.createRadialGradient(x, 0, 1, x, 0, rx);
    gr.addColorStop(0, `rgba(70,40,24,${.3 * a})`); gr.addColorStop(.55, `rgba(70,40,24,${.12 * a})`); gr.addColorStop(1, "rgba(70,40,24,0)");
    c.save(); c.translate(x, -2); c.scale(1, (ry || 16) / rx); c.translate(-x, 0);
    c.beginPath(); c.arc(x, 0, rx, 0, 7); c.fillStyle = gr; c.fill(); c.restore();
  }
  function etiketCiz(x, y, s, a) {
    if (s <= .01) return;
    c.save(); c.translate(x, y); c.rotate(-.24 + (1 - s) * .8); c.scale(s, s); c.globalAlpha = a;
    const n = 15, R = 34, r = 29;
    c.beginPath();
    for (let k = 0; k < n; k++) {
      const a0 = k / n * Math.PI * 2, a1 = (k + .5) / n * Math.PI * 2, a2 = (k + 1) / n * Math.PI * 2;
      if (!k) c.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
      c.quadraticCurveTo(Math.cos(a1) * R * 1.06, Math.sin(a1) * R * 1.06, Math.cos(a2) * r, Math.sin(a2) * r);
    }
    c.closePath();
    c.shadowColor = "rgba(59,33,22,.3)"; c.shadowBlur = 8 * u * dpr; c.shadowOffsetY = 3 * u * dpr;
    const gr = c.createRadialGradient(-8, -10, 2, 0, 0, 36);
    gr.addColorStop(0, "#DA7B3E"); gr.addColorStop(1, "#B95C25");
    c.fillStyle = gr; c.fill();
    c.shadowColor = "transparent";
    c.beginPath(); c.arc(0, 0, 23, 0, 7); c.setLineDash([2.2, 2.8]); c.strokeStyle = "rgba(255,231,207,.6)"; c.lineWidth = 1.2; c.stroke(); c.setLineDash([]);
    c.font = '800 18px "Funnel Display", sans-serif'; c.textAlign = "center"; c.fillStyle = "#FFF4E8"; c.fillText("YENİ", 0, 6.5);
    c.restore();
  }

  /* ---- buz yerleşimleri ---- */
  const BUZ = [
    { hx: -40, hy: -372, rx: -28, ry: -46, fx: -34, fd: 10, r0: .5, r1: .18, s: 1, k: 0 },
    { hx: 46, hy: -424, rx: 28, ry: -48, fx: 32, fd: 14, r0: -.6, r1: -.22, s: .96, k: 1 },
    { hx: -30, hy: -478, rx: -4, ry: -96, fx: -2, fd: 34, r0: 1, r1: .42, s: .9, k: 2 },
    { hx: 44, hy: -530, rx: 32, ry: -102, fx: 40, fd: 44, r0: -.3, r1: .7, s: .86, k: 0 },
  ];
  const TBUZ = [
    { rx: -22, ry: -52, fd: 12, r: .3, s: .84, k: 1 },
    { rx: 24, ry: -54, fd: 16, r: -.4, s: .8, k: 2 },
    { rx: 0, ry: -98, fd: 30, r: .8, s: .76, k: 0 },
  ];
  const PARCA = [
    { sx: 560, sy: -860, ex: 250, ey: -440, s: 1.25, d: 1, on: true },
    { sx: -520, sy: -900, ex: -232, ey: -500, s: .85, d: .55, on: false },
    { sx: 600, sy: -120, ex: 226, ey: -150, s: 1.08, d: 1.25, on: true },
  ];
  const CEK = [[-214, -5, 8.5, .6], [-26, -6, 9, 1.9], [-6, -3, 8, -.5], [14, -7, 8.5, 1.2]];

  function ciz(p, dt) {
    const t = T;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.imageSmoothingQuality = "high";

    /* shaker konumu */
    let x = fare.x * 6, y = -46 + Math.sin(t * 1.25) * 4, rot = 0;
    const sh = seg(p, .292, .372), env = Math.sin(Math.PI * sh);
    rot += env * .17 * Math.sin(sh * Math.PI * 10) + env * .025 * Math.sin(t * 26);
    x += env * 9 * Math.sin(sh * Math.PI * 10 + 1); y -= env * 26;
    const a2 = E.io(seg(p, .372, .47)), b2 = E.io(seg(p, .5, .63));
    x += 62 * a2 - 14 * b2; y += -36 * a2 + 10 * b2; rot += -.34 * a2 + .42 * b2 + Math.sin(t * .9) * .018 * a2;
    const m3 = E.io(seg(p, .675, .785));
    x = lerp(x, 112, m3); y = lerp(y, -476, m3); rot = lerp(rot, -2.14, m3);
    const e3 = E.i(seg(p, .885, .955));
    x += 170 * e3; y -= 540 * e3; rot -= .55 * e3;
    const alfa = 1 - e3, g = { x, y, rot };

    /* çalkalanma yayı */
    const sd = dt > 0 ? Math.min(dt, .05) : 1 / 60;
    calka.rl += (rot - calka.rl) * Math.min(1, sd * 5);
    const hedef = clamp((calka.rl - rot) * 1.3, -.42, .42) + env * .16 * Math.sin(t * 19);
    calka.v += ((hedef - calka.a) * 80 - calka.v * 6.5) * sd; calka.a += calka.v * sd;
    if (dt === 0) { calka.a = hedef; calka.v = 0; }
    const sl = clamp(calka.a, -.5, .5);
    const ag = clamp(Math.abs(calka.v) * .22 + env * .9, 0, 1.2);

    /* içerik zaman çizelgesi */
    const buzF = BUZ.map((b, i) => seg(p, .03 + i * .022, .085 + i * .022));
    let V = .37 + .04 * E.io(seg(p, 0, .034)) + buzF.reduce((s_, f) => s_ + .013 * E.s(seg(f, .7, 1)), 0) + .22 * E.io(seg(p, .17, .262));
    const dok = seg(p, .765, .878);
    V *= 1 - E.io(dok);
    const m = seg(p, .17, .3), mix = E.io(seg(p, .305, .39));
    const kapakY = -(1 - E.o(seg(p, .255, .298))) * 330 - E.io(seg(p, .655, .715)) * 300;
    const kapakA = seg(p, .25, .268) * (1 - seg(p, .685, .715));
    const tIn = E.o(seg(p, .665, .745)), tV = .64 * E.io(seg(p, .778, .888));
    const tb = { x: -122 + fare.x * 3, y: -4 + (1 - tIn) * 70, rot: 0 };
    const bIn = seg(p, .715, .86), bx = 140 + fare.x * 4 + (1 - E.ob(bIn)) * 470, brot = (1 - E.o(bIn)) * .22, bA = clamp(bIn * 4, 0, 1);
    const stk = E.ob(seg(p, .88, .93));
    const kopuk = mix * (1 - dok);

    dunya();
    /* gölgeler */
    const yuk = Math.max(0, -y - 46);
    golge(x, 118 * (1 - Math.min(yuk, 400) / 700), alfa * (1 - Math.min(yuk, 420) / 520), 17);
    if (tIn > .01) golge(tb.x, 96, tIn, 13);
    if (bA > .01) { golge(bx + 18, 150, bA, 18); golge(bx + 110, 120, bA * .5, 10); }

    /* çikolata parçaları (arkadaki) */
    const parcaDurum = PARCA.map((q, i) => {
      const it = E.o(seg(p, .385 + i * .03, .5 + i * .03)), ot = E.i(seg(p, .655 + i * .012, .735 + i * .012));
      return { q, it, ot, a: it * (1 - ot),
        x: lerp(q.sx, q.ex, it) + fare.x * 18 * q.d + (p - .5) * -60 * q.d,
        y: lerp(q.sy, q.ey, it) - ot * 720 + Math.sin(t * .9 + i * 2) * 6 + (p - .55) * -140 * q.d + fare.y * 10 * q.d,
        rx: p * 9 + i * 1.3 + t * .16, ry: p * 6.5 + i + t * .1, rz: p * 3 + i * .6 };
    });
    parcaDurum.forEach(o => { if (!o.q.on && o.a > .01) { dunya(); parca(o.x, o.y, o.q.s, o.rx, o.ry, o.rz, o.a); } });

    /* kraft paket ve çekirdekler */
    if (bA > .01) {
      dunya();
      CEK.forEach(([cx_, cy_, r, a], k) => { const s = E.ob(seg(p, .8 + k * .014, .86 + k * .014)); if (s > .01) { c.save(); c.globalAlpha = bA; cekirdek(cx_ + fare.x * 3, cy_, r * s, a); c.restore(); } });
      c.save(); c.globalAlpha = bA; c.translate(bx, -4); c.rotate(brot); c.drawImage(torba, -114, -346, 256, 352); c.restore();
    }

    /* bardak: arka + sıvı + buz */
    let yzT = null;
    if (tIn > .01) {
      c.save(); c.globalAlpha = tIn;
      cam(tb); camArka(TB);
      const polyT = icPoly(TB).map(q => d2(tb, q));
      if (tV > .003) {
        yzT = yuzey(polyT, tV);
        if (yzT) {
          c.save(); cam(tb); icYol(TB); c.clip(); dunya(); dalgaYol(yzT, 0, dok > 0 && dok < 1 ? .6 : .1, t); c.clip();
          cam(tb);
          const gr = c.createLinearGradient(0, -TB.H, 0, 0); gr.addColorStop(0, "#C4936B"); gr.addColorStop(1, "#7E5032");
          c.fillStyle = gr; c.fillRect(-TB.ht, -TB.H, TB.ht * 2, TB.H);
          kenarGolge(TB, 1);
          c.restore();
          c.save(); cam(tb); icYol(TB); c.clip(); dunya(); disk(yzT, 0, .3, t, "#DDB893", "#B08159", tV / .64 * .6); c.restore();
        }
      }
      const yl = yzT ? yzT.c - tb.y : 0;
      c.save(); cam(tb); icYol(TB); c.clip();
      TBUZ.forEach((b, k) => {
        const yy = yzT ? Math.min(b.ry, yl + b.fd) : b.ry, kf = yzT ? clamp((b.ry - (yl + b.fd)) / 12, 0, 1) : 0;
        buzCiz(b.rx, yy + Math.sin(t * 1.5 + k * 2) * 2 * kf, b.r + Math.sin(t + k) * .05 * kf, b.s, b.k, false);
      });
      c.restore();
      if (yzT) {
        c.save(); cam(tb); icYol(TB); c.clip(); dunya(); dalgaYol(yzT, 0, .1, t); c.clip(); cam(tb);
        c.globalAlpha = tIn * .45; c.fillStyle = "#9C6A46"; c.fillRect(-TB.ht, -TB.H, TB.ht * 2, TB.H);
        c.globalAlpha = tIn * .55;
        TBUZ.forEach((b, k) => { const yy = Math.min(b.ry, yl + b.fd), kf = clamp((b.ry - (yl + b.fd)) / 12, 0, 1); buzCiz(b.rx, yy + Math.sin(t * 1.5 + k * 2) * 2 * kf, b.r + Math.sin(t + k) * .05 * kf, b.s, b.k, true); });
        c.restore();
      }
      c.restore();
    }

    /* shaker */
    let dudak = null;
    if (alfa > .01) {
      c.save(); c.globalAlpha = alfa;
      cam(g); camArka(SH);
      const poly = icPoly(SH).map(q => d2(g, q));
      const yzL = V > .003 ? yuzey(icPoly(SH), V) : null;
      const yz = V > .003 ? yuzey(poly, V) : null;
      if (yz) {
        siviBoya(m, mix, ag);
        c.save(); cam(g); icYol(SH); c.clip(); dunya(); dalgaYol(yz, sl, ag, t); c.clip();
        cam(g); c.drawImage(sivCv, -80, -300, 160, 284); kenarGolge(SH, 1);
        c.restore();
        const kre = [lerp(139, 222, m * .7), lerp(90, 196, m * .7), lerp(53, 166, m * .7)];
        const ic = mix > 0 ? `rgb(${lerp(kre[0], 232, mix) | 0},${lerp(kre[1], 206, mix) | 0},${lerp(kre[2], 176, mix) | 0})` : `rgb(${kre[0] | 0},${kre[1] | 0},${kre[2] | 0})`;
        const dis = mix > 0 ? `rgb(${lerp(lerp(88, 190, m * .6), 182, mix) | 0},${lerp(lerp(50, 160, m * .6), 140, mix) | 0},${lerp(lerp(28, 128, m * .6), 100, mix) | 0})` : `rgb(${lerp(88, 190, m * .6) | 0},${lerp(50, 160, m * .6) | 0},${lerp(28, 128, m * .6) | 0})`;
        c.save(); cam(g); icYol(SH); c.clip(); dunya(); disk(yz, sl, ag, t, ic, dis, kopuk); c.restore();
      }
      /* buz */
      const ys = yzL ? yzL.c : 0;
      const kay = E.io(seg(p, .7, .79));
      const buzlar = BUZ.map((b, i) => {
        const f = buzF[i];
        const dus = f < .78 ? Math.pow(f / .78, 2) : 1 - Math.sin((f - .78) / .22 * Math.PI) * .07;
        const dur = yzL ? Math.min(b.ry, ys + b.fd) : b.ry, kf = yzL ? clamp((b.ry - (ys + b.fd)) / 14, 0, 1) : 0;
        let bx_ = lerp(b.hx, b.rx, f) + (kf > 0 ? lerp(0, b.fx - b.rx, kf) : 0);
        let by_ = lerp(b.hy, dur, dus) + Math.sin(t * 1.4 + i * 1.7) * 6 * (1 - f) + Math.sin(t * 1.6 + i * 2) * 2.4 * kf * (f >= 1 ? 1 : 0);
        let br = lerp(b.r0 + Math.sin(t * .8 + i) * .12, b.r1, f) + Math.sin(t * 1.1 + i) * .06 * kf;
        bx_ += env * 5 * Math.sin(t * 31 + i * 2);
        by_ = lerp(by_, -248 + (i % 2) * 10, kay); bx_ = lerp(bx_, [-36, 4, 40, -6][i], kay);
        return [bx_, by_, br, b.s, b.k];
      });
      c.save(); cam(g); icYol(SH); c.rect(-SH.ht + 5, -2600, (SH.ht - 5) * 2, 2600 - SH.H + 2); c.clip();
      buzlar.forEach(q => buzCiz(q[0], q[1], q[2], q[3], q[4], false));
      c.restore();
      if (yz) {
        c.save(); cam(g); icYol(SH); c.clip(); dunya(); dalgaYol(yz, sl, ag, t); c.clip();
        cam(g); c.globalAlpha = alfa * .46; c.drawImage(sivCv, -80, -300, 160, 284);
        c.globalAlpha = alfa * .55; buzlar.forEach(q => buzCiz(q[0], q[1], q[2], q[3], q[4], true));
        c.restore();
      }
      /* yukarıdan dökülen espresso ve süt */
      dunya();
      const yTop = -YF / u - 20;
      const sx = g.x + 8, dipY = g.y - SH.base;
      const carp = yz ? yz.c : dipY;
      c.save(); c.globalAlpha = alfa;
      const esT = E.i(seg(p, .01, .036));
      if (dikAkis(sx, yTop, carp, 1, esT, 9, RENK.es, t)) { sicrama(sx, carp, "#4A2615", t, 1); if (yz) halka(sx, carp, t, 1); }
      /* buz düşünce sıçrayan espresso */
      if (yz) buzlar.forEach((q, i) => {
        const sp = seg(buzF[i], .68, 1);
        if (sp <= 0 || sp >= 1) return;
        const w = d2(g, [q[0], 0])[0];
        tac(w, yz.c, sp, mix > .5 ? "#C79770" : m > .3 ? "#8A5E40" : "#3E1F11", i);
      });
      const stH = E.i(seg(p, .16, .18)), stT = E.i(seg(p, .245, .265));
      if (dikAkis(sx - 2, yTop, carp, stH, stT, 11, RENK.sut, t)) { sicrama(sx - 2, carp, "#F8EFE3", t, 1.1); halka(sx - 2, carp, t, 1); }
      c.restore();
      /* ön cam ve kapak */
      cam(g); c.globalAlpha = alfa;
      const tint = yz && mix < .5 ? `rgba(${KAH[BH - 1][0] | 0},${KAH[BH - 1][1] | 0},${KAH[BH - 1][2] | 0},.32)` : yz ? "rgba(150,100,66,.3)" : null;
      camOn(SH, V > .02 && Math.abs(rot) < 1.2 ? tint : null, false);
      if (kapakA > .01) kapakCiz(kapakY, kapakA * alfa);
      c.restore();
      /* dökülme noktası */
      if (dok > 0) {
        const a = d2(g, [SH.ht - 3, -SH.H]), b = d2(g, [-SH.ht + 3, -SH.H]);
        dudak = a[1] > b[1] ? a : b;
      }
    }

    /* shaker'dan bardağa dökülen akış */
    if (dudak && tIn > .01) {
      const bas = E.i(seg(p, .758, .786)), son = E.i(seg(p, .866, .888));
      if (bas > 0 && son < 1) {
        dunya();
        const ex = tb.x + 4, ey = yzT ? yzT.c : tb.y - TB.base;
        const q0 = dudak, q1 = [dudak[0] - 20, dudak[1] + 26], q2 = [ex, ey];
        const pts = [], n = 22;
        for (let k = 0; k <= n; k++) {
          const s = lerp(son, bas, k / n), w1 = 1 - s;
          pts.push([w1 * w1 * q0[0] + 2 * w1 * s * q1[0] + s * s * q2[0] + Math.sin(s * 9 + t * 5) * 1.2 * s, w1 * w1 * q0[1] + 2 * w1 * s * q1[1] + s * s * q2[1], 1.05 - .35 * s]);
        }
        akisYol(pts, 10, RENK.lat, t);
        if (bas >= 1) { sicrama(ex, ey, "#C79770", t, .9); halka(ex, ey, t, .8); }
      }
    }

    /* bardak ön yüzü */
    if (tIn > .01) {
      c.save(); c.globalAlpha = tIn; cam(tb);
      camOn(TB, yzT ? "rgba(140,92,60,.35)" : null, true);
      c.restore();
    }

    /* YENİ etiketi */
    if (bA > .01 && stk > .01) {
      const co = Math.cos(brot), si = Math.sin(brot), lx = 98, ly = -322;
      dunya(); etiketCiz(bx + lx * co - ly * si, -4 + lx * si + ly * co, stk, bA);
    }

    /* öndeki çikolata parçaları */
    parcaDurum.forEach(o => { if (o.q.on && o.a > .01) { dunya(); parca(o.x, o.y, o.q.s, o.rx, o.ry, o.rz, o.a); } });
  }

  /* ---- arka plandaki biçim değiştiren leke ---- */
  const BL = [
    { x: .56, y: .55, r: .48, a: [.16, -.02, .2, -.08, -.04, .12, -.14, .06, .18, -.06], q: .2 },
    { x: .52, y: .3, r: .4, a: [-.1, .16, .04, -.16, .12, .14, -.06, .1, -.12, .08], q: .9 },
    { x: .54, y: .64, r: .47, a: [.06, .14, -.1, .12, .02, -.12, .16, -.04, .1, -.08], q: 1.6 },
  ];
  const BL2 = [
    { x: 1.02, y: .02, r: .2, a: [.08, -.06, .12, 0, -.08, .06, -.04, .1, -.02, .04], q: 0 },
    { x: .92, y: .98, r: .44, a: [-.06, .1, .04, -.1, .06, .08, -.04, .04, .08, -.06], q: .5 },
    { x: .06, y: 1.04, r: .38, a: [.04, .08, -.06, .1, .02, -.08, .1, -.04, .06, -.02], q: 1 },
  ];
  function lekeYol(K, i1, i2, w) {
    const A_ = K[i1], B_ = K[i2];
    const cx = aX + lerp(A_.x, B_.x, w) * W, cy = aY + lerp(A_.y, B_.y, w) * H;
    const R = lerp(A_.r, B_.r, w) * Math.min(W * 1.1, H * 1.05), q = lerp(A_.q, B_.q, w);
    const pts = [];
    const N = A_.a.length;
    for (let k = 0; k < N; k++) {
      const an = q + k / N * Math.PI * 2 + .04 * Math.sin(T * .3 + k), rr = R * (1 + lerp(A_.a[k], B_.a[k], w) + .03 * Math.sin(T * .55 + k * 1.7));
      pts.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr * .94]);
    }
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i + N - 1) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
      d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d + "Z";
  }
  function leke(p) {
    const w12 = E.io(seg(p, .3, .46)), w23 = E.io(seg(p, .6, .76));
    const [i1, i2, w] = p < .53 ? [0, 1, w12] : [1, 2, w23];
    blobA.setAttribute("d", lekeYol(BL, i1, i2, w));
    blobB.setAttribute("d", lekeYol(BL2, i1, i2, w));
  }

  /* ---- malzeme kartları ---- */
  const KART = [
    { a: .4, b: .5, e: .645, f: .725, dx: -130, dy: 170, r0: -24, r1: -7, d: 1 },
    { a: .43, b: .53, e: .655, f: .735, dx: 0, dy: 230, r0: 14, r1: 4, d: .55 },
    { a: .46, b: .56, e: .665, f: .745, dx: 150, dy: 160, r0: 26, r1: 8, d: 1.25 },
  ];
  function kartGuncelle(p) {
    kartlar.forEach((el, i) => {
      const k = KART[i], it = E.o(seg(p, k.a, k.b)), ot = E.i(seg(p, k.e, k.f)), op = it * (1 - ot);
      if (op <= .002) { if (el._g) { el.style.opacity = "0"; el._g = false; } return; }
      const fl = Math.sin(T * 1.1 + i * 2.1) * 6, par = (p - .55) * -150 * k.d;
      const tx = (1 - it) * k.dx + fare.x * 16 * k.d, ty = (1 - it) * k.dy - ot * H * .95 + par + fl + fare.y * 9 * k.d;
      const r = lerp(k.r0, k.r1, it) + ot * (-20 + i * 18) + Math.sin(T * .8 + i) * 1.3, s = .7 + .3 * it;
      el.style.transform = `translate3d(${f1(tx)}px,${f1(ty)}px,0) rotate(${f1(r)}deg) scale(${(Math.round(s * 1000) / 1000)})`;
      el.style.opacity = String(Math.round(op * 1000) / 1000);
      el._g = true;
    });
  }

  function metinGuncelle(p) {
    const i = p < .355 ? 0 : p < .655 ? 1 : 2;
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
  const statikP = p => (p < .355 ? .31 : p < .655 ? .565 : 1);

  noktalar.forEach(b => b.addEventListener("click", () => {
    const v = [0, .54, 1][+b.dataset.git], span = kap.offsetHeight - yapis.offsetHeight;
    const y = kap.getBoundingClientRect().top + scrollY - basY + v * span + (v === 1 ? -2 : 0);
    scrollTo({ top: y, behavior: AZ ? "auto" : "smooth" });
  }));
  alan.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = alan.getBoundingClientRect();
    fare.tx = clamp(((e.clientX - r.left) / r.width - .5) * 2, -1, 1);
    fare.ty = clamp(((e.clientY - r.top) / r.height - .5) * 2, -1, 1);
  });
  alan.addEventListener("pointerleave", () => { fare.tx = 0; fare.ty = 0; });
  new IntersectionObserver(es => es.forEach(e => { gorunur = e.isIntersecting; }), { rootMargin: "60px" }).observe(kap);

  return {
    boyut, olc,
    get gorunur() { return gorunur; },
    tik(dt) {
      const k = 1 - Math.pow(.0009, dt);
      P += (Pt - P) * k;
      if (Math.abs(Pt - P) < 1e-5) P = Pt;
      T += dt;
      fare.x += (fare.tx - fare.x) * Math.min(1, dt * 4);
      fare.y += (fare.ty - fare.y) * Math.min(1, dt * 4);
      metinGuncelle(P);
      if (!gorunur) return;
      ciz(P, dt); leke(P); kartGuncelle(P);
    },
    statik(zorla) {
      P = Pt;
      metinGuncelle(P);
      const sp = statikP(P);
      if (!zorla && sp === sonCiz) return;
      sonCiz = sp;
      ciz(sp, 0); leke(sp); kartGuncelle(sp);
    },
    /* galeri ve test için: belirli bir ana atla */
    git(v) { Pt = P = v; },
  };
})();

/* ---------- başlatma ---------- */
filtreSec("hepsi");
sepetCiz();
yapGuncelle(false);
Damla.kur();
Sahne.boyut();
Sahne.olc();
window.__salla = Sahne;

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
  let son = performance.now();
  const dongu = now => {
    const dt = Math.min(.05, Math.max(0, (now - son) / 1000));
    son = now;
    Damla.tik(dt);
    Sahne.tik(dt);
    requestAnimationFrame(dongu);
  };
  requestAnimationFrame(dongu);
}
})();
