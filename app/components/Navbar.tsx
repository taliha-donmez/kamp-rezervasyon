"use client";

import { useState } from "react";
import Link from "next/link";
import type { User } from "firebase/auth";
import { LANGUAGES, type Dictionary, type Lang } from "@/lib/i18n";

type NavbarProps = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary["nav"];
  user: User | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onSignOut: () => void;
};

export default function Navbar({
  lang,
  setLang,
  t,
  user,
  isAdmin,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navLinks = [
    { href: "#alanlar", label: t.areas },
    { href: "#imkanlar", label: t.facilities },
    { href: "#galeri", label: t.gallery },
    { href: "#sss", label: t.faq },
    { href: "#konum", label: t.location },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <nav className="sticky top-0 z-50 border-b border-emerald-100/90 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Marka / Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-lg text-white shadow-sm shadow-emerald-200 transition-transform group-hover:scale-105">
            🌲
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              Dikilitaş Kamp
            </span>
            <span className="block text-[11px] font-medium text-emerald-700">
              Bozyazı • Tabiat Parkı
            </span>
          </div>
        </Link>

        {/* Masaüstü Menü Linkleri */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Sağ Aksiyonlar: Dil Seçici + Hesap */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Temiz Yerel Dil Seçici */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label="Dil seçin"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-300 hover:text-emerald-700"
            >
              <span>🌐</span>
              <span>{currentLang.label}</span>
              <svg
                className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                  langMenuOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {langMenuOpen && (
              <>
                <button
                  type="button"
                  aria-label="Dil menüsünü kapat"
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setLangMenuOpen(false)}
                />
                <div className="absolute right-0 z-20 mt-2 w-36 overflow-hidden rounded-xl border border-slate-100 bg-white py-1 shadow-xl">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium transition ${
                        lang === l.code
                          ? "bg-emerald-50 font-semibold text-emerald-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{l.name}</span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {l.label}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Kullanıcı Girişi / Profil */}
          {user ? (
            <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1.5 pr-3 shadow-xs sm:flex">
              {user.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.photoURL}
                  alt="Profil"
                  className="h-7 w-7 rounded-full border border-emerald-200 object-cover"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                  {(user.displayName || user.email || "K")[0].toUpperCase()}
                </div>
              )}
              <Link
                href="/profil"
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
              >
                {t.profile}
              </Link>
              {isAdmin && (
                <>
                  <span className="h-3.5 w-px bg-slate-200" />
                  <Link
                    href="/admin"
                    className="text-xs font-semibold text-amber-700 hover:text-amber-900"
                  >
                    {t.admin}
                  </Link>
                </>
              )}
              <span className="h-3.5 w-px bg-slate-200" />
              <button
                type="button"
                onClick={onSignOut}
                className="text-xs font-medium text-slate-500 transition hover:text-red-600"
              >
                {t.logout}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-500 sm:inline-flex"
            >
              {t.login}
            </button>
          )}

          {/* Mobil Menü Butonu */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menüyü aç"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 lg:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      {mobileMenuOpen && (
        <div className="border-t border-emerald-100 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-3 border-t border-slate-100 pt-3">
            {user ? (
              <div className="flex flex-col gap-2">
                <p className="px-3 text-xs font-medium text-slate-500">
                  {user.displayName || user.email}
                </p>
                <div className="flex flex-wrap gap-2 px-2">
                  <Link
                    href="/profil"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700"
                  >
                    {t.profile}
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800"
                    >
                      {t.admin}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignOut();
                    }}
                    className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-600"
                  >
                    {t.logout}
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                {t.login}
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
