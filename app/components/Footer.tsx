"use client";

import { useState } from "react";
import Link from "next/link";
import type { Dictionary } from "@/lib/i18n";
import {
  DISPLAY_PHONE,
  GOOGLE_REVIEW_URL,
  WHATSAPP_URL,
} from "./WhatsAppButton";

export default function Footer({
  t,
  navT,
}: {
  t: Dictionary["footer"];
  navT: Dictionary["nav"];
}) {
  const [legalModal, setLegalModal] = useState<"kvkk" | "iptal" | null>(null);

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marka */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-lg text-white">
                🌲
              </span>
              <div>
                <p className="text-base font-bold text-white">
                  Dikilitaş Kamp Alanı
                </p>
                <p className="text-xs text-emerald-400">
                  Dikilitaş Tabiat Parkı • Bozyazı, Mersin
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {t.tagline}
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              {t.quickLinks}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#alanlar" className="transition hover:text-emerald-400">
                  {navT.areas}
                </a>
              </li>
              <li>
                <a
                  href="#imkanlar"
                  className="transition hover:text-emerald-400"
                >
                  {navT.facilities}
                </a>
              </li>
              <li>
                <a href="#galeri" className="transition hover:text-emerald-400">
                  {navT.gallery}
                </a>
              </li>
              <li>
                <a href="#sss" className="transition hover:text-emerald-400">
                  {navT.faq}
                </a>
              </li>
              <li>
                <a href="#konum" className="transition hover:text-emerald-400">
                  {navT.location}
                </a>
              </li>
            </ul>
          </div>

          {/* İletişim & Yasal */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              {t.contactTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>📍 Bozyazı / Mersin (D400 Sahil Yolu)</li>
              <li>
                <a
                  href="tel:+905161683300"
                  className="font-semibold text-white hover:text-emerald-400"
                >
                  📞 {DISPLAY_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#1ebe5d]"
                >
                  <span>💬</span>
                  <span>WhatsApp&apos;a Geç</span>
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:underline"
                >
                  ⭐ Google&apos;da Değerlendir (Öneri / Şikayet) →
                </a>
              </li>
              <li>
                <Link
                  href="/qr"
                  className="text-emerald-400 hover:underline"
                >
                  📱 Değerlendirme QR Kodu (Yazdır / İndir)
                </Link>
              </li>
            </ul>

            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white">
              {t.legalTitle}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal("kvkk")}
                  className="text-left text-slate-400 transition hover:text-emerald-400"
                >
                  {t.kvkk}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal("iptal")}
                  className="text-left text-slate-400 transition hover:text-emerald-400"
                >
                  {t.cancellation}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {t.rights}</p>
          <p>Doğada unutulmaz anılar 🌲🌊</p>
        </div>
      </div>

      {/* Yasal Bilgilendirme Modalı */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-slate-700 shadow-2xl">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Kapat"
            >
              ✕
            </button>

            {legalModal === "kvkk" ? (
              <>
                <h3 className="text-lg font-bold text-slate-900">
                  KVKK Aydınlatma Metni
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <p>
                    Dikilitaş Kamp Alanı olarak rezervasyon oluşturma ve konaklama
                    süreçlerinde paylaştığınız ad-soyad, e-posta ve telefon
                    bilgileriniz yalnızca rezervasyon kaydının oluşturulması,
                    size bilgilendirme yapılması ve yasal konaklama bildirimlerinin
                    yerine getirilmesi amacıyla işlenmektedir.
                  </p>
                  <p>
                    Kişisel verileriniz üçüncü taraflarla ticari amaçla paylaşılmaz
                    ve KVKK kapsamındaki haklarınız doğrultusunda silme veya
                    güncelleme talebinde bulunabilirsiniz.
                  </p>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-lg font-bold text-slate-900">
                  İptal ve Konaklama Koşulları
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <p>
                    • <strong>Giriş &amp; Çıkış Saatleri:</strong> Alana girişler{" "}
                    <strong>09:00 – 20:00</strong> saatleri arasında yapılır.
                    Çıkış saati öğlen en geç <strong>12:00</strong>&apos;dir.
                  </p>
                  <p>
                    • <strong>Gece Alana Dönüş:</strong> Alışveriş vb. ihtiyaçlar
                    için dışarı çıkan misafirlerimizin en geç akşam{" "}
                    <strong>23:00</strong>&apos;te alana giriş yapmaları
                    gerekmektedir.
                  </p>
                  <p>
                    • <strong>Mangal &amp; Ateş Kuralı:</strong> Ateş ve mangal
                    yalnızca orman güvenliği kapsamında izin verilen{" "}
                    <strong>belirli aylarda ve belirli saatlerde</strong>{" "}
                    yakılabilir; bunun dışında ateş yakmak kesinlikle yasaktır.
                  </p>
                  <p>
                    • <strong>Getirilmesi Gereken Ekipman:</strong> Elektrik
                    hattından yararlanabilmek için yanınızda{" "}
                    <strong>en az 10 metre üçlü priz</strong> ve{" "}
                    <strong>küçük bir aydınlatma lambası</strong> getirmeniz
                    gerekmektedir.
                  </p>
                  <p>
                    • <strong>Kapasite &amp; İptal:</strong> Kamp alanımız aynı
                    anda en fazla <strong>150 rezervasyon</strong> kabul
                    etmektedir. Giriş tarihinden en az 48 saat önce ücretsiz
                    iptal veya tarih değişikliği yapılabilir.
                  </p>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Anladım
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
