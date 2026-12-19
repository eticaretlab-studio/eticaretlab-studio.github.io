(() => {
  const WA = "905054995154";
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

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
      SEKTORLER.map((s) => `<button class="sekme ${sektor === s.id ? "on" : ""}" data-s="${s.id}">${s.ad}</button>`).join("");
    const sk = SEKTORLER.find((s) => s.id === sektor);
    $("#altsekmeler").innerHTML = sk
      ? `<button class="altsekme ${!alt ? "on" : ""}" data-a="">Hepsi</button>` + sk.alt.map((a) => `<button class="altsekme ${alt === a ? "on" : ""}" data-a="${esc(a)}">${esc(a)}</button>`).join("")
      : "";
  };
  const kartCiz = () => {
    let l = TASARIMLAR.filter((t) => (sektor === "hepsi" || t.sektor === sektor) && (!alt || t.alt === alt));
    l = l.sort((a, b) => (b.hazir - a.hazir) || ((b.one_cikan ? 1 : 0) - (a.one_cikan ? 1 : 0)));
    $("#izgara").innerHTML = l.length
      ? l.map((t) => `
      <article class="kart gor ${t.hazir ? "" : "yakinda"}">
        <a class="gorsel" href="${t.hazir ? `tasarimlar/${t.slug}/` : "#tasarimlar"}" style="background:${t.renk}">
          ${t.kapak ? `<img src="${t.kapak}" alt="${esc(t.ad)} tasarımı" loading="lazy"><span class="filigran">Örnek görsel</span>` : `<span class="bos">${esc(t.ad)}</span>`}
          ${t.hazir ? (t.one_cikan ? `<span class="rozet">Öne çıkan</span>` : "") : `<span class="rozet gri">Yakında</span>`}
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
  const demoSec = (t) => {
    $("#demo-sekme").innerHTML = hazir.map((h) => `<button class="sekme ${h === t ? "on" : ""}" style="${h === t ? "background:#F4F5F0;color:#0E1116" : "color:#b5bac1;border-color:#2b323c"}" data-d="${h.slug}">${esc(h.ad)}</button>`).join("");
    $("#demo").src = `tasarimlar/${t.slug}/`;
    $("#detay").innerHTML = `<span class="mono">[ ${esc(t.alt)} teması ]</span><h3>${esc(t.ad)}</h3><p>${esc(t.ozet)}</p>
      <ul>${(t.ozellikler || []).map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      <a class="btn lime" href="#" data-wa="Merhaba, ${esc(t.ad)} (${esc(t.alt)}) tasarımını mağazam için istiyorum.">Bu tasarımı mağazama kur</a>
      <a class="btn cizgi" href="tasarimlar/${t.slug}/" target="_blank">Tam ekran aç ↗</a>`;
    waBagla($("#detay"));
  };
  $("#demo-sekme").addEventListener("click", (e) => {
    const b = e.target.closest("[data-d]");
    if (b) demoSec(hazir.find((h) => h.slug === b.dataset.d));
  });
  const olcekle = () => {
    const c = $("#cerceve .kap");
    c.style.setProperty("--o", Math.min(1, c.clientWidth / 1280));
    $("#cerceve").style.setProperty("--o", Math.min(1, c.clientWidth / 1280));
  };
  window.addEventListener("resize", olcekle);
  olcekle();
  $$(".cihaz button").forEach((b) =>
    b.addEventListener("click", () => {
      $$(".cihaz button").forEach((x) => x.classList.toggle("on", x === b));
      $("#cerceve").classList.toggle("mobil", b.dataset.cihaz === "mobil");
      olcekle();
    }),
  );
  if (hazir.length) demoSec(hazir[0]);

  // Görününce belir
  function gozle() {
    gozlemci = gozlemci || new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.12 });
    $$(".gor:not(.on)").forEach((el) => gozlemci.observe(el));
  }
  gozle();
})();
