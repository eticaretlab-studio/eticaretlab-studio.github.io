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
  const KART_S = "(max-width:820px) 48vw, (max-width:1100px) 23vw, 310px";
  const sayi = (s) => parseFloat(String(s).replace("%", "").replace(",", "."));

  // ---------- İKONLAR ----------
  const IK = {
    gunes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>`,
    ay: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>`,
    arti: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    kuru: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M20 5c6 7.6 10 13.2 10 18.4a10 10 0 0 1-20 0C10 18.2 14 12.6 20 5z"/><path d="M16.5 19l3 3-2.2 3 3.2 3.4M23 23.5l2 1.5"/></svg>`,
    karma: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 5c6 7.6 10 13.2 10 18.4a10 10 0 0 1-20 0C10 18.2 14 12.6 20 5z"/><path d="M10.2 24.5h19.6a10 10 0 0 1-19.6 0z" fill="currentColor" opacity=".35" stroke="none"/><path d="M20 9v24" stroke-dasharray="2 2.4"/></svg>`,
    yagli: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 5c6 7.6 10 13.2 10 18.4a10 10 0 0 1-20 0C10 18.2 14 12.6 20 5z" fill="currentColor" fill-opacity=".8"/><path d="M15.5 22.5a5 5 0 0 0 3.5 5.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    hassas: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M20 8c5 6.3 8.4 11 8.4 15.4a8.4 8.4 0 0 1-16.8 0C11.6 19 15 14.3 20 8z"/><path d="M5 14c1.4-1.4 2.6 1.4 4 0M31 14c1.4-1.4 2.6 1.4 4 0M4 22c1.4-1.4 2.6 1.4 4 0M32 22c1.4-1.4 2.6 1.4 4 0"/></svg>`,
    leke: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="20" cy="20" r="13"/><circle cx="15" cy="16" r="2" fill="currentColor"/><circle cx="24" cy="21" r="2.8" fill="currentColor" opacity=".7"/><circle cx="17" cy="25.5" r="1.4" fill="currentColor" opacity=".55"/></svg>`,
    kirisiklik: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 14c3-3 6 3 9 0s6 3 9 0 6 3 9 0"/><path d="M6 21c3-3 6 3 9 0s6 3 9 0 6 3 9 0"/><path d="M10 28c2.4-2.4 4.8 2.4 7.2 0s4.8 2.4 7.2 0 4.8 2.4 5.6 0"/></svg>`,
    gozenek: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="13" r="2.4"/><circle cx="21" cy="11" r="1.6"/><circle cx="29" cy="15" r="2.6"/><circle cx="15" cy="22" r="1.8"/><circle cx="25" cy="23" r="2.2"/><circle cx="11" cy="30" r="1.5"/><circle cx="20" cy="30" r="2.4"/><circle cx="29" cy="29" r="1.6"/></svg>`,
    kuruluk: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M5 12h30M5 28h30" opacity=".35"/><path d="M8 20l5-4 4 5 5-6 4 4 6-3"/><path d="M13 16l1 6M22 15l-1 7"/></svg>`,
    akne: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="20" cy="20" r="5" fill="currentColor" fill-opacity=".3"/><circle cx="20" cy="20" r="11" stroke-dasharray="2.5 3.2"/><circle cx="20" cy="20" r="1.4" fill="currentColor"/></svg>`,
    h0: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 20h24"/></svg>`,
    h1: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 20c3.5-5 7-5 10 0s7 5 10 0 5-4 8-1"/></svg>`,
    h2: `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 20l3-7 4 14 4-16 4 18 4-16 4 14 3-7 4 0"/></svg>`,
  };

  // ---------- VERİ ----------
  const ADIM = { temizle: "Temizle", tonik: "Tonik", serum: "Serum", nemlendir: "Nemlendir", spf: "SPF", yag: "Gece yağı" };
  const TIP_AD = { temizle: "Temizleyici", tonik: "Tonik", serum: "Serum", nemlendir: "Nemlendirici", spf: "Güneş koruyucu", yag: "Yüz yağı" };
  const SIRA = { temizle: 0, tonik: 1, serum: 2, nemlendir: 3, yag: 4, spf: 4 };
  const SURE = { temizle: 60, tonik: 30, serum: 45, nemlendir: 60, spf: 60, yag: 30 };
  const DOKU_AD = { jel: "Jel", krem: "Krem", yag: "Yağ" };
  const DOKU_RENK = { jel: "linear-gradient(160deg,#DCEBE0,#9DBBA6)", krem: "linear-gradient(160deg,#fff,#E4D8C8)", yag: "linear-gradient(160deg,#F3BE6E,#B4651D)" };

  const URUN = [
    { id: "temiz", ad: "Yumuşak Temizleme Jeli", img: "p6", tip: "temizle", doku: "jel", v: [["100 ml", 420], ["200 ml", 690]], ic: { seramid: "%0,5" }, etk: [], aktif: "pH 5,5 · Seramid · Yulaf özü", fayda: "Bariyeri soymadan, gerdirmeden temizler", kim: "Tüm cilt tipleri; hassas ciltler dahil.",
      inci: "Aqua, Glycerin, Coco-Glucoside, Sodium Lauroyl Methyl Isethionate, Avena Sativa Kernel Extract, Ceramide NP, Panthenol, Allantoin, Citric Acid, Sodium Benzoate.", kul: "Nemli yüze bir pompa al, 30–60 saniye dairesel masaj yap ve ılık suyla durula. Sabah ve akşam kullanılır." },
    { id: "esans", ad: "Pirinç Nem Esansı", img: "p12", tip: "tonik", doku: "jel", rz: "Yeni", v: [["100 ml", 520], ["200 ml", 840]], ic: { niasinamid: "%4", hyaluronik: "%0,5" }, etk: [], aktif: "Pirinç suyu · Niasinamid %4 · HA", fayda: "Temizlik sonrası nemi geri verir, sonraki adımın emilimini artırır", kim: "Kuru, karma ve hassas ciltler.",
      inci: "Oryza Sativa (Rice) Ferment Filtrate, Aqua, Niacinamide, Glycerin, Sodium Hyaluronate, Panthenol, Betaine, Allantoin, 1,2-Hexanediol.", kul: "Avucuna 3–4 damla al, yüzüne bastırarak uygula; pamuk gerekmez. Sabah ve akşam." },
    { id: "aha", ad: "AHA %7 Işıltı Toniği", img: "p11", tip: "tonik", doku: "jel", v: [["100 ml", 560], ["200 ml", 890]], ic: {}, etk: ["aha"], aktif: "Glikolik asit %7 · Aloe vera", fayda: "Ölü hücreleri nazikçe arındırır, donukluğu ve pürüzü azaltır", kim: "Normal, karma ve yağlı ciltler. Hassas ciltte haftada 2 gece.",
      inci: "Aqua, Glycolic Acid, Aloe Barbadensis Leaf Juice, Glycerin, Sodium Hydroxide, Panthenol, Hamamelis Virginiana Water, Tasmannia Lanceolata Fruit Extract.", kul: "Akşamları temizlik sonrası pamukla tüm yüze sür, durulama. Haftada 3 geceyle başla. Ertesi sabah SPF şart." },
    { id: "cvit", ad: "C Vitamini %15 Serum", img: "p7", tip: "serum", doku: "jel", rz: "Çok satan", v: [["30 ml", 890], ["50 ml", 1290]], ic: { cvit: "%15" }, etk: ["cvit"], aktif: "C vitamini %15 · E vitamini · Ferulik asit", fayda: "Işıltı verir, leke görünümünü açar, gün boyu antioksidan kalkan sağlar", kim: "Donuk ve lekeli ciltler; tüm cilt tipleri.",
      inci: "Aqua, Ascorbic Acid, Propanediol, Glycerin, Tocopherol, Ferulic Acid, Sodium Hyaluronate, Panthenol, Ethoxydiglycol.", kul: "Sabahları temizlik ve tonik sonrası 3–4 damla. Nemlendirici ve SPF ile tamamla. Işıktan uzak, serin yerde sakla." },
    { id: "ha", ad: "Hyalüronik %2 + B5 Serum", img: "p8", tip: "serum", doku: "jel", v: [["30 ml", 690], ["50 ml", 990]], ic: { hyaluronik: "%2" }, etk: [], aktif: "Hyalüronik asit %2 · B5 vitamini", fayda: "Cildi anında dolgunlaştırır, susuzluk çizgilerini yumuşatır", kim: "Tüm cilt tipleri; özellikle kuru ve susuz ciltler.",
      inci: "Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Glycerin, Pentylene Glycol, Ahnfeltiopsis Concinna Extract.", kul: "Nemli yüze 2–3 damla bastırarak uygula, ardından nemlendiriciyle kapat. Sabah ve akşam." },
    { id: "nia", ad: "Niasinamid %10 + Çinko Serum", img: "p13", tip: "serum", doku: "jel", rz: "Favori", v: [["30 ml", 640], ["50 ml", 920]], ic: { niasinamid: "%10" }, etk: [], aktif: "Niasinamid %10 · Çinko PCA %1", fayda: "Gözenek görünümünü sıkılaştırır, sebumu dengeler, tonu eşitler", kim: "Karma, yağlı ve lekeye eğilimli ciltler.",
      inci: "Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Ethoxydiglycol.", kul: "Sabah ve akşam, nemlendiriciden önce 3–4 damla. C vitamini ile aynı rutinde kullanılabilir." },
    { id: "ret", ad: "Retinol %0,3 Gece Serumu", img: "p2", tip: "serum", doku: "yag", rz: "Yeni", v: [["30 ml", 1090], ["50 ml", 1540]], ic: { retinol: "%0,3", seramid: "%1" }, etk: ["retinol"], aktif: "Retinol %0,3 · Seramid · Skualan", fayda: "Kırışıklık ve doku görünümünü yeniler, gece boyunca çalışır", kim: "25 yaş üstü, olgun ve dokusal sorunlu ciltler.",
      inci: "Squalane, Caprylic/Capric Triglyceride, Simmondsia Chinensis Seed Oil, Retinol, Ceramide NP, Tocopherol, Bisabolol, Rosmarinus Officinalis Leaf Extract.", kul: "Sadece akşam, kuru cilde 2–3 damla. Haftada 2 geceyle başla, tolerans geldikçe artır. AHA/BHA ile aynı gece kullanma; sabah SPF şart." },
    { id: "bha", ad: "Salisilik %2 Gözenek Serumu", img: "p14", tip: "serum", doku: "jel", v: [["30 ml", 720], ["50 ml", 1040]], ic: { salisilik: "%2" }, etk: ["bha"], aktif: "Salisilik asit %2 · Yeşil çay", fayda: "Gözeneğin içine iner, siyah nokta ve sivilce görünümünü azaltır", kim: "Yağlı ve akneye eğilimli ciltler.",
      inci: "Aqua, Salicylic Acid, Propanediol, Camellia Sinensis Leaf Extract, Glycerin, Sodium Hydroxide, Allantoin, Xanthan Gum.", kul: "Akşamları temiz cilde ince bir tabaka. Gün aşırıyla başla. Retinol ile aynı gece kullanma." },
    { id: "bulut", ad: "Bulut Nem Kremi", img: "p1", tip: "nemlendir", doku: "krem", v: [["30 ml", 760], ["50 ml", 1090]], ic: { hyaluronik: "%1", niasinamid: "%2" }, etk: [], aktif: "Hyalüronik asit · Niasinamid %2 · Skualan", fayda: "Hafif, yağsız bir his; gün boyu nem ve pürüzsüz bir zemin", kim: "Normal, karma ve yağlı ciltler.",
      inci: "Aqua, Glycerin, Squalane, Niacinamide, Cetearyl Alcohol, Sodium Hyaluronate, Butyrospermum Parkii Butter, Panthenol, Carbomer, Phenoxyethanol.", kul: "Serumdan sonra nohut kadar al, yüz ve boyna yay. Sabah ve akşam." },
    { id: "seramid", ad: "Seramid Bariyer Kremi", img: "p4", tip: "nemlendir", doku: "krem", rz: "Hassas cilt", v: [["30 ml", 840], ["50 ml", 1190]], ic: { seramid: "%3" }, etk: [], aktif: "Seramid kompleksi %3 · Kolesterol", fayda: "Bariyeri onarır, kızarıklığı yatıştırır, nemi kilitler", kim: "Kuru, hassas ve retinol kullanan ciltler.",
      inci: "Aqua, Caprylic/Capric Triglyceride, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Butyrospermum Parkii Butter, Tocopherol.", kul: "Serumdan sonra yüze ve boyna masajla uygula. Sabah ve akşam kullanılabilir." },
    { id: "spf", ad: "Su Kalkanı SPF 50+", img: "p5", tip: "spf", doku: "krem", rz: "Çok satan", v: [["30 ml", 690], ["50 ml", 940]], ic: { niasinamid: "%2", hyaluronik: "%0,2" }, etk: [], aktif: "SPF 50+ · PA++++ · Niasinamid", fayda: "Beyaz iz bırakmayan, akışkan geniş spektrum koruma", kim: "Tüm cilt tipleri; makyaj altına uygun.",
      inci: "Aqua, Homosalate, Ethylhexyl Salicylate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Niacinamide, Glycerin, Sodium Hyaluronate, Silica, Tocopherol.", kul: "Sabah rutininin son adımı. Yüz ve boyun için iki parmak boyu. Güneşe çıkmadan 15 dk önce sür, 2 saatte bir yenile." },
    { id: "skualan", ad: "Skualan Gece Yağı", img: "p10", tip: "yag", doku: "yag", v: [["30 ml", 590], ["50 ml", 860]], ic: { seramid: "%0,5" }, etk: [], aktif: "Bitkisel skualan · Seramid · E vitamini", fayda: "Nemi mühürler, cildi ipeksi ve esnek bırakır", kim: "Kuru, olgun ve susuz ciltler.",
      inci: "Squalane, Caprylic/Capric Triglyceride, Ceramide NP, Tocopherol, Helianthus Annuus Seed Oil.", kul: "Akşam rutininin son adımı. 2–3 damlayı avuçta ısıt, yüze bastırarak uygula." },
    { id: "tansy", ad: "Mavi Tansy Yatıştırıcı Yağ", img: "p3", tip: "yag", doku: "yag", v: [["30 ml", 780], ["50 ml", 1120]], ic: {}, etk: [], aktif: "Mavi tansy · Azulen · Jojoba", fayda: "Kızarıklığı ve gerginliği yatıştırır, sakin bir uyanış sağlar", kim: "Hassas, reaktif ve kuru ciltler.",
      inci: "Simmondsia Chinensis Seed Oil, Squalane, Tanacetum Annuum Flower Oil, Chamazulene, Bisabolol, Tocopherol.", kul: "Akşamları nemlendiriciden sonra 2 damla. Hassas dönemlerde sabah da ince bir tabaka kullanılabilir." },
  ];
  const U = (id) => URUN.find((u) => u.id === id);

  const ICERIK = [
    { id: "niasinamid", ad: "Niasinamid", alt: "B3 vitamini", oran: "%10", aralik: [2, 10], zaman: "Sabah + akşam", r: ["rgba(246,210,180,.42)", "rgba(226,160,110,.72)", "rgba(180,110,60,.55)"],
      ne: "Gözenek görünümünü sıkılaştırır, sebumu dengeler ve ton eşitsizliğini azaltır. Bariyeri güçlendiren çok yönlü bir aktif.", uygun: ["Karma", "Yağlı", "Lekeye eğilimli"], iyi: "Hyalüronik asit, seramid, C vitamini", dikkat: "Yüksek oranda ilk haftalarda hafif kızarıklık yapabilir; gün aşırı başla." },
    { id: "hyaluronik", ad: "Hyalüronik asit", alt: "Nem mıknatısı", oran: "%2", aralik: [0.5, 2], zaman: "Sabah + akşam", r: ["rgba(206,228,230,.45)", "rgba(130,180,190,.7)", "rgba(70,120,130,.45)"],
      ne: "Ağırlığının yaklaşık bin katı su tutar. Cildi anında dolgunlaştırır, susuzluk kaynaklı ince çizgileri yumuşatır.", uygun: ["Tüm ciltler", "Kuru", "Susuz"], iyi: "Neredeyse her şeyle", dikkat: "Nemli cilde uygula ve üstünü nemlendiriciyle kapat." },
    { id: "retinol", ad: "Retinol", alt: "A vitamini", oran: "%0,3", aralik: [0.1, 1], zaman: "Sadece akşam", r: ["rgba(242,200,128,.45)", "rgba(194,122,44,.78)", "rgba(142,83,23,.55)"],
      ne: "Hücre yenilenmesini hızlandırır; kırışıklık, doku ve leke görünümünde altın standart kabul edilir.", uygun: ["Olgun", "Kırışıklık", "Doku sorunu"], iyi: "Seramid, skualan, hyalüronik asit", dikkat: "Aynı gece AHA veya BHA ile kullanma. Sabah SPF şart." },
    { id: "cvit", ad: "C vitamini", alt: "Askorbik asit", oran: "%15", aralik: [10, 20], zaman: "Sabah", r: ["rgba(255,212,130,.45)", "rgba(232,152,44,.72)", "rgba(170,95,20,.5)"],
      ne: "Güçlü bir antioksidan kalkan. Işıltı verir, leke görünümünü açar ve güneş koruyucunun etkisini destekler.", uygun: ["Donuk", "Lekeli", "Tüm ciltler"], iyi: "SPF, E vitamini, ferulik asit", dikkat: "Işık görmeyen şişede, serin yerde sakla. Hassas ciltte gün aşırı başla." },
    { id: "seramid", ad: "Seramid", alt: "Bariyer lipidi", oran: "%3", aralik: [1, 5], zaman: "Sabah + akşam", r: ["rgba(240,230,214,.55)", "rgba(196,174,146,.75)", "rgba(130,105,75,.45)"],
      ne: "Cildin doğal bariyerini onarır, nem kaybını önler ve tahrişi yatıştırır. Retinol kullananların en iyi dostu.", uygun: ["Kuru", "Hassas", "Retinol kullananlar"], iyi: "Retinol, niasinamid", dikkat: "Bilinen bir çakışması yok; her rutine uyar." },
    { id: "salisilik", ad: "Salisilik asit", alt: "BHA", oran: "%2", aralik: [0.5, 2], zaman: "Akşam", r: ["rgba(205,218,196,.5)", "rgba(111,138,104,.7)", "rgba(60,85,55,.45)"],
      ne: "Yağda çözündüğü için gözeneğin içine iner; siyah nokta ve sivilce görünümünü azaltır.", uygun: ["Yağlı", "Akneye eğilimli", "Gözenek"], iyi: "Niasinamid", dikkat: "Retinol ile aynı gece kullanma. Kuruluk yaparsa sıklığı azalt." },
  ];
  const IC_AD = Object.fromEntries(ICERIK.map((c) => [c.id, c.ad]));

  const SORU = [
    { k: "tip", s: "Cilt tipin hangisi?", a: "Yüzünü yıkadıktan bir saat sonra nasıl hissettiğini düşün.", foto: "m6", duzen: "",
      sec: [
        { v: "kuru", t: "Kuru", d: "Gerginlik, yer yer pullanma", i: IK.kuru, n: "Kuru ciltte öncelik bariyer: seramid ve hyalüronik asit." },
        { v: "karma", t: "Karma", d: "T bölgesi parlak, yanaklar normal", i: IK.karma, n: "Karma ciltte hafif dokular ve bölgesel denge önemli." },
        { v: "yagli", t: "Yağlı", d: "Gün ortasında her yer parlak", i: IK.yagli, n: "Yağlı ciltte niasinamid ve salisilik asit sebumu dengeler." },
        { v: "hassas", t: "Hassas", d: "Kolay kızarır, yanar", i: IK.hassas, n: "Hassas ciltte parfümsüz ve az içerikli formüller seçilir." } ] },
    { k: "dert", s: "En çok neyi değiştirmek istersin?", a: "Tek bir öncelik seç; rutinin bunun etrafında kurulacak.", foto: "m9", duzen: "bes",
      sec: [
        { v: "leke", t: "Leke", d: "Güneş ve sivilce izleri", i: IK.leke, n: "Leke için sabah C vitamini, akşam niasinamid birlikte çalışır." },
        { v: "kirisiklik", t: "Kırışıklık", d: "İnce çizgi, esneklik kaybı", i: IK.kirisiklik, n: "Kırışıklıkta altın standart: akşam retinol, sabah antioksidan." },
        { v: "gozenek", t: "Gözenek", d: "Belirgin, tıkalı gözenekler", i: IK.gozenek, n: "Salisilik asit gözeneği içeriden temizler." },
        { v: "kuruluk", t: "Kuruluk", d: "Susuzluk, mat görünüm", i: IK.kuruluk, n: "Kurulukta katman katman nem: HA, seramid ve yağ." },
        { v: "akne", t: "Akne", d: "Sivilce ve siyah nokta", i: IK.akne, n: "Aknede salisilik asit ve niasinamid ikilisi öne çıkar." } ] },
    { k: "yas", s: "Yaş aralığın?", a: "Cildin yenilenme hızı yaşla değişir; aktif seçimini etkiler.", foto: "m8", duzen: "yas",
      sec: [
        { v: "18", t: "18–24", d: "Önleme dönemi", n: "Bu dönemde en güçlü yatırım: düzenli SPF ve nem." },
        { v: "25", t: "25–34", d: "İlk ince çizgiler", n: "Antioksidan ve nazik yenileyiciler için ideal zaman." },
        { v: "35", t: "35–44", d: "Yenilenme yavaşlar", n: "Retinol ve bariyer desteği birlikte planlanır." },
        { v: "45", t: "45+", d: "Yoğun onarım", n: "Zengin dokular ve gece yağı rutine eklenir." } ] },
    { k: "has", s: "Yeni bir ürün denediğinde cildin…", a: "Hassasiyet, aktiflerin oranını ve kullanım sıklığını belirler.", foto: "m4", duzen: "uc",
      sec: [
        { v: "0", t: "Hiç tepki vermez", d: "Düşük hassasiyet", i: IK.h0, n: "Aktiflere hızlı başlayabilirsin." },
        { v: "1", t: "Bazen hafif kızarır", d: "Orta hassasiyet", i: IK.h1, n: "Aktifleri gün aşırı başlatacağız." },
        { v: "2", t: "Sık sık yanar, kaşınır", d: "Yüksek hassasiyet", i: IK.h2, n: "Güçlü asitler yerine yatıştırıcı formüller seçilecek." } ] },
  ];
  const ETIKET = { kuru: "Kuru cilt", karma: "Karma cilt", yagli: "Yağlı cilt", hassas: "Hassas cilt", leke: "Leke odaklı", kirisiklik: "Kırışıklık odaklı", gozenek: "Gözenek odaklı", kuruluk: "Kuruluk odaklı", akne: "Akne odaklı" };
  const YAS_AD = { 18: "18–24 yaş", 25: "25–34 yaş", 35: "35–44 yaş", 45: "45+ yaş" };
  const HAS_AD = ["Düşük hassasiyet", "Orta hassasiyet", "Yüksek hassasiyet"];

  const GUNLUK = [
    { img: "m1", ad: "Elif, 29", tip: "Karma cilt", u: "nia", s: "Üç haftada T bölgemdeki parlama gözle görülür azaldı. Su gibi bir doku, makyaj altında topaklanmıyor." },
    { img: "m4", ad: "Amara, 34", tip: "Kuru cilt", u: "seramid", s: "Kışın yanaklarımdaki gerginlik geçti. Parfümsüz olması benim için şarttı." },
    { img: "m8", ad: "Deniz, 26", tip: "Çilli, hassas", u: "spf", s: "Beyaz iz bırakmayan ilk güneş kremim. Sahilde bile rahatça yeniledim." },
    { img: "m10", ad: "Zehra, 41", tip: "Yağlı cilt", u: "bha", s: "Analiz bana gözenek serumunu önerdi; ilk ayda siyah noktalarım azaldı." },
    { img: "m11", ad: "Selin, 37", tip: "Olgun cilt", u: "ret", s: "Retinole haftada iki gece başladım. Rutin kurucu AHA çakışmasını önceden uyardı." },
    { img: "m12", ad: "Ece, 31", tip: "Normal cilt", u: "bulut", s: "Bulut kremi hafif ama gün boyu nemli tutuyor. Sabah rutinimin vazgeçilmezi." },
    { img: "m7", ad: "Nehir, 24", tip: "Karma cilt", u: "cvit", s: "C vitamini serumundan sonra cildim daha aydınlık; şişesi de ışık geçirmiyor." },
  ];

  // ---------- GENEL ----------
  let bt;
  const bildir = (m) => { const b = $("#bildirim"); b.textContent = m; b.classList.add("on"); clearTimeout(bt); bt = setTimeout(() => b.classList.remove("on"), 2400); };
  const kyz = ["Parfümsüz formüller", "%0 alkol · %0 paraben", "750 TL üzeri ücretsiz kargo", "Her siparişe 2 numune", "Dermatolojik test edildi", "30 gün memnuniyet garantisi", "Vegan ve hayvan deneysiz"];
  $("#kayan").innerHTML = [...kyz, ...kyz].map((s) => `<span>${s}</span>`).join("");
  const istSaat = () => +new Date().toLocaleString("en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", hour12: false }).slice(0, 2);
  const gunduz = () => { const h = istSaat(); return h >= 5 && h < 17; };

  // ---------- SEPET ----------
  const sepet = [];
  const UCRETSIZ = 750;
  function sepeteEkle(k, kaynak) {
    const v = sepet.find((s) => s.key === k.key);
    v ? v.adet++ : sepet.push({ ...k, adet: 1 });
    if (kaynak) ucur(kaynak);
    sepetCiz();
    const sb = $("#sepet-btn"); sb.classList.remove("zipla"); void sb.offsetWidth; sb.classList.add("zipla");
  }
  function urunuSepete(u, vi, kaynak, indirim) {
    const [ml, f] = u.v[vi];
    sepeteEkle({ key: `${u.id}-${vi}${indirim ? "-r" : ""}`, id: u.id, ad: u.ad, ml, f: indirim ? f * (1 - indirim) : f, liste: f, img: fotoK(u.img), not: indirim ? `Rutin %${Math.round(indirim * 100)}` : "" }, kaynak);
  }
  function ucur(el) {
    const r = el.getBoundingClientRect(), h = $("#sepet-btn").getBoundingClientRect();
    if (!r.width) return;
    const c = document.createElement("img"); c.src = el.currentSrc || el.src; c.className = "ucan"; c.alt = "";
    Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.style, { left: h.left + 9 + "px", top: h.top + 9 + "px", width: "24px", height: "24px", opacity: ".35", borderRadius: "50%" })));
    setTimeout(() => c.remove(), 900);
  }
  function sepetCiz() {
    const top = sepet.reduce((t, s) => t + s.f * s.adet, 0);
    const ind = sepet.reduce((t, s) => t + (s.liste - s.f) * s.adet, 0);
    $("#sepet-say").textContent = sepet.reduce((t, s) => t + s.adet, 0);
    const kalan = Math.max(0, UCRETSIZ - top);
    $("#ck-kargo").innerHTML = (kalan ? `Ücretsiz kargoya <b>${tl(kalan)}</b> kaldı` : `<b>Kargo bedava!</b> Siparişin yarın kapında.`) + `<div class="c"><i style="width:${Math.min(100, (top / UCRETSIZ) * 100)}%"></i></div><small>Her siparişe 2 deneme boy numune hediye.</small>`;
    $("#ck-liste").innerHTML = sepet.length
      ? sepet.map((s, i) => `<div class="ck-k"><img src="${s.img}" alt=""><div>${s.ad}<small>${s.ml}${s.not ? " · " + s.not : ""}</small><span class="adet"><button data-a="${i}" data-d="-1" aria-label="Azalt">−</button><span>${s.adet}</span><button data-a="${i}" data-d="1" aria-label="Arttır">+</button></span></div><b>${tl(s.f * s.adet)}</b></div>`).join("")
      : `<div class="ck-bos">Sepetin şimdilik boş.<br>Cilt analizi sana uygun rutini iki dakikada bulur.<br><button data-git="analiz">Analize başla →</button></div>`;
    $("#ck-alt").innerHTML = sepet.length
      ? `<div class="sat"><span>Ara toplam</span><span>${tl(top + ind)}</span></div>${ind > 0 ? `<div class="sat ind"><span>Rutin indirimi</span><span>−${tl(ind)}</span></div>` : ""}<div class="sat"><span>Kargo</span><span>${kalan ? tl(59) : "Ücretsiz"}</span></div><div class="t"><span>Toplam</span><b>${tl(top + (kalan ? 59 : 0))}</b></div><button class="btn amber tam" id="odeme">Güvenli ödemeye geç</button>`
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

  // ---------- IŞIK (hero) ----------
  const DAMLA = [[6, 14, 96, 1.6], [16, 74, 44, 1], [38, 8, 26, 2.2], [47, 84, 70, 1.3], [57, 18, 30, 2], [89, 76, 118, .8], [95, 30, 24, 2.4], [29, 50, 16, 2.8], [66, 64, 14, 3], [76, 6, 52, 1.2]];
  const dm = $("#damlalar");
  dm.innerHTML = DAMLA.map(([x, y, s, z], i) => `<i style="left:${x}%;top:${y}%;--s:${s}px;--z:${z};--d:${11 + i * 1.6}s;--g:${-i * 1.7}s"></i>`).join("");
  const isik = $("#isik");
  isik.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = isik.getBoundingClientRect();
    dm.style.setProperty("--mx", (((e.clientX - r.left) / r.width) - 0.5) * -26);
    dm.style.setProperty("--my", (((e.clientY - r.top) / r.height) - 0.5) * -18);
  });
  function dalgaYap(kap, x, y, yuvarlak) {
    const d = document.createElement("span");
    d.className = "dalga" + (yuvarlak ? " yuvarlak" : "");
    d.style.left = x + "px"; d.style.top = y + "px";
    d.innerHTML = "<i></i><i></i><i></i>";
    kap.appendChild(d); setTimeout(() => d.remove(), 3600);
  }
  let isikGorunur = true;
  new IntersectionObserver((es) => es.forEach((e) => (isikGorunur = e.isIntersecting))).observe(isik);
  isik.addEventListener("click", (e) => {
    if (e.target.closest("a,button,.kemer,.one-cikan")) return;
    const r = isik.getBoundingClientRect(); dalgaYap($("#dalgalar"), e.clientX - r.left, e.clientY - r.top);
  });
  if (!azHareket) setInterval(() => {
    if (!isikGorunur || document.hidden) return;
    const r = isik.getBoundingClientRect();
    dalgaYap($("#dalgalar"), r.width * (0.08 + Math.random() * 0.4), r.height * (0.55 + Math.random() * 0.4));
  }, 3400);
  // damla mercek
  const kemer = $("#kemer"), mercek = $("#mercek"), mImg = $("img", mercek);
  kemer.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!mImg.getAttribute("src")) mImg.src = mImg.dataset.src; // mercek görseli yalnızca fareyle yüklenir
    const r = kemer.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, Z = 2.1, R = mercek.offsetWidth / 2;
    mercek.style.transform = `translate(${x - R}px,${y - R}px)`;
    mImg.style.width = r.width * Z + "px"; mImg.style.height = r.height * Z + "px";
    mImg.style.transform = `translate(${-x * Z + R}px,${-y * Z + R}px)`;
    kemer.classList.toggle("mercek-on", !e.target.closest(".isaret"));
  });
  kemer.addEventListener("pointerleave", () => kemer.classList.remove("mercek-on"));
  kemer.addEventListener("click", (e) => {
    const is = e.target.closest(".isaret"); if (is) { penAc(is.dataset.urun); return; }
    const r = kemer.getBoundingClientRect(); dalgaYap(kemer, e.clientX - r.left, e.clientY - r.top, true);
  });
  const ocU = U("cvit");
  $("#oc-fiyat").textContent = `${ocU.v[0][0]} · ${tl(ocU.v[0][1])}`;
  $("#one-cikan").addEventListener("click", (e) => {
    if (e.target.closest("#oc-ekle")) { urunuSepete(ocU, 0, $("#one-cikan img")); bildir(`${ocU.ad} · ${ocU.v[0][0]} sepette`); return; }
    penAc("cvit");
  });
  // zaman rozeti
  function zamanCiz() { const g = gunduz(); $("#zaman").innerHTML = `${g ? IK.gunes : IK.ay}<span>${g ? "Sabah rutini saati" : "Akşam rutini saati"}</span>`; }
  zamanCiz(); setInterval(zamanCiz, 60000);
  $("#zaman").onclick = () => { modDegis(gunduz() ? "sabah" : "aksam"); $("#rutin").scrollIntoView({ behavior: "smooth" }); };

  // ---------- 01 CİLT ANALİZİ ----------
  const cevap = {};
  let soruNo = 0, gecisT = null;
  const anFoto = $("#an-foto");
  function fotoDegis(id) {
    const eski = $("img.on", anFoto);
    if (eski && eski.dataset.id === id) return;
    const im = new Image(); im.alt = ""; im.dataset.id = id; im.sizes = "(max-width:820px) 92vw, 560px"; im.srcset = `f/k/${id}.webp 640w, f/${id}.webp 1000w`; im.src = foto(id);
    anFoto.appendChild(im);
    const goster = () => requestAnimationFrame(() => { im.classList.add("on"); if (eski) { eski.classList.remove("on"); setTimeout(() => eski.remove(), 1100); } });
    im.complete ? goster() : (im.onload = goster);
  }
  function siseDoldur(p) {
    $("#sise-sivi").style.transform = `translateY(${134 - p * 108}px)`;
    $("#sise-yuzde").textContent = "%" + Math.round(p * 100);
  }
  function notYaz(t, baslik = "Lumen notu") {
    const n = $("#an-not p"); n.style.opacity = 0;
    setTimeout(() => { n.textContent = t; $("#an-not .dm").textContent = baslik; n.style.opacity = 1; }, 220);
  }
  function soruCiz(yon = 1) {
    const q = SORU[soruNo];
    $("#an-adim").textContent = `Adım ${soruNo + 1} / ${SORU.length}`;
    $$("#an-cizgi i").forEach((i, j) => i.classList.toggle("on", j < soruNo || (j === soruNo && cevap[q.k] != null)));
    $("#an-geri").classList.toggle("gizli", soruNo === 0);
    const html = `<h3>${q.s}</h3><p class="an-alt">${q.a}</p><div class="secenek ${q.duzen}">${q.sec.map((s, i) => `<button data-v="${s.v}" class="${cevap[q.k] === s.v ? "on" : ""}" style="--g:${i * 60}ms">${s.i ? `<span class="sc-ikon">${s.i}</span>` : ""}${q.duzen === "uc" ? `<span class="m"><b>${s.t}</b><small>${s.d}</small></span>` : `<b>${s.t}</b><small>${s.d || ""}</small>`}</button>`).join("")}</div>`;
    const kap = $("#an-soru");
    if (!kap.innerHTML || azHareket) { kap.innerHTML = html; }
    else {
      const cik = kap.animate([{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: `translateX(${-28 * yon}px)`, filter: "blur(6px)" }], { duration: 230, easing: "ease-in", fill: "forwards" });
      cik.onfinish = () => { kap.innerHTML = html; cik.cancel(); kap.animate([{ opacity: 0, transform: `translateX(${28 * yon}px)`, filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 480, easing: "cubic-bezier(.22,.8,.2,1)" }); };
    }
    fotoDegis(q.foto);
    siseDoldur(soruNo / SORU.length);
  }
  $("#an-soru").addEventListener("click", (e) => {
    const b = e.target.closest(".secenek button"); if (!b) return;
    const q = SORU[soruNo], s = q.sec.find((x) => x.v === b.dataset.v);
    cevap[q.k] = s.v;
    $$(".secenek button", $("#an-soru")).forEach((x) => x.classList.toggle("on", x === b));
    $$("#an-cizgi i")[soruNo].classList.add("on");
    siseDoldur((soruNo + 1) / SORU.length);
    notYaz(s.n);
    clearTimeout(gecisT);
    gecisT = setTimeout(() => { if (soruNo < SORU.length - 1) { soruNo++; soruCiz(1); } else sonucGoster(); }, 520);
  });
  $("#an-geri").onclick = () => { if (soruNo > 0) { clearTimeout(gecisT); soruNo--; soruCiz(-1); } };

  function rutinHesapla(c) {
    const has = +c.has, notlar = [];
    const nem = c.tip === "kuru" || c.tip === "hassas" || c.dert === "kuruluk" ? "seramid" : "bulut";
    let sS = { leke: "cvit", kirisiklik: "cvit", gozenek: "nia", kuruluk: "ha", akne: "nia" }[c.dert];
    if (has === 2 && sS === "cvit") { sS = "ha"; notlar.push("Yüksek hassasiyet nedeniyle sabah C vitamini yerine nem serumu seçildi; 4 hafta sonra C vitaminine geçebilirsin."); }
    let sA = { leke: "nia", kirisiklik: "ret", gozenek: "bha", kuruluk: "ha", akne: "bha" }[c.dert];
    if (sA === "ret" && (has === 2 || c.yas === "18")) { sA = "ha"; notlar.push(has === 2 ? "Hassasiyetin yüksek olduğu için retinol yerine nem odaklı başladık." : "18–24 yaşta retinol şart değil; önleme için nem ve SPF yeterli."); }
    if (sA === "bha" && has === 2) { sA = "nia"; notlar.push("Yüksek hassasiyette salisilik asit yerine daha nazik niasinamid seçildi."); }
    const tA = ["leke", "gozenek", "kirisiklik"].includes(c.dert) && has < 2 && c.tip !== "hassas" && !["ret", "bha"].includes(sA) ? "aha" : "esans";
    const yA = c.tip === "kuru" || c.dert === "kuruluk" || c.yas === "45" ? "skualan" : c.tip === "hassas" || has === 2 ? "tansy" : null;
    const sabah = [["temizle", "temiz"], ["tonik", "esans"], ["serum", sS], ["nemlendir", nem], ["spf", "spf"]];
    const aksam = [["temizle", "temiz"], ["tonik", tA], ["serum", sA], ["nemlendir", nem]];
    if (yA) aksam.push(["yag", yA]);
    if (sA === "ret") notlar.push("Retinole haftada 2 gece başla; üçüncü haftadan sonra gün aşırıya çık. AHA'yı aynı geceye koyma.");
    if (tA === "aha") notlar.push("AHA toniğini haftada 3 gece kullan; diğer gecelerde Pirinç Nem Esansı'na dön.");
    if (sA === "bha") notlar.push("Salisilik serumu gün aşırı başlat; kuruluk olursa sıklığı azalt.");
    if (has === 1) notlar.push("Yeni ürünleri tek tek, 3 gün arayla rutine ekle.");
    const uyum = Math.min(98, 89 + [4, 2, 0][has] + (c.tip === "karma" || c.tip === "yagli" ? 2 : 1) + { 18: 1, 25: 2, 35: 2, 45: 1 }[c.yas] - (notlar.length > 2 ? 1 : 0));
    return { sabah, aksam, uyum, notlar };
  }
  let sonRutin = null;
  function sonucGoster() {
    const c = { ...cevap }, r = rutinHesapla(c); sonRutin = r;
    const tekil = [...new Set([...r.sabah, ...r.aksam].map((x) => x[1]))];
    const liste = tekil.reduce((t, id) => t + U(id).v[0][1], 0);
    const adimHTML = (arr) => arr.map(([k, id], i) => { const u = U(id); return `<li data-u="${id}" style="--g:${300 + i * 90}ms"><img src="${fotoK(u.img)}" alt=""><div><small>${String(i + 1).padStart(2, "0")} · ${ADIM[k]}</small><b>${u.ad}</b><em>${u.fayda}</em></div></li>`; }).join("");
    const dk = (arr) => Math.max(2, Math.round(arr.reduce((t, [k]) => t + SURE[k], 0) / 60));
    $("#an-sonuc").innerHTML = `
      <div class="sn-ust">
        <div class="sn-halka"><svg viewBox="0 0 120 120"><defs><linearGradient id="halka-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E2A65A"/><stop offset="1" stop-color="#8E5317"/></linearGradient></defs><circle class="z" cx="60" cy="60" r="52"/><circle class="d" id="sn-halka" cx="60" cy="60" r="52"/></svg><b><span id="sn-yuzde">0</span><small>% uyum</small></b></div>
        <div><span class="dm">Analiz tamamlandı</span><h3>Senin rutinin</h3><div class="sn-etiket"><span>${ETIKET[c.tip]}</span><span>${ETIKET[c.dert]}</span><span>${YAS_AD[c.yas]}</span><span>${HAS_AD[+c.has]}</span></div></div>
      </div>
      <div class="sn-kolon">
        <div class="sn-rutin sabah"><h4>${IK.gunes} Sabah <small>${r.sabah.length} adım · ~${dk(r.sabah)} dk</small></h4><ol>${adimHTML(r.sabah)}</ol></div>
        <div class="sn-rutin aksam"><h4>${IK.ay} Akşam <small>${r.aksam.length} adım · ~${dk(r.aksam)} dk</small></h4><ol>${adimHTML(r.aksam)}</ol></div>
      </div>
      ${r.notlar.length ? `<p class="sn-not"><b>Not:</b> ${r.notlar.join(" ")}</p>` : ""}
      <div class="sn-alt">
        <div class="sn-fiyat"><span>${tekil.length} ürün · başlangıç boyları</span><s>${tl(liste)}</s><b>${tl(liste * 0.85)}</b><em class="rozet">%15 rutin indirimi</em></div>
        <div class="sn-btn"><button class="btn amber" id="sn-sepet">Rutini sepete ekle</button><button class="btn cizgi" id="sn-kurucu">Rutin kurucuda düzenle</button></div>
      </div>
      <button class="link sn-yeniden" id="sn-yeniden">Analizi yeniden yap</button>`;
    $("#an-quiz").hidden = true; $("#an-sonuc").hidden = false;
    $("#an-levha").classList.add("bitti");
    fotoDegis("m10"); siseDoldur(1);
    notYaz(`${ETIKET[c.tip]} ve ${ETIKET[c.dert].toLowerCase()} bir profil için ${tekil.length} üründen oluşan iki zamanlı bir rutin hazırlandı.`, "Analiz özeti");
    const d = $("#sn-halka");
    requestAnimationFrame(() => requestAnimationFrame(() => (d.style.strokeDashoffset = 326.7 * (1 - r.uyum / 100))));
    const t0 = performance.now();
    const say = (t) => { const k = Math.min(1, (t - t0) / 1400); $("#sn-yuzde").textContent = Math.round(r.uyum * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(say); };
    requestAnimationFrame(say);
    if (mobil()) $("#an-levha").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#an-sonuc").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-u]"); if (li) { penAc(li.dataset.u); return; }
    if (e.target.closest("#sn-sepet")) {
      const tekil = [...new Set([...sonRutin.sabah, ...sonRutin.aksam].map((x) => x[1]))];
      tekil.forEach((id, i) => setTimeout(() => urunuSepete(U(id), 0, $(`#an-sonuc li[data-u="${id}"] img`), 0.15), i * 140));
      setTimeout(() => { bildir(`${tekil.length} ürünlük rutin %15 indirimle sepette`); sepetAc(); }, tekil.length * 140 + 500);
      return;
    }
    if (e.target.closest("#sn-kurucu")) {
      ["sabah", "aksam"].forEach((m) => { rutin[m] = Array(5).fill(null); sonRutin[m].forEach(([k, id]) => { const i = SLOT[m].indexOf(k); if (i >= 0) rutin[m][i] = id; }); });
      modDegis(gunduz() ? "sabah" : "aksam", true);
      $("#rutin").scrollIntoView({ behavior: "smooth" });
      bildir("Rutinin kurucuya aktarıldı · sabah ve akşam");
      return;
    }
    if (e.target.closest("#sn-yeniden")) {
      Object.keys(cevap).forEach((k) => delete cevap[k]);
      soruNo = 0; $("#an-soru").innerHTML = "";
      $("#an-sonuc").hidden = true; $("#an-quiz").hidden = false; $("#an-levha").classList.remove("bitti");
      notYaz("Her cevap rutinini biraz daha netleştirir."); soruCiz();
    }
  });
  soruCiz();

  // ---------- 02 RUTİN KURUCU ----------
  const SLOT = { sabah: ["temizle", "tonik", "serum", "nemlendir", "spf"], aksam: ["temizle", "tonik", "serum", "nemlendir", "yag"] };
  const rutin = { sabah: ["temiz", "esans", "cvit", null, null], aksam: ["temiz", "aha", "ret", "seramid", null] };
  let rtMod = gunduz() ? "sabah" : "aksam";
  const rtBolum = $("#rutin");
  const TEPSI_SIRA = ["temizle", "tonik", "serum", "nemlendir", "spf", "yag"];
  const tepsiUrun = [...URUN].sort((a, b) => TEPSI_SIRA.indexOf(a.tip) - TEPSI_SIRA.indexOf(b.tip));
  function slotCiz(yeni = -1) {
    $("#slotlar").innerHTML = `<i class="akis"></i>` + SLOT[rtMod].map((k, i) => {
      const id = rutin[rtMod][i], u = id && U(id);
      return `<div class="slot ${u ? "dolu" : ""} ${i === yeni ? "yeni" : ""}" data-i="${i}" data-k="${k}">
        <span class="sl-no dm">0${i + 1}</span>
        <div class="sl-yuva">${u ? `<img ${SS(u.img, "(max-width:1000px) 104px, 126px")} alt="${u.ad}" draggable="false" data-ss="${i}"><button class="sl-sil" data-sil="${i}" aria-label="${u.ad} ürününü çıkar">✕</button>` : `<span class="sl-bos">${IK.arti}</span>`}</div>
        <b>${ADIM[k]}</b><small>${u ? u.ad : "Ürünü buraya sürükle"}</small>${u ? `<span class="sl-fiyat">${tl(u.v[0][1])}</span>` : ""}
      </div>`;
    }).join("");
    tepsiCiz();
    dogrula();
  }
  function tepsiCiz() {
    const kul = new Set(rutin[rtMod].filter(Boolean));
    $("#tepsi").innerHTML = tepsiUrun.map((u) => `<button class="tp-urun ${kul.has(u.id) ? "var" : ""}" data-id="${u.id}"><img src="${fotoK(u.img)}" alt="" draggable="false"><span><small>${TIP_AD[u.tip]}</small><b>${u.ad}</b></span><em>${tl(u.v[0][1])}</em></button>`).join("");
  }
  function dogrula() {
    const m = rtMod, ids = rutin[m], sl = SLOT[m];
    const chip = [], durum = Array(5).fill("");
    const bul = (f) => ids.findIndex((id) => id && f(U(id)));
    const etk = (t) => bul((u) => u.etk.includes(t));
    ids.forEach((id, i) => {
      if (!id) return; const u = U(id);
      if (u.tip !== sl[i]) { chip.push(["uyari", `<b>${u.ad}</b> bir ${TIP_AD[u.tip].toLowerCase()}; <b>${ADIM[sl[i]]}</b> adımına ait değil.`]); durum[i] = "uyari"; }
    });
    const dolu = ids.map((id, i) => (id ? { i, s: SIRA[U(id).tip], u: U(id) } : null)).filter(Boolean);
    for (let j = 1; j < dolu.length; j++) if (dolu[j].s < dolu[j - 1].s) { chip.push(["uyari", `Sıra ters: <b>${dolu[j].u.ad}</b>, <b>${dolu[j - 1].u.ad}</b> ürününden önce gelmeli. Kural: en inceden en yoğuna.`]); durum[dolu[j].i] = "uyari"; break; }
    const ret = etk("retinol"), aha = etk("aha"), bha = etk("bha"), cv = etk("cvit"), spf = bul((u) => u.tip === "spf");
    if (m === "aksam" && ret >= 0 && (aha >= 0 || bha >= 0)) {
      const as = aha >= 0 ? aha : bha;
      chip.push(["cakisma", `Çakışma: <b>Retinol + ${aha >= 0 ? "AHA" : "BHA"}</b> aynı gece tahriş ve soyulma riski taşır. Asidi farklı gecelere al.`]);
      durum[ret] = durum[as] = "cakisma";
    }
    if (aha >= 0 && bha >= 0) { chip.push(["uyari", "İki asit birden (AHA + BHA) bariyeri yorabilir; gün aşırı kullan."]); durum[aha] = durum[aha] || "uyari"; durum[bha] = durum[bha] || "uyari"; }
    if (m === "sabah" && ret >= 0) { chip.push(["cakisma", "<b>Retinol</b> gün ışığında bozulur ve hassasiyeti artırır; akşam rutinine taşı."]); durum[ret] = "cakisma"; }
    const asitVar = [...rutin.sabah, ...rutin.aksam].some((id) => id && U(id).etk.some((t) => ["aha", "bha", "retinol"].includes(t)));
    if (m === "sabah" && spf < 0 && dolu.length) chip.push(["uyari", asitVar ? "Akşam asit veya retinol kullanıyorsun: <b>sabah SPF şart</b>." : "Sabah rutininin son adımı <b>SPF</b> olmalı."]);
    if (m === "aksam" && spf >= 0) { chip.push(["uyari", "Akşam <b>SPF</b>'e gerek yok; yerine gece yağı ya da nemlendirici kullan."]); durum[spf] = durum[spf] || "uyari"; }
    if (m === "aksam" && cv >= 0) chip.push(["bilgi", "C vitamini sabah daha etkili: gün boyu antioksidan kalkan sağlar."]);
    const kotu = chip.filter((c) => c[0] === "uyari" || c[0] === "cakisma").length;
    if (m === "sabah" && cv >= 0 && spf >= 0) chip.push(["iyi", "C vitamini + SPF: güçlü gündüz kalkanı."]);
    if (ret >= 0 && bul((u) => u.ic.seramid && !u.etk.includes("retinol")) >= 0) chip.push(["iyi", "Retinol + seramid: bariyer dostu ikili."]);
    if (!dolu.length) chip.splice(0, chip.length, ["bilgi", "Ürünleri raftan adımlara sürükle ya da dokun; sıra ve çakışmalar anında kontrol edilir."]);
    else if (!kotu) chip.unshift(["iyi", "Sıra doğru, çakışma yok."]);
    const sembol = { iyi: "✓", uyari: "!", cakisma: "×", bilgi: "i" };
    $("#uyarilar").innerHTML = chip.map(([t, msg], i) => `<span class="chip ${t}" style="--g:${i * 70}ms"><i>${sembol[t]}</i><span>${msg}</span></span>`).join("");
    $$(".slot", $("#slotlar")).forEach((s, i) => { s.classList.toggle("uyari", durum[i] === "uyari"); s.classList.toggle("cakisma", durum[i] === "cakisma"); });
    // özet
    const cak = chip.filter((c) => c[0] === "cakisma").length, uy = chip.filter((c) => c[0] === "uyari").length;
    const skor = dolu.length ? Math.max(5, Math.min(100, 100 - cak * 30 - uy * 12 - (5 - dolu.length) * 5)) : 0;
    const top = ids.filter(Boolean).reduce((t, id) => t + U(id).v[0][1], 0);
    const hepsi = [...new Set([...rutin.sabah, ...rutin.aksam].filter(Boolean))].reduce((t, id) => t + U(id).v[0][1], 0);
    const sn = ids.reduce((t, id, i) => t + (id ? SURE[sl[i]] : 0), 0);
    const renk = skor >= 80 ? "var(--adacayi-k)" : skor >= 55 ? "var(--amber)" : "var(--kirmizi)";
    const baslik = !dolu.length ? "Rutin boş" : cak ? "Çakışma var" : uy ? "Küçük düzeltmeler" : "Kusursuz sıra";
    $("#rt-ozet").innerHTML = `
      <div class="rt-skor"><div class="rt-halka"><svg viewBox="0 0 76 76"><circle class="z" cx="38" cy="38" r="32"/><circle class="d" cx="38" cy="38" r="32" style="stroke-dashoffset:${201 * (1 - skor / 100)};stroke:${renk}"/></svg><b>${skor}</b></div><div><span class="dm">Rutin skoru</span><h4>${baslik}</h4><p>${m === "sabah" ? "Sabah" : "Akşam"} rutini</p></div></div>
      <dl><div><dt>Adım</dt><dd>${dolu.length}/5</dd></div><div><dt>Süre</dt><dd>~${Math.max(1, Math.round(sn / 60))} dk</dd></div><div><dt>Bu rutin</dt><dd>${tl(top)}</dd></div><div><dt>Sabah + akşam</dt><dd>${tl(hepsi)}</dd></div></dl>
      <button class="btn amber tam" id="rt-sepet" ${dolu.length ? "" : "disabled"}>Rutini sepete ekle</button>
      <button class="link" id="rt-temizle">Bu rutini temizle</button>`;
  }
  function modDegis(m, zorla) {
    if (m === rtMod && !zorla) return;
    rtMod = m; rtBolum.dataset.mod = m;
    $$("#mod-anahtar button").forEach((b) => { b.classList.toggle("on", b.dataset.mod === m); b.setAttribute("aria-selected", b.dataset.mod === m); });
    $$("#rt-foto img").forEach((im, i) => im.classList.toggle("on", (i === 0) === (m === "sabah")));
    slotCiz();
  }
  $("#mod-anahtar").addEventListener("click", (e) => { const b = e.target.closest("button[data-mod]"); if (b) modDegis(b.dataset.mod); });
  function yerlestir(id, mod = rtMod, sessiz) {
    const u = U(id); let i = SLOT[mod].indexOf(u.tip);
    if (i < 0) i = 4;
    const arr = rutin[mod], once = arr.indexOf(id);
    if (once >= 0 && once !== i) arr[once] = null;
    const eski = arr[i]; arr[i] = id;
    if (mod !== rtMod) { rtMod = mod; modDegis(mod, true); }
    slotCiz(i);
    if (!sessiz) bildir(eski && eski !== id ? `${U(eski).ad} yerine ${u.ad} kondu` : `${u.ad} · ${ADIM[SLOT[mod][i]]} adımına eklendi`);
    return i;
  }
  function koy(id, hedef, kaynak) {
    const arr = rutin[rtMod];
    if (kaynak != null) { const t = arr[hedef]; arr[hedef] = id; arr[kaynak] = t; }
    else { const once = arr.indexOf(id); if (once >= 0 && once !== hedef) arr[once] = null; arr[hedef] = id; }
    slotCiz(hedef);
  }
  $("#slotlar").addEventListener("click", (e) => {
    const s = e.target.closest("[data-sil]"); if (!s) return;
    rutin[rtMod][+s.dataset.sil] = null; slotCiz();
  });
  $("#tepsi").addEventListener("click", (e) => { if (e.detail !== 0) return; const c = e.target.closest(".tp-urun"); if (c) yerlestir(c.dataset.id); });
  $("#rt-ozet").addEventListener("click", (e) => {
    if (e.target.closest("#rt-sepet")) {
      const ids = rutin[rtMod].filter(Boolean);
      ids.forEach((id, i) => setTimeout(() => urunuSepete(U(id), 0, $(`.slot img[alt="${U(id).ad}"]`)), i * 140));
      setTimeout(() => bildir(`${rtMod === "sabah" ? "Sabah" : "Akşam"} rutini sepette · ${ids.length} ürün`), ids.length * 140 + 300);
    }
    if (e.target.closest("#rt-temizle")) { rutin[rtMod] = Array(5).fill(null); slotCiz(); }
  });
  // sürükle bırak (pointer tabanlı, dokunmatikte de çalışır)
  let sr = null;
  function srBasla(e, id, kaynak, el) { if (e.button > 0) return; sr = { id, kaynak, el, x0: e.clientX, y0: e.clientY, pid: e.pointerId, basladi: false, hedef: null, g: null }; }
  $("#tepsi").addEventListener("pointerdown", (e) => { const c = e.target.closest(".tp-urun"); if (c) srBasla(e, c.dataset.id, null, c); });
  $("#slotlar").addEventListener("pointerdown", (e) => { const im = e.target.closest("[data-ss]"); if (im) srBasla(e, rutin[rtMod][+im.dataset.ss], +im.dataset.ss, im); });
  function srTemizle() { document.body.classList.remove("suruk"); $$(".slot").forEach((x) => x.classList.remove("ustte", "oneri")); }
  addEventListener("pointermove", (e) => {
    if (!sr || e.pointerId !== sr.pid) return;
    const dx = e.clientX - sr.x0, dy = e.clientY - sr.y0;
    if (!sr.basladi) {
      if (Math.hypot(dx, dy) < 7) return;
      sr.basladi = true;
      const u = U(sr.id), g = document.createElement("div");
      g.className = "hayalet"; g.innerHTML = `<img src="${fotoK(u.img)}" alt=""><span>${u.ad}</span>`;
      document.body.appendChild(g); sr.g = g;
      document.body.classList.add("suruk");
      $$(".slot").forEach((s) => s.classList.toggle("oneri", s.dataset.k === u.tip));
    }
    e.preventDefault();
    sr.g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    const alt = document.elementFromPoint(e.clientX, e.clientY)?.closest(".slot");
    $$(".slot").forEach((s) => s.classList.toggle("ustte", s === alt));
    sr.hedef = alt ? +alt.dataset.i : null;
    if (e.clientY < 70) scrollBy(0, -12); else if (e.clientY > innerHeight - 60) scrollBy(0, 12);
  }, { passive: false });
  addEventListener("pointerup", (e) => {
    if (!sr || e.pointerId !== sr.pid) return;
    const s = sr; sr = null;
    if (!s.basladi) { if (s.kaynak == null) yerlestir(s.id); else penAc(s.id); return; }
    srTemizle();
    if (s.hedef != null) { s.g.remove(); koy(s.id, s.hedef, s.kaynak); return; }
    if (s.kaynak != null) { rutin[rtMod][s.kaynak] = null; s.g.remove(); slotCiz(); bildir("Ürün rutinden çıkarıldı"); return; }
    const r = s.el.getBoundingClientRect();
    s.g.classList.add("don"); s.g.style.transform = `translate(${r.left + 28}px,${r.top + 28}px)`;
    setTimeout(() => s.g.remove(), 460);
  });
  addEventListener("pointercancel", (e) => { if (!sr || e.pointerId !== sr.pid) return; if (sr.g) sr.g.remove(); sr = null; srTemizle(); });
  rtBolum.dataset.mod = rtMod;
  modDegis(rtMod, true);

  // ---------- 03 İÇERİK GEZGİNİ ----------
  const havuz = $("#havuz");
  havuz.innerHTML = `<span class="dm havuz-ipucu">Üzerine gel · dokun · seç</span>` + ICERIK.map((c, i) => `<button class="balon" data-i="${i}" style="--r1:${c.r[0]};--r2:${c.r[1]};--r3:${c.r[2]}" aria-label="${c.ad}, ${c.oran}"><span class="b-ic"><b>${c.ad}</b><small class="dm">${c.oran}</small></span></button>`).join("");
  const EV = [[0.3, 0.3], [0.68, 0.24], [0.78, 0.66], [0.44, 0.68], [0.16, 0.72], [0.55, 0.46]];
  const OLC = [1, 0.92, 0.86, 0.95, 0.84, 0.8];
  const BAL = $$(".balon", havuz).map((el, i) => ({ el, i, x: 0, y: 0, vx: 0, vy: 0, r: 0, r0: 0, hx: 0, hy: 0, hov: false }));
  let HW = 0, HH = 0, pX = -999, pY = -999, secIc = 0, onizleme = null, havuzGorunur = false, havuzRaf = null;
  function havuzOlc() {
    HW = havuz.clientWidth; HH = havuz.clientHeight;
    const s = Math.min(HW, HH * 1.25);
    BAL.forEach((b, i) => {
      b.r0 = Math.max(46, s * 0.15 * OLC[i]);
      b.hx = EV[i][0] * HW; b.hy = EV[i][1] * HH;
      if (!b.x) { b.x = b.hx + (Math.random() - 0.5) * 60; b.y = b.hy + (Math.random() - 0.5) * 60; b.r = b.r0 * 0.3; }
      b.el.style.width = b.el.style.height = b.r0 * 2 + "px";
      b.el.style.setProperty("--fs", Math.max(14, Math.min(26, b.r0 * 0.22)) + "px");
    });
    if (azHareket) BAL.forEach((b) => { b.x = b.hx; b.y = b.hy; b.r = b.r0; ciz(b); });
  }
  const ciz = (b) => (b.el.style.transform = `translate3d(${(b.x - b.r0).toFixed(1)}px,${(b.y - b.r0).toFixed(1)}px,0) scale(${(b.r / b.r0).toFixed(3)})`);
  function havuzAdim(t) {
    for (const b of BAL) {
      const hR = b.r0 * (b.hov ? 1.16 : 1) * (b.i === secIc ? 1.08 : 1);
      b.r += (hR - b.r) * 0.1;
      let fx = (b.hx - b.x) * 0.0018, fy = (b.hy - b.y) * 0.0018;
      fx += Math.sin(t * 0.00035 + b.i * 1.9) * 0.04; fy += Math.cos(t * 0.0003 + b.i * 2.3) * 0.04;
      const dx = b.x - pX, dy = b.y - pY, d = Math.hypot(dx, dy), et = b.r + 80;
      if (!b.hov && d < et && d > 0.1) { const k = (1 - d / et) * 1.1; fx += (dx / d) * k; fy += (dy / d) * k; }
      b.vx += fx; b.vy += fy;
    }
    for (let i = 0; i < BAL.length; i++) for (let j = i + 1; j < BAL.length; j++) {
      const a = BAL[i], c = BAL[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 0.1, min = a.r + c.r + 10;
      if (d < min) { const o = (min - d) * 0.5, nx = dx / d, ny = dy / d, wa = a.hov ? 0.15 : 0.5, wc = c.hov ? 0.15 : 0.5; a.x -= nx * o * wa; a.y -= ny * o * wa; c.x += nx * o * wc; c.y += ny * o * wc; a.vx -= nx * 0.08; a.vy -= ny * 0.08; c.vx += nx * 0.08; c.vy += ny * 0.08; }
    }
    for (const b of BAL) {
      b.vx *= 0.9; b.vy *= 0.9; b.x += b.vx; b.y += b.vy;
      const m = b.r + 6;
      if (b.x < m) { b.x = m; b.vx = Math.abs(b.vx) * 0.4; } if (b.x > HW - m) { b.x = HW - m; b.vx = -Math.abs(b.vx) * 0.4; }
      if (b.y < m) { b.y = m; b.vy = Math.abs(b.vy) * 0.4; } if (b.y > HH - m) { b.y = HH - m; b.vy = -Math.abs(b.vy) * 0.4; }
      ciz(b);
    }
  }
  function havuzDongu(t) { havuzRaf = null; if (!havuzGorunur || azHareket) return; havuzAdim(t); havuzRaf = requestAnimationFrame(havuzDongu); }
  new IntersectionObserver((es) => es.forEach((e) => { havuzGorunur = e.isIntersecting; if (havuzGorunur && !havuzRaf && !azHareket) havuzRaf = requestAnimationFrame(havuzDongu); }), { rootMargin: "100px" }).observe(havuz);
  havuz.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = havuz.getBoundingClientRect(); pX = e.clientX - r.left; pY = e.clientY - r.top; });
  havuz.addEventListener("pointerleave", () => { pX = pY = -999; if (onizleme != null) { onizleme = null; icPanel(secIc); } });
  BAL.forEach((b) => {
    b.el.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse") return; b.hov = true; if (b.i !== secIc && onizleme !== b.i) { onizleme = b.i; icPanel(b.i); } });
    b.el.addEventListener("pointerleave", () => (b.hov = false));
  });
  havuz.addEventListener("click", (e) => {
    const el = e.target.closest(".balon"); if (!el) return;
    const b = BAL[+el.dataset.i]; secIc = b.i; onizleme = null;
    BAL.forEach((x) => x.el.classList.toggle("secili", x.i === secIc));
    b.vx += (Math.random() - 0.5) * 3; b.vy -= 2;
    icPanel(secIc);
    if (mobil()) setTimeout(() => $("#ic-panel").scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
  });
  function icPanel(i) {
    const c = ICERIK[i], ur = URUN.filter((u) => u.ic[c.id]);
    const max = c.aralik[1] * 1.3, o = sayi(c.oran);
    const yuzde = (v) => Math.min(100, (v / max) * 100);
    const ar = (v) => String(v).replace(".", ",");
    $("#ic-panel").innerHTML = `
      <span class="dm">${c.alt} · ${c.zaman}</span>
      <h3>${c.ad}</h3>
      <p>${c.ne}</p>
      <div class="oran"><div class="oran-ust"><span class="dm">Lumen formülünde</span><b>${c.oran}</b></div><div class="oran-cubuk"><i class="aralik" style="left:${yuzde(c.aralik[0])}%;width:${yuzde(c.aralik[1]) - yuzde(c.aralik[0])}%"></i><i class="ok-o" style="left:${yuzde(o)}%"></i></div><small>Etkili aralık %${ar(c.aralik[0])}–${ar(c.aralik[1])} · en yüksek konsantrasyon ürün bazında gösterilir</small></div>
      <div class="ic-etiket">${c.uygun.map((x) => `<span>${x}</span>`).join("")}</div>
      <dl class="ic-dl"><dt>İyi eşleşir</dt><dd>${c.iyi}</dd><dt>Dikkat</dt><dd>${c.dikkat}</dd></dl>
      <div class="ic-urunler">${ur.map((u) => `<button class="ic-urun" data-u="${u.id}"><img ${SS(u.img, "112px")} alt="" loading="lazy" decoding="async"><b>${u.ad}</b><small>${c.ad} ${u.ic[c.id]}</small></button>`).join("")}</div>
      <button class="btn amber" data-ic="${c.id}">Bu içerikle ${ur.length} ürünü göster →</button>`;
  }
  $("#ic-panel").addEventListener("click", (e) => {
    const u = e.target.closest("[data-u]"); if (u) { penAc(u.dataset.u); return; }
    const f = e.target.closest("[data-ic]"); if (f) filtreUygula({ ic: f.dataset.ic });
  });
  function icerikSec(id) { const i = ICERIK.findIndex((c) => c.id === id); if (i < 0) return; secIc = i; onizleme = null; BAL.forEach((x) => x.el.classList.toggle("secili", x.i === i)); icPanel(i); }
  addEventListener("resize", () => { havuzOlc(); });
  havuzOlc(); icerikSec("niasinamid");
  BAL.forEach(ciz);

  // ---------- 04 DOKU ----------
  const kr = $("#karsilastir");
  let dkP = 50, dkSur = false;
  const dkAyarla = (p) => { dkP = Math.max(0, Math.min(100, p)); kr.style.setProperty("--p", dkP + "%"); kr.setAttribute("aria-valuenow", Math.round(dkP)); $(".dk-et.sol", kr).style.opacity = dkP < 22 ? 0 : 1; $(".dk-et.sag", kr).style.opacity = dkP > 78 ? 0 : 1; };
  const dkKonum = (e) => { const r = kr.getBoundingClientRect(); dkAyarla(((e.clientX - r.left) / r.width) * 100); };
  let dkX0 = 0, dkY0 = 0, dkKarar = false;
  kr.addEventListener("pointerdown", (e) => { dkSur = true; dkKarar = e.pointerType === "mouse"; dkX0 = e.clientX; dkY0 = e.clientY; if (dkKarar) { kr.setPointerCapture(e.pointerId); dkKonum(e); } intro = false; });
  kr.addEventListener("pointermove", (e) => {
    if (!dkSur) return;
    if (!dkKarar) { if (Math.abs(e.clientX - dkX0) > 6) { dkKarar = true; kr.setPointerCapture(e.pointerId); } else return; }
    dkKonum(e);
  });
  const dkBirak = () => (dkSur = false);
  kr.addEventListener("pointerup", (e) => { if (dkSur && !dkKarar && e.pointerType !== "mouse") dkKonum(e); dkBirak(); });
  kr.addEventListener("pointercancel", dkBirak);
  kr.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 }[e.key];
    if (k) { e.preventDefault(); dkAyarla(dkP + k); }
    if (e.key === "Home") { e.preventDefault(); dkAyarla(0); }
    if (e.key === "End") { e.preventDefault(); dkAyarla(100); }
  });
  let intro = true;
  new IntersectionObserver((es, o) => es.forEach((e) => {
    // 0.5 eşiği, alan ekrandan çok uzunsa (yatay telefon) hiç tutmuyordu; o zaman alan ekranın yarısını kaplayınca başlar
    if (!e.isIntersecting || (e.intersectionRatio < 0.499 && !(e.boundingClientRect.height * 0.5 > innerHeight && e.intersectionRect.height >= innerHeight * 0.5))) return; o.disconnect(); if (azHareket) return;
    const kare = [[0, 50], [700, 24], [1500, 76], [2200, 50]], t0 = performance.now();
    const an = (t) => {
      if (!intro) return;
      const g = t - t0; let k = kare.findIndex((x) => x[0] > g); if (k < 0) { dkAyarla(50); return; }
      const [ta, pa] = kare[k - 1], [tb, pb] = kare[k], q = (g - ta) / (tb - ta), ez = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      dkAyarla(pa + (pb - pa) * ez); requestAnimationFrame(an);
    };
    setTimeout(() => requestAnimationFrame(an), 300);
  }), { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5] }).observe(kr);
  dkAyarla(50);
  // doku blobları
  const DOKU = [
    { k: "jel", no: "01", d: "Su bazlı ve serin. Saniyeler içinde emilir, iz bırakmaz.", kim: "Yağlı · karma", olc: [5, 2, 2], g: ["#F2F8F3", "#B9D3C2", "#7FA58C"], amp: 9, hiz: 1.3, damla: 0 },
    { k: "krem", no: "02", d: "Kadifemsi ve yastık gibi. Bariyeri örter, nemi kilitler.", kim: "Kuru · hassas", olc: [3, 4, 3], g: ["#FFFFFF", "#F1E8DC", "#D5C3AC"], amp: 5, hiz: 0.6, damla: 0 },
    { k: "yag", no: "03", d: "İpeksi ve parlak. Son adımda nemi mühürler, ışıltı verir.", kim: "Kuru · olgun", olc: [3, 3, 5], g: ["#FCE3B6", "#E7A453", "#A85B16"], amp: 7, hiz: 0.9, damla: 1 },
  ];
  const OLC_AD = ["Emilim", "Yoğunluk", "Parlaklık"];
  $("#dokular").innerHTML = DOKU.map((d) => {
    const n = URUN.filter((u) => u.doku === d.k).length;
    return `<button class="dk-kart" data-doku="${d.k}">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="dg-${d.k}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${d.g[0]}"/><stop offset=".55" stop-color="${d.g[1]}"/><stop offset="1" stop-color="${d.g[2]}"/></radialGradient>
          <filter id="dgl-${d.k}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
        </defs>
        <ellipse cx="100" cy="182" rx="56" ry="8" fill="rgba(90,55,20,.13)" filter="url(#dgl-${d.k})"/>
        <path class="blob" fill="url(#dg-${d.k})" opacity="${d.k === "jel" ? 0.88 : 1}"/>
        ${d.k === "jel" ? `<circle cx="88" cy="118" r="5" fill="#fff" opacity=".7"><animate attributeName="cy" values="130;80;130" dur="5s" repeatCount="indefinite"/></circle><circle cx="118" cy="128" r="3" fill="#fff" opacity=".6"><animate attributeName="cy" values="135;92;135" dur="4s" repeatCount="indefinite"/></circle>` : ""}
        ${d.k === "krem" ? `<path d="M84 96c8-12 26-12 30 0s-10 18-18 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>` : ""}
        <ellipse class="parlak" cx="78" cy="${d.damla ? 92 : 76}" rx="${d.damla ? 9 : 16}" ry="${d.damla ? 16 : 9}" fill="#fff" opacity="${d.k === "krem" ? 0.6 : 0.75}" transform="rotate(-30 78 76)"/>
      </svg>
      <div><span class="dm">${d.kim} cilt</span><h3>${DOKU_AD[d.k]}</h3><p>${d.d}</p>
        <div class="olcek">${d.olc.map((v, j) => `<span>${OLC_AD[j]}</span><span>${[1, 2, 3, 4, 5].map((x) => `<i class="${x <= v ? "on" : ""}"></i>`).join("")}</span>`).join("")}</div>
        <span class="dk-git">${DOKU_AD[d.k]} dokulu ${n} ürün →</span></div>
    </button>`;
  }).join("");
  const blobYol = (R, t, o, amp) => {
    const N = 9, p = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 - Math.PI / 2;
      let r = R + amp * Math.sin(t * o.hiz * 0.0012 + i * 1.7) + amp * 0.6 * Math.sin(t * o.hiz * 0.0021 + i * 2.9);
      if (o.damla) r *= 1 + 0.42 * Math.pow(Math.max(0, -Math.sin(a)), 5);
      if (o.k === "krem") r *= 1 - 0.1 * Math.pow(Math.max(0, Math.sin(a)), 2);
      p.push([100 + Math.cos(a) * r, (o.damla ? 112 : 104) + Math.sin(a) * r]);
    }
    let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
    for (let i = 0; i < N; i++) {
      const p0 = p[(i - 1 + N) % N], p1 = p[i], p2 = p[(i + 1) % N], p3 = p[(i + 2) % N];
      d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  };
  const blobs = $$(".dk-kart").map((el, i) => ({ el, o: DOKU[i], yol: $(".blob", el), a: DOKU[i].amp, hov: false, t: i * 2600, h: 1 }));
  blobs.forEach((b) => { b.el.addEventListener("pointerenter", () => (b.hov = true)); b.el.addEventListener("pointerleave", () => (b.hov = false)); });
  let blobGor = false, blobRaf = null, blobSon = 0;
  const blobAdim = (t) => {
    const dt = blobSon ? Math.min(50, t - blobSon) : 16; blobSon = t;
    blobs.forEach((b) => {
      b.a += ((b.hov ? b.o.amp * 2 : b.o.amp) - b.a) * 0.06;
      b.h += ((b.hov ? 1.9 : 1) - b.h) * 0.06;
      b.t += dt * b.h;
      b.yol.setAttribute("d", blobYol(64, b.t, b.o, b.a));
    });
  };
  const blobDongu = (t) => { blobRaf = null; if (!blobGor) { blobSon = 0; return; } blobAdim(t); blobRaf = requestAnimationFrame(blobDongu); };
  blobAdim(0); blobSon = 0;
  if (!azHareket) new IntersectionObserver((es) => es.forEach((e) => { blobGor = e.isIntersecting; if (blobGor && !blobRaf) blobRaf = requestAnimationFrame(blobDongu); })).observe($("#dokular"));
  $("#dokular").addEventListener("click", (e) => { const k = e.target.closest("[data-doku]"); if (k) filtreUygula({ doku: k.dataset.doku }); });

  // ---------- 05 ÜRÜNLER ----------
  const KATEGORI = [["hepsi", "Tümü"], ["temizle", "Temizleyici"], ["tonik", "Tonik"], ["serum", "Serum"], ["nemlendir", "Nemlendirici"], ["spf", "SPF"], ["yag", "Yüz yağı"]];
  const filtre = { tip: "hepsi", ic: null, doku: null };
  const secBoy = {};
  $("#filtre").innerHTML = KATEGORI.map(([k, a]) => `<button data-tip="${k}" class="${k === "hepsi" ? "on" : ""}">${a}<sup>${k === "hepsi" ? URUN.length : URUN.filter((u) => u.tip === k).length}</sup></button>`).join("");
  function izgaraCiz() {
    const liste = URUN.filter((u) => (filtre.tip === "hepsi" || u.tip === filtre.tip) && (!filtre.ic || u.ic[filtre.ic]) && (!filtre.doku || u.doku === filtre.doku));
    $$("#filtre button").forEach((b) => b.classList.toggle("on", b.dataset.tip === filtre.tip));
    const ek = filtre.ic ? `${IC_AD[filtre.ic]} içerenler` : filtre.doku ? `${DOKU_AD[filtre.doku]} dokulular` : "";
    $("#aktif-filtre").innerHTML = ek ? `<button data-temizle>${ek} · ${liste.length} ürün <i>✕</i></button>` : "";
    $("#izgara").innerHTML = liste.length ? liste.map((u, i) => {
      const vi = secBoy[u.id] || 0;
      return `<article class="uk" data-id="${u.id}" style="--g:${i * 45}ms">
        <div class="uk-gorsel"><img ${SS(u.img, KART_S)} alt="${u.ad}" loading="lazy" decoding="async">${u.rz ? `<span class="rz">${u.rz}</span>` : ""}<span class="uk-doku dm" style="--dr:${DOKU_RENK[u.doku]}">${DOKU_AD[u.doku]}</span></div>
        <div class="uk-bilgi"><span class="dm">${TIP_AD[u.tip]}</span><h3>${u.ad}</h3><p>${u.aktif}</p>
          <div class="uk-alt"><div class="boylar">${u.v.map(([m], j) => `<button data-boy="${j}" class="${j === vi ? "on" : ""}">${m}</button>`).join("")}</div><span class="uk-fiyat">${tl(u.v[vi][1])}</span><button class="uk-ekle" aria-label="${u.ad} sepete ekle">+</button></div>
        </div></article>`;
    }).join("") + (filtre.tip === "hepsi" && !ek ? `<article class="uk-promo" style="--g:${liste.length * 45}ms"><img ${SS("m14", "(max-width:820px) 48vw, 960px")} alt="Işıltılı cilt" loading="lazy" decoding="async"><div class="pr-cam cam-yuzey"><span class="dm">Kararsız mısın?</span><h3>Rutinini <em>iki dakikada</em> bul.</h3><p>Dört soruluk cilt analizi sabah ve akşam adımlarını senin için seçer; rutinin tamamı %15 indirimli.</p><span class="btn amber">Cilt analizine başla →</span></div></article>` : "")
      : `<div class="bos">Bu filtreyle ürün bulunamadı. <button data-temizle>Filtreyi temizle</button></div>`;
  }
  function filtreUygula(f) {
    filtre.tip = f.tip || "hepsi"; filtre.ic = f.ic || null; filtre.doku = f.doku || null;
    izgaraCiz();
    $("#urunler").scrollIntoView({ behavior: "smooth" });
  }
  $("#filtre").addEventListener("click", (e) => { const b = e.target.closest("[data-tip]"); if (!b) return; filtre.tip = b.dataset.tip; izgaraCiz(); });
  $("#aktif-filtre").addEventListener("click", (e) => { if (e.target.closest("[data-temizle]")) { filtre.ic = filtre.doku = null; izgaraCiz(); } });
  $("#izgara").addEventListener("click", (e) => {
    if (e.target.closest("[data-temizle]")) { filtre.tip = "hepsi"; filtre.ic = filtre.doku = null; izgaraCiz(); return; }
    if (e.target.closest(".uk-promo")) { $("#analiz").scrollIntoView({ behavior: "smooth" }); return; }
    const kart = e.target.closest(".uk"); if (!kart) return;
    const u = U(kart.dataset.id);
    const bb = e.target.closest("[data-boy]");
    if (bb) { const vi = +bb.dataset.boy; secBoy[u.id] = vi; $$(".boylar button", kart).forEach((x) => x.classList.toggle("on", x === bb)); $(".uk-fiyat", kart).textContent = tl(u.v[vi][1]); return; }
    const ek = e.target.closest(".uk-ekle");
    if (ek) {
      const vi = secBoy[u.id] || 0; urunuSepete(u, vi, $(".uk-gorsel img", kart)); bildir(`${u.ad} · ${u.v[vi][0]} sepette`);
      ek.textContent = "✓"; ek.classList.add("tamam"); setTimeout(() => { ek.textContent = "+"; ek.classList.remove("tamam"); }, 1400);
      return;
    }
    penAc(u.id);
  });
  izgaraCiz();

  // ---------- ÜRÜN PENCERESİ ----------
  let penU = null, penV = 0;
  const rutinModu = (u) => (u.etk.some((t) => ["retinol", "aha", "bha"].includes(t)) || u.tip === "yag" ? "aksam" : u.tip === "spf" || u.etk.includes("cvit") ? "sabah" : rtMod);
  function penAc(id) { penU = U(id); if (!penU) return; penV = secBoy[id] || 0; penCiz(); document.body.classList.add("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "false"); }
  function penKapat() { document.body.classList.remove("pen-acik"); $("#urun-pen").setAttribute("aria-hidden", "true"); }
  function penCiz() {
    const u = penU, [ml, f] = u.v[penV], mod = rutinModu(u);
    const icler = Object.entries(u.ic).map(([k, o]) => `<button data-ic="${k}"><b>${o}</b>${IC_AD[k]}</button>`).join("") + (u.etk.includes("aha") ? `<span><b>%7</b>Glikolik asit (AHA)</span>` : "");
    $("#urun-pen").innerHTML = `<div class="up-gorsel"><img src="${foto(u.img)}" alt="${u.ad}"></div>
      <div class="up-bilgi"><button class="kapat" data-kapat aria-label="Kapat">✕</button>
        <span class="dm">Lumen · ${TIP_AD[u.tip]} · ${DOKU_AD[u.doku]} doku</span>
        <h3>${u.ad}</h3>
        <span class="yildiz"><b>★ 4,${7 + (f % 3)}</b> · ${120 + (f % 260)} değerlendirme</span>
        <p class="up-fayda">${u.fayda}. ${u.kim}</p>
        ${icler ? `<div class="up-ic">${icler}</div>` : ""}
        <span class="dm">Boyut</span>
        <div class="up-boy">${u.v.map(([m, p], j) => `<button data-v="${j}" class="${j === penV ? "on" : ""}"><b>${m}</b><small>${tl(p)} · ml başına ${(p / parseInt(m)).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} TL</small></button>`).join("")}</div>
        <div class="up-btn"><button class="btn amber" data-pekle>Sepete ekle · ${tl(f)}</button><button class="btn cizgi" data-rutin>+ Rutine ekle</button></div>
        <p class="up-rnot">Rutine eklersen ${mod === "sabah" ? "sabah" : "akşam"} rutininde <b>${ADIM[SLOT[mod].includes(u.tip) ? u.tip : SLOT[mod][4]]}</b> adımına yerleşir.</p>
        <details open><summary>İçerik listesi (INCI)</summary><p>${u.inci}</p></details>
        <details><summary>Kullanım</summary><p>${u.kul}</p></details>
        <details><summary>Kargo ve iade</summary><p>15:00'e kadar verilen siparişler aynı gün kargoda. Açılmış üründe bile 30 gün memnuniyet garantisi.</p></details>
      </div>`;
  }
  $("#urun-pen").addEventListener("click", (e) => {
    if (e.target.closest("[data-kapat]")) return penKapat();
    const v = e.target.closest("[data-v]"); if (v) { penV = +v.dataset.v; secBoy[penU.id] = penV; penCiz(); izgaraCiz(); return; }
    const ic = e.target.closest("[data-ic]"); if (ic) { penKapat(); icerikSec(ic.dataset.ic); $("#icerik").scrollIntoView({ behavior: "smooth" }); return; }
    if (e.target.closest("[data-pekle]")) { urunuSepete(penU, penV, $(".up-gorsel img")); setTimeout(() => { penKapat(); sepetAc(); }, 520); return; }
    if (e.target.closest("[data-rutin]")) { const u = penU; penKapat(); yerlestir(u.id, rutinModu(u)); setTimeout(() => $("#rutin").scrollIntoView({ behavior: "smooth" }), 250); }
  });
  $("#urun-pen").addEventListener("mousemove", (e) => {
    const g = e.target.closest(".up-gorsel"); if (!g) return;
    const r = g.getBoundingClientRect(), im = $("img", g);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    im.style.transform = "scale(1.7)";
  });
  $("#urun-pen").addEventListener("mouseout", (e) => { const g = e.target.closest(".up-gorsel"); if (g && !g.contains(e.relatedTarget)) $("img", g).style.transform = ""; });

  // ---------- 06 CİLT GÜNLÜĞÜ ----------
  $("#gunluk-serit").innerHTML = GUNLUK.map((g) => `<article class="gn-kart"><img ${SS(g.img, "(max-width:400px) 80vw, 320px")} alt="${g.ad}" loading="lazy" decoding="async"><div class="gn-cam cam-yuzey"><p>“${g.s}”</p><footer><span><b>${g.ad}</b>${g.tip}</span><button data-u="${g.u}">${U(g.u).ad}</button></footer></div></article>`).join("");
  $("#gunluk-serit").addEventListener("click", (e) => { const b = e.target.closest("[data-u]"); if (b) penAc(b.dataset.u); });
  const gnKay = (y) => { const s = $("#gunluk-serit"), k = $(".gn-kart", s); s.scrollBy({ left: y * (k.offsetWidth + 16), behavior: "smooth" }); };
  $("#gn-geri").onclick = () => gnKay(-1); $("#gn-ileri").onclick = () => gnKay(1);

  // ---------- KLAVYE ----------
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (sr) { if (sr.g) sr.g.remove(); sr = null; srTemizle(); return; }
    if (document.body.classList.contains("pen-acik")) return penKapat();
    if (document.body.classList.contains("sepet-acik")) return sepetKapat();
  });
})();
