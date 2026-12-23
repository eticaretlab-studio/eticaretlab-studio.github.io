/* PODYUM AYAKKABI — yürüyen çiftler, numara hafızası, kutuya koyma, sepet */
{
  const $ = (s, k = document) => k.querySelector(s);
  const TL = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const SAKIN = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bekle = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // yol: podyumda yürüyen kesilmiş görsel · en: podyumdaki genişlik oranı · no: [ilk, son] numara · yok: tükenenler
  const URUN = [
    { id: "tas", ad: "Taş Low", kat: "gunluk", f: 2890, renk: "Kum, beyaz, turuncu topuk", yol: 1, en: .92, fon: "#EDA06A", img: "p2", img2: "p4", no: [36, 45], yok: [38, 41], anlat: "Yumuşak deri, kalın dikişli taban. Sabah giyip akşama kadar unuttuğun sneaker." },
    { id: "hiz", ad: "Hız 3", kat: "gunluk", f: 3490, eski: 3990, renk: "Grafit, volt taban", yol: 1, en: 1, fon: "#CBD968", img: "p8", img2: "p7", no: [36, 45], yok: [45], anlat: "Örgü üst yüzey, geri iten köpük taban. Koşuda da şehirde de hafif kalır." },
    { id: "cicek", ad: "Çiçek", kat: "topuk", f: 2790, renk: "Mavi saten, 10 cm topuk", yol: 1, en: .7, fon: "#F6B4BC", img: "p10", no: [35, 41], yok: [36], anlat: "Baskılı saten stiletto. Düz bir elbiseyi tek başına davet kıyafetine çevirir." },
    { id: "oxford", ad: "Turkuaz", kat: "klasik", f: 3290, eski: 3790, renk: "Turkuaz deri, doğal taban", yol: 1, en: .98, fon: "#F2CDB4", img: "p12", no: [36, 45], yok: [44], anlat: "Delik işlemeli oxford. Takımı ciddiyetten çıkarır, jean'i toparlar." },
    { id: "loafer", ad: "Tokalı Loafer", kat: "klasik", f: 2490, renk: "Buz mavisi süet", yol: 1, en: .98, fon: "#F3B877", img: "p14", no: [35, 41], yok: [], anlat: "Metal tokalı süet loafer. Bağcık yok, vakit kaybı yok." },
    { id: "chukka", ad: "Chukka", kat: "klasik", f: 3390, renk: "Koyu denim, krep taban", yol: 1, en: .94, fon: "#B9CBD6", img: "p18", no: [39, 46], yok: [39, 46], anlat: "Denim yüzeyli yarım bot. Kışın çorapla, baharda çıplak bilekle." },
    { id: "kolaj", ad: "Kolaj Chunky", kat: "gunluk", f: 3190, renk: "Çok renkli, kırmızı bağcık", img: "p1", no: [36, 45], yok: [43] },
    { id: "inci", ad: "İnci Bantlı", kat: "topuk", f: 2990, renk: "Ekru, 7 cm topuk", img: "p17", no: [35, 41], yok: [40] },
    { id: "derby", ad: "Konyak Derby", kat: "klasik", f: 3590, renk: "Konyak deri", img: "p15", no: [39, 46], yok: [] },
    { id: "sling", ad: "File Slingback", kat: "topuk", f: 2290, renk: "Siyah file, 5 cm topuk", img: "l3", kare: "t-sling", poz: "50% 96%", no: [35, 41], yok: [35] },
    { id: "orgu", ad: "Örgü Slip-on", kat: "gunluk", f: 2290, renk: "Haki, kırık beyaz taban", img: "p6", no: [36, 45], yok: [] },
    { id: "dolgu", ad: "Dolgu Sandalet", kat: "topuk", f: 1990, eski: 2490, renk: "Çiçek desen, dolgu taban", img: "p13", no: [35, 41], yok: [37] },
    { id: "kare", ad: "Kare Topuk Sandalet", kat: "topuk", f: 2190, renk: "Beyaz, 6 cm topuk", img: "l5", kare: "t-kare", poz: "12% 14%", gizli: 1, no: [35, 41], yok: [] },
  ];
  const bul = (id) => URUN.find((u) => u.id === id);
  const YOL = URUN.filter((u) => u.yol), N = YOL.length;
  const LOOK = [["Keten yelek", "cicek"], ["Gri takım", "oxford"], ["Deve tüyü palto", "loafer"], ["Saha ceketi", "tas"], ["Deri bomber", "chukka"], ["Siyah trençkot", "hiz"]];
  const kucuk = (u, ek = "") => `<img src="f/k/${u.kare || u.img}.webp" alt="${ek}" loading="lazy" decoding="async"${u.poz && !u.kare ? ` style="object-position:${u.poz}"` : ""}>`;

  /* numara hafızası: bir kere seçilen numara bütün mağazada geçerli */
  let num = null;
  try { num = +localStorage.getItem("podyum-numara") || null; } catch {}
  const var_mi = (u, n) => n && n >= u.no[0] && n <= u.no[1] && !u.yok.includes(n);
  const numDugme = (u) => { let h = ""; for (let n = u.no[0]; n <= u.no[1]; n++) { const y = u.yok.includes(n); h += `<button type="button" data-n="${n}"${y ? ` disabled aria-label="${n}, tükendi"` : ` aria-pressed="${n === num}"`}>${n}</button>`; } return h; };
  const ekleYazi = (u) => (var_mi(u, num) ? `${num} numara ekle` : "Numara seç");
  function numSec(n) {
    num = n;
    try { localStorage.setItem("podyum-numara", n); } catch {}
    document.querySelectorAll("[data-n]").forEach((b) => b.disabled || b.setAttribute("aria-pressed", +b.dataset.n === n));
    document.querySelectorAll(".ekle[data-id]:not(.ok)").forEach((b) => (b.textContent = ekleYazi(bul(b.dataset.id))));
    alYaz();
  }

  /* podyum */
  const sahne = $("#sahne"), ciftler = $("#ciftler"), numaralar = $("#numaralar"), al = $("#al");
  let simdi = 0, mesgul = false;
  const ayak = (u, s) => `<div class="ayk ${s}"><span class="golge" style="width:${u.en * 96}%"></span><img src="f/y-${u.id}.webp" alt="" style="width:calc(var(--w)*${u.en})" draggable="false"></div>`;
  ciftler.innerHTML = YOL.map((u, i) => `<div class="cift" data-i="${i}">${ayak(u, "arka")}${ayak(u, "on")}</div>`).join("");
  const el = [...ciftler.children];
  const rel = (i, s = simdi) => { let r = (i - s + N) % N; return r > N / 2 ? r - N : r; };
  function diz(eski) {
    el.forEach((c, i) => {
      const r = rel(i), atla = eski != null && Math.abs(r - rel(i, eski)) > 2;
      if (atla) c.style.transition = "none";
      c.className = "cift " + (r === 0 ? "orta" : r === -1 ? "sol" : r === 1 ? "sag" : r < 0 ? "gsol" : "gsag");
      if (atla) { c.offsetWidth; c.style.transition = ""; }
    });
  }
  function olcu() {
    const w = sahne.clientWidth, h = sahne.clientHeight;
    sahne.style.setProperty("--w", Math.round(Math.min(w * .64, h * .98)) + "px");
    sahne.style.setProperty("--sw", w + "px");
  }
  olcu(); new ResizeObserver(olcu).observe(sahne);

  function alYaz() {
    if (al.classList.contains("ok")) return;
    const u = YOL[simdi];
    $("#al-yazi").textContent = var_mi(u, num) ? `${num} numara sepete ekle` : "Numara seç";
    $("#al-fiyat").textContent = TL(u.f);
  }
  function detay() {
    const u = YOL[simdi];
    $("#ad").textContent = u.ad; $("#renk").textContent = u.renk;
    $("#fiyat").innerHTML = TL(u.f) + (u.eski ? ` <s>${TL(u.eski)}</s>` : "");
    $("#anlat").textContent = u.anlat;
    numaralar.innerHTML = numDugme(u);
    al.classList.remove("ok"); alYaz();
    document.querySelectorAll("#raf button").forEach((b, i) => b.setAttribute("aria-pressed", i === simdi));
  }
  async function git(hedef) {
    hedef = (hedef + N) % N;
    if (mesgul || hedef === simdi) return;
    mesgul = true;
    const eski = simdi, ileri = rel(hedef) > 0;
    simdi = hedef; diz(eski);
    const yeni = $("#fon2"), renk = YOL[hedef].fon, metin = [$("#ad"), $("#renk"), $("#detay")];
    if (SAKIN) { $("#fon").style.background = renk; detay(); mesgul = false; return; }
    yeni.style.background = renk;
    const bas = ileri ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
    const sil = yeni.animate([{ clipPath: bas }, { clipPath: "inset(0 0 0 0)" }], { duration: 900, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" });
    metin.forEach((m) => m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" }));
    await bekle(330);
    detay();
    metin.forEach((m, j) => m.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: j * 60, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }));
    await sil.finished;
    $("#fon").style.background = renk; sil.cancel();
    metin.forEach((m) => m.getAnimations().forEach((a) => a.finished.then(() => a.cancel()).catch(() => {})));
    mesgul = false;
  }
  $("#raf").innerHTML = YOL.map((u, i) => `<button type="button" data-i="${i}" aria-label="${u.ad}" aria-pressed="false"><img src="f/y-${u.id}.webp" alt=""></button>`).join("");
  $("#raf").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) git(+b.dataset.i); });
  ciftler.addEventListener("click", (e) => { const c = e.target.closest(".cift"); if (c) git(+c.dataset.i); });
  $("#ileri").addEventListener("click", () => git(simdi + 1));
  $("#geri").addEventListener("click", () => git(simdi - 1));
  let sx = null, sy = 0;
  sahne.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
  sahne.addEventListener("pointerup", (e) => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) git(simdi + (dx < 0 ? 1 : -1)); });
  sahne.addEventListener("pointercancel", () => (sx = null));
  let istek = !SAKIN, gorunur = true;
  const yuru = $("#yuru");
  const yuruYaz = () => { sahne.classList.toggle("yuruyor", istek && gorunur); yuru.textContent = istek ? "Durdur" : "Yürüt"; yuru.setAttribute("aria-pressed", istek); };
  yuru.hidden = SAKIN;
  yuru.addEventListener("click", () => { istek = !istek; yuruYaz(); });
  const sahneGoz = new IntersectionObserver((e) => { gorunur = e[0].isIntersecting; yuruYaz(); }); sahneGoz.observe(sahne);

  numaralar.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) { al.classList.remove("ok"); numSec(+b.dataset.n); } });

  /* sepete ekle: çift kutuya girer, kapak kapanır, kutu sepete uçar */
  al.addEventListener("click", async () => {
    const u = YOL[simdi];
    if (al.classList.contains("ok")) return sepetAc();
    if (mesgul) return;
    if (!var_mi(u, num)) { numaralar.classList.remove("uyar"); numaralar.offsetWidth; numaralar.classList.add("uyar"); numaralar.scrollIntoView({ block: "center", behavior: SAKIN ? "auto" : "smooth" }); bildir(num ? `${num} numara bu modelde yok, başka numara seç` : "Önce numaranı seç"); return; }
    koy(u, num);
    al.classList.add("ok"); $("#al-yazi").textContent = "Eklendi, sepete git"; $("#al-fiyat").textContent = "";
    const sr = sahne.getBoundingClientRect();
    if (SAKIN || sr.bottom < 260) { // telefonda sahne yukarıda kaldıysa raftaki çift uçar
      const im = $("#raf button[aria-pressed=true] img"); if (SAKIN) sepetYaz(1); else ucur(im); return; }
    mesgul = true;
    const kutu = $("#kutu"), kapak = $(".kapak", kutu), c = el[simdi], w = parseFloat(getComputedStyle(sahne).getPropertyValue("--w"));
    sahne.classList.remove("yuruyor"); kutu.classList.add("acik");
    const e1 = "cubic-bezier(.3,.8,.3,1)";
    const a1 = kutu.animate([{ transform: "translateY(130%)" }, { transform: "none" }], { duration: 420, easing: e1, fill: "forwards" });
    const a2 = kapak.animate([{ transform: "translate(-34%,-300%) rotate(-24deg)" }, { transform: "translate(-34%,-300%) rotate(-24deg)" }], { duration: 1, fill: "forwards" });
    const a3 = c.animate([{ transform: "none" }, { transform: `translateY(${-w * .34}px) scale(.62)`, offset: .5 }, { transform: `translateY(${-w * .06}px) scale(.5)` }], { duration: 900, easing: "ease-in-out", fill: "forwards" });
    await a3.finished;
    const a4 = kapak.animate([{ transform: "translate(-34%,-300%) rotate(-24deg)" }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" });
    await a4.finished;
    const a5 = c.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
    await bekle(220);
    // kutunun kopyası sayfanın üstünde uçar, sahne sınırında kesilmez
    const r = kutu.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect(), k = kutu.cloneNode(true);
    k.removeAttribute("id"); k.style.cssText = `position:fixed;z-index:80;margin:0;bottom:auto;left:${r.left}px;top:${r.top}px;width:${r.width}px;--w:${w}px`;
    document.body.append(k); [a1, a2, a4].forEach((a) => a.cancel()); kutu.classList.remove("acik");
    const dx = h.left + h.width / 2 - r.left - r.width / 2, dy = h.top + h.height / 2 - r.top - r.height / 2;
    const geri = c.animate([{ opacity: 0, transform: `translateX(${-w * .5}px)` }, { opacity: 1, transform: "none" }], { duration: 700, delay: 150, easing: e1, fill: "both" });
    await k.animate([{ transform: "none" }, { transform: `translate(${dx * .5}px,${dy * .75}px) scale(.55) rotate(8deg)`, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.06) rotate(14deg)` }], { duration: 760, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" }).finished;
    k.remove(); sepetYaz(1);
    await geri.finished; [a3, a5, geri].forEach((a) => a.cancel());
    yuruYaz(); mesgul = false;
  });

  /* modeller */
  const kartlar = $("#kartlar");
  kartlar.innerHTML = URUN.filter((u) => !u.gizli).map((u) => `<article class="kart" data-id="${u.id}" data-k="${u.kat}">
    <div class="gorsel"><button type="button" class="ac" aria-label="${u.ad}, numara seç"><img class="bir" src="f/k/${u.img}.webp" srcset="f/k/${u.img}.webp 640w, f/${u.img}.webp 1000w" sizes="(max-width:860px) 47vw, 25vw" alt="" loading="lazy"${u.poz ? ` style="object-position:${u.poz}"` : ""}>${u.img2 ? `<img class="iki" src="f/k/${u.img2}.webp" alt="" loading="lazy">` : ""}</button>
      <div class="sec"><p>Numaranı seç, sepete eklensin</p><div class="numaralar">${numDugme(u)}</div></div></div>
    <div class="alt-satir"><div><h3>${u.ad}</h3><p>${u.renk}</p></div><p class="f">${TL(u.f)}</p></div>
    <button class="ekle" type="button" data-id="${u.id}">${ekleYazi(u)}</button></article>`).join("");
  const kapat = (haric) => kartlar.querySelectorAll(".acik").forEach((k) => k !== haric && k.classList.remove("acik"));
  kartlar.addEventListener("click", (e) => {
    const k = e.target.closest(".kart"); if (!k) return;
    const n = e.target.closest("[data-n]"), u = bul(k.dataset.id);
    if (n) { numSec(+n.dataset.n); k.classList.remove("acik"); hizliEkle(u, $(".ekle", k), $(".bir", k)); }
    else if (e.target.closest(".ac")) { kapat(k); k.classList.toggle("acik"); }
  });
  $("#suz").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $("#suz").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    kapat(); kartlar.querySelectorAll(".kart").forEach((k) => (k.hidden = b.dataset.k && k.dataset.k !== b.dataset.k));
  });

  /* kombinler */
  $("#defile").innerHTML = LOOK.map(([ad, id], i) => { const u = bul(id); return `<article class="look"><video muted loop playsinline preload="none" poster="v/v${i + 1}.webp" data-src="v/v${i + 1}-k.mp4" aria-label="${ad} giymiş, yürüyen manken"></video>
    <div class="cizgi"><img src="f/y-${id}.webp" alt="" loading="lazy"></div><div class="yz"><h3>${ad} + ${u.ad}</h3><p>${TL(u.f)}</p><button class="ekle" type="button" data-id="${id}">${ekleYazi(u)}</button></div></article>`; }).join("");
  if (!SAKIN) {
    const vidGoz = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: g }) => { if (g) { if (!v.src) { v.muted = true; v.src = v.dataset.src; } v.play().catch(() => {}); } else v.pause(); }), { rootMargin: "120px" });
    document.querySelectorAll(".look video").forEach((v) => vidGoz.observe(v));
  }
  $("#topuk-liste").innerHTML = ["kare", "sling", "cicek"].map((id) => { const u = bul(id); return `<li>${kucuk(u)}<div><h3>${u.ad}</h3><p>${TL(u.f)}</p></div><button class="ekle" type="button" data-id="${id}">${ekleYazi(u)}</button></li>`; }).join("");

  /* hızlı ekleme: numara biliniyorsa tek dokunuş, bilinmiyorsa numara penceresi */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".ekle[data-id]"); if (!b || b.classList.contains("ok")) return;
    const u = bul(b.dataset.id), k = b.closest(".kart");
    if (var_mi(u, num)) { k?.classList.remove("acik"); hizliEkle(u, b, (k || b.closest(".look,li,.oneri"))?.querySelector("img")); return; }
    if (k) { kapat(k); k.classList.toggle("acik"); return; }
    // kart dışındaki düğmeler kendi yerinde numara listesi açar
    const kap = b.closest(".yz,li,.oneri"), eski = $(".yerinde", kap); if (eski) { eski.remove(); return; }
    const d = document.createElement("div"); d.className = "numaralar yerinde"; d.style.gridColumn = "1/-1"; d.innerHTML = numDugme(u); kap.append(d);
    d.addEventListener("click", (x) => { const n = x.target.closest("[data-n]"); if (!n) return; numSec(+n.dataset.n); d.remove(); hizliEkle(u, b, b.closest(".look,li,.oneri").querySelector("img")); });
  });
  function hizliEkle(u, b, im) {
    koy(u, num); b.classList.add("ok"); b.textContent = "Eklendi";
    setTimeout(() => { b.classList.remove("ok"); b.textContent = ekleYazi(u); }, 1500);
    ucur(im);
  }
  function ucur(im) {
    if (SAKIN || !im || sepetAcik) return sepetYaz(1);
    const r = im.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect(), c = im.cloneNode();
    c.className = "ucan"; c.removeAttribute("srcset"); c.style.width = r.width + "px"; c.style.height = r.height + "px"; document.body.append(c);
    if (im.closest(".cizgi,.raf")) c.style.objectFit = "contain";
    const x = h.left + h.width / 2 - r.width / 2, y = h.top + h.height / 2 - r.height / 2;
    c.animate([{ transform: `translate(${r.left}px,${r.top}px)` }, { transform: `translate(${x}px,${y}px) scale(.05) rotate(10deg)` }], { duration: 760, easing: "cubic-bezier(.5,0,.4,1)" }).finished.then(() => { c.remove(); sepetYaz(1); });
  }

  /* sepet */
  const sepet = [], sepetEl = $("#sepet"), perde = $("#perde");
  let sepetAcik = false, odak = null;
  function koy(u, n) { const v = sepet.find((s) => s.u === u && s.n === n); if (v) v.adet++; else sepet.push({ u, n, adet: 1 }); }
  function sepetYaz(zipla) {
    const say = sepet.reduce((t, s) => t + s.adet, 0), ara = sepet.reduce((t, s) => t + s.u.f * s.adet, 0), ind = say > 1 ? Math.round(ara * .1) : 0;
    const b = $("#sepet-say"); b.textContent = say;
    if (zipla) { b.classList.remove("zipla"); b.offsetWidth; b.classList.add("zipla"); }
    $("#sepet-liste").innerHTML = sepet.map((s, i) => `<li>${kucuk(s.u)}<div><h3>${s.u.ad}</h3><p>${s.n} numara</p><div class="adet"><button type="button" data-i="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button type="button" data-i="${i}" data-d="1" aria-label="Artır">+</button></div></div><span class="f">${TL(s.u.f * s.adet)}</span></li>`).join("");
    $("#sepet-bos").hidden = say > 0;
    const on = say ? URUN.find((u) => !sepet.some((s) => s.u === u) && var_mi(u, sepet[0].n)) : null;
    $("#oneri").innerHTML = on ? `<p>${say > 1 ? "Buna da bak" : "Bir çift daha ekle, toplamdan %10 düşsün"}</p><div>${kucuk(on)}<div><h3>${on.ad}</h3><p>${TL(on.f)}</p></div><button class="ekle" type="button" data-id="${on.id}">Ekle</button></div>` : "";
    $("#ind-satir").hidden = !ind; $("#indirim").textContent = "−" + TL(ind); $("#toplam").textContent = TL(ara - ind);
  }
  $("#sepet-liste").addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; const s = sepet[+b.dataset.i]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.i, 1); sepetYaz(); });
  function sepetAc() { sepetAcik = true; odak = document.activeElement; sepetEl.inert = false; sepetEl.classList.add("acik"); perde.classList.add("acik"); document.documentElement.style.overflow = "hidden"; setTimeout(() => sepetEl.focus({ preventScroll: true }), 60); }
  function sepetKapat() { if (!sepetAcik) return; sepetAcik = false; sepetEl.inert = true; sepetEl.classList.remove("acik"); perde.classList.remove("acik"); document.documentElement.style.overflow = ""; odak?.focus({ preventScroll: true }); }
  $("#sepet-btn").addEventListener("click", sepetAc); $("#sepet-kapat").addEventListener("click", sepetKapat); perde.addEventListener("click", sepetKapat);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { sepetKapat(); kapat(); }
    if (sepetAcik || e.target.closest?.("input,.defile") || !gorunur) return;
    if (e.key === "ArrowRight") git(simdi + 1); else if (e.key === "ArrowLeft") git(simdi - 1);
  });

  /* numara ölçer: santim → EU */
  const TABLO = [[22, 35], [22.7, 36], [23.3, 37], [24, 38], [24.7, 39], [25.3, 40], [26, 41], [26.7, 42], [27.3, 43], [28, 44], [28.7, 45], [29.3, 46]];
  const cm = $("#cm"); let eu = 40;
  $("#cetvel").innerHTML = [0, 5, 10, 15, 20, 25, 30].slice(0, 6).map((c) => `<span style="left:${c / 30 * 100}%">${c}</span>`).join("");
  function olc() {
    const v = +cm.value; eu = (TABLO.find((t) => t[0] >= v - .001) || TABLO.at(-1))[1];
    $("#cm-yaz").textContent = v.toLocaleString("tr-TR", { minimumFractionDigits: 1 }) + " cm";
    $("#eu").textContent = eu; $("#ayak").style.width = v / 30 * 100 + "%"; $("#num-sec").textContent = `Mağazada ${eu} numarayı seç`;
  }
  cm.addEventListener("input", olc);
  $("#num-sec").addEventListener("click", () => { numSec(eu); bildir(`${eu} numara bütün modellerde seçildi`); $("#modeller").scrollIntoView({ behavior: SAKIN ? "auto" : "smooth" }); });

  let bt; const bEl = $("#bildirim");
  function bildir(m) { bEl.textContent = m; bEl.classList.add("acik"); clearTimeout(bt); bt = setTimeout(() => bEl.classList.remove("acik"), 2400); }
  document.addEventListener("click", (e) => { const d = e.target.closest("[data-demo]"); if (d) bildir(`${d.dataset.demo} bu demoda gösterim amaçlıdır`); });

  $("#fon").style.background = YOL[0].fon;
  diz(); detay(); olc(); sepetYaz(); yuruYaz();
}
