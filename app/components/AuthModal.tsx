"use client";

import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/firebase";

type AuthModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess?: (message: string) => void;
};

export default function AuthModal({
  open,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [kayitMi, setKayitMi] = useState(false);
  const [adSoyad, setAdSoyad] = useState("");
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const [sifreTekrar, setSifreTekrar] = useState("");
  const [hataMesaji, setHataMesaji] = useState("");
  const [bilgiMesaji, setBilgiMesaji] = useState("");
  const [islemSuruyor, setIslemSuruyor] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const sifreKurallari = {
    uzunluk: sifre.length >= 8 && sifre.length <= 16,
    buyukHarf: /[A-Z]/.test(sifre),
    rakam: /\d/.test(sifre),
    ozelKarakter: /[^a-zA-Z0-9]/.test(sifre),
  };

  const sifreGecerli =
    sifreKurallari.uzunluk &&
    sifreKurallari.buyukHarf &&
    sifreKurallari.rakam &&
    sifreKurallari.ozelKarakter;

  const formuTemizle = () => {
    setAdSoyad("");
    setEmail("");
    setSifre("");
    setSifreTekrar("");
    setHataMesaji("");
    setBilgiMesaji("");
  };

  const epostaIslemi = async (e: React.FormEvent) => {
    e.preventDefault();
    setHataMesaji("");
    setBilgiMesaji("");

    if (!email.trim() || !sifre) {
      setHataMesaji("Lütfen e-posta adresinizi ve şifrenizi girin.");
      return;
    }

    if (kayitMi) {
      if (adSoyad.trim().length < 2) {
        setHataMesaji("Lütfen adınızı ve soyadınızı girin.");
        return;
      }
      if (!sifreGecerli) {
        setHataMesaji(
          "Şifreniz tüm güvenlik kurallarını sağlamalıdır (8–16 karakter, 1 büyük harf, 1 rakam, 1 özel karakter)."
        );
        return;
      }
      if (sifre !== sifreTekrar) {
        setHataMesaji("Girdiğiniz şifreler eşleşmiyor.");
        return;
      }
    }

    setIslemSuruyor(true);
    try {
      if (kayitMi) {
        const cred = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          sifre
        );
        if (adSoyad.trim()) {
          await updateProfile(cred.user, { displayName: adSoyad.trim() });
        }
        formuTemizle();
        onClose();
        onSuccess?.("Hesabınız oluşturuldu ve giriş yapıldı!");
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), sifre);
        formuTemizle();
        onClose();
        onSuccess?.("Tekrar hoş geldiniz!");
      }
    } catch (hata: unknown) {
      const code = (hata as { code?: string })?.code;
      if (code === "auth/email-already-in-use") {
        setHataMesaji("Bu e-posta adresi ile zaten bir hesap bulunuyor.");
      } else if (
        code === "auth/wrong-password" ||
        code === "auth/invalid-credential" ||
        code === "auth/user-not-found"
      ) {
        setHataMesaji("E-posta adresi veya şifre hatalı.");
      } else if (code === "auth/invalid-email") {
        setHataMesaji("Lütfen geçerli bir e-posta adresi girin.");
      } else {
        setHataMesaji("İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.");
      }
    } finally {
      setIslemSuruyor(false);
    }
  };

  const googleIleGirisYap = async () => {
    setHataMesaji("");
    setBilgiMesaji("");
    setIslemSuruyor(true);
    try {
      const saglayici = new GoogleAuthProvider();
      await signInWithPopup(auth, saglayici);
      formuTemizle();
      onClose();
      onSuccess?.("Google hesabınızla giriş yapıldı!");
    } catch {
      setHataMesaji(
        "Google ile giriş tamamlanamadı. Pencere kapatılmış olabilir."
      );
    } finally {
      setIslemSuruyor(false);
    }
  };

  const sifremiUnuttum = async () => {
    setHataMesaji("");
    setBilgiMesaji("");
    if (!email.trim()) {
      setHataMesaji(
        "Şifre sıfırlama bağlantısı göndermek için önce e-posta adresinizi yazın."
      );
      return;
    }

    setIslemSuruyor(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setBilgiMesaji(
        "Şifre sıfırlama bağlantısı e-posta adresinize gönderildi. Gelen kutunuzu kontrol edin."
      );
    } catch {
      setHataMesaji(
        "Şifre sıfırlama e-postası gönderilemedi. E-posta adresini kontrol edin."
      );
    } finally {
      setIslemSuruyor(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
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

        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
            🏕️
          </div>
          <h3
            id="auth-modal-title"
            className="text-2xl font-bold text-slate-900"
          >
            {kayitMi ? "Hesap Oluştur" : "Hoş Geldiniz"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            {kayitMi
              ? "Rezervasyonlarınızı kolayca yönetmek için üye olun."
              : "Hızlıca parsel seçmek ve rezervasyon yapmak için giriş yapın."}
          </p>
        </div>

        {/* Hata / Başarı Bildirimleri */}
        {hataMesaji && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {hataMesaji}
          </div>
        )}
        {bilgiMesaji && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
            {bilgiMesaji}
          </div>
        )}

        <form onSubmit={epostaIslemi} noValidate className="mt-5 space-y-3.5">
          {kayitMi && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Ad Soyad
              </label>
              <input
                type="text"
                value={adSoyad}
                onChange={(e) => setAdSoyad(e.target.value)}
                placeholder="Örn: Ahmet Yılmaz"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                required
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              E-posta
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@mail.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Şifre
            </label>
            <input
              type="password"
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
              placeholder="••••••••"
              maxLength={16}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              required
            />
            {!kayitMi && (
              <div className="mt-1.5 flex justify-end">
                <button
                  type="button"
                  onClick={sifremiUnuttum}
                  disabled={islemSuruyor}
                  className="text-xs font-medium text-emerald-700 hover:underline"
                >
                  Şifremi Unuttum?
                </button>
              </div>
            )}
          </div>

          {kayitMi && (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Şifre Tekrar
                </label>
                <input
                  type="password"
                  value={sifreTekrar}
                  onChange={(e) => setSifreTekrar(e.target.value)}
                  placeholder="••••••••"
                  maxLength={16}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-50 p-3 text-[11px]">
                <span
                  className={
                    sifreKurallari.uzunluk
                      ? "font-medium text-emerald-700"
                      : "text-slate-500"
                  }
                >
                  {sifreKurallari.uzunluk ? "✓" : "○"} 8–16 karakter
                </span>
                <span
                  className={
                    sifreKurallari.buyukHarf
                      ? "font-medium text-emerald-700"
                      : "text-slate-500"
                  }
                >
                  {sifreKurallari.buyukHarf ? "✓" : "○"} 1 büyük harf
                </span>
                <span
                  className={
                    sifreKurallari.rakam
                      ? "font-medium text-emerald-700"
                      : "text-slate-500"
                  }
                >
                  {sifreKurallari.rakam ? "✓" : "○"} 1 rakam
                </span>
                <span
                  className={
                    sifreKurallari.ozelKarakter
                      ? "font-medium text-emerald-700"
                      : "text-slate-500"
                  }
                >
                  {sifreKurallari.ozelKarakter ? "✓" : "○"} 1 özel karakter
                </span>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={islemSuruyor}
            className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-60"
          >
            {islemSuruyor
              ? "İşleniyor..."
              : kayitMi
                ? "Kayıt Ol"
                : "Giriş Yap"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-semibold text-slate-400">VEYA</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={googleIleGirisYap}
          disabled={islemSuruyor}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-emerald-400 hover:bg-emerald-50/50 disabled:opacity-60"
        >
          {/* Yerel inline Google SVG ikonu (her zaman anında yüklenir) */}
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
          </svg>
          <span>Google ile Devam Et</span>
        </button>

        <p className="mt-5 text-center text-xs text-slate-500">
          {kayitMi ? "Zaten hesabınız var mı?" : "Henüz hesabınız yok mu?"}{" "}
          <button
            type="button"
            onClick={() => {
              setKayitMi(!kayitMi);
              setHataMesaji("");
              setBilgiMesaji("");
            }}
            className="font-bold text-emerald-700 hover:underline"
          >
            {kayitMi ? "Giriş Yapın" : "Kayıt Olun"}
          </button>
        </p>
      </div>
    </div>
  );
}
