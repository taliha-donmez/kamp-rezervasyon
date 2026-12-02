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

export const MAX_GUNLUK_REZERVASYON = 150;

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
      "Kızılçam ağaçlarının gölgesinde, koya birkaç adım mesafede kendi çadırınız için ayrılmış ferah kamp alanı.",
    ozellikler: [
      "Elektrik & Su Ücretsiz",
      "Denize Sıfır Konum",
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
      "Çekme karavan ve motokaravanlar için düz zeminli, manzaralı, elektrik ve temiz su bağlantılı özel park alanı.",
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
    caption: "Deniz manzaralı kızılçam terasları ve piknik alanları",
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
    caption: "Sahile sıfır çadır kamp alanımız",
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
    desc: "Tüm alanlarda ücretsiz elektrik hattı mevcuttur. En az 10 m üçlü priz ve küçük aydınlatma lambası getirmeniz gerekir.",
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
    desc: "Sakin, berrak ve dalgasız Akdeniz koyuna birkaç adım yürüyüş mesafesi.",
  },
  {
    icon: "🌲",
    title: "Doğal Kızılçam Gölgesi",
    desc: "Yaz sıcağında dahi serin kalan doğal orman örtüsü ve temiz hava.",
  },
  {
    icon: "🔥",
    title: "Kontrollü Mangal Alanı",
    desc: "Mangal ve ateş yalnızca izin verilen belirli aylarda ve belirli saatlerde yakılabilir; bunun dışında ateş yakmak kesinlikle yasaktır.",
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
    text: "Alana giriş (check-in) sabah 09:00'da başlar, akşam 20:00'de sona erer. Çıkış (check-out) ise öğlen en geç 12:00'dir.",
  },
  {
    title: "Gece Alana Giriş (Son 23:00)",
    text: "Konaklayan misafirlerimizin alışveriş vb. ihtiyaçlar için dışarı çıktıklarında en geç akşam 23:00'te alana giriş yapmaları gerekmektedir.",
  },
  {
    title: "Mangal & Ateş Kuralı",
    text: "Orman ve Tabiat Parkı güvenliği gereği ateş/mangal yalnızca belirlenen aylarda ve izin verilen saatler içinde yakılabilir; bunun dışında ateş yakmak kesinlikle yasaktır.",
  },
  {
    title: "Getirilmesi Gereken Ekipman",
    text: "Elektrik hattından rahatça faydalanabilmeniz için gelirken yanınızda en az 10 metre üçlü priz (uzatma kablosu) ve küçük bir aydınlatma lambası getirmeniz gerekmektedir.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Giriş, çıkış ve gece kapı giriş saatleri nelerdir?",
    a: "Kamp alanına yeni girişler (check-in) sabah 09:00 ile akşam 20:00 arasında yapılmaktadır. Çıkış (check-out) saati öğlen en geç 12:00'dir. Konaklama süresince alışveriş vb. için dışarı çıkan misafirlerimizin en geç akşam 23:00'te alana dönmeleri gerekmektedir.",
  },
  {
    q: "Elektrik ve su ücretsiz mi? Yanımda ne getirmeliyim?",
    a: "Evet, elektrik ve su tüm konaklama seçeneklerinde ücretsizdir. Ancak elektrik panolarına erişim ve gece konforunuz için mutlaka en az 10 metre uzunluğunda üçlü priz (uzatma kablosu) ve küçük bir aydınlatma lambası getirmeniz gerekmektedir.",
  },
  {
    q: "Kamp alanında mangal veya ateş yakılabilir mi?",
    a: "Mangal ve ateş yalnızca orman güvenliği kapsamında izin verilen belirli aylarda ve belirli saatlerde yakılabilir. Bu dönem ve saatler dışında ateş yakmak kesinlikle yasaktır.",
  },
  {
    q: "Tahta Çadır içinde hangi eşyalar bulunuyor?",
    a: "Hazır tahta çadırlarımızda yatak, yastık, eşya dolabı ve piknik masası fiyata dahildir. Ekstra kurulum yapmadan doğrudan yerleşebilirsiniz (yanınızda en az 10 m üçlü priz ve küçük aydınlatma lambası getirmeniz önerilir).",
  },
  {
    q: "Kendi çadırımla gelmek istersem standart ve büyük çadır farkı nedir?",
    a: "4 kişiye kadar standart kamp çadırları gecelik 865 ₺, geniş aile/salon tipi büyük çadırlar ise gecelik 1.030 ₺ olarak ücretlendirilir.",
  },
  {
    q: "Ödeme nasıl yapılıyor? Kapasite sınırı var mı?",
    a: "Rezervasyon sırasında 'Tesiste Ödeme / Ön Rezervasyon' seçeneğiyle yerinizi güvenle ayırtabilirsiniz. Kamp alanımız konforunuz için aynı anda en fazla 150 rezervasyon kabul etmektedir; kapasite dolduğunda sistem yeni rezervasyon almamaktadır.",
  },
];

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

/**
 * Seçilen [girisTarihi, cikisTarihi) aralığındaki her gece için
 * aktif (iptal edilmemiş) rezervasyon sayısının maksimumunu döndürür.
 */
export function hesaplaMaksDoluluk(
  rezervasyonlar: { girisTarihi: string; cikisTarihi: string; durum?: string }[],
  girisTarihi: string,
  cikisTarihi: string
): number {
  const gece = hesaplaGeceSayisi(girisTarihi, cikisTarihi);
  if (gece <= 0) return 0;

  const [gy, ga, gg] = girisTarihi.split("-").map(Number);
  const baslangicUTC = Date.UTC(gy, ga - 1, gg);
  const aktifler = rezervasyonlar.filter((r) => r.durum !== "iptal");

  let maks = 0;
  for (let i = 0; i < gece; i++) {
    const gunDate = new Date(baslangicUTC + i * 86400000);
    const gunStr = `${gunDate.getUTCFullYear()}-${String(gunDate.getUTCMonth() + 1).padStart(2, "0")}-${String(gunDate.getUTCDate()).padStart(2, "0")}`;

    let gunlukSayi = 0;
    for (const rez of aktifler) {
      if (rez.girisTarihi <= gunStr && rez.cikisTarihi > gunStr) {
        gunlukSayi++;
      }
    }
    if (gunlukSayi > maks) maks = gunlukSayi;
  }

  return maks;
}

export function generateReservationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DK-${new Date().getFullYear()}-${suffix}`;
}
