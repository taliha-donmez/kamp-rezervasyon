"use client";

import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { db } from "../../firebase";
import { useAuth } from "../../hooks/useAuth";
import { KROKI_SUTUN, bugunStr, fiyatFormat } from "@/lib/kampData";

type Rezervasyon = {
  id: string;
  rezervasyonKodu?: string;
  kampAdi: string;
  girisTarihi: string;
  cikisTarihi: string;
  parsel?: { satir: number; sutun: number } | null;
  parselNo?: number | null;
  denizeUzaklik?: number | null;
  yetiskinSayisi?: number;
  cocukSayisi?: number;
  ekstralarOzeti?: string[];
  odemeYontemi?: string;
  telefon?: string;
  not?: string;
  durum?: string;
  toplamTutar: number;
  kayitZamani: string;
};

type DurumKey = "yaklasan" | "devam" | "tamamlandi" | "iptal";

const DURUM_ETIKET: Record<DurumKey, { yazi: string; sinif: string }> = {
  yaklasan: { yazi: "Yaklaşan", sinif: "bg-amber-100 text-amber-800" },
  devam: {
    yazi: "Konaklama Sürüyor",
    sinif: "bg-emerald-100 text-emerald-800",
  },
  tamamlandi: { yazi: "Tamamlandı", sinif: "bg-slate-100 text-slate-600" },
  iptal: { yazi: "İptal Edildi", sinif: "bg-red-100 text-red-700" },
};

function tarihGoster(tarih: string): string {
  const [y, a, g] = tarih.split("-").map(Number);
  if (!y || !a || !g) return tarih;
  return new Date(y, a - 1, g).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function geceSayisiHesapla(giris: string, cikis: string): number {
  const [gy, ga, gg] = giris.split("-").map(Number);
  const [cy, ca, cg] = cikis.split("-").map(Number);
  if (!gy || !cy) return 0;
  const fark = (Date.UTC(cy, ca - 1, cg) - Date.UTC(gy, ga - 1, gg)) / 86400000;
  return fark > 0 ? fark : 0;
}

function durumBul(rez: Rezervasyon, bugun: string): DurumKey {
  if (rez.durum === "iptal") return "iptal";
  if (rez.cikisTarihi < bugun) return "tamamlandi";
  if (rez.girisTarihi <= bugun) return "devam";
  return "yaklasan";
}

export default function ProfilSayfasi() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [rezervasyonlar, setRezervasyonlar] = useState<Rezervasyon[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);
  const [iptalOnayId, setIptalOnayId] = useState<string | null>(null);
  const [islemId, setIslemId] = useState<string | null>(null);
  const [mesaj, setMesaj] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "rezervasyonlar"),
      where("kullaniciId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const veriler = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as Rezervasyon[];

        veriler.sort((a, b) =>
          (b.girisTarihi || "").localeCompare(a.girisTarihi || "")
        );

        setRezervasyonlar(veriler);
        setHata(false);
        setYukleniyor(false);
      },
      (error) => {
        console.error("Rezervasyonlar alınamadı:", error);
        setHata(true);
        setYukleniyor(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const rezervasyonIptalEt = async (id: string) => {
    setIslemId(id);
    setMesaj(null);
    try {
      await updateDoc(doc(db, "rezervasyonlar", id), {
        durum: "iptal",
        iptalZamani: new Date().toISOString(),
      });
      setIptalOnayId(null);
      setMesaj("Rezervasyonunuz iptal edildi ve parsel yeniden müsait hale getirildi.");
    } catch (err) {
      console.error("İptal hatası:", err);
      setMesaj("İptal işlemi sırasında yetki veya bağlantı hatası oluştu.");
    } finally {
      setIslemId(null);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center font-bold text-emerald-600">
        Profil yükleniyor...
      </div>
    );
  }

  const bugun = bugunStr();

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Üst Kart */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.photoURL}
                alt="Profil fotoğrafı"
                className="h-14 w-14 rounded-2xl border border-emerald-200 object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-xl font-bold text-emerald-800">
                {(user.displayName || user.email || "K")[0].toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Profilim</h1>
              <p className="text-sm text-slate-500">
                {user.displayName ? `${user.displayName} • ` : ""}
                {user.email}
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="w-full rounded-xl bg-emerald-600 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-500 md:w-auto"
          >
            ← Ana Sayfaya Dön
          </Link>
        </div>

        {mesaj && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            {mesaj}
          </div>
        )}

        {/* Rezervasyon Listesi */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Rezervasyonlarım
              {rezervasyonlar.length > 0 && (
                <span className="ml-2 text-base font-normal text-slate-400">
                  ({rezervasyonlar.length})
                </span>
              )}
            </h2>
            <Link
              href="/#alanlar"
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              + Yeni Rezervasyon
            </Link>
          </div>

          {yukleniyor && (
            <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center text-slate-500 shadow-xs">
              Rezervasyonlar yükleniyor...
            </div>
          )}

          {!yukleniyor && hata && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center text-sm text-red-700">
              Rezervasyonlarınız şu an alınamadı. Sayfayı yenileyip tekrar
              deneyin.
            </div>
          )}

          {!yukleniyor && !hata && rezervasyonlar.length === 0 && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-xs">
              <p className="text-4xl">🏕️</p>
              <p className="mt-3 text-base font-bold text-slate-900">
                Henüz bir rezervasyonunuz yok
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Dikilitaş&apos;ın kızılçamları ve turkuaz koyu sizi bekliyor.
              </p>
              <Link
                href="/#alanlar"
                className="mt-5 inline-block rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
              >
                Kamp Alanlarını İncele
              </Link>
            </div>
          )}

          {!yukleniyor && !hata && rezervasyonlar.length > 0 && (
            <ul className="space-y-4">
              {rezervasyonlar.map((rez) => {
                const durumKey = durumBul(rez, bugun);
                const durum = DURUM_ETIKET[durumKey];
                const gece = geceSayisiHesapla(
                  rez.girisTarihi,
                  rez.cikisTarihi
                );
                const parselNum =
                  rez.parselNo ??
                  (rez.parsel
                    ? rez.parsel.satir * KROKI_SUTUN + rez.parsel.sutun + 1
                    : null);

                return (
                  <li
                    key={rez.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-emerald-200"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900">
                            {rez.kampAdi}
                          </h3>
                          {parselNum && (
                            <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                              Parsel {parselNum}
                              {rez.denizeUzaklik
                                ? ` (${rez.denizeUzaklik}m)`
                                : ""}
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${durum.sinif}`}
                          >
                            {durum.yazi}
                          </span>
                          {rez.rezervasyonKodu && (
                            <span className="rounded-lg bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800">
                              {rez.rezervasyonKodu}
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-medium text-slate-700">
                          📅 {tarihGoster(rez.girisTarihi)} –{" "}
                          {tarihGoster(rez.cikisTarihi)}
                          {gece > 0 && (
                            <span className="ml-2 text-slate-400">
                              ({gece} gece)
                            </span>
                          )}
                        </p>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                          {rez.yetiskinSayisi && (
                            <span>
                              👥 {rez.yetiskinSayisi} Yetişkin
                              {rez.cocukSayisi
                                ? `, ${rez.cocukSayisi} Çocuk`
                                : ""}
                            </span>
                          )}
                          {rez.odemeYontemi && (
                            <span>💳 {rez.odemeYontemi}</span>
                          )}
                        </div>

                        {rez.ekstralarOzeti && rez.ekstralarOzeti.length > 0 && (
                          <p className="text-xs text-slate-500">
                            🎒 {rez.ekstralarOzeti.join(" • ")}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-row items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <div className="sm:text-right">
                          <p className="text-xs text-slate-500">Toplam Tutar</p>
                          <p className="text-xl font-extrabold text-emerald-700">
                            {fiyatFormat(rez.toplamTutar || 0)}
                          </p>
                        </div>

                        {durumKey === "yaklasan" &&
                          (iptalOnayId === rez.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={islemId === rez.id}
                                onClick={() => rezervasyonIptalEt(rez.id)}
                                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-500 disabled:opacity-60"
                              >
                                {islemId === rez.id
                                  ? "İptal ediliyor..."
                                  : "Evet, İptal Et"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setIptalOnayId(null)}
                                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
                              >
                                Vazgeç
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setIptalOnayId(rez.id)}
                              className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              İptal Et
                            </button>
                          ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
