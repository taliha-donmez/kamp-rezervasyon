"use client";

import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useAuth } from "../hooks/useAuth";
import { DICTIONARY, LANGUAGES, type Lang } from "@/lib/i18n";
import {
  KAMP_ALANLARI,
  type KampAlani,
  type KampKategori,
} from "@/lib/kampData";
import Navbar from "./components/Navbar";
import WeatherWidget from "./components/WeatherWidget";
import FacilitiesSection from "./components/FacilitiesSection";
import GallerySection from "./components/GallerySection";
import FaqSection from "./components/FaqSection";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import BookingModal, { type RezervasyonSlot } from "./components/BookingModal";
import WhatsAppButton from "./components/WhatsAppButton";

type FilterOption = "all" | KampKategori;

export default function Home() {
  const { user, isAdmin } = useAuth();
  const [lang, setLang] = useState<Lang>("tr");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [seciliKamp, setSeciliKamp] = useState<KampAlani | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [mevcutRezervasyonlar, setMevcutRezervasyonlar] = useState<
    RezervasyonSlot[]
  >([]);
  const [toast, setToast] = useState<string | null>(null);

  const t = DICTIONARY[lang];
  const langDir = LANGUAGES.find((l) => l.code === lang)?.dir ?? "ltr";

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // 1) Anonim ziyaretçiler için güvenli sunucu uç noktasından müsaitlik verisini çek
  useEffect(() => {
    let active = true;
    fetch("/api/availability")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.configured && Array.isArray(data.slots)) {
          setMevcutRezervasyonlar(data.slots);
        }
      })
      .catch(() => {
        // Sessizce yoksay
      });
    return () => {
      active = false;
    };
  }, []);

  // 2) Oturum açmış kullanıcılar için gerçek zamanlı dinleme (hata callback'i ile konsol hatası önlenir)
  useEffect(() => {
    if (!user) return;
    const unsubscribe = onSnapshot(
      collection(db, "rezervasyonlar"),
      (snapshot) => {
        const slots: RezervasyonSlot[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            kampAdi: data.kampAdi || "",
            girisTarihi: data.girisTarihi || "",
            cikisTarihi: data.cikisTarihi || "",
            durum: data.durum,
          };
        });
        setMevcutRezervasyonlar(slots);
      },
      () => {
        // Firestore kuralları tüm koleksiyonu okumaya izin vermiyorsa sessizce geç
      }
    );
    return () => unsubscribe();
  }, [user]);

  const cikisYap = async () => {
    try {
      await signOut(auth);
      showToast("Hesabınızdan çıkış yapıldı.");
    } catch {
      showToast("Çıkış yapılırken bir sorun oluştu.");
    }
  };

  const filteredKampAlanlari =
    activeFilter === "all"
      ? KAMP_ALANLARI
      : KAMP_ALANLARI.filter((k) => k.kategori === activeFilter);

  const filterButtons: { id: FilterOption; label: string; icon: string }[] = [
    { id: "all", label: t.areas.filterAll, icon: "✨" },
    { id: "cadir", label: t.areas.filterTent, icon: "⛺" },
    { id: "karavan", label: t.areas.filterCaravan, icon: "🚐" },
    { id: "tahta-cadir", label: t.areas.filterCabin, icon: "🏡" },
  ];

  return (
    <div dir={langDir} className="min-h-screen bg-white text-slate-900">
      {/* Toast Bildirim */}
      {toast && (
        <div className="fixed bottom-20 right-5 z-[100] flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
            ✓
          </span>
          <span>{toast}</span>
        </div>
      )}

      {/* Üst Sabit Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t.nav}
        user={user}
        isAdmin={isAdmin}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={cikisYap}
      />

      {/* HERO BÖLÜMÜ */}
      <header className="relative overflow-hidden bg-gradient-to-b from-emerald-50/90 via-white to-white">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          {/* Sol Kolon: Başlık, Hava Durumu & CTA */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <WeatherWidget lang={lang} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.hero.badge}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl">
              {t.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Ana Aksiyon Butonları */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#alanlar"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-0.5 hover:from-emerald-500 hover:to-teal-500"
              >
                <span>{t.hero.ctaPrimary}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#galeri"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <span>📷</span>
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Hızlı Güven Maddeleri */}
            <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-emerald-100 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sm">
                  🌊
                </span>
                <span>{t.hero.statSea}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-sm">
                  ⚡
                </span>
                <span>{t.hero.statUtility}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm">
                  🌲
                </span>
                <span>{t.hero.statNature}</span>
              </div>
            </div>
          </div>

          {/* Sağ Kolon: Gerçek Dikilitaş Fotoğraf Kompozisyonu */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-slate-100 shadow-2xl shadow-emerald-900/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-koy.jpg"
                alt="Dikilitaş Kamp Alanı koy ve kızılçam manzarası"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-xs">
                <span>📍</span>
                <span>{t.hero.locationTag}</span>
              </div>
            </div>

            {/* Küçük Yüzen Dikilitaş Kayası Kartı */}
            <div className="hidden sm:block absolute -bottom-5 -right-3 w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl lg:-right-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dikilitas-kayasi.jpg"
                alt="Dikilitaş Kayası"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="py-1 text-center text-[10px] font-bold text-slate-700">
                Dikilitaş Kayası
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* TABİAT PARKI TANITIM BÖLÜMÜ */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 shadow-xl shadow-emerald-900/10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {t.about.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-emerald-50 sm:text-base">
                {t.about.body}
              </p>
              <ul className="mt-6 space-y-2.5">
                {t.about.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-64 lg:col-span-5 lg:h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dikilitas-tabela.jpg"
                alt="Dikilitaş Tabiat Parkı Giriş Tabelası"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* KAMP ALANLARI (3 SÜTUN + GERÇEK FOTOĞRAFLAR + AKTİF FİLTRE) */}
      <section
        id="alanlar"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              {t.areas.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.areas.title}
            </h2>
            <p className="mt-2 text-slate-600">{t.areas.subtitle}</p>
          </div>

          {/* Tıklanabilir Kategori Filtreleri */}
          <div className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveFilter(btn.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === btn.id
                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-200"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                <span>{btn.icon}</span>
                <span>{btn.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredKampAlanlari.map((kamp) => (
            <article
              key={kamp.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10"
            >
              {/* Gerçek Fotoğraf */}
              <div className="relative h-56 overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={kamp.gorsel}
                  alt={kamp.ad}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-800 shadow-xs">
                  {kamp.tur}
                </span>
                {kamp.rozet && (
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-emerald-600/95 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                    {kamp.rozet}
                  </span>
                )}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                  <h3 className="text-xl font-bold drop-shadow-xs">
                    {kamp.ad}
                  </h3>
                  <div className="rounded-xl bg-slate-950/75 px-3 py-1.5 text-right backdrop-blur-xs">
                    <span className="text-lg font-extrabold text-emerald-300">
                      {kamp.gecelikFiyat}
                    </span>
                    <span className="ml-1 text-[11px] text-slate-200">
                      {t.areas.perNight}
                    </span>
                  </div>
                </div>
              </div>

              {/* İçerik */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  {kamp.kisaAciklama}
                </p>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-slate-700">
                    👥 {t.areas.capacity}: {kamp.kapasite}
                  </span>
                  <span className="font-semibold text-emerald-700">
                    ⚡ {t.areas.freeUtilities}
                  </span>
                </div>

                {/* Özellik Etiketleri */}
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {kamp.ozellikler.map((oz) => (
                    <li
                      key={oz}
                      className="rounded-lg border border-emerald-100 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-medium text-emerald-900"
                    >
                      ✓ {oz}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSeciliKamp(kamp)}
                    className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-200/70 transition hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98]"
                  >
                    {t.areas.reserveBtn}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TESİS İMKANLARI & KAMP KURALLARI */}
      <FacilitiesSection t={t.facilities} />

      {/* GERÇEK FOTOĞRAF GALERİSİ + LIGHTBOX */}
      <GallerySection t={t.gallery} />

      {/* SIKÇA SORULAN SORULAR */}
      <FaqSection t={t.faq} />

      {/* KONUM & ULAŞIM */}
      <LocationSection t={t.location} />

      {/* FOOTER */}
      <Footer t={t.footer} navT={t.nav} />

      {/* REZERVASYON MODALI */}
      <BookingModal
        kamp={seciliKamp}
        onClose={() => setSeciliKamp(null)}
        user={user}
        onRequireAuth={() => setAuthModalOpen(true)}
        mevcutRezervasyonlar={mevcutRezervasyonlar}
        onBookingCreated={(slot) =>
          setMevcutRezervasyonlar((prev) => [...prev, slot])
        }
        t={t.booking}
      />

      {/* SABİT WHATSAPP'A GEÇ BUTONU */}
      <WhatsAppButton />

      {/* GİRİŞ / KAYIT MODALI */}
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />
    </div>
  );
}
