"use client";

import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";
import {
  DISPLAY_PHONE,
  GOOGLE_REVIEW_URL,
  WHATSAPP_URL,
} from "./WhatsAppButton";

export default function LocationSection({
  t,
}: {
  t: Dictionary["location"];
}) {
  return (
    <section id="konum" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2 text-slate-600">{t.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1ebe5d]"
            >
              <span>💬</span>
              <span>WhatsApp&apos;a Geç</span>
            </a>
            <a
              href="https://maps.app.goo.gl/DHvwZmA3N452NNH88"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-500"
            >
              <span>📍</span>
              <span>{t.directionsBtn}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Bilgi Kartları */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  📍 {t.addressLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {t.addressText}
                </p>
              </div>
              <div className="h-px bg-emerald-100" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  🚗 {t.accessLabel}
                </p>
                <p className="mt-1 text-sm text-slate-700">{t.accessText}</p>
              </div>
              <div className="h-px bg-emerald-100" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  🕒 {t.checkInLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {t.checkInText}
                </p>
              </div>
              <div className="h-px bg-emerald-100" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  🌙 {t.gateRuleLabel}
                </p>
                <p className="mt-1 text-sm text-slate-700">{t.gateRuleText}</p>
              </div>
              <div className="h-px bg-emerald-100" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  📞 İletişim &amp; WhatsApp
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <a
                    href="tel:+905161683300"
                    className="text-sm font-bold text-slate-900 hover:text-emerald-700"
                  >
                    {DISPLAY_PHONE}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-3 py-1 text-xs font-bold text-white hover:bg-[#1ebe5d]"
                  >
                    WhatsApp&apos;a Geç
                  </a>
                </div>
              </div>
              <div className="h-px bg-emerald-100" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  ⭐ Öneri, İstek &amp; Şikayet
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-amber-700 hover:underline"
                  >
                    Google&apos;da Yorum Yaz →
                  </a>
                  <Link
                    href="/qr"
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    QR Afişi Gör
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="relative z-0 isolate overflow-hidden rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
            <iframe
              src="https://maps.google.com/maps?q=36.0899,32.9221&hl=tr&z=15&output=embed"
              width="100%"
              height="460"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dikilitaş Kamp Alanı Harita Konumu"
              className="h-full min-h-[380px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
