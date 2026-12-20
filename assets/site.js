(() => {
  const WA = "905054995154";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const foto = (t, i) => `tasarimlar/${t.slug}/f/${t.galeri[i]}.webp`;
  /* Ana sayfa küçük görselleri (assets/k): büyük fotoğraflar telefonda belleği doldurup sayfayı çökertiyordu */
  const kucuk = (t, ad) => `assets/k/${t.slug}-${ad}.webp`;
  const kFoto = (t, i) => kucuk(t, t.galeri[i]);
  const kKapak = (t) => (t.kapak ? kucuk(t, "kapak") : kFoto(t, 0));
  const hazirlar = TASARIMLAR.filter((t) => t.hazir);

  // WhatsApp bağlantıları
  const waBagla = (k = document) =>
    $$("[data-wa]", k).forEach((a) => {
      a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
      a.target = "_blank";
      a.rel = "noopener";
    });
  waBagla();

  // Saat (İstanbul)
  const saat = $("#saat");
  const tik = () => (saat.textContent = new Date().toLocaleTimeString("tr-TR", { timeZone: "Europe/Istanbul" }));
  tik();
  setInterval(tik, 1000);

  // Kayan şerit
  const ser = ["Mobil uyumlu", "Sektöre özel", "Ticimax", "ikas", "IdeaSoft", "T-Soft", "Shopify", "Altyapı fark etmez", "Ücretsiz önce/sonra örneği", "Kendi ürünlerinle"];
  $("#serit").innerHTML = [...ser, ...ser].map((s) => `<span>${s}</span>`).join("");

  let gozlemci;
  // Vitrin
  let sektor = "hepsi";
  let alt = null;
  const sekmeCiz = () => {
    $("#sekmeler").innerHTML =
      `<button class="sekme ${sektor === "hepsi" ? "on" : ""}" data-s="hepsi">Tümü</button>` +
      SEKTORLER.filter((s) => TASARIMLAR.some((t) => t.sektor === s.id)).map((s) => `<button class="sekme ${sektor === s.id ? "on" : ""}" data-s="${s.id}">${s.ad}</button>`).join("");
    const sk = SEKTORLER.find((s) => s.id === sektor);
    const altlar = sk ? sk.alt.filter((a) => TASARIMLAR.some((t) => t.sektor === sk.id && t.alt === a)) : [];
    $("#altsekmeler").innerHTML = altlar.length > 1
      ? `<button class="altsekme ${!alt ? "on" : ""}" data-a="">Hepsi</button>` + altlar.map((a) => `<button class="altsekme ${alt === a ? "on" : ""}" data-a="${esc(a)}">${esc(a)}</button>`).join("")
      : "";
  };
  const kartCiz = () => {
    let l = TASARIMLAR.filter((t) => (sektor === "hepsi" || t.sektor === sektor) && (!alt || t.alt === alt));
    l = l.sort((a, b) => b.hazir - a.hazir);
    $("#izgara").innerHTML = l.length
      ? l.map((t) => `
      <article class="kart gor ${t.hazir ? "" : "yakinda"}">
        <a class="gorsel" href="${t.hazir ? `tasarimlar/${t.slug}/` : "#tasarimlar"}" ${t.hazir ? 'target="_blank"' : ""} data-imlec="${t.hazir ? "Demoyu aç ↗" : "Yakında"}" style="background:${t.renk}">
          ${t.kapak || t.galeri ? `<img src="${kKapak(t)}" alt="${esc(t.ad)} tasarımı" loading="lazy" decoding="async">` : `<span class="bos">${esc(t.ad)}</span>`}
          ${t.galeri ? `<div class="slayt">${t.galeri.map((g, i) => `<img data-src="${kFoto(t, i)}" alt="" decoding="async">`).join("")}</div><div class="cubuk">${t.galeri.map(() => "<i></i>").join("")}</div>` : ""}
          <span class="filigran">Örnek görsel</span>
          ${t.hazir ? (t.one_cikan ? `<span class="rozet">Öne çıkan</span>` : t.varyant ? `<span class="rozet acik">${esc(t.varyant)}</span>` : "") : `<span class="rozet gri">Yakında</span>`}
        </a>
        <div class="bas"><h3>${esc(t.ad)}</h3><span class="tur">${esc(t.alt)}</span></div>
        <p>${esc(t.ozet)}</p>
        <div class="eylem"><a href="tasarimlar/${t.slug}/" ${t.hazir ? 'target="_blank"' : ""}>Demoyu aç ↗</a><a class="dolu" href="#" data-wa="Merhaba, ${esc(t.ad)} (${esc(t.alt)}) tasarımı hakkında bilgi almak istiyorum.">Bu tasarımı iste</a></div>
      </article>`).join("")
      : `<p style="color:#777">Bu kategoride tasarım hazırlanıyor.</p>`;
    waBagla($("#izgara"));
    gozle();
  };
  $("#sekmeler").addEventListener("click", (e) => {
    const b = e.target.closest("[data-s]");
    if (!b) return;
    sektor = b.dataset.s;
    alt = null;
    sekmeCiz();
    kartCiz();
  });
  $("#altsekmeler").addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    alt = b.dataset.a || null;
    sekmeCiz();
    kartCiz();
  });
  sekmeCiz();
  kartCiz();

  // Canlı önizleme
  const hazir = TASARIMLAR.filter((t) => t.hazir);
  const anaListe = hazir.filter((t) => !t.varyant);
  /* iframe yalnızca bölüm ekrana yaklaşınca yüklenir, uzaklaşınca boşaltılır:
     arka planda çalışan ikinci bir mağaza sayfası telefonda belleği tüketiyordu */
  let demoAdres = "", demoYakin = false, demoT = null;
  /* telefonda masaüstü görünümü: 1280 px'lik sayfayı telefonun içinde çalıştırmak
     ana sayfayı saniyelerce donduruyordu; yerine tasarımın ekran görüntüsü gösterilir */
  const kapDemo = $("#cerceve .kap");
  kapDemo.insertAdjacentHTML("beforeend", '<img class="demo-resim" alt="" decoding="async"><a class="demo-ac" target="_blank" rel="noopener">Canlı denemek için tam ekran aç ↗</a>');
  const resimModu = () => innerWidth < 700 && !$("#cerceve").classList.contains("mobil");
  const demoYukle = () => {
    const f = $("#demo"), resim = resimModu();
    $("#cerceve").classList.toggle("resim", resim);
    if (resim && demoT) {
      const im = $(".demo-resim", kapDemo), u = demoT.kapak || foto(demoT, 0);
      if (demoYakin && im.getAttribute("src") !== u) im.setAttribute("src", u);
      $(".demo-ac", kapDemo).href = demoAdres;
    }
    const hedef = demoYakin && demoAdres && !resim ? demoAdres : "about:blank";
    if (f.getAttribute("src") !== hedef) f.setAttribute("src", hedef);
  };
  new IntersectionObserver(
    (es) => es.forEach((e) => { demoYakin = e.isIntersecting; demoYukle(); }),
    { rootMargin: "500px 0px" },
  ).observe($("#cerceve"));
  const demoSec = (t) => {
    const ana = t.varyant ? hazir.find((h) => h.slug === t.ana) || t : t;
    const v = hazir.find((h) => h.ana === ana.slug);
    $("#demo-sekme").innerHTML = anaListe.map((h) => `<button class="sekme ${h === ana ? "on" : ""}" style="${h === ana ? "background:#F4F5F0;color:#0E1116" : "color:#b5bac1;border-color:#2b323c"}" data-d="${h.slug}">${esc(h.ad)}</button>`).join("");
    $("#stil").innerHTML = v ? `<button class="${t === ana ? "on" : ""}" data-d="${ana.slug}">Orijinal</button><button class="${t === v ? "on" : ""}" data-d="${v.slug}">${esc(v.varyant)}</button>` : "";
    $("#stil").hidden = !v;
    demoAdres = `tasarimlar/${t.slug}/`;
    demoT = t;
    demoYukle();
    $("#detay").innerHTML = `<span class="mono">${esc(t.alt)}</span><h3>${esc(t.ad)}</h3><p>${esc(t.ozet)}</p>
      <ul>${(t.ozellikler || []).map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      <a class="btn lime" href="#" data-wa="Merhaba, ${esc(t.ad)} (${esc(t.alt)}) tasarımını mağazam için istiyorum.">Bu tasarımı mağazama kur</a>
      <a class="btn cizgi" href="tasarimlar/${t.slug}/" target="_blank">Tam ekran aç ↗</a>`;
    waBagla($("#detay"));
  };
  ["#demo-sekme", "#stil"].forEach((k) =>
    $(k).addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]");
      if (b) demoSec(hazir.find((h) => h.slug === b.dataset.d));
    }),
  );
  const olcekle = () => {
    const c = $("#cerceve .kap");
    c.style.setProperty("--o", Math.min(1, c.clientWidth / 1280));
    $("#cerceve").style.setProperty("--o", Math.min(1, c.clientWidth / 1280));
  };
  window.addEventListener("resize", olcekle);
  olcekle();
  $$(".cihaz [data-cihaz]").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".cihaz [data-cihaz]").forEach((x) => x.classList.toggle("on", x === b));
      $("#cerceve").classList.toggle("mobil", b.dataset.cihaz === "mobil");
      olcekle();
      demoYukle();
    }),
  );
  /* telefonda varsayılan mobil görünüm: 1280 px'lik masaüstü sayfası küçük ekranda çok ağır */
  if (innerWidth < 700) {
    $$(".cihaz [data-cihaz]").forEach((x) => x.classList.toggle("on", x.dataset.cihaz === "mobil"));
    $("#cerceve").classList.add("mobil");
    olcekle();
  }
  if (hazir.length) demoSec(hazir[0]);


  // Sayılar
  $("#say-tema").textContent = new Set(TASARIMLAR.map((t) => t.alt)).size;
  $("#say-hazir").textContent = hazirlar.length;

  // Deste (giriş)
  const deste = $("#deste");
  const dListe = [...hazirlar.filter((t) => !t.varyant), ...TASARIMLAR.filter((t) => !t.hazir)].filter((t) => t.galeri);
  deste.innerHTML =
    dListe
      .map(
        (t, i) => `<a class="dk ${i > 3 ? "gizli" : ""}" data-p="${Math.min(i, 3)}" href="${t.hazir ? `tasarimlar/${t.slug}/` : "#tasarimlar"}" ${t.hazir ? 'target="_blank"' : ""} data-imlec="${t.hazir ? "Demoyu aç ↗" : "Yakında"}">
        <img src="${kFoto(t, 0)}" alt="${esc(t.ad)} · ${esc(t.alt)} örnek görseli" decoding="async" ${i > 2 ? 'loading="lazy"' : ""}>
        <div class="et"><div><small class="mono">${esc(t.alt)}</small><strong>${esc(t.ad)}</strong></div><em class="${t.hazir ? "" : "gri"}">${t.hazir ? "Canlı demo" : "Yakında"}</em></div>
      </a>`,
      )
      .join("") + `<span class="ipucu mono">Sıradaki <i></i></span>`;
  const kartlar = $$(".dk", deste);
  let dSira = kartlar.map((_, i) => i);
  const dYerles = () =>
    dSira.forEach((k, p) => {
      const el = kartlar[k];
      if (p <= 3) {
        el.classList.remove("gizli");
        el.dataset.p = p;
      } else el.classList.add("gizli");
    });
  const dIlerle = () => {
    const on = kartlar[dSira[0]];
    on.classList.add("cik");
    dSira.push(dSira.shift());
    dYerles();
    setTimeout(() => {
      on.classList.add("anisiz");
      on.classList.remove("cik");
      on.classList.add("gizli");
      dYerles();
      on.offsetWidth;
      on.classList.remove("anisiz");
    }, 750);
  };
  let dZaman = setInterval(dIlerle, 2800);
  deste.addEventListener("mouseenter", () => {
    clearInterval(dZaman);
    deste.querySelector(".ipucu").style.visibility = "hidden";
  });
  deste.addEventListener("mouseleave", () => {
    clearInterval(dZaman);
    dZaman = setInterval(dIlerle, 2800);
    deste.querySelector(".ipucu").style.visibility = "";
  });
  deste.addEventListener("click", (e) => {
    const a = e.target.closest(".dk");
    if (a && a !== kartlar[dSira[0]]) {
      e.preventDefault();
      dIlerle();
    }
  });

  // Öne çıkanlar: dikey kaydırmayla yatay ilerleyen sahne
  const one = $("#one-cikan");
  const ray = $("#one-ray");
  const oListe = hazirlar.some((t) => !t.varyant) ? hazirlar.filter((t) => !t.varyant) : TASARIMLAR.slice(0, 1);
  ray.innerHTML = oListe
    .map(
      (t, i) => `<article class="op">
      <a class="op-g" href="tasarimlar/${t.slug}/" target="_blank" data-imlec="Demoyu aç ↗">
        <img src="${kKapak(t)}" ${t.kapak ? `srcset="${kKapak(t)} 800w, ${t.kapak} 1200w" sizes="(max-width: 900px) 260px, 640px"` : ""} alt="${esc(t.ad)} tasarımının ekran görüntüsü" loading="lazy" decoding="async">
        ${t.galeri ? `<span class="tel"><img src="${kFoto(t, 1)}" alt="" loading="lazy" decoding="async"></span>` : ""}
      </a>
      <div class="op-y">
        <span class="mono">${esc(t.alt)}</span>
        <h3>${esc(t.ad)}</h3>
        <p>${esc(t.ozet)}</p>
        <ul>${(t.kisa || (t.ozellikler || []).map((o) => o.split(/[:,]/)[0])).slice(0, 4).map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        <div class="op-e"><a class="btn lime" href="tasarimlar/${t.slug}/" target="_blank">Demoyu aç ↗</a><a class="btn cizgi" href="#" data-wa="Merhaba, ${esc(t.ad)} (${esc(t.alt)}) tasarımını mağazam için istiyorum.">Bu tasarımı iste</a></div>
      </div>
    </article>`,
    )
    .join("");
  waBagla(ray);
  one.style.setProperty("--n", Math.max(oListe.length - 1, 0));
  $("#one-top").textContent = String(oListe.length).padStart(2, "0");
  const masaustu = matchMedia("(min-width: 901px)");
  const panelGorsel = $$(".op", ray);
  const oneKaydir = () => {
    if (!masaustu.matches) {
      ray.style.transform = "";
      return;
    }
    const r = one.getBoundingClientRect();
    const toplam = one.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / (toplam || 1)));
    const son = panelGorsel[panelGorsel.length - 1];
    const mesafe = son ? son.offsetLeft + son.offsetWidth - innerWidth + parseFloat(getComputedStyle(ray).paddingLeft) : 0;
    ray.style.transform = `translate3d(${-p * Math.max(0, mesafe)}px,0,0)`;
    $("#one-bar").style.transform = `scaleX(${p})`;
    $("#one-no").textContent = String(Math.min(oListe.length, Math.round(p * (oListe.length - 1)) + 1)).padStart(2, "0");
    panelGorsel.forEach((el) => {
      const b = el.getBoundingClientRect();
      const d = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
      el.style.setProperty("--px", `${(-d * 6).toFixed(2)}%`);
      el.style.setProperty("--ty", `${(d * 60).toFixed(1)}px`);
    });
  };
  let oneIstek = 0;
  const oneTetik = () => {
    if (!oneIstek) oneIstek = requestAnimationFrame(() => ((oneIstek = 0), oneKaydir()));
  };
  addEventListener("scroll", oneTetik, { passive: true });
  addEventListener("resize", oneTetik);
  oneKaydir();

  // Kart üzerine gelince fotoğraf slaytı
  const slaytlar = new WeakMap();
  const slaytDur = (g, birak) => {
    clearInterval(slaytlar.get(g));
    slaytlar.delete(g);
    g.classList.remove("oyna");
    $$(".slayt img", g).forEach((im) => {
      im.classList.remove("on");
      /* ekrandan uzaklaşan kartın fotoğrafları bellekten atılır */
      if (birak && im.getAttribute("src")) {
        im.dataset.src = im.getAttribute("src");
        im.removeAttribute("src");
      }
    });
    $$(".cubuk i", g).forEach((c) => (c.className = ""));
  };
  const slaytBasla = (g) => {
    if (slaytlar.has(g)) return;
    const imgs = $$(".slayt img", g);
    const cub = $$(".cubuk i", g);
    if (!imgs.length) return;
    imgs.forEach((im) => im.dataset.src && ((im.src = im.dataset.src), im.removeAttribute("data-src")));
    let i = 0;
    const goster = () => {
      imgs.forEach((im, k) => im.classList.toggle("on", k === i));
      cub.forEach((c, k) => (c.className = k < i ? "dolu" : k === i ? "akan" : ""));
      i = (i + 1) % imgs.length;
    };
    g.classList.add("oyna");
    goster();
    slaytlar.set(g, setInterval(goster, 900));
  };
  $("#izgara").addEventListener("mouseover", (e) => {
    const g = e.target.closest(".gorsel");
    if (g) slaytBasla(g);
  });
  $("#izgara").addEventListener("mouseout", (e) => {
    const g = e.target.closest(".gorsel");
    if (g && !g.contains(e.relatedTarget)) slaytDur(g);
  });
  // Dokunmatik: görünür olan kart kendiliğinden oynar
  if (matchMedia("(hover: none)").matches) {
    const og = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting && e.intersectionRatio > 0.7 ? slaytBasla(e.target) : slaytDur(e.target, !e.isIntersecting))),
      { threshold: [0, 0.7] },
    );
    const izle = () => $$("#izgara .gorsel").forEach((g) => og.observe(g));
    izle();
    new MutationObserver(izle).observe($("#izgara"), { childList: true });
  }

  // Önce / sonra kaydırıcı
  const kiyas = $("#kiyas");
  const kSet = (x) => kiyas.style.setProperty("--x", `${Math.min(100, Math.max(0, x)).toFixed(1)}%`);
  const kOran = (e) => {
    const r = kiyas.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };
  let kSurukle = false;
  kiyas.addEventListener("pointerdown", (e) => {
    kSurukle = true;
    kiyas.classList.remove("ipucu");
    kiyas.setPointerCapture(e.pointerId);
    kSet(kOran(e));
  });
  kiyas.addEventListener("pointermove", (e) => kSurukle && kSet(kOran(e)));
  const kBirak = () => (kSurukle = false);
  kiyas.addEventListener("pointerup", kBirak);
  kiyas.addEventListener("pointercancel", kBirak);
  $("#tutamac").addEventListener("keydown", (e) => {
    const x = parseFloat(kiyas.style.getPropertyValue("--x")) || 50;
    if (e.key === "ArrowLeft") kSet(x - 5);
    if (e.key === "ArrowRight") kSet(x + 5);
  });
  // İlk görünüşte kısa bir ipucu hareketi
  const kGoz = new IntersectionObserver(
    (es) => {
      if (!es[0].isIntersecting) return;
      kGoz.disconnect();
      kiyas.classList.add("ipucu");
      const adim = [25, 75, 50];
      adim.forEach((x, i) => setTimeout(() => kiyas.classList.contains("ipucu") && kSet(x), 500 + i * 900));
      setTimeout(() => kiyas.classList.remove("ipucu"), 500 + adim.length * 900);
    },
    { threshold: 0.5 },
  );
  kGoz.observe(kiyas);

  // Özel imleç (yalnızca fare)
  const imlec = $("#imlec");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    addEventListener(
      "pointermove",
      (e) => {
        imlec.style.setProperty("--mx", `${e.clientX}px`);
        imlec.style.setProperty("--my", `${e.clientY}px`);
        const h = e.target.closest && e.target.closest("[data-imlec]");
        if (h) imlec.firstElementChild.textContent = h.dataset.imlec;
        imlec.classList.toggle("on", !!h);
      },
      { passive: true },
    );
  }

  // Görününce belir
  function gozle() {
    gozlemci = gozlemci || new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.12 });
    $$(".gor:not(.on)").forEach((el) => gozlemci.observe(el));
  }
  gozle();
})();
