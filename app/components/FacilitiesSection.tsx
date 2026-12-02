"use client";

import { CAMP_RULES, FACILITIES } from "@/lib/kampData";
import type { Dictionary } from "@/lib/i18n";

export default function FacilitiesSection({
  t,
}: {
  t: Dictionary["facilities"];
}) {
  return (
    <section
      id="imkanlar"
      className="scroll-mt-20 border-y border-emerald-100/80 bg-emerald-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-2 text-slate-600">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACILITIES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                {item.icon}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Kamp Kuralları Kartı */}
        <div className="mt-10 rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 via-white to-emerald-50/50 p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg">
              📋
            </span>
            <h3 className="text-lg font-bold text-slate-900">{t.rulesTitle}</h3>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAMP_RULES.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl border border-white bg-white/80 p-4 shadow-xs"
              >
                <p className="text-sm font-bold text-slate-900">{rule.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
