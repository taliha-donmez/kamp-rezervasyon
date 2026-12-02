export type KampKategori = "cadir" | "karavan" | "tahta-cadir";

export type KampAlani = {
  id: number;
  ad: string;
  tur: string;
  kategori: KampKategori;
  kapasite: string;
  maxKisi: number;
  gecelikFiyatSayi: number;
  gecelikFiyat: string;
  kisaAciklama: string;
  ozellikler: string[];
  gorsel: string;
  rozet?: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: string;
};

export const KAMP_ALANLARI: KampAlani[] = [
  {
    id: 1,
    ad: "Çadır Alanı",
    tur: "Çadır",
    kategori: "cadir",
    kapasite: "4 Kişiye Kadar",
    maxKisi: 4,
    gecelikFiyatSayi: 865,
    gecelikFiyat: "865 ₺",
    kisaAciklama:
      "Kızılçam ağaçlarının gölgesinde, koya birkaç adım mesafede kendi çadırınız için ayrılmış ferah kamp parselleri.",
    ozellikler: [
      "Elektrik & Su Ücretsiz",
      "Denize 20–80m Mesafe",
      "Standart veya Büyük Çadır",
      "Ekipman Kiralama İmkanı",
    ],
    gorsel: "/images/cadir-alani.jpg",
    rozet: "En Popüler",
  },
  {
    id: 2,
    ad: "Karavan Alanı",
    tur: "Karavan",
    kategori: "karavan",
    kapasite: "4 Kişiye Kadar",
    maxKisi: 4,
    gecelikFiyatSayi: 1195,
    gecelikFiyat: "1.195 ₺",
    kisaAciklama:
      "Çekme karavan ve motokaravanlar için düz zeminli, manzaralı, elektrik ve temiz su bağlantılı özel park parselleri.",
    ozellikler: [
      "Elektrik & Su Bağlantısı",
      "Geniş & Düz Zemin",
      "Deniz Manzaralı Teras",
      "Masa & Buzdolabı Opsiyonu",
    ],
    gorsel: "/images/cam-orman-deniz.jpg",
    rozet: "Karavan Dostu",
  },
  {
    id: 3,
    ad: "Tahta Çadır",
    tur: "Hazır Çadır",
    kategori: "tahta-cadir",
    kapasite: "4 Kişiye Kadar",
    maxKisi: 4,
    gecelikFiyatSayi: 2500,
    gecelikFiyat: "2.500 ₺",
    kisaAciklama:
      "Çadır kurma zahmeti olmadan doğrudan konaklayabileceğiniz; yatak, yastık, dolap ve piknik masası dahil hazır çadırlar.",
    ozellikler: [
      "Yatak & Yastık Dahil",
      "Dolap & Piknik Masası",
      "Kızılçam Altında Hazır Kurulum",
      "Elektrik & Su Ücretsiz",
    ],
    gorsel: "/images/tahta-cadir.jpg",
    rozet: "Her Şey Hazır",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/hero-koy.jpg",
    alt: "Dikilitaş Kamp Alanı koy ve kızılçam manzarası",
    caption: "Kızılçam ağaçlarının gölgesinden Dikilitaş koyu ve plajı",
    category: "Koy & Plaj",
  },
  {
    src: "/images/cam-orman-deniz.jpg",
    alt: "Denize bakan kızılçam ormanı ve piknik alanı",
    caption: "Deniz manzaralı kızılçam terasları, piknik masası ve mangal alanı",
    category: "Doğa & Manzara",
  },
  {
    src: "/images/tahta-cadir.jpg",
    alt: "Denize karşı kurulu hazır tahta çadırlar",
    caption: "Dikilitaş Kayası manzaralı hazır tahta çadırlarımız",
    category: "Tahta Çadır",
  },
  {
    src: "/images/dikilitas-kayasi.jpg",
    alt: "Türk bayraklı simge Dikilitaş Kayası",
    caption: "Koyumuza adını veren simge Dikilitaş Kayası",
    category: "Koy & Plaj",
  },
  {
    src: "/images/dikilitas-tabela.jpg",
    alt: "Dikilitaş Tabiat Parkı giriş tabelası",
    caption: "Dikilitaş Tabiat Parkı ana girişi",
    category: "Tabiat Parkı",
  },
  {
    src: "/images/cadir-alani.jpg",
    alt: "Sahil kenarındaki çadır kamp alanı",
    caption: "Sahile sıfır çadır kamp parselleri",
    category: "Çadır Alanı",
  },
  {
    src: "/images/hazir-cadirlar.jpg",
    alt: "Piknik masalı ve buzdolaplı hazır çadırlar",
    caption: "Piknik masası ve mini buzdolabı seçenekli hazır çadır sırası",
    category: "Tahta Çadır",
  },
  {
    src: "/images/deniz-manzara-cadir.jpg",
    alt: "Çam ağaçları arasında deniz manzaralı çadırlar",
    caption: "Çamların arasından güne deniz manzarasıyla uyanın",
    category: "Doğa & Manzara",
  },
];

export const FACILITIES = [
  {
    icon: "⚡",
    title: "Ücretsiz Elektrik",
    desc: "Tüm çadır, karavan ve tahta çadır parsellerinde ücretsiz elektrik hattı.",
  },
  {
    icon: "💧",
    title: "Temiz Su & Çeşmeler",
    desc: "Alan içinde kolay erişilebilir içme ve kullanım suyu noktaları.",
  },
  {
    icon: "🚿",
    title: "Duş & Temiz WC",
    desc: "Günlük temizlenen ortak duş, lavabo ve bulaşık yıkama alanları.",
  },
  {
    icon: "🏖️",
    title: "Denize Sıfır Koy",
    desc: "Sakin, berrak ve dalgasız Akdeniz koyuna 20–80 metre yürüyüş mesafesi.",
  },
  {
    icon: "🌲",
    title: "Doğal Kızılçam Gölgesi",
    desc: "Yaz sıcağında dahi serin kalan doğal orman örtüsü ve temiz hava.",
  },
  {
    icon: "🔥",
    title: "Belirli Mangal & Piknik Alanları",
    desc: "Güvenli taş ocaklarda mangal imkanı ve gölgelik piknik masaları.",
  },
  {
    icon: "🅿️",
    title: "Araç Park Alanı",
    desc: "Kamp alanı içinde düzenli ve güvenli araç park noktaları.",
  },
  {
    icon: "🧊",
    title: "Ekipman & Buzdolabı Kiralama",
    desc: "İhtiyacınıza göre masa, sünger yatak, yastık ve mini buzdolabı desteği.",
  },
];

export const CAMP_RULES = [
  {
    title: "Giriş & Çıkış Saatleri",
    text: "Parsellere giriş 14:00'ten itibaren, çıkış ise en geç 11:00'de yapılır.",
  },
  {
    title: "Ateş & Orman Güvenliği",
    text: "Tabiat Parkı koruma kuralları gereği yer ateşi yasaktır; yalnızca belirlenmiş taş ocaklarda kontrollü mangal yakılabilir.",
  },
  {
    title: "Sessizlik Saatleri",
    text: "Tüm misafirlerimizin huzuru için 23:00 – 08:00 arasında yüksek sesli müzik ve gürültü yapılmaması rica edilir.",
  },
  {
    title: "Çevre & Temizlik",
    text: "Çöplerin alan içindeki geri dönüşüm ve atık kutularına bırakılması, doğanın temiz tutulması ortak sorumluluğumuzdur.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Elektrik ve su için ekstra ücret alınıyor mu?",
    a: "Hayır. Çadır, karavan ve tahta çadır dahil tüm konaklama seçeneklerimizde elektrik ve su kullanımı tamamen ücretsizdir.",
  },
  {
    q: "Tahta Çadır içinde hangi eşyalar bulunuyor?",
    a: "Hazır tahta çadırlarımızda yatak, yastık, eşya dolabı ve piknik masası fiyata dahildir. Ekstra kurulum yapmadan doğrudan yerleşebilirsiniz.",
  },
  {
    q: "Kendi çadırımla gelmek istersem standart ve büyük çadır farkı nedir?",
    a: "4 kişiye kadar standart kamp çadırları gecelik 865 ₺, geniş aile/salon tipi büyük çadırlar ise daha geniş parsel alanı kapladığı için gecelik 1.030 ₺ olarak ücretlendirilir.",
  },
  {
    q: "Ödeme nasıl yapılıyor? Online kart bilgisi girmem zorunlu mu?",
    a: "Hayır. Rezervasyon sırasında 'Tesiste Ödeme / Ön Rezervasyon' seçeneğiyle yerinizi güvenle ayırtabilir, ödemeyi girişte gerçekleştirebilirsiniz.",
  },
  {
    q: "Parsel numaramı kendim seçebiliyor muyum?",
    a: "Evet! Rezervasyon penceresindeki krokiden denize 20m, 50m veya 80m mesafedeki müsait parsellerden dilediğinizi kendiniz seçebilirsiniz.",
  },
  {
    q: "Rezervasyonumu iptal veya tarih değişikliği yapabilir miyim?",
    a: "Giriş tarihinden en az 48 saat önce iletişime geçerek ücretsiz tarih değişikliği veya iptal talebinde bulunabilirsiniz.",
  },
];

export const SATIR_UZAKLIKLARI = [20, 50, 80];
export const KROKI_SATIR = 3;
export const KROKI_SUTUN = 4;
export const BUYUK_CADIR_FIYAT = 1030;

export const EKSTRA_FIYATLAR = {
  sungerYatak: 200,
  masa: 200,
  buzdolabi: 450,
} as const;

export function fiyatFormat(tutar: number): string {
  return tutar.toLocaleString("tr-TR") + " ₺";
}

export function bugunStr(): string {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}

export function yarinStr(): string {
  const t = new Date();
  t.setDate(t.getDate() + 1);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}

export function hesaplaGeceSayisi(giris: string, cikis: string): number {
  if (!giris || !cikis) return 0;
  const g = giris.split("-").map(Number);
  const c = cikis.split("-").map(Number);
  if (g.length !== 3 || c.length !== 3 || g.some(Number.isNaN) || c.some(Number.isNaN)) {
    return 0;
  }
  const fark =
    (Date.UTC(c[0], c[1] - 1, c[2]) - Date.UTC(g[0], g[1] - 1, g[2])) / 86400000;
  return fark > 0 ? fark : 0;
}

export function generateReservationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DK-${new Date().getFullYear()}-${suffix}`;
}
