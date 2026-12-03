"use client";

import Link from "next/link";
import {
  DISPLAY_PHONE,
  GOOGLE_REVIEW_URL,
  WHATSAPP_URL,
} from "../components/WhatsAppButton";

export default function QrCodePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-slate-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Üst Araç Çubuğu (Yazdırırken gizlenir) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
          >
            ← Ana Sayfaya Dön
          </Link>
          <div className="flex flex-wrap gap-2">
            <a
              href="/images/dikilitas-yorum-qr-afis.png"
              download="dikilitas-yorum-qr-afis.png"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Afiş İndir (PNG)
            </a>
            <a
              href="/images/dikilitas-google-yorum-qr.png"
              download="dikilitas-google-yorum-qr.png"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Sade QR İndir
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
            >
              🖨️ Yazdır / PDF
            </button>
          </div>
        </div>

        {/* Baskıya Hazır Kart */}
        <div className="overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-xl print:border-0 print:shadow-none">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-600 px-6 py-8 text-center text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Bozyazı • Mersin • Tabiat Parkı
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
              DİKİLİTAŞ KAMP ALANI
            </h1>
          </div>

          <div className="px-6 py-8 text-center sm:px-10">
            <h2 className="text-2xl font-bold text-slate-900">
              Görüşleriniz Bizim İçin Değerli!
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              Öneri, eleştiri, istek ve şikayetlerinizi Google üzerinden bizimle
              paylaşmak için telefon kameranızla aşağıdaki QR kodu okutun.
            </p>

            <div className="mt-4 text-3xl tracking-widest text-amber-400">
              ★★★★★
            </div>

            <div className="mx-auto mt-6 inline-block rounded-2xl border-4 border-emerald-500 bg-white p-4 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dikilitas-google-yorum-qr.png"
                alt="Dikilitaş Kamp Alanı Google Değerlendirme QR Kodu"
                className="h-64 w-64 sm:h-72 sm:w-72"
              />
            </div>

            <p className="mt-5 text-sm font-bold text-emerald-700">
              Kameranızı okutun → Doğrudan Google Değerlendirme ekranı açılır
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 print:hidden">
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-amber-600"
              >
                ⭐ Google Değerlendirme Linkini Test Et
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1ebe5d]"
              >
                WhatsApp&apos;a Geç ({DISPLAY_PHONE})
              </a>
            </div>

            <p className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-600">
              İletişim &amp; WhatsApp: {DISPLAY_PHONE}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
