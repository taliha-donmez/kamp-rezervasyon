export type Lang = "tr" | "en" | "de" | "ru" | "ar";

export const LANGUAGES: { code: Lang; label: string; name: string; dir?: "rtl" }[] = [
  { code: "tr", label: "TR", name: "Türkçe" },
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "ar", label: "AR", name: "العربية", dir: "rtl" },
];

export type Dictionary = {
  nav: {
    areas: string;
    facilities: string;
    gallery: string;
    faq: string;
    location: string;
    login: string;
    profile: string;
    admin: string;
    logout: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statSea: string;
    statUtility: string;
    statNature: string;
    locationTag: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    highlights: string[];
  };
  areas: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterTent: string;
    filterCaravan: string;
    filterCabin: string;
    capacity: string;
    perNight: string;
    reserveBtn: string;
    freeUtilities: string;
  };
  facilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rulesTitle: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    zoomHint: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directionsBtn: string;
    addressLabel: string;
    addressText: string;
    accessLabel: string;
    accessText: string;
    checkInLabel: string;
    checkInText: string;
    gateRuleLabel: string;
    gateRuleText: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    contactTitle: string;
    legalTitle: string;
    kvkk: string;
    cancellation: string;
    rights: string;
  };
  booking: {
    freeBanner: string;
    equipmentNoticeTitle: string;
    equipmentNoticeBody: string;
    datesTitle: string;
    checkIn: string;
    checkOut: string;
    guestsTitle: string;
    adults: string;
    children: string;
    extrasTitle: string;
    perNightTag: string;
    freeTag: string;
    totalLabel: string;
    continueBtn: string;
    pastDateError: string;
    invalidRangeError: string;
    areaFullError: string;
    selectDatesHint: string;
    nightsLabel: string;
  };
};

export const DICTIONARY: Record<Lang, Dictionary> = {
  tr: {
    nav: {
      areas: "Kamp Alanları",
      facilities: "İmkanlar",
      gallery: "Galeri",
      faq: "SSS",
      location: "Konum",
      login: "Giriş Yap / Üye Ol",
      profile: "Profilim",
      admin: "Admin Paneli",
      logout: "Çıkış",
    },
    hero: {
      badge: "Dikilitaş Tabiat Parkı • Bozyazı, Mersin",
      title: "Kızılçamların Gölgesinde, Akdeniz'e Sıfır Kamp",
      subtitle:
        "Çadır, karavan veya tam donanımlı hazır tahta çadır alanlarımız için tarihlerinizi belirleyin; birkaç adımda yerinizi ayırtın.",
      ctaPrimary: "Hemen Rezervasyon Yap",
      ctaSecondary: "Fotoğrafları İncele",
      statSea: "Denize Sıfır Sakin Koy",
      statUtility: "Elektrik & Su Ücretsiz",
      statNature: "Kızılçam Ormanı İçinde",
      locationTag: "Bozyazı / Mersin",
    },
    about: {
      eyebrow: "Doğa Koruma ve Milli Parklar",
      title: "Dikilitaş Tabiat Parkı'nda Huzurlu Bir Mola",
      body: "Mersin'in Bozyazı ilçesinde, berrak Akdeniz koyu ile kızılçam ormanının buluştuğu noktada yer alan Dikilitaş Kamp Alanı; aileler, karavan tutkunları ve doğaseverler için güvenli, düzenli ve huzurlu bir konaklama deneyimi sunar.",
      highlights: [
        "Simge Dikilitaş Kayası manzaralı sakin koy",
        "Gölgelik kızılçam ağaçları altında ferah kamp alanı",
        "Tüm alanlarda ücretsiz elektrik ve temiz su erişimi",
      ],
    },
    areas: {
      eyebrow: "Konaklama Seçenekleri",
      title: "Size Uygun Kamp Alanını Seçin",
      subtitle:
        "Kendi ekipmanınızla gelin ya da hazır tahta çadırlarımızın konforunu yaşayın.",
      filterAll: "Tümü",
      filterTent: "Çadır",
      filterCaravan: "Karavan",
      filterCabin: "Tahta Çadır",
      capacity: "Kapasite",
      perNight: "/ gece",
      reserveBtn: "Rezervasyon Yap",
      freeUtilities: "Elektrik & Su Dahil",
    },
    facilities: {
      eyebrow: "Tesis İmkanları & Kurallar",
      title: "Konforlu Bir Kamp İçin Her Şey Hazır",
      subtitle:
        "Doğanın içinde temel ihtiyaçlarınızdan ödün vermeden keyifle konaklayın.",
      rulesTitle: "Kamp Kuralları & Önemli Bilgiler",
    },
    gallery: {
      eyebrow: "Gerçek Alan Fotoğrafları",
      title: "Dikilitaş'tan Kareler",
      subtitle:
        "Koyumuz, kızılçam ormanımız, çadır alanlarımız ve hazır çadırlarımızdan güncel görüntüler.",
      zoomHint: "Büyütmek için fotoğrafa tıklayın",
    },
    faq: {
      eyebrow: "Merak Edilenler",
      title: "Sıkça Sorulan Sorular",
      subtitle: "Rezervasyon öncesi aklınıza takılan soruların hızlı yanıtları.",
    },
    location: {
      eyebrow: "Konum & Ulaşım",
      title: "Dikilitaş Kamp Alanı'na Nasıl Ulaşılır?",
      subtitle:
        "D400 Akdeniz Sahil Yolu üzerinde, Bozyazı ile Anamur arasında kolay ulaşılabilir konumdayız.",
      directionsBtn: "Google Haritalar'da Yol Tarifi Al",
      addressLabel: "Adres",
      addressText: "Dikilitaş Tabiat Parkı, Bozyazı / Mersin",
      accessLabel: "Ulaşım",
      accessText: "Bozyazı merkeze ~10 dk, Anamur merkeze ~20 dk mesafede.",
      checkInLabel: "Giriş / Çıkış Saatleri",
      checkInText: "Giriş: 09:00 – 20:00 • Çıkış: En geç 12:00",
      gateRuleLabel: "Gece Alana Dönüş",
      gateRuleText: "Alışveriş vb. için çıkan misafirler en geç 23:00'te alana girmelidir.",
    },
    footer: {
      tagline:
        "Mersin Bozyazı'da kızılçam ormanı ve berrak Akdeniz koyunda çadır, karavan ve hazır tahta çadır konaklaması.",
      quickLinks: "Hızlı Bağlantılar",
      contactTitle: "İletişim & Destek",
      legalTitle: "Bilgilendirme",
      kvkk: "KVKK Aydınlatma Metni",
      cancellation: "İptal ve Konaklama Koşulları",
      rights: "Dikilitaş Kamp Alanı — Tüm hakları saklıdır.",
    },
    booking: {
      freeBanner: "⚡ Elektrik ve 💧 Su tüm konaklama seçeneklerinde ücretsizdir!",
      equipmentNoticeTitle: "Önemli Ekipman Uyarısı",
      equipmentNoticeBody:
        "Gelirken yanınızda mutlaka en az 10 metre uzunluğunda üçlü priz (uzatma kablosu) ve küçük bir aydınlatma lambası getirmeniz gerekmektedir.",
      datesTitle: "Konaklama Tarihleri",
      checkIn: "Giriş Tarihi",
      checkOut: "Çıkış Tarihi",
      guestsTitle: "Misafir Sayısı",
      adults: "Yetişkin",
      children: "Çocuk",
      extrasTitle: "Ekstra Ekipman & Seçenekler",
      perNightTag: "/ gece",
      freeTag: "Ücretsiz",
      totalLabel: "Toplam Tutar",
      continueBtn: "Misafir Bilgileri ve Onaya Geç",
      pastDateError:
        "Geçmiş bir tarih seçilemez. Lütfen bugünden sonraki bir tarih seçin.",
      invalidRangeError:
        "Çıkış tarihi, giriş tarihinden en az 1 gün sonra olmalıdır.",
      areaFullError:
        "Alanımız doludur! Seçtiğiniz tarihlerde maksimum 150 rezervasyon kapasitesine ulaşılmıştır. Lütfen farklı bir tarih aralığı seçin.",
      selectDatesHint: "Fiyatı ve müsaitliği görmek için giriş ve çıkış tarihi seçin",
      nightsLabel: "Gece Konaklama",
    },
  },
  en: {
    nav: {
      areas: "Camp Areas",
      facilities: "Facilities",
      gallery: "Gallery",
      faq: "FAQ",
      location: "Location",
      login: "Sign In / Register",
      profile: "My Profile",
      admin: "Admin Panel",
      logout: "Sign Out",
    },
    hero: {
      badge: "Dikilitaş Nature Park • Bozyazı, Mersin",
      title: "Beachfront Camping Under Mediterranean Pines",
      subtitle:
        "Choose your stay dates for tents, caravans, or fully equipped wooden-frame tents and book online in minutes.",
      ctaPrimary: "Book Now",
      ctaSecondary: "View Photos",
      statSea: "Calm Beachfront Bay",
      statUtility: "Free Electricity & Water",
      statNature: "Shaded Pine Forest",
      locationTag: "Bozyazı / Mersin",
    },
    about: {
      eyebrow: "Nature Conservation & National Parks",
      title: "A Peaceful Retreat at Dikilitaş Nature Park",
      body: "Located in Bozyazı, Mersin where crystal-clear Mediterranean waters meet red pine forests, Dikilitaş Camping Area offers a safe, peaceful, and well-organized seaside stay for families, caravanners, and nature lovers.",
      highlights: [
        "Calm bay overlooking the iconic Dikilitaş Rock",
        "Spacious shaded camping area beneath mature pine trees",
        "Complimentary electricity and clean water across the grounds",
      ],
    },
    areas: {
      eyebrow: "Accommodation Options",
      title: "Choose Your Ideal Camp Area",
      subtitle:
        "Bring your own tent or caravan, or enjoy our ready-to-stay furnished tents.",
      filterAll: "All",
      filterTent: "Tent",
      filterCaravan: "Caravan",
      filterCabin: "Wooden Tent",
      capacity: "Capacity",
      perNight: "/ night",
      reserveBtn: "Book Now",
      freeUtilities: "Electricity & Water Included",
    },
    facilities: {
      eyebrow: "Facilities & Camp Rules",
      title: "Everything Ready for a Comfortable Stay",
      subtitle: "Enjoy nature without giving up essential everyday comforts.",
      rulesTitle: "Camp Rules & Important Info",
    },
    gallery: {
      eyebrow: "Real Campsite Photos",
      title: "Snapshots from Dikilitaş",
      subtitle:
        "Actual photos of our bay, pine forest, tent areas, and furnished tents.",
      zoomHint: "Click any photo to enlarge",
    },
    faq: {
      eyebrow: "Good to Know",
      title: "Frequently Asked Questions",
      subtitle: "Quick answers before you book your stay.",
    },
    location: {
      eyebrow: "Location & Directions",
      title: "How to Reach Dikilitaş Camping Area",
      subtitle:
        "Conveniently located along the D400 Mediterranean coastal road between Bozyazı and Anamur.",
      directionsBtn: "Get Directions on Google Maps",
      addressLabel: "Address",
      addressText: "Dikilitaş Nature Park, Bozyazı / Mersin, Türkiye",
      accessLabel: "Access",
      accessText: "~10 min from Bozyazı center, ~20 min from Anamur.",
      checkInLabel: "Check-in / Check-out Hours",
      checkInText: "Check-in: 09:00 – 20:00 • Check-out: by 12:00",
      gateRuleLabel: "Night Re-entry Limit",
      gateRuleText: "Campers leaving for shopping etc. must return by 23:00.",
    },
    footer: {
      tagline:
        "Seaside tent, caravan, and furnished tent camping nestled among red pine trees in Bozyazı, Mersin.",
      quickLinks: "Quick Links",
      contactTitle: "Contact & Support",
      legalTitle: "Policies",
      kvkk: "Privacy & KVKK Notice",
      cancellation: "Cancellation & Stay Policy",
      rights: "Dikilitaş Camping Area — All rights reserved.",
    },
    booking: {
      freeBanner: "⚡ Electricity & 💧 Water are free with all stays!",
      equipmentNoticeTitle: "Important Equipment Reminder",
      equipmentNoticeBody:
        "Please make sure to bring at least a 10m multi-socket extension cord and a small lighting lamp with you.",
      datesTitle: "Stay Dates",
      checkIn: "Check-in Date",
      checkOut: "Check-out Date",
      guestsTitle: "Guests",
      adults: "Adults",
      children: "Children",
      extrasTitle: "Extras & Equipment",
      perNightTag: "/ night",
      freeTag: "Free",
      totalLabel: "Total Price",
      continueBtn: "Continue to Guest Details & Confirm",
      pastDateError:
        "Past dates cannot be selected. Please pick today or a future date.",
      invalidRangeError: "Check-out must be at least 1 night after check-in.",
      areaFullError:
        "Our campsite is full! Maximum capacity of 150 reservations has been reached for these dates. Please choose different dates.",
      selectDatesHint: "Select check-in and check-out dates to see availability & price",
      nightsLabel: "Nights Stay",
    },
  },
  de: {
    nav: {
      areas: "Campingbereiche",
      facilities: "Ausstattung",
      gallery: "Galerie",
      faq: "FAQ",
      location: "Anfahrt",
      login: "Anmelden / Registrieren",
      profile: "Mein Profil",
      admin: "Admin-Bereich",
      logout: "Abmelden",
    },
    hero: {
      badge: "Dikilitaş Naturpark • Bozyazı, Mersin",
      title: "Camping direkt am Meer unter Kiefern",
      subtitle:
        "Wählen Sie Ihre Reisedaten für Zelt, Wohnmobil oder fertig ausgestattete Holzzelte und reservieren Sie bequem online.",
      ctaPrimary: "Jetzt reservieren",
      ctaSecondary: "Fotos ansehen",
      statSea: "Ruhige Bucht direkt am Meer",
      statUtility: "Strom & Wasser inklusive",
      statNature: "Schattiger Kiefernwald",
      locationTag: "Bozyazı / Mersin",
    },
    about: {
      eyebrow: "Naturpark am Mittelmeer",
      title: "Erholung pur im Dikilitaş Naturpark",
      body: "In Bozyazı (Mersin), wo kristallklares Wasser auf schattige Rotkiefern trifft, bietet der Dikilitaş Campingplatz eine ruhige und familiäre Atmosphäre direkt an der Bucht.",
      highlights: [
        "Ruhige Bucht mit Blick auf den Dikilitaş-Felsen",
        "Großzügiger schattiger Campingbereich unter Kiefern",
        "Kostenloser Strom- und Wasseranschluss inklusive",
      ],
    },
    areas: {
      eyebrow: "Unterkünfte",
      title: "Wählen Sie Ihren Campingbereich",
      subtitle:
        "Kommen Sie mit eigenem Zelt/Wohnmobil oder nutzen Sie unsere fertigen Holzzelte.",
      filterAll: "Alle",
      filterTent: "Zelt",
      filterCaravan: "Wohnmobil",
      filterCabin: "Holzzelt",
      capacity: "Kapazität",
      perNight: "/ Nacht",
      reserveBtn: "Jetzt buchen",
      freeUtilities: "Strom & Wasser frei",
    },
    facilities: {
      eyebrow: "Ausstattung & Regeln",
      title: "Alles für einen entspannten Aufenthalt",
      subtitle: "Natur genießen mit allen wichtigen Grundannehmlichkeiten.",
      rulesTitle: "Campingregeln & Hinweise",
    },
    gallery: {
      eyebrow: "Echte Fotos",
      title: "Eindrücke aus Dikilitaş",
      subtitle: "Aktuelle Aufnahmen von Bucht, Wald und unseren Campingbereichen.",
      zoomHint: "Zum Vergrößern auf ein Foto klicken",
    },
    faq: {
      eyebrow: "Wissenswertes",
      title: "Häufig gestellte Fragen",
      subtitle: "Schnelle Antworten rund um Ihre Reservierung.",
    },
    location: {
      eyebrow: "Lage & Anfahrt",
      title: "So erreichen Sie uns",
      subtitle:
        "Direkt an der Küstenstraße D400 zwischen Bozyazı und Anamur gelegen.",
      directionsBtn: "Route in Google Maps öffnen",
      addressLabel: "Adresse",
      addressText: "Dikilitaş Tabiat Parkı, Bozyazı / Mersin",
      accessLabel: "Erreichbarkeit",
      accessText: "Ca. 10 Min. von Bozyazı, ca. 20 Min. von Anamur.",
      checkInLabel: "An- / Abreisezeiten",
      checkInText: "Anreise: 09:00 – 20:00 • Abreise: bis 12:00",
      gateRuleLabel: "Späteste Rückkehr",
      gateRuleText: "Gäste müssen nach Besorgungen bis spätestens 23:00 zurück sein.",
    },
    footer: {
      tagline:
        "Camping am Meer unter Kiefern in Bozyazı, Mersin – für Zelte, Wohnmobile und fertige Zelte.",
      quickLinks: "Schnellzugriff",
      contactTitle: "Kontakt & Support",
      legalTitle: "Rechtliches",
      kvkk: "Datenschutz (KVKK)",
      cancellation: "Stornierungsbedingungen",
      rights: "Dikilitaş Campingplatz — Alle Rechte vorbehalten.",
    },
    booking: {
      freeBanner: "⚡ Strom & 💧 Wasser sind bei allen Buchungen kostenlos!",
      equipmentNoticeTitle: "Wichtiger Ausrüstungshinweis",
      equipmentNoticeBody:
        "Bitte bringen Sie mindestens eine 10 m lange Mehrfachsteckdose (Verlängerungskabel) und eine kleine Lampe mit.",
      datesTitle: "Reisedaten",
      checkIn: "Anreise",
      checkOut: "Abreise",
      guestsTitle: "Gäste",
      adults: "Erwachsene",
      children: "Kinder",
      extrasTitle: "Extras & Zubehör",
      perNightTag: "/ Nacht",
      freeTag: "Kostenlos",
      totalLabel: "Gesamtbetrag",
      continueBtn: "Weiter zu Gästedaten & Bestätigung",
      pastDateError: "Vergangene Daten können nicht gewählt werden.",
      invalidRangeError:
        "Die Abreise muss mindestens 1 Nacht nach der Anreise liegen.",
      areaFullError:
        "Unser Campingplatz ist ausgebucht! Die maximale Kapazität von 150 Reservierungen ist erreicht.",
      selectDatesHint: "Wählen Sie An- und Abreisedatum",
      nightsLabel: "Nächte",
    },
  },
  ru: {
    nav: {
      areas: "Зоны кемпинга",
      facilities: "Удобства",
      gallery: "Галерея",
      faq: "Вопросы",
      location: "Расположение",
      login: "Войти / Регистрация",
      profile: "Профиль",
      admin: "Админ",
      logout: "Выйти",
    },
    hero: {
      badge: "Природный парк Дикилиташ • Бозязы, Мерсин",
      title: "Кемпинг у самого моря в сосновом лесу",
      subtitle:
        "Выберите даты проживания для палатки, автодома или готового шатра и забронируйте онлайн за пару минут.",
      ctaPrimary: "Забронировать",
      ctaSecondary: "Смотреть фото",
      statSea: "Спокойная бухта у моря",
      statUtility: "Электричество и вода бесплатно",
      statNature: "Тень соснового леса",
      locationTag: "Бозязы / Мерсин",
    },
    about: {
      eyebrow: "Природный парк",
      title: "Спокойный отдых в бухте Дикилиташ",
      body: "Расположенный в Бозязы (Мерсин), где бирюзовое Средиземное море встречается с сосновым лесом, кемпинг Дикилиташ предлагает уютный и безопасный отдых для семей и путешественников.",
      highlights: [
        "Тихая бухта с видом на скалу Дикилиташ",
        "Просторная территория в тени сосен",
        "Бесплатное электричество и питьевая вода",
      ],
    },
    areas: {
      eyebrow: "Варианты размещения",
      title: "Выберите подходящую зону",
      subtitle:
        "Приезжайте со своей палаткой или автодомом, либо выберите готовый оборудованный шатёр.",
      filterAll: "Все",
      filterTent: "Палатка",
      filterCaravan: "Автодом",
      filterCabin: "Готовый шатёр",
      capacity: "Вместимость",
      perNight: "/ ночь",
      reserveBtn: "Забронировать",
      freeUtilities: "Свет и вода включены",
    },
    facilities: {
      eyebrow: "Удобства и правила",
      title: "Всё необходимое для комфортного отдыха",
      subtitle: "Отдых на природе без отказа от базового комфорта.",
      rulesTitle: "Правила кемпинга",
    },
    gallery: {
      eyebrow: "Фотографии территории",
      title: "Кадры из Дикилиташ",
      subtitle: "Реальные фото бухты, соснового леса и мест для кемпинга.",
      zoomHint: "Нажмите на фото, чтобы увеличить",
    },
    faq: {
      eyebrow: "Полезная информация",
      title: "Часто задаваемые вопросы",
      subtitle: "Ответы на основные вопросы перед бронированием.",
    },
    location: {
      eyebrow: "Как добраться",
      title: "Расположение кемпинга Дикилиташ",
      subtitle: "На трассе D400 между Бозязы и Анамуром на побережье Мерсина.",
      directionsBtn: "Проложить маршрут в Google Maps",
      addressLabel: "Адрес",
      addressText: "Dikilitaş Tabiat Parkı, Bozyazı / Mersin",
      accessLabel: "Дорога",
      accessText: "~10 мин от Бозязы, ~20 мин от Анамура.",
      checkInLabel: "Заезд / Выезд",
      checkInText: "Заезд: 09:00 – 20:00 • Выезд: до 12:00",
      gateRuleLabel: "Вечерний вход",
      gateRuleText: "Возвращение на территорию после покупок — не позднее 23:00.",
    },
    footer: {
      tagline:
        "Кемпинг для палаток, автодомов и готовых шатров у моря в Бозязы, Мерсин.",
      quickLinks: "Навигация",
      contactTitle: "Контакты",
      legalTitle: "Информация",
      kvkk: "Политика конфиденциальности",
      cancellation: "Условия отмены и проживания",
      rights: "Кемпинг Дикилиташ — Все права защищены.",
    },
    booking: {
      freeBanner: "⚡ Электричество и 💧 вода бесплатны для всех гостей!",
      equipmentNoticeTitle: "Важное напоминание о снаряжении",
      equipmentNoticeBody:
        "Обязательно возьмите с собой удлинитель-тройник длиной не менее 10 метров и небольшой светильник.",
      datesTitle: "Даты проживания",
      checkIn: "Заезд",
      checkOut: "Выезд",
      guestsTitle: "Гости",
      adults: "Взрослые",
      children: "Дети",
      extrasTitle: "Дополнительные опции",
      perNightTag: "/ ночь",
      freeTag: "Бесплатно",
      totalLabel: "Итого",
      continueBtn: "Перейти к данным гостя и подтверждению",
      pastDateError: "Нельзя выбрать прошедшую дату.",
      invalidRangeError: "Дата выезда должна быть позже даты заезда.",
      areaFullError:
        "Кемпинг заполнен! На выбранные даты достигнут лимит в 150 бронирований. Пожалуйста, выберите другие даты.",
      selectDatesHint: "Выберите даты заезда и выезда",
      nightsLabel: "Ночей",
    },
  },
  ar: {
    nav: {
      areas: "مناطق التخييم",
      facilities: "المرافق",
      gallery: "المعرض",
      faq: "الأسئلة الشائعة",
      location: "الموقع",
      login: "تسجيل الدخول",
      profile: "ملفي الشخصي",
      admin: "لوحة الإدارة",
      logout: "خروج",
    },
    hero: {
      badge: "منتزه ديكيليتاش الطبيعي • بوزيازي، مرسين",
      title: "تخييم مباشر على البحر بين أشجار الصنوبر",
      subtitle:
        "اختر تواريخ إقامتك للخيام أو الكرفانات أو الخيام الخشبية المجهزة واحجز مكانك بسهولة.",
      ctaPrimary: "احجز الآن",
      ctaSecondary: "شاهد الصور",
      statSea: "خليج هادئ على البحر",
      statUtility: "الكهرباء والماء مجاناً",
      statNature: "ظل غابات الصنوبر",
      locationTag: "بوزيازي / مرسين",
    },
    about: {
      eyebrow: "الطبيعة والبحر",
      title: "استراحة هادئة في منتزه ديكيليتاش",
      body: "يقع مخيم ديكيليتاش في بوزيازي بولاية مرسين حيث يلتقي البحر الأبيض المتوسط الصافي بغابات الصنوبر، ويوفر بيئة آمنة ومريحة للعائلات ومحبي التخييم والكرفانات.",
      highlights: [
        "خليج هادئ بإطلالة على صخرة ديكيليتاش الشهيرة",
        "مساحة تخييم واسعة ومظللة تحت أشجار الصنوبر",
        "توفر الكهرباء والمياه النظيفة مجاناً في جميع المناطق",
      ],
    },
    areas: {
      eyebrow: "خيارات الإقامة",
      title: "اختر منطقة التخييم المناسبة لك",
      subtitle:
        "أحضر خيمتك أو كرفانك الخاص، أو استمتع براحة خيامنا المجهزة بالكامل.",
      filterAll: "الكل",
      filterTent: "خيمة",
      filterCaravan: "كرفان",
      filterCabin: "خيمة مجهزة",
      capacity: "السعة",
      perNight: "/ ليلة",
      reserveBtn: "احجز الآن",
      freeUtilities: "الكهرباء والماء مشمولة",
    },
    facilities: {
      eyebrow: "المرافق والقواعد",
      title: "كل ما تحتاجه لإقامة مريحة",
      subtitle: "استمتع بالطبيعة مع توفر الخدمات الأساسية.",
      rulesTitle: "قواعد المخيم ومعلومات هامة",
    },
    gallery: {
      eyebrow: "صور حقيقية من المخيم",
      title: "لقطات من ديكيليتاش",
      subtitle: "صور حقيقية للخليج وغابة الصنوبر ومناطق التخييم.",
      zoomHint: "اضغط على أي صورة للتكبير",
    },
    faq: {
      eyebrow: "معلومات تهمك",
      title: "الأسئلة الشائعة",
      subtitle: "إجابات سريعة قبل تأكيد حجزك.",
    },
    location: {
      eyebrow: "الموقع والوصول",
      title: "كيف تصل إلى مخيم ديكيليتاش",
      subtitle: "على الطريق الساحلي D400 بين بوزيازي وأنامور في مرسين.",
      directionsBtn: "الحصول على الاتجاهات عبر خرائط Google",
      addressLabel: "العنوان",
      addressText: "منتزه ديكيليتاش الطبيعي، بوزيازي / مرسين",
      accessLabel: "الوصول",
      accessText: "حوالي 10 دقائق من مركز بوزيازي و20 دقيقة من أنامور.",
      checkInLabel: "أوقات الدخول / المغادرة",
      checkInText: "الدخول: 09:00 – 20:00 • المغادرة: حتى 12:00 ظهراً",
      gateRuleLabel: "العودة ليلاً",
      gateRuleText: "يجب العودة إلى المخيم بحد أقصى الساعة 23:00 مساءً.",
    },
    footer: {
      tagline:
        "تخييم للخيام والكرفانات والخيام المجهزة على شاطئ البحر في بوزيازي، مرسين.",
      quickLinks: "روابط سريعة",
      contactTitle: "التواصل والدعم",
      legalTitle: "السياسات",
      kvkk: "سياسة الخصوصية",
      cancellation: "شروط الإلغاء والإقامة",
      rights: "مخيم ديكيليتاش — جميع الحقوق محفوظة.",
    },
    booking: {
      freeBanner: "⚡ الكهرباء و💧 الماء مجانيان في جميع خيارات الإقامة!",
      equipmentNoticeTitle: "تنبيه هام حول المعدات",
      equipmentNoticeBody:
        "يرجى إحضار وصلة كهرباء ثلاثية بطول 10 أمتار على الأقل ومصباح إضاءة صغير معكم.",
      datesTitle: "تواريخ الإقامة",
      checkIn: "تاريخ الدخول",
      checkOut: "تاريخ المغادرة",
      guestsTitle: "عدد الضيوف",
      adults: "بالغون",
      children: "أطفال",
      extrasTitle: "الإضافات والمعدات",
      perNightTag: "/ ليلة",
      freeTag: "مجاني",
      totalLabel: "المبلغ الإجمالي",
      continueBtn: "المتابعة لبيانات الضيف والتأكيد",
      pastDateError: "لا يمكن اختيار تاريخ سابق.",
      invalidRangeError:
        "يجب أن يكون تاريخ المغادرة بعد تاريخ الدخول بيوم واحد على الأقل.",
      areaFullError:
        "المخيم ممتلئ! تم الوصول إلى الحد الأقصى (150 حجزاً) في هذه التواريخ. يرجى اختيار تواريخ أخرى.",
      selectDatesHint: "اختر تاريخ الدخول والمغادرة لعرض التوفر والسعر",
      nightsLabel: "ليالي",
    },
  },
};
