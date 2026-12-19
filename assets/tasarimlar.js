// Tasarım vitrini verisi. hazir: true olanların canlı demosu var; diğerleri "Yakında" görünür.
window.SEKTORLER = [
  { id: "giyim", ad: "Giyim", alt: ["Kadın giyim", "Erkek giyim", "Çocuk giyim", "Çanta & aksesuar", "Ayakkabı"] },
  { id: "kozmetik", ad: "Kozmetik", alt: ["Makyaj", "Cilt bakımı", "Parfüm"] },
  { id: "ev", ad: "Ev & Yaşam", alt: ["Ev tekstili", "Dekorasyon", "Mutfak"] },
  { id: "taki", ad: "Takı & Saat", alt: ["Takı", "Saat"] },
  { id: "gida", ad: "Gıda", alt: ["Kahve & çay", "Şarküteri", "Tatlı"] },
  { id: "diger", ad: "Diğer", alt: ["Pet shop", "Elektronik", "Spor & outdoor"] },
];

window.TASARIMLAR = [
  {
    slug: "kadin-giyim",
    ad: "Atelier",
    sektor: "giyim",
    alt: "Kadın giyim",
    ozet: "Podyumda kombinler arasında gez, görünüme dokun, parçaları tek tıkla %10 indirimle al. Beden kabini, hikâyeden alışveriş ve kazı kazan dahil.",
    ozellikler: ["Podyum: kaydırmalı lookbook ve görünüm üzerinde ürün noktaları", "Kombini tek tıkla sepete ekleme", "Beden kabini: boy-kilo ile beden önerisi", "Instagram tarzı alışveriş hikâyeleri", "Kazı kazan ile ilk sipariş indirimi"],
    kapak: "tasarimlar/kadin-giyim/kapak.jpg",
    renk: "linear-gradient(135deg,#efe7dc,#d9cbb8)",
    one_cikan: true,
    hazir: true,
  },
  { slug: "erkek-giyim", ad: "Ridge", sektor: "giyim", alt: "Erkek giyim", ozet: "Koyu, net ve teknik. Kumaş ve kalıp detayını öne çıkaran ürün sayfası.", renk: "linear-gradient(135deg,#2a2f36,#14171c)", hazir: false },
  { slug: "cocuk-giyim", ad: "Pıtır", sektor: "giyim", alt: "Çocuk giyim", ozet: "Renkli, oyunlu ve güven veren. Yaşa göre beden rehberi.", renk: "linear-gradient(135deg,#ffe3a3,#ffb4a8)", hazir: false },
  { slug: "canta", ad: "Carry", sektor: "giyim", alt: "Çanta & aksesuar", ozet: "Ürünü 360 derece döndürerek gösteren vitrin.", renk: "linear-gradient(135deg,#e9d9c9,#b89478)", hazir: false },
  { slug: "kozmetik", ad: "Lumen", sektor: "kozmetik", alt: "Cilt bakımı", ozet: "Temiz ve ferah. İçerik ve rutin önerisiyle satan ürün kartı.", renk: "linear-gradient(135deg,#f6eef0,#e4c9d0)", hazir: false },
  { slug: "makyaj", ad: "Shade", sektor: "kozmetik", alt: "Makyaj", ozet: "Ten tonuna göre renk seçici ve öncesi/sonrası görünümü.", renk: "linear-gradient(135deg,#3a1f2b,#a3475e)", hazir: false },
  { slug: "ev-tekstili", ad: "Nest", sektor: "ev", alt: "Ev tekstili", ozet: "Odada nasıl duracağını gösteren oda görünümü.", renk: "linear-gradient(135deg,#e6e2d6,#b9b29b)", hazir: false },
  { slug: "taki", ad: "Karat", sektor: "taki", alt: "Takı", ozet: "Yakın çekim, parıltı ve hediye paketi seçimi.", renk: "linear-gradient(135deg,#1c1a17,#5c4a2e)", hazir: false },
  { slug: "kahve", ad: "Kavrum", sektor: "gida", alt: "Kahve & çay", ozet: "Tat profili, öğütme seçimi ve abonelik.", renk: "linear-gradient(135deg,#3b2a20,#8a5a3c)", hazir: false },
];
