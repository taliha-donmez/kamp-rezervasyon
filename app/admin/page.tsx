"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { KROKI_SUTUN, bugunStr, fiyatFormat } from "@/lib/kampData";

type AdminRezervasyon = {
  id: string;
  rezervasyonKodu?: string;
  kullaniciAdi: string;
  telefon?: string;
  email?: string;
  kampAdi: string;
  girisTarihi: string;
  cikisTarihi: string;
  yetiskinSayisi?: number;
  cocukSayisi?: number;
  ekstralarOzeti?: string[];
  odemeYontemi?: string;
  not?: string;
  durum?: string;
  parsel?: { satir: number; sutun: number } | null;
  parselNo?: number | null;
  toplamTutar: number;
  kayitZamani: string;
};

export default function AdminPanel() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();
  const [rezervasyonlar, setRezervasyonlar] = useState<AdminRezervasyon[]>([]);
  const [arama, setArama] = useState("");
  const [turFiltre, setTurFiltre] = useState("Tümü");
  const [silOnayId, setSilOnayId] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push("/");
    }
  }, [user, isAdmin, loading, router]);

  useEffect(() => {
    if (!isAdmin) return;
    const unsubscribe = onSnapshot(
      collection(db, "rezervasyonlar"),
      (snapshot) => {
        const veriler = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as AdminRezervasyon[];

        veriler.sort(
          (a, b) =>
            new Date(b.kayitZamani || 0).getTime() -
            new Date(a.kayitZamani || 0).getTime()
        );
        setRezervasyonlar(veriler);
      }
    );
    return () => unsubscribe();
  }, [isAdmin]);

  const rezervasyonSil = async (id: string) => {
    await deleteDoc(doc(db, "rezervasyonlar", id));
    setSilOnayId(null);
  };

  const bugun = bugunStr();

  const istatistikler = useMemo(() => {
    const aktifler = rezervasyonlar.filter((r) => r.durum !== "iptal");
    const yaklasan = aktifler.filter((r) => (r.cikisTarihi || "") >= bugun);
    const toplamGelir = aktifler.reduce(
      (sum, r) => sum + (Number(r.toplamTutar) || 0),
      0
    );
    return {
      toplam: rezervasyonlar.length,
      yaklasan: yaklasan.length,
      iptal: rezervasyonlar.length - aktifler.length,
      toplamGelir,
    };
  }, [rezervasyonlar, bugun]);

  const filtrelenmis = useMemo(() => {
    const q = arama.trim().toLocaleLowerCase("tr-TR");
    return rezervasyonlar.filter((r) => {
      const turUygun = turFiltre === "Tümü" || r.kampAdi === turFiltre;
      if (!turUygun) return false;
      if (!q) return true;
      return (
        (r.kullaniciAdi || "").toLocaleLowerCase("tr-TR").includes(q) ||
        (r.telefon || "").toLowerCase().includes(q) ||
        (r.email || "").toLowerCase().includes(q) ||
        (r.rezervasyonKodu || "").toLowerCase().includes(q)
      );
    });
  }, [rezervasyonlar, arama, turFiltre]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center font-bold text-emerald-600">
        Yetkiler kontrol ediliyor...
      </div>
    );
  }
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Başlık */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Dikilitaş Yönetim Paneli
            </h1>
            <p className="text-sm text-slate-500">
              Tüm kamp rezervasyonlarını, gelir özetini ve misafir bilgilerini
              yönetin.
            </p>
          </div>
          <Link
            href="/"
            className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-emerald-500 md:w-auto"
          >
            ← Ana Sayfaya Dön
          </Link>
        </div>

        {/* KPI Özet Kartları */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">
              Toplam Rezervasyon
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {istatistikler.toplam}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-emerald-700">
              Aktif / Yaklaşan
            </p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-700">
              {istatistikler.yaklasan}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">
              Toplam Gelir (Aktif)
            </p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-700">
              {fiyatFormat(istatistikler.toplamGelir)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold text-slate-500">İptal Edilen</p>
            <p className="mt-1 text-3xl font-extrabold text-red-600">
              {istatistikler.iptal}
            </p>
          </div>
        </div>

        {/* Arama ve Filtre Çubuğu */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="İsim, telefon, e-posta veya PNR kodu ile ara..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none sm:max-w-sm"
          />
          <div className="flex flex-wrap gap-2">
            {["Tümü", "Çadır Alanı", "Karavan Alanı", "Tahta Çadır"].map(
              (tur) => (
                <button
                  key={tur}
                  type="button"
                  onClick={() => setTurFiltre(tur)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    turFiltre === tur
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tur}
                </button>
              )
            )}
          </div>
        </div>

        {/* Masaüstü Tablo */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs md:block">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-emerald-50 text-xs uppercase text-emerald-900">
              <tr>
                <th className="px-5 py-4 font-bold">Misafir / İletişim</th>
                <th className="px-5 py-4 font-bold">Kamp Alanı / Parsel</th>
                <th className="px-5 py-4 font-bold">Tarihler</th>
                <th className="px-5 py-4 font-bold">Tutar / Durum</th>
                <th className="px-5 py-4 text-right font-bold">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtrelenmis.map((rez) => {
                const pNo =
                  rez.parselNo ??
                  (rez.parsel
                    ? rez.parsel.satir * KROKI_SUTUN + rez.parsel.sutun + 1
                    : null);
                const iptalMi = rez.durum === "iptal";

                return (
                  <tr key={rez.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">
                        {rez.kullaniciAdi}
                      </p>
                      {rez.telefon && (
                        <p className="text-xs text-slate-500">📞 {rez.telefon}</p>
                      )}
                      {rez.rezervasyonKodu && (
                        <span className="mt-1 inline-block rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                          {rez.rezervasyonKodu}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {rez.kampAdi}
                        {pNo && (
                          <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs">
                            P{pNo}
                          </span>
                        )}
                      </p>
                      {rez.ekstralarOzeti && rez.ekstralarOzeti.length > 0 && (
                        <p className="mt-1 text-xs text-slate-500">
                          {rez.ekstralarOzeti.join(", ")}
                        </p>
                      )}
                      {rez.not && (
                        <p className="mt-1 text-xs italic text-amber-700">
                          Not: {rez.not}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800">
                        {rez.girisTarihi} → {rez.cikisTarihi}
                      </p>
                      {rez.yetiskinSayisi && (
                        <p className="text-xs text-slate-500">
                          {rez.yetiskinSayisi} Yetişkin
                          {rez.cocukSayisi ? `, ${rez.cocukSayisi} Çocuk` : ""}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-emerald-700">
                        {fiyatFormat(rez.toplamTutar || 0)}
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          iptalMi
                            ? "bg-red-100 text-red-700"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {iptalMi ? "İptal" : rez.odemeYontemi || "Onaylı"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {silOnayId === rez.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => rezervasyonSil(rez.id)}
                            className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-500"
                          >
                            Sil
                          </button>
                          <button
                            type="button"
                            onClick={() => setSilOnayId(null)}
                            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
                          >
                            İptal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSilOnayId(rez.id)}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          Kaydı Sil
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtrelenmis.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    Filtreye uygun rezervasyon bulunamadı.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobil Kartlar */}
        <div className="flex flex-col gap-4 md:hidden">
          {filtrelenmis.map((rez) => {
            const pNo =
              rez.parselNo ??
              (rez.parsel
                ? rez.parsel.satir * KROKI_SUTUN + rez.parsel.sutun + 1
                : null);

            return (
              <div
                key={rez.id}
                className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="font-bold text-slate-900">
                      {rez.kullaniciAdi}
                    </p>
                    {rez.telefon && (
                      <p className="text-xs text-slate-500">📞 {rez.telefon}</p>
                    )}
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    {fiyatFormat(rez.toplamTutar || 0)}
                  </span>
                </div>
                <div className="space-y-1 text-xs text-slate-600">
                  <p>
                    <strong>Alan:</strong> {rez.kampAdi}
                    {pNo ? ` (Parsel ${pNo})` : ""}
                  </p>
                  <p>
                    <strong>Tarih:</strong> {rez.girisTarihi} →{" "}
                    {rez.cikisTarihi}
                  </p>
                  {rez.rezervasyonKodu && (
                    <p>
                      <strong>Kod:</strong> {rez.rezervasyonKodu}
                    </p>
                  )}
                </div>
                <div className="flex justify-end">
                  {silOnayId === rez.id ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => rezervasyonSil(rez.id)}
                        className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white"
                      >
                        Evet, Sil
                      </button>
                      <button
                        type="button"
                        onClick={() => setSilOnayId(null)}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                      >
                        Vazgeç
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSilOnayId(rez.id)}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Kaydı Sil
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
