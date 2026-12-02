"use client";

import { useEffect, useState } from "react";
import { GALLERY_ITEMS } from "@/lib/kampData";
import type { Dictionary } from "@/lib/i18n";

export default function GallerySection({ t }: { t: Dictionary["gallery"] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = [
    "Tümü",
    ...Array.from(new Set(GALLERY_ITEMS.map((item) => item.category))),
  ];

  const filtered =
    selectedCategory === "Tümü"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <section id="galeri" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2 text-slate-600">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => {
            const isWideOnDesktop =
              selectedCategory === "Tümü" &&
              (idx === 0 || idx === 1 || idx === 6 || idx === 7);

            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 text-left shadow-xs transition hover:shadow-xl ${
                  isWideOnDesktop
                    ? "aspect-[4/3] lg:col-span-2 lg:aspect-[16/10]"
                    : "aspect-[4/3]"
                }`}
              >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 backdrop-blur-xs">
                {item.category}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-sm font-medium text-white drop-shadow-xs">
                  {item.caption}
                </p>
              </div>
            </button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">{t.zoomHint}</p>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"
            aria-label="Kapat"
          >
            <svg
              className="h-6 w-6"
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

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length
                  )
                }
                className="absolute left-3 sm:left-6 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/25"
                aria-label="Önceki fotoğraf"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % filtered.length)
                }
                className="absolute right-3 sm:right-6 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/25"
                aria-label="Sonraki fotoğraf"
              >
                ›
              </button>
            </>
          )}

          <div className="flex max-h-[88vh] max-w-4xl flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-white">
              <p className="text-sm font-semibold sm:text-base">
                {activeItem.caption}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {activeIndex + 1} / {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
