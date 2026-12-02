"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/firebase";
import type { Dictionary } from "@/lib/i18n";
import {
  BUYUK_CADIR_FIYAT,
  EKSTRA_FIYATLAR,
  MAX_GUNLUK_REZERVASYON,
  bugunStr,
  fiyatFormat,
  generateReservationCode,
  hesaplaGeceSayisi,
  hesaplaMaksDoluluk,
  type KampAlani,
} from "@/lib/kampData";

export type RezervasyonSlot = {
  kampAdi: string;
  girisTarihi: string;
  cikisTarihi: string;
  durum?: string;
};

type KendiCadirSecimi = "standart" | "buyuk";
type OdemeYontemi = "tesiste" | "kart_demo";
type ModalAdim = "secim" | "onay" | "basarili";

type BookingModalProps = {
  kamp: KampAlani | null;
  onClose: () => void;
  user: User | null;
  onRequireAuth: () => void;
  mevcutRezervasyonlar: RezervasyonSlot[];
  onBookingCreated?: (slot: RezervasyonSlot) => void;
  t: Dictionary["booking"];
};

export default function BookingModal({
  kamp,
  onClose,
  user,
  onRequireAuth,
  mevcutRezervasyonlar,
  onBookingCreated,
  t,
}: BookingModalProps) {
  const bugun = bugunStr();

  const [adim, setAdim] = useState<ModalAdim>("secim");
  const [girisTarihi, setGirisTarihi] = useState("");
  const [cikisTarihi, setCikisTarihi] = useState("");
  const [yetiskinSayisi, setYetiskinSayisi] = useState(2);
  const [cocukSayisi, setCocukSayisi] = useState(0);

  // Ekstralar
  const [kendiCadir, setKendiCadir] = useState<KendiCadirSecimi>("standart");
  const [sungerYatakAdet, setSungerYatakAdet] = useState(0);
  const [sungerYastikAdet, setSungerYastikAdet] = useState(0);
  const [masaAdet, setMasaAdet] = useState(0);
  const [buzdolabi, setBuzdolabi] = useState(false);

  // Adım 2: Misafir bilgileri & Onay
  const [misafirAd, setMisafirAd] = useState("");
  const [misafirTelefon, setMisafirTelefon] = useState("");
  const [misafirEmail, setMisafirEmail] = useState("");
  const [misafirNot, setMisafirNot] = useState("");
  const [odemeYontemi, setOdemeYontemi] = useState<OdemeYontemi>("tesiste");
  const [kartIsim, setKartIsim] = useState("");
  const [kartNumara, setKartNumara] = useState("");
  const [sonKullanma, setSonKullanma] = useState("");
  const [cvv, setCvv] = useState("");
  const [kosulOnay, setKosulOnay] = useState(false);
  const [formHata, setFormHata] = useState("");
  const [kaydediliyor, setKaydediliyor] = useState(false);

  // Adım 3: Başarılı
  const [olusturulanKod, setOlusturulanKod] = useState("");

  useEffect(() => {
    if (!kamp) return;
    setAdim("secim");
    setGirisTarihi("");
    setCikisTarihi("");
    setYetiskinSayisi(2);
    setCocukSayisi(0);
    setKendiCadir("standart");
    setSungerYatakAdet(0);
    setSungerYastikAdet(0);
    setMasaAdet(0);
    setBuzdolabi(false);
    setMisafirNot("");
    setOdemeYontemi("tesiste");
    setKartIsim("");
    setKartNumara("");
    setSonKullanma("");
    setCvv("");
    setKosulOnay(false);
    setFormHata("");
    setOlusturulanKod("");
  }, [kamp]);

  useEffect(() => {
    if (user) {
      setMisafirAd((prev) => prev || user.displayName || "");
      setMisafirEmail((prev) => prev || user.email || "");
    }
  }, [user]);

  useEffect(() => {
    if (!kamp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [kamp, onClose]);

  const gecmisTarihHatasi = useMemo(() => {
    if (girisTarihi && girisTarihi < bugun) return true;
    if (cikisTarihi && cikisTarihi < bugun) return true;
    return false;
  }, [girisTarihi, cikisTarihi, bugun]);

  const geceSayisi = useMemo(() => {
    if (gecmisTarihHatasi) return 0;
    return hesaplaGeceSayisi(girisTarihi, cikisTarihi);
  }, [girisTarihi, cikisTarihi, gecmisTarihHatasi]);

  const tarihAralikHatasi = Boolean(
    !gecmisTarihHatasi && girisTarihi && cikisTarihi && geceSayisi <= 0
  );

  // Maksimum 150 rezervasyon kapasitesi kontrolü (151. kişi rezervasyon yapamaz)
  const maksDoluluk = useMemo(() => {
    if (geceSayisi <= 0) return 0;
    return hesaplaMaksDoluluk(mevcutRezervasyonlar, girisTarihi, cikisTarihi);
  }, [mevcutRezervasyonlar, girisTarihi, cikisTarihi, geceSayisi]);

  const alanDoluMu = geceSayisi > 0 && maksDoluluk >= MAX_GUNLUK_REZERVASYON;
  const kalanKapasite = Math.max(0, MAX_GUNLUK_REZERVASYON - maksDoluluk);

  const gunlukTutar = useMemo(() => {
    if (!kamp) return 0;
    if (kamp.kategori === "tahta-cadir") {
      return kamp.gecelikFiyatSayi;
    }
    if (kamp.kategori === "karavan") {
      return (
        kamp.gecelikFiyatSayi +
        masaAdet * EKSTRA_FIYATLAR.masa +
        (buzdolabi ? EKSTRA_FIYATLAR.buzdolabi : 0)
      );
    }
    const baz =
      kendiCadir === "buyuk" ? BUYUK_CADIR_FIYAT : kamp.gecelikFiyatSayi;
    return (
      baz +
      sungerYatakAdet * EKSTRA_FIYATLAR.sungerYatak +
      masaAdet * EKSTRA_FIYATLAR.masa +
      (buzdolabi ? EKSTRA_FIYATLAR.buzdolabi : 0)
    );
  }, [kamp, kendiCadir, sungerYatakAdet, masaAdet, buzdolabi]);

  const toplamTutar = geceSayisi > 0 ? gunlukTutar * geceSayisi : 0;

  const ekstralarListesi = useMemo(() => {
    if (!kamp) return [] as string[];
    const items: string[] = [];
    if (kamp.kategori === "cadir") {
      items.push(
        kendiCadir === "buyuk" ? "Büyük Çadır Alanı" : "Standart Çadır Alanı"
      );
      if (sungerYatakAdet > 0)
        items.push(`Sünger Yatak (${sungerYatakAdet} adet)`);
      if (sungerYastikAdet > 0)
        items.push(`Sünger Yastık (${sungerYastikAdet} adet - Ücretsiz)`);
    }
    if (kamp.kategori !== "tahta-cadir") {
      if (masaAdet > 0) items.push(`Masa (${masaAdet} adet)`);
      if (buzdolabi) items.push("Mini Buzdolabı");
    } else {
      items.push("Yatak, Yastık, Dolap & Masa Dahil");
    }
    return items;
  }, [kamp, kendiCadir, sungerYatakAdet, sungerYastikAdet, masaAdet, buzdolabi]);

  if (!kamp) return null;

  const secimTamam = geceSayisi > 0 && !gecmisTarihHatasi && !alanDoluMu;

  const rezervasyonuTamamla = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormHata("");

    if (!user) {
      setFormHata(
        "Rezervasyonunuzu kaydetmek ve profilinizden takip edebilmek için önce giriş yapmalısınız."
      );
      return;
    }

    // Kayıt anında 150 kapasite sınırını tekrar doğrula
    const guncelDoluluk = hesaplaMaksDoluluk(
      mevcutRezervasyonlar,
      girisTarihi,
      cikisTarihi
    );
    if (guncelDoluluk >= MAX_GUNLUK_REZERVASYON) {
      setFormHata(t.areaFullError);
      return;
    }

    if (misafirAd.trim().length < 2) {
      setFormHata("Lütfen adınızı ve soyadınızı girin.");
      return;
    }
    if (misafirTelefon.replace(/\D/g, "").length < 10) {
      setFormHata("Lütfen geçerli bir telefon numarası girin (en az 10 hane).");
      return;
    }
    if (!misafirEmail.includes("@")) {
      setFormHata("Lütfen geçerli bir e-posta adresi girin.");
      return;
    }
    if (odemeYontemi === "kart_demo") {
      if (
        kartIsim.trim().length < 3 ||
        kartNumara.replace(/\D/g, "").length < 16 ||
        sonKullanma.length < 5 ||
        cvv.length < 3
      ) {
        setFormHata("Lütfen demo kart alanlarını eksiksiz doldurun.");
        return;
      }
    }
    if (!kosulOnay) {
      setFormHata(
        "Devam etmek için konaklama kurallarını, ekipman uyarısını ve KVKK aydınlatma metnini onaylayın."
      );
      return;
    }

    setKaydediliyor(true);
    try {
      const kod = generateReservationCode();
      const yeniKayit = {
        rezervasyonKodu: kod,
        kullaniciId: user.uid,
        kullaniciAdi: misafirAd.trim(),
        telefon: misafirTelefon.trim(),
        email: misafirEmail.trim(),
        kampAdi: kamp.ad,
        girisTarihi,
        cikisTarihi,
        geceSayisi,
        yetiskinSayisi,
        cocukSayisi,
        parsel: null,
        ekstralarOzeti: ekstralarListesi,
        odemeYontemi:
          odemeYontemi === "tesiste"
            ? "Tesiste Ödeme / Ön Rezervasyon"
            : "Online Kart (Demo)",
        not: misafirNot.trim(),
        durum: "onaylandi",
        toplamTutar,
        kayitZamani: new Date().toISOString(),
      };

      await addDoc(collection(db, "rezervasyonlar"), yeniKayit);

      onBookingCreated?.({
        kampAdi: kamp.ad,
        girisTarihi,
        cikisTarihi,
        durum: "onaylandi",
      });

      setOlusturulanKod(kod);
      setAdim("basarili");
    } catch (error) {
      console.error("Rezervasyon kayıt hatası:", error);
      setFormHata(
        "Rezervasyon kaydedilirken bir sorun oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin."
      );
    } finally {
      setKaydediliyor(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[94vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        {/* Üst Başlık */}
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={kamp.gorsel}
                alt={kamp.ad}
                className="h-12 w-12 rounded-xl object-cover shadow-xs"
              />
              <div>
                <h2
                  id="booking-modal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  {kamp.ad}
                </h2>
                <p className="text-xs text-slate-500">
                  {adim === "secim" &&
                    "1 / 2 • Tarih, misafir ve ekstralar"}
                  {adim === "onay" && "2 / 2 • Misafir bilgileri ve onay"}
                  {adim === "basarili" && "Rezervasyonunuz oluşturuldu"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {adim === "secim" && (
            <div className="mt-3 space-y-2">
              <div className="rounded-xl border border-cyan-200 bg-gradient-to-r from-cyan-50 to-emerald-50 px-3.5 py-2 text-center text-xs font-semibold text-cyan-900">
                {t.freeBanner}
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
                <p className="font-bold">🔌 {t.equipmentNoticeTitle}:</p>
                <p className="mt-0.5 leading-relaxed">
                  {t.equipmentNoticeBody}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ADIM 1: SEÇİM */}
        {adim === "secim" && (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Tarihler */}
              <div>
                <p className="mb-2.5 text-sm font-bold text-slate-800">
                  {t.datesTitle}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      {t.checkIn}
                    </span>
                    <input
                      type="date"
                      min={bugun}
                      value={girisTarihi}
                      onChange={(e) => {
                        const val = e.target.value;
                        setGirisTarihi(val);
                        if (cikisTarihi && val && cikisTarihi <= val) {
                          setCikisTarihi("");
                        }
                      }}
                      className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        gecmisTarihHatasi || alanDoluMu
                          ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                          : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                      }`}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-slate-500">
                      {t.checkOut}
                    </span>
                    <input
                      type="date"
                      min={girisTarihi || bugun}
                      value={cikisTarihi}
                      onChange={(e) => setCikisTarihi(e.target.value)}
                      className={`w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        gecmisTarihHatasi || tarihAralikHatasi || alanDoluMu
                          ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                          : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                      }`}
                    />
                  </label>
                </div>

                {gecmisTarihHatasi ? (
                  <p
                    role="alert"
                    className="mt-2.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-semibold text-red-700"
                  >
                    ⚠️ {t.pastDateError}
                  </p>
                ) : tarihAralikHatasi ? (
                  <p
                    role="alert"
                    className="mt-2.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-semibold text-red-700"
                  >
                    ⚠️ {t.invalidRangeError}
                  </p>
                ) : alanDoluMu ? (
                  <div
                    role="alert"
                    className="mt-2.5 rounded-xl border border-red-300 bg-red-50 px-3.5 py-3 text-center text-xs font-bold text-red-700"
                  >
                    🚫 {t.areaFullError}
                  </div>
                ) : geceSayisi > 0 ? (
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
                    <span>
                      ✓ {geceSayisi} {t.nightsLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700">
                      Alan Müsait ({kalanKapasite}/{MAX_GUNLUK_REZERVASYON} yer)
                    </span>
                  </div>
                ) : (
                  <p className="mt-2 text-center text-xs text-slate-400">
                    {t.selectDatesHint}
                  </p>
                )}

                <p className="mt-2 text-center text-[11px] text-slate-500">
                  🕒 Giriş: <strong>09:00 – 20:00</strong> • Çıkış:{" "}
                  <strong>En geç 12:00</strong> • Gece son giriş:{" "}
                  <strong>23:00</strong>
                </p>
              </div>

              {/* Kişi Sayısı */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-800">
                    {t.guestsTitle}
                  </p>
                  <span className="text-xs text-slate-500">
                    Maks. {kamp.maxKisi} kişi
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-slate-700">
                      {t.adults}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setYetiskinSayisi((v) => Math.max(1, v - 1))
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm font-bold text-slate-900">
                        {yetiskinSayisi}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setYetiskinSayisi((v) =>
                            yetiskinSayisi + cocukSayisi < kamp.maxKisi
                              ? v + 1
                              : v
                          )
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-slate-700">
                      {t.children}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCocukSayisi((v) => Math.max(0, v - 1))
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="w-4 text-center text-sm font-bold text-slate-900">
                        {cocukSayisi}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCocukSayisi((v) =>
                            yetiskinSayisi + cocukSayisi < kamp.maxKisi
                              ? v + 1
                              : v
                          )
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ekstralar */}
              {kamp.kategori === "tahta-cadir" ? (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
                  <p className="text-xs font-semibold leading-relaxed text-amber-900">
                    ✨ Tahta Çadır rezervasyonlarında yatak, yastık, eşya dolabı
                    ve piknik masası fiyata dahildir. Ekstra ekipman seçmenize
                    gerek yoktur.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-2.5 text-sm font-bold text-slate-800">
                    {t.extrasTitle}
                  </p>
                  <div className="space-y-3">
                    {kamp.kategori === "cadir" && (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setKendiCadir("standart")}
                          className={`rounded-xl border-2 p-3 text-left transition ${
                            kendiCadir === "standart"
                              ? "border-emerald-600 bg-emerald-50"
                              : "border-slate-200 bg-white hover:border-emerald-300"
                          }`}
                        >
                          <p className="text-xs font-bold text-slate-900">
                            Standart Çadır
                          </p>
                          <p className="mt-0.5 text-[11px] font-semibold text-emerald-700">
                            {fiyatFormat(kamp.gecelikFiyatSayi)} {t.perNightTag}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => setKendiCadir("buyuk")}
                          className={`rounded-xl border-2 p-3 text-left transition ${
                            kendiCadir === "buyuk"
                              ? "border-emerald-600 bg-emerald-50"
                              : "border-slate-200 bg-white hover:border-emerald-300"
                          }`}
                        >
                          <p className="text-xs font-bold text-slate-900">
                            Büyük / Aile Çadırı
                          </p>
                          <p className="mt-0.5 text-[11px] font-semibold text-emerald-700">
                            {fiyatFormat(BUYUK_CADIR_FIYAT)} {t.perNightTag}
                          </p>
                        </button>
                      </div>
                    )}

                    {/* Adetli Ekstralar */}
                    <div className="space-y-2">
                      {kamp.kategori === "cadir" && (
                        <>
                          <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                Sünger Yatak
                              </p>
                              <p className="text-xs text-slate-500">
                                +{fiyatFormat(EKSTRA_FIYATLAR.sungerYatak)}{" "}
                                {t.perNightTag} / adet
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setSungerYatakAdet((v) => Math.max(0, v - 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                              >
                                −
                              </button>
                              <span className="w-5 text-center text-sm font-bold text-slate-900">
                                {sungerYatakAdet}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setSungerYatakAdet((v) => Math.min(4, v + 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                Sünger Yastık
                              </p>
                              <p className="text-xs font-semibold text-emerald-600">
                                {t.freeTag}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setSungerYastikAdet((v) => Math.max(0, v - 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                              >
                                −
                              </button>
                              <span className="w-5 text-center text-sm font-bold text-slate-900">
                                {sungerYastikAdet}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setSungerYastikAdet((v) => Math.min(4, v + 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </>
                      )}

                      <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Masa
                          </p>
                          <p className="text-xs text-slate-500">
                            +{fiyatFormat(EKSTRA_FIYATLAR.masa)}{" "}
                            {t.perNightTag} / adet
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setMasaAdet((v) => Math.max(0, v - 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                          >
                            −
                          </button>
                          <span className="w-5 text-center text-sm font-bold text-slate-900">
                            {masaAdet}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setMasaAdet((v) => Math.min(2, v + 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-3.5 py-3 transition hover:border-emerald-300 hover:bg-emerald-50/40">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            Mini Buzdolabı
                          </p>
                          <p className="text-xs text-slate-500">
                            +{fiyatFormat(EKSTRA_FIYATLAR.buzdolabi)}{" "}
                            {t.perNightTag}
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={buzdolabi}
                          onChange={(e) => setBuzdolabi(e.target.checked)}
                          className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Alt Özet & Devam Butonu */}
            <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-end justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-500">
                    {t.totalLabel}
                  </span>
                  {geceSayisi > 0 && !alanDoluMu && (
                    <p className="text-xs font-medium text-emerald-700">
                      {fiyatFormat(gunlukTutar)} × {geceSayisi} gece
                    </p>
                  )}
                </div>
                <span className="text-2xl font-extrabold text-emerald-700">
                  {fiyatFormat(toplamTutar)}
                </span>
              </div>
              <button
                type="button"
                disabled={!secimTamam}
                onClick={() => {
                  setFormHata("");
                  setAdim("onay");
                }}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3.5 text-sm font-bold text-white shadow-md transition hover:from-emerald-500 hover:to-teal-500 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-400 disabled:shadow-none"
              >
                {alanDoluMu ? "Alanımız Dolu" : t.continueBtn}
              </button>
            </div>
          </>
        )}

        {/* ADIM 2: MİSAFİR BİLGİLERİ & ONAY */}
        {adim === "onay" && (
          <form
            onSubmit={rezervasyonuTamamla}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Rezervasyon Özeti */}
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 text-xs">
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>{kamp.ad}</span>
                  <span className="text-sm text-emerald-700">
                    {fiyatFormat(toplamTutar)}
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-slate-600">
                  <p>
                    📅 {girisTarihi} → {cikisTarihi} ({geceSayisi} gece)
                  </p>
                  <p>
                    👥 {yetiskinSayisi} Yetişkin
                    {cocukSayisi > 0 ? `, ${cocukSayisi} Çocuk` : ""}
                  </p>
                  {ekstralarListesi.length > 0 && (
                    <p>🎒 {ekstralarListesi.join(" • ")}</p>
                  )}
                </div>
              </div>

              {/* Ekipman & Saat Hatırlatması */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950 space-y-1.5">
                <p className="font-bold">⚠️ Gelirken Unutmayın:</p>
                <p>
                  • Yanınızda mutlaka <strong>en az 10 metre üçlü priz</strong>{" "}
                  ve <strong>küçük bir aydınlatma lambası</strong> getirin.
                </p>
                <p>
                  • Giriş: <strong>09:00 – 20:00</strong> | Çıkış:{" "}
                  <strong>En geç 12:00</strong> | Gece alana son giriş:{" "}
                  <strong>23:00</strong>.
                </p>
                <p>
                  • Ateş/mangal sadece izin verilen belirli aylarda ve belirli
                  saatlerde yakılabilir; bunun dışında yasaktır.
                </p>
              </div>

              {/* Giriş Yapmamış Kullanıcı Uyarısı */}
              {!user && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-xs font-semibold text-amber-900">
                    Rezervasyonunuzu hesabınıza bağlamak ve &ldquo;Profilim&rdquo;
                    sayfasından takip etmek için giriş yapmanız gerekir.
                    Seçimleriniz kaybolmaz.
                  </p>
                  <button
                    type="button"
                    onClick={onRequireAuth}
                    className="mt-2.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-amber-500"
                  >
                    Giriş Yap / Üye Ol
                  </button>
                </div>
              )}

              {formHata && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {formHata}
                </div>
              )}

              {/* Misafir İletişim Bilgileri */}
              <div className="space-y-3">
                <p className="text-sm font-bold text-slate-800">
                  Misafir İletişim Bilgileri
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      value={misafirAd}
                      onChange={(e) => setMisafirAd(e.target.value)}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      value={misafirTelefon}
                      onChange={(e) => setMisafirTelefon(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    E-posta Adresi *
                  </label>
                  <input
                    type="email"
                    value={misafirEmail}
                    onChange={(e) => setMisafirEmail(e.target.value)}
                    placeholder="ornek@mail.com"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Özel Not (İsteğe bağlı)
                  </label>
                  <input
                    type="text"
                    value={misafirNot}
                    onChange={(e) => setMisafirNot(e.target.value)}
                    placeholder="Örn: Tahmini varış saatimiz 14:00"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              {/* Ödeme Tercihi */}
              <div className="space-y-3">
                <p className="text-sm font-bold text-slate-800">
                  Ödeme Seçeneği
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOdemeYontemi("tesiste")}
                    className={`rounded-xl border-2 p-3 text-left transition ${
                      odemeYontemi === "tesiste"
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-slate-200 hover:border-emerald-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">
                      🏕️ Tesiste Ödeme
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Ön rezervasyon, girişte ödeme
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOdemeYontemi("kart_demo")}
                    className={`rounded-xl border-2 p-3 text-left transition ${
                      odemeYontemi === "kart_demo"
                        ? "border-emerald-600 bg-emerald-50"
                        : "border-slate-200 hover:border-emerald-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900">
                      💳 Kartla Öde (Demo)
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      3D Secure yakında aktif
                    </p>
                  </button>
                </div>

                {odemeYontemi === "kart_demo" && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="rounded-lg bg-amber-100 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900">
                      ℹ️ Demo Modu: Gerçek çekim yapılmaz ve kart bilgileriniz
                      veritabanına kaydedilmez.
                    </p>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Kart Üzerindeki İsim
                      </label>
                      <input
                        type="text"
                        placeholder="Örn: Ahmet Yılmaz"
                        value={kartIsim}
                        onChange={(e) => setKartIsim(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Kart Numarası
                      </label>
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                        value={kartNumara}
                        onChange={(e) => {
                          const r = e.target.value.replace(/\D/g, "").slice(0, 16);
                          setKartNumara(r.replace(/(\d{4})(?=\d)/g, "$1 "));
                        }}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm tracking-widest text-slate-900"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-600">
                          Son Kullanma (AA/YY)
                        </label>
                        <input
                          type="text"
                          placeholder="12/28"
                          maxLength={5}
                          value={sonKullanma}
                          onChange={(e) => {
                            let r = e.target.value.replace(/\D/g, "").slice(0, 4);
                            if (r.length > 2) r = r.slice(0, 2) + "/" + r.slice(2);
                            setSonKullanma(r);
                          }}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-slate-600">
                          CVV
                        </label>
                        <input
                          type="password"
                          placeholder="***"
                          maxLength={3}
                          value={cvv}
                          onChange={(e) =>
                            setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                          }
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* KVKK & Kurallar Onayı */}
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 p-3 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={kosulOnay}
                  onChange={(e) => setKosulOnay(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  <strong>Konaklama kurallarını</strong> (Giriş 09:00–20:00,
                  Çıkış 12:00, gece son giriş 23:00, ateş/mangal kuralları),{" "}
                  <strong>10 m üçlü priz &amp; lamba</strong> uyarısını ve{" "}
                  <strong>KVKK Aydınlatma Metni</strong>&apos;ni okudum, onaylıyorum.
                </span>
              </label>
            </div>

            <div className="flex gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => {
                  setFormHata("");
                  setAdim("secim");
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                ← Geri
              </button>
              <button
                type="submit"
                disabled={kaydediliyor}
                className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-500 disabled:opacity-60"
              >
                {kaydediliyor
                  ? "Kaydediliyor..."
                  : odemeYontemi === "tesiste"
                    ? `Rezervasyonu Onayla (${fiyatFormat(toplamTutar)})`
                    : `${fiyatFormat(toplamTutar)} Öde ve Tamamla`}
              </button>
            </div>
          </form>
        )}

        {/* ADIM 3: BAŞARILI */}
        {adim === "basarili" && (
          <div className="space-y-4 overflow-y-auto p-6 text-center sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-700">
              ✓
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">
                Rezervasyonunuz Alındı!
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Dikilitaş Kamp Alanı&apos;nda sizi ağırlamak için sabırsızlanıyoruz.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Rezervasyon Kodunuz
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold tracking-widest text-slate-900">
                {olusturulanKod}
              </p>
              <div className="mt-3 space-y-1 border-t border-emerald-200/70 pt-3 text-xs text-slate-700">
                <p>
                  <strong>{kamp.ad}</strong>
                </p>
                <p>
                  {girisTarihi} → {cikisTarihi} ({geceSayisi} Gece) •{" "}
                  <strong>{fiyatFormat(toplamTutar)}</strong>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left text-xs text-amber-950 space-y-1">
              <p className="font-bold">🔌 Önemli Hatırlatma:</p>
              <p>
                • Gelirken <strong>en az 10 metre üçlü priz</strong> ve{" "}
                <strong>küçük bir aydınlatma lambası</strong> getirmeyi unutmayın.
              </p>
              <p>
                • Giriş: <strong>09:00 – 20:00</strong> | Çıkış:{" "}
                <strong>12:00</strong> | Alışveriş vb. dönüşlerde son giriş:{" "}
                <strong>23:00</strong>.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/profil"
                onClick={onClose}
                className="flex-1 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
              >
                Rezervasyonlarıma Git
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ana Sayfada Kal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
