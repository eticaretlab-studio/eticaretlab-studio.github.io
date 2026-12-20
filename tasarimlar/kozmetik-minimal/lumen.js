(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const tl = (n) => Math.round(n).toLocaleString("tr-TR") + " TL";
  const mobil = () => innerWidth <= 820;
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const foto = (id) => `f/${id}.webp`;
  // Küçük görünen görseller için hafif kopyalar (f/kk 320px, f/k 640px); büyük kullanımlar f/ aslını alır
  const fotoK = (id) => `f/kk/${id}.webp`;
  const SS = (id, sizes) => `src="${foto(id)}" srcset="f/kk/${id}.webp 320w, f/k/${id}.webp 640w, f/${id}.webp 1000w" sizes="${sizes}"`;
  const fareVar = matchMedia("(hover: hover)").matches; // dokunmatikte üzerine gelme görseli hiç görünmez, yüklenmez

  // ---------- VERİ ----------
  const TIP_AD = { temizle: "Temizleyici", tonik: "Tonik", serum: "Serum", nemlendir: "Nemlendirici", spf: "Güneş koruyucu", yag: "Yüz yağı" };
  const URUN = [
    { id: "cvit", ad: "C Vitamini %15 Serum", img: "p7", h: "m3", tip: "serum", rz: "Çok satan", v: [["30 ml", 890], ["50 ml", 1290]], ic: { cvit: "%15" }, aktif: "C vitamini %15, E vitamini, ferulik asit", fayda: "Işıltı verir, leke görünümünü açar, gün boyu antioksidan koruma sağlar.", kim: "Donuk ve lekeli ciltler; tüm cilt tipleri.",
      inci: "Aqua, Ascorbic Acid, Propanediol, Glycerin, Tocopherol, Ferulic Acid, Sodium Hyaluronate, Panthenol, Ethoxydiglycol.", kul: "Sabahları temizlik ve tonik sonrası 3–4 damla. Nemlendirici ve SPF ile tamamla. Işıktan uzak, serin yerde sakla." },
    { id: "bulut", ad: "Bulut Nem Kremi", img: "p1", h: "m9", tip: "nemlendir", rz: "Yeni", v: [["30 ml", 760], ["50 ml", 1090]], ic: { hyaluronik: "%1", niasinamid: "%2" }, aktif: "Hyalüronik asit, niasinamid %2, skualan", fayda: "Hafif ve yağsız bir his; gün boyu nem ve pürüzsüz bir zemin.", kim: "Normal, karma ve yağlı ciltler.",
      inci: "Aqua, Glycerin, Squalane, Niacinamide, Cetearyl Alcohol, Sodium Hyaluronate, Butyrospermum Parkii Butter, Panthenol, Carbomer, Phenoxyethanol.", kul: "Serumdan sonra nohut kadar al, yüz ve boyna yay. Sabah ve akşam." },
    { id: "nia", ad: "Niasinamid %10 + Çinko Serum", img: "p13", h: "m1", tip: "serum", v: [["30 ml", 640], ["50 ml", 920]], ic: { niasinamid: "%10" }, aktif: "Niasinamid %10, çinko PCA %1", fayda: "Gözenek görünümünü sıkılaştırır, sebumu dengeler, tonu eşitler.", kim: "Karma, yağlı ve lekeye eğilimli ciltler.",
      inci: "Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Ethoxydiglycol.", kul: "Sabah ve akşam, nemlendiriciden önce 3–4 damla. C vitamini ile aynı rutinde kullanılabilir." },
    { id: "ha", ad: "Hyalüronik %2 + B5 Serum", img: "p8", h: "m6", tip: "serum", v: [["30 ml", 690], ["50 ml", 990]], ic: { hyaluronik: "%2" }, aktif: "Hyalüronik asit %2, B5 vitamini", fayda: "Cildi dolgunlaştırır, susuzluk çizgilerini yumuşatır.", kim: "Tüm cilt tipleri; özellikle kuru ve susuz ciltler.",
      inci: "Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Glycerin, Pentylene Glycol, Ahnfeltiopsis Concinna Extract.", kul: "Nemli yüze 2–3 damla bastırarak uygula, ardından nemlendiriciyle kapat. Sabah ve akşam." },
    { id: "ret", ad: "Retinol %0,3 Gece Serumu", img: "p2", h: "m13", tip: "serum", rz: "Yeni", v: [["30 ml", 1090], ["50 ml", 1540]], ic: { retinol: "%0,3", seramid: "%1" }, aktif: "Retinol %0,3, seramid, skualan", fayda: "Kırışıklık ve doku görünümünü yeniler, gece boyunca çalışır.", kim: "25 yaş üstü, olgun ve dokusal sorunlu ciltler.",
      inci: "Squalane, Caprylic/Capric Triglyceride, Simmondsia Chinensis Seed Oil, Retinol, Ceramide NP, Tocopherol, Bisabolol, Rosmarinus Officinalis Leaf Extract.", kul: "Sadece akşam, kuru cilde 2–3 damla. Haftada 2 geceyle başla, tolerans geldikçe artır. AHA/BHA ile aynı gece kullanma; sabah SPF şart." },
    { id: "seramid", ad: "Seramid Bariyer Kremi", img: "p4", h: "m4", tip: "nemlendir", rz: "Çok satan", v: [["30 ml", 840], ["50 ml", 1190]], ic: { seramid: "%3" }, aktif: "Seramid kompleksi %3, kolesterol", fayda: "Bariyeri onarır, kızarıklığı yatıştırır, nemi kilitler.", kim: "Kuru, hassas ve retinol kullanan ciltler.",
      inci: "Aqua, Caprylic/Capric Triglyceride, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Butyrospermum Parkii Butter, Tocopherol.", kul: "Serumdan sonra yüze ve boyna masajla uygula. Sabah ve akşam kullanılabilir." },
    { id: "spf", ad: "Su Kalkanı SPF 50+", img: "p5", h: "m8", tip: "spf", v: [["30 ml", 690], ["50 ml", 940]], ic: { niasinamid: "%2", hyaluronik: "%0,2" }, aktif: "SPF 50+, PA++++, niasinamid", fayda: "Beyaz iz bırakmayan, akışkan, geniş spektrumlu koruma.", kim: "Tüm cilt tipleri; makyaj altına uygun.",
      inci: "Aqua, Homosalate, Ethylhexyl Salicylate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Niacinamide, Glycerin, Sodium Hyaluronate, Silica, Tocopherol.", kul: "Sabah rutininin son adımı. Yüz ve boyun için iki parmak boyu. Güneşe çıkmadan 15 dk önce sür, 2 saatte bir yenile." },
    { id: "temiz", ad: "Yumuşak Temizleme Jeli", img: "p6", h: "m11", tip: "temizle", v: [["100 ml", 420], ["200 ml", 690]], ic: { seramid: "%0,5" }, aktif: "pH 5,5, seramid, yulaf özü", fayda: "Bariyeri soymadan, gerdirmeden temizler.", kim: "Tüm cilt tipleri; hassas ciltler dahil.",
      inci: "Aqua, Glycerin, Coco-Glucoside, Sodium Lauroyl Methyl Isethionate, Avena Sativa Kernel Extract, Ceramide NP, Panthenol, Allantoin, Citric Acid, Sodium Benzoate.", kul: "Nemli yüze bir pompa al, 30–60 saniye dairesel masaj yap ve ılık suyla durula. Sabah ve akşam." },
    { id: "esans", ad: "Pirinç Nem Esansı", img: "p12", h: "m14", tip: "tonik", v: [["100 ml", 520], ["200 ml", 840]], ic: { niasinamid: "%4", hyaluronik: "%0,5" }, aktif: "Pirinç suyu, niasinamid %4, hyalüronik asit", fayda: "Temizlik sonrası nemi geri verir, sonraki adımı hazırlar.", kim: "Kuru, karma ve hassas ciltler.",
      inci: "Oryza Sativa (Rice) Ferment Filtrate, Aqua, Niacinamide, Glycerin, Sodium Hyaluronate, Panthenol, Betaine, Allantoin, 1,2-Hexanediol.", kul: "Avucuna 3–4 damla al, yüzüne bastırarak uygula; pamuk gerekmez. Sabah ve akşam." },
    { id: "aha", ad: "AHA %7 Işıltı Toniği", img: "p11", h: "m7", tip: "tonik", v: [["100 ml", 560], ["200 ml", 890]], ic: {}, aktif: "Glikolik asit %7, aloe vera", fayda: "Ölü hücreleri nazikçe arındırır, donukluğu ve pürüzü azaltır.", kim: "Normal, karma ve yağlı ciltler. Hassas ciltte haftada 2 gece.",
      inci: "Aqua, Glycolic Acid, Aloe Barbadensis Leaf Juice, Glycerin, Sodium Hydroxide, Panthenol, Hamamelis Virginiana Water, Tasmannia Lanceolata Fruit Extract.", kul: "Akşamları temizlik sonrası pamukla tüm yüze sür, durulama. Haftada 3 geceyle başla. Ertesi sabah SPF şart." },
    { id: "bha", ad: "Salisilik %2 Gözenek Serumu", img: "p14", h: "m10", tip: "serum", v: [["30 ml", 720], ["50 ml", 1040]], ic: { salisilik: "%2" }, aktif: "Salisilik asit %2, yeşil çay", fayda: "Gözeneğin içine iner, siyah nokta ve sivilce görünümünü azaltır.", kim: "Yağlı ve akneye eğilimli ciltler.",
      inci: "Aqua, Salicylic Acid, Propanediol, Camellia Sinensis Leaf Extract, Glycerin, Sodium Hydroxide, Allantoin, Xanthan Gum.", kul: "Akşamları temiz cilde ince bir tabaka. Gün aşırıyla başla. Retinol ile aynı gece kullanma." },
    { id: "skualan", ad: "Skualan Gece Yağı", img: "p10", h: "m12", tip: "yag", v: [["30 ml", 590], ["50 ml", 860]], ic: { seramid: "%0,5" }, aktif: "Bitkisel skualan, seramid, E vitamini", fayda: "Nemi mühürler, cildi ipeksi ve esnek bırakır.", kim: "Kuru, olgun ve susuz ciltler.",
      inci: "Squalane, Caprylic/Capric Triglyceride, Ceramide NP, Tocopherol, Helianthus Annuus Seed Oil.", kul: "Akşam rutininin son adımı. 2–3 damlayı avuçta ısıt, yüze bastırarak uygula." },
    { id: "tansy", ad: "Mavi Tansy Yatıştırıcı Yağ", img: "p3", h: "m5", tip: "yag", v: [["30 ml", 780], ["50 ml", 1120]], ic: {}, aktif: "Mavi tansy, azulen, jojoba", fayda: "Kızarıklığı ve gerginliği yatıştırır.", kim: "Hassas, reaktif ve kuru ciltler.",
      inci: "Simmondsia Chinensis Seed Oil, Squalane, Tanacetum Annuum Flower Oil, Chamazulene, Bisabolol, Tocopherol.", kul: "Akşamları nemlendiriciden sonra 2 damla. Hassas dönemlerde sabah da ince bir tabaka kullanılabilir." },
  ];
  const U = (id) => URUN.find((u) => u.id === id);

  const ICERIK = [
    { id: "niasinamid", ad: "Niasinamid", oran: "%10", img: "ic-niasinamid", ne: "B3 vitamini. Gözenek görünümünü sıkılaştırır, sebumu dengeler ve tonu eşitler." },
    { id: "hyaluronik", ad: "Hyalüronik asit", oran: "%2", img: "ic-hyaluronik", ne: "Ağırlığının yaklaşık bin katı su tutar; cildi dolgunlaştırır, ince çizgileri yumuşatır." },
    { id: "retinol", ad: "Retinol", oran: "%0,3", img: "ic-retinol", ne: "A vitamini. Gece boyunca hücre yenilenmesini hızlandırır; doku ve çizgilerde etkilidir." },
    { id: "cvit", ad: "C vitamini", oran: "%15", img: "ic-cvit", ne: "Güçlü bir antioksidan. Işıltı verir, leke görünümünü açar, güneş koruyucuyu destekler." },
    { id: "seramid", ad: "Seramid", oran: "%3", img: "ic-seramid", ne: "Cildin kendi bariyer lipidi. Nem kaybını önler, tahrişi yatıştırır." },
    { id: "salisilik", ad: "Salisilik asit", oran: "%2", img: "ic-salisilik", ne: "Yağda çözünür, gözeneğin içine iner; siyah nokta ve sivilce görünümünü azaltır." },
  ];

  const SETLER = [
    { id: "sabah", ad: "Sabah seti", img: "m12", alt: "Banyoda nem kremi süren kadın",
      d: "Temizler, nem verir ve gün boyu korur. Dört adım, yaklaşık üç dakika.",
      ic: [["temiz", 0], ["esans", 0], ["cvit", 0], ["spf", 0]] },
    { id: "aksam", ad: "Akşam seti", img: "m13", alt: "Damlalıkla serum uygulayan kadın",
      d: "Gece yenilenmesi için retinol ve bariyer desteği bir arada. Retinole yeni başlayanlar için haftada iki gece.",
      ic: [["temiz", 0], ["ret", 0], ["seramid", 0], ["skualan", 0]] },
  ];
  const SET_INDIRIM = 0.15;

  const GUNLUK = [
    { img: "m1", ad: "Elif, 29", tip: "Karma cilt", u: "nia", s: "Üç haftada T bölgemdeki parlama gözle görülür azaldı. Su gibi bir doku, makyaj altında topaklanmıyor." },
    { img: "m4", ad: "Amara, 34", tip: "Kuru cilt", u: "seramid", s: "Kışın yanaklarımdaki gerginlik geçti. Parfümsüz olması benim için şarttı." },
    { img: "m8", ad: "Deniz, 26", tip: "Çilli, hassas", u: "spf", s: "Beyaz iz bırakmayan ilk güneş kremim. Sahilde bile rahatça yeniledim." },
    { img: "m10", ad: "Zehra, 41", tip: "Yağlı cilt", u: "bha", s: "Gözenek serumunu gün aşırı kullanıyorum; ilk ayda siyah noktalarım belirgin şekilde azaldı." },
    { img: "m11", ad: "Selin, 37", tip: "Olgun cilt", u: "ret", s: "Retinole haftada iki gece başladım, hiç soyulma yaşamadım. Sabahları cildim daha pürüzsüz." },
    { img: "m7", ad: "Nehir, 24", tip: "Karma cilt", u: "cvit", s: "C vitamini serumundan sonra cildim daha aydınlık. Şişesi de ışık geçirmiyor, bu çok önemli." },
  ];

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-demo]"); if (!d) return;
    e.preventDefault(); bildir(`Demo: ${d.dataset.demo} bu tasarımda gösterilmiyor`);
  });

  // üst bar gölgesi + mobil menü
  const ust = $("#ust");
  const golge = () => ust.classList.toggle("golge", scrollY > 120);
  addEventListener("scroll", golge, { passive: true }); golge();
  const menuKapat = () => { ust.classList.remove("menu-acik"); $("#menu-ac").setAttribute("aria-expanded", "false"); $("#menu-ac").textContent = "Menü"; };
  $("#menu-ac").onclick = () => { const a = !ust.classList.contains("menu-acik"); ust.classList.toggle("menu-acik", a); $("#menu-ac").setAttribute("aria-expanded", a); $("#menu-ac").textContent = a ? "Kapat" : "Menü"; };
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) menuKapat(); });

  // kategori kısayolları (menü + alt bilgi)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-tip]"); if (!a) return;
    kategori(a.dataset.tip);
  });

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    sepetCiz();
  }
  function urunuSepete(u, vi) {
    const [ml, f] = u.v[vi];
    sepeteEkle({ key: `${u.id}-${vi}`, ad: u.ad, ml, f, img: fotoK(u.img) });
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya ${tl(kalan)} kaldı.` : `Kargo ücretsiz.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div><small>Her siparişe 2 deneme boy numune eklenir.</small>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><img src="${s.img}" alt=""><div>${s.ad}<small>${s.ml}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos">Sepetin boş.<button data-git="urunler">Formüllere göz at</button></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `<div class="sat"><span>Ara toplam</span><span>${tl(top)}</span></div><div class="sat"><span>Kargo</span><span>${kalan ? tl(59) : "Ücretsiz"}</span></div><div class="t"><span>Toplam</span><b>${tl(top + (kalan ? 59 : 0))}</b></div><button class="btn" id="odeme">Ödemeye geç</button>`
      : "";
  }
  $("#ck-liste").addEventListener("click", (e) => {
    const g = e.target.closest("[data-git]"); if (g) { sepetKapat(); $("#" + g.dataset.git).scrollIntoView({ behavior: "smooth" }); return; }
    const b = e.target.closest("[data-a]"); if (!b) return;
    const s = sepet[+b.dataset.a]; s.adet += +b.dataset.d; if (s.adet < 1) sepet.splice(+b.dataset.a, 1); sepetCiz();
  });
  $("#ck-alt").addEventListener("click", (e) => { if (e.target.id === "odeme") bildir("Demo: ödeme adımı bu tasarımda gösterilmiyor"); });
  const sepetAc = () => { document.body.classList.add("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "false"); };
  const sepetKapat = () => { document.body.classList.remove("sepet-acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };
  $("#sepet-btn").onclick = sepetAc; $("#ck-kapat").onclick = sepetKapat;
  $("#perde").onclick = () => { sepetKapat(); penKapat(); };
  sepetCiz();

  // ürün penceresini açan her şey
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-urun]"); if (!b) return;
    e.preventDefault(); penAc(b.dataset.urun);
  });

  // ---------- FORMÜLLER (ürün rayı) ----------
  const KATEGORI = [["hepsi", "Tümü"], ["temizle", "Temizleyici"], ["tonik", "Tonik"], ["serum", "Serum"], ["nemlendir", "Nemlendirici"], ["spf", "Güneş"], ["yag", "Yüz yağı"]];
  let secTip = "hepsi";
  const secBoy = {};
  const ray = $("#ray");
  $("#filtre").innerHTML = KATEGORI.map(([k, a]) => `<button role="tab" data-k="${k}" class="${k === "hepsi" ? "on" : ""}">${a}</button>`).join("");
  const KART_S = "(max-width:820px) 68vw, (max-width:1000px) 37vw, 22vw";
  function rayCiz() {
    const liste = URUN.filter((u) => secTip === "hepsi" || u.tip === secTip);
    $$("#filtre button").forEach((b) => { b.classList.toggle("on", b.dataset.k === secTip); b.setAttribute("aria-selected", b.dataset.k === secTip); });
    ray.innerHTML = liste.map((u) => {
      const vi = secBoy[u.id] || 0;
      return `<article class="uk" data-id="${u.id}">
        <div class="uk-gorsel" data-ac>
          <img ${SS(u.img, KART_S)} alt="${u.ad}" loading="lazy" decoding="async" draggable="false">
          <img class="ikinci" ${fareVar ? SS(u.h, KART_S) : `data-ss="${u.h}"`} alt="" loading="lazy" decoding="async" draggable="false">
          ${u.rz ? `<span class="et">${u.rz}</span>` : ""}
          <button class="hizli" data-ekle>Sepete ekle</button>
          <button class="arti" data-ekle aria-label="${u.ad} sepete ekle">+</button>
        </div>
        <div class="uk-bilgi">
          <div class="uk-ust"><h3><button data-ac>${u.ad}</button></h3><span class="uk-fiyat">${tl(u.v[vi][1])}</span></div>
          <p>${u.aktif}</p>
          <div class="boylar">${u.v.map(([m], j) => `<button data-boy="${j}" class="${j === vi ? "on" : ""}">${m}</button>`).join("")}</div>
        </div></article>`;
    }).join("");
    ray.scrollLeft = 0;
    rayDurum();
  }
  function kategori(k) { secTip = k; rayCiz(); }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) kategori(b.dataset.k); });
  ray.addEventListener("click", (e) => {
    if (rayKaydi) return;
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = U(kart.dataset.id);
    const bb = e.target.closest("[data-boy]");
    if (bb) { const vi = +bb.dataset.boy; secBoy[u.id] = vi; $$(".boylar button", kart).forEach((x) => x.classList.toggle("on", x === bb)); $(".uk-fiyat", kart).textContent = tl(u.v[vi][1]); return; }
    if (e.target.closest("[data-ekle]")) { const vi = secBoy[u.id] || 0; urunuSepete(u, vi); bildir(`${u.ad}, ${u.v[vi][0]} sepete eklendi`); return; }
    if (e.target.closest("[data-ac]")) penAc(u.id);
  });
  // ilerleme çubuğu ve oklar
  function rayDurum() {
    const max = ray.scrollWidth - ray.clientWidth, oran = ray.clientWidth / ray.scrollWidth;
    const i = $("#ray-ilerleme");
    i.style.width = Math.min(100, oran * 100) + "%";
    i.style.transform = `translateX(${max > 0 ? (ray.scrollLeft / max) * ((1 / oran) - 1) * 100 : 0}%)`;
    $("#ray-geri").disabled = ray.scrollLeft < 4;
    $("#ray-ileri").disabled = ray.scrollLeft > max - 4;
  }
  ray.addEventListener("scroll", rayDurum, { passive: true });
  addEventListener("resize", rayDurum);
  const rayKay = (y) => { const k = $(".uk", ray); if (k) ray.scrollBy({ left: y * (k.offsetWidth + 16) * 2, behavior: "smooth" }); };
  $("#ray-geri").onclick = () => rayKay(-1); $("#ray-ileri").onclick = () => rayKay(1);
  // fareyle sürükleme
  let rayKaydi = false;
  function suruklenebilir(el) {
    let x0 = 0, s0 = 0, basili = false;
    el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; basili = true; rayKaydi = false; x0 = e.clientX; s0 = el.scrollLeft; });
    addEventListener("pointermove", (e) => {
      if (!basili) return;
      const dx = e.clientX - x0;
      if (!rayKaydi && Math.abs(dx) > 6) { rayKaydi = true; el.classList.add("surukle"); }
      if (rayKaydi) el.scrollLeft = s0 - dx;
    });
    addEventListener("pointerup", () => {
      if (!basili) return; basili = false;
      if (rayKaydi) { el.classList.remove("surukle"); const k = el.firstElementChild; if (k) { const w = k.offsetWidth + 16; el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" }); } setTimeout(() => (rayKaydi = false), 50); }
    });
  }
  ray.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const i = e.target.closest(".uk-gorsel")?.querySelector("img[data-ss]"); if (!i) return;
    i.sizes = KART_S; i.srcset = `f/kk/${i.dataset.ss}.webp 320w, f/k/${i.dataset.ss}.webp 640w, f/${i.dataset.ss}.webp 1000w`; i.src = foto(i.dataset.ss); i.removeAttribute("data-ss");
  });
  suruklenebilir(ray);
  rayCiz();

  // ---------- DOKU (önce / sonra) ----------
  const kr = $("#karsilastir");
  let dkP = 50, dkSur = false, intro = true;
  const dkAyarla = (p) => { dkP = Math.max(0, Math.min(100, p)); kr.style.setProperty("--p", dkP + "%"); kr.setAttribute("aria-valuenow", Math.round(dkP)); $(".dk-et.sol", kr).style.opacity = dkP < 14 ? 0 : 1; $(".dk-et.sag", kr).style.opacity = dkP > 86 ? 0 : 1; };
  const dkKonum = (e) => { const r = kr.getBoundingClientRect(); dkAyarla(((e.clientX - r.left) / r.width) * 100); };
  let dkX0 = 0, dkKarar = false;
  kr.addEventListener("pointerdown", (e) => { dkSur = true; intro = false; dkKarar = e.pointerType === "mouse"; dkX0 = e.clientX; if (dkKarar) { kr.setPointerCapture(e.pointerId); dkKonum(e); } });
  kr.addEventListener("pointermove", (e) => {
    if (!dkSur) return;
    if (!dkKarar) { if (Math.abs(e.clientX - dkX0) > 6) { dkKarar = true; kr.setPointerCapture(e.pointerId); } else return; }
    dkKonum(e);
  });
  kr.addEventListener("pointerup", (e) => { if (dkSur && !dkKarar && e.pointerType !== "mouse") dkKonum(e); dkSur = false; });
  kr.addEventListener("pointercancel", () => (dkSur = false));
  kr.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 }[e.key];
    if (k) { e.preventDefault(); intro = false; dkAyarla(dkP + k); }
    if (e.key === "Home") { e.preventDefault(); dkAyarla(0); }
    if (e.key === "End") { e.preventDefault(); dkAyarla(100); }
  });
  new IntersectionObserver((es, o) => es.forEach((e) => {
    if (!e.isIntersecting) return; o.disconnect(); if (azHareket) return;
    const kare = [[0, 50], [900, 30], [1900, 66], [2700, 50]], t0 = performance.now();
    const an = (t) => {
      if (!intro) return;
      const g = t - t0; const k = kare.findIndex((x) => x[0] > g); if (k < 0) { dkAyarla(50); return; }
      const [ta, pa] = kare[k - 1], [tb, pb] = kare[k], q = (g - ta) / (tb - ta), ez = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      dkAyarla(pa + (pb - pa) * ez); requestAnimationFrame(an);
    };
    setTimeout(() => requestAnimationFrame(an), 500);
  }), { threshold: 0.6 }).observe(kr);
  dkAyarla(50);
  const dkU = U("ha");
  $("#dk-urun").innerHTML = `<button class="mini-gorsel" data-urun="ha" aria-label="${dkU.ad}"><img src="${fotoK(dkU.img)}" alt="" loading="lazy"></button><div><b>${dkU.ad}</b><small>${dkU.v[0][0]} · ${tl(dkU.v[0][1])}</small><button class="alt-cizgi" id="dk-ekle">Sepete ekle</button></div>`;
  $("#dk-ekle").onclick = () => { urunuSepete(dkU, 0); bildir(`${dkU.ad}, ${dkU.v[0][0]} sepete eklendi`); };

  // ---------- İÇERİKLER ----------
  const icFoto = $("#ic-foto");
  icFoto.innerHTML = ICERIK.map((c, i) => `<img src="${foto(c.img)}" alt="${c.ad}" class="${i === 0 ? "on" : ""}" ${i ? 'loading="lazy"' : ""}>`).join("");
  $("#ic-liste").innerHTML = ICERIK.map((c, i) => {
    const ur = URUN.filter((u) => u.ic[c.id]).sort((a, b) => parseFloat(b.ic[c.id].replace("%", "").replace(",", ".")) - parseFloat(a.ic[c.id].replace("%", "").replace(",", ".")))[0];
    return `<li class="${i === 0 ? "on" : ""}" data-i="${i}">
      <button class="ic-ad" aria-expanded="${i === 0}"><b>${c.ad}</b><small>${c.oran}</small></button>
      <div class="ic-detay"><div><p>${c.ne}</p>${ur ? `<span class="urun-link">İçinde: <button data-urun="${ur.id}">${ur.ad}</button></span>` : ""}</div></div>
    </li>`;
  }).join("");
  let secIc = 0;
  function icSec(i) {
    if (i === secIc) return;
    secIc = i;
    $$("#ic-liste li").forEach((li, j) => { li.classList.toggle("on", j === i); $(".ic-ad", li).setAttribute("aria-expanded", j === i); });
    $$("img", icFoto).forEach((im, j) => im.classList.toggle("on", j === i));
  }
  $$("#ic-liste li").forEach((li) => {
    li.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") icSec(+li.dataset.i); });
    $(".ic-ad", li).addEventListener("click", () => icSec(+li.dataset.i));
    $(".ic-ad", li).addEventListener("focus", () => icSec(+li.dataset.i));
  });
  const icerikSec = (id) => { const i = ICERIK.findIndex((c) => c.id === id); if (i >= 0) icSec(i); };

  // ---------- RUTİN SETİ ----------
  const setFoto = $("#set-foto");
  setFoto.innerHTML = SETLER.map((s, i) => `<img src="${foto(s.img)}" alt="${s.alt}" class="${i === 0 ? "on" : ""}" loading="lazy">`).join("");
  $("#set-sekme").innerHTML = SETLER.map((s, i) => `<button role="tab" data-s="${i}" class="${i === 0 ? "on" : ""}" aria-selected="${i === 0}">${s.ad}</button>`).join("");
  let secSet = 0;
  const setToplam = (s) => s.ic.reduce((t, [id, vi]) => t + U(id).v[vi][1], 0);
  const setFiyat = (s) => Math.round((setToplam(s) * (1 - SET_INDIRIM)) / 10) * 10;
  function setCiz() {
    const s = SETLER[secSet];
    $$("#set-sekme button").forEach((b, i) => { b.classList.toggle("on", i === secSet); b.setAttribute("aria-selected", i === secSet); });
    $$("img", setFoto).forEach((im, i) => im.classList.toggle("on", i === secSet));
    $("#set-icerik").innerHTML = `
      <h2>${s.ad}</h2>
      <p>${s.d}</p>
      <ul class="set-liste">${s.ic.map(([id, vi]) => { const u = U(id); return `<li data-urun="${id}"><span><img src="${fotoK(u.img)}" alt="" loading="lazy"></span><span>${u.ad}<small>${TIP_AD[u.tip]} · ${u.v[vi][0]}</small></span><span class="sf">${tl(u.v[vi][1])}</span></li>`; }).join("")}</ul>
      <div class="set-fiyat"><span>${s.ic.length} ürün</span><span><s>${tl(setToplam(s))}</s><b>${tl(setFiyat(s))}</b></span></div>
      <button class="btn" id="set-ekle">Seti sepete ekle</button>
      <p class="set-not">Sette %15 avantaj · Ücretsiz kargo · 30 gün içinde ücretsiz iade</p>`;
  }
  $("#set-sekme").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) { secSet = +b.dataset.s; setCiz(); } });
  $("#set-icerik").addEventListener("click", (e) => {
    if (!e.target.closest("#set-ekle")) return;
    const s = SETLER[secSet];
    sepeteEkle({ key: "set-" + s.id, ad: `Lumen ${s.ad}`, ml: s.ic.map(([id]) => U(id).ad.split(" ")[0]).join(", ") + ` · ${s.ic.length} ürün`, f: setFiyat(s), img: fotoK(U(s.ic[2][0]).img) });
    sepetAc();
  });
  setCiz();

  // ---------- CİLT GÜNLÜĞÜ ----------
  const gRay = $("#gunluk-ray");
  gRay.innerHTML = GUNLUK.map((g) => `<article class="yorum"><div class="yorum-foto"><img ${SS(g.img, "(max-width:820px) 78vw, 27vw")} alt="${g.ad.split(",")[0]}" loading="lazy" decoding="async" draggable="false"></div><blockquote>“${g.s}”</blockquote><footer><span>${g.ad} · ${g.tip}</span><button data-urun="${g.u}">${U(g.u).ad}</button></footer></article>`).join("");
  suruklenebilir(gRay);

  // ---------- ÜRÜN PENCERESİ ----------
  const IC_AD = Object.fromEntries(ICERIK.map((c) => [c.id, c.ad]));
  let penU = null, penV = 0;
  function penAc(id) {
    if (rayKaydi) return;
    penU = U(id); if (!penU) return;
    penV = secBoy[id] || 0; penCiz();
    document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false");
    sepetKapat();
  }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, f = u.v[penV][1];
    const icler = Object.entries(u.ic).map(([k, o]) => `<button data-ic="${k}">${IC_AD[k]} ${o}</button>`).join("");
    $("#urun-pen").innerHTML = `<button class="pen-kapat" data-kapat>Kapat</button>
      <div class="up-gorsel"><img src="${foto(u.img)}" alt="${u.ad}"></div>
      <div class="up-bilgi">
        <span class="kucuk">${TIP_AD[u.tip]}</span>
        <h3>${u.ad}</h3>
        <span class="up-yildiz">4,${7 + (f % 3)} / 5 · ${120 + (f % 260)} değerlendirme</span>
        <p class="up-fayda">${u.fayda} ${u.kim}</p>
        ${icler ? `<div class="up-ic">${icler}</div>` : ""}
        <p class="up-boy-bas">Boyut</p>
        <div class="up-boy">${u.v.map(([m, p], j) => `<button data-v="${j}" class="${j === penV ? "on" : ""}">${m}<small>${tl(p)}</small></button>`).join("")}</div>
        <button class="btn" data-pekle>Sepete ekle · ${tl(f)}</button>
        <p class="up-guven">750 TL üzeri ücretsiz kargo · 30 gün içinde ücretsiz iade</p>
        <details open><summary>İçerik listesi</summary><p>${u.inci}</p></details>
        <details><summary>Kullanım</summary><p>${u.kul}</p></details>
        <details><summary>Kargo ve iade</summary><p>15:00'e kadar verilen siparişler aynı gün kargoda. Açılmış üründe bile 30 gün içinde ücretsiz iade.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const v = e.target.closest("[data-v]"); if (v) { penV = +v.dataset.v; secBoy[penU.id] = penV; penCiz(); rayCiz(); return; }
    const ic = e.target.closest("[data-ic]"); if (ic) { penKapat(); icerikSec(ic.dataset.ic); $("#icerik").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) { urunuSepete(penU, penV); penKapat(); setTimeout(sepetAc, 200); }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g || mobil()) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.6)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // ---------- BÜLTEN ----------
  $("#bulten").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); bildir("Teşekkürler, bültene kaydoldun"); });

  // ---------- GÖRÜNME ----------
  const gozcu = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("gor"); gozcu.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rv, .rv-img").forEach((el) => (azHareket ? el.classList.add("gor") : gozcu.observe(el)));

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("pen-acik")) return penKapat();
    if (document.body.classList.contains("sepet-acik")) return sepetKapat();
    if (ust.classList.contains("menu-acik")) menuKapat();
  });
})();
