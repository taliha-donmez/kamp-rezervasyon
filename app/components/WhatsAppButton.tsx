"use client";

export const WHATSAPP_NUMBER = "905161683300";
export const DISPLAY_PHONE = "0 516 168 33 00";
export const WHATSAPP_URL =
  "https://wa.me/905161683300?text=Merhaba%2C%20Dikilita%C5%9F%20Kamp%20Alan%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";
export const GOOGLE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJTzFHsbsZ3BQRMnsQwIaJye4";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp'a Geç (${DISPLAY_PHONE})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/25 transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-xl active:scale-95 sm:px-5"
    >
      <svg
        className="h-5 w-5 shrink-0 fill-current"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.297.602 4.539 1.744 6.51L3 29l6.678-1.719A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3zm0 23.62c-2.063 0-4.084-.555-5.844-1.604l-.418-.248-3.963 1.02 1.059-3.861-.273-.434A10.576 10.576 0 0 1 5.382 16c0-5.854 4.764-10.618 10.62-10.618 2.836 0 5.502 1.105 7.506 3.112a10.553 10.553 0 0 1 3.112 7.508c0 5.854-4.764 10.618-10.618 10.618zm5.826-7.953c-.318-.16-1.889-.932-2.182-1.039-.293-.105-.506-.158-.719.16-.213.318-.824 1.039-1.01 1.252-.186.213-.373.24-.691.08-.318-.16-1.346-.496-2.564-1.582-.947-.846-1.588-1.89-1.773-2.21-.186-.318-.02-.49.14-.648.143-.143.318-.373.479-.559.16-.186.213-.318.318-.531.107-.213.053-.398-.027-.559-.08-.16-.719-1.732-.984-2.371-.26-.623-.523-.539-.719-.549h-.613c-.213 0-.559.08-.852.398-.293.318-1.117 1.092-1.117 2.662s1.145 3.088 1.305 3.301c.16.213 2.252 3.439 5.457 4.822.762.328 1.357.525 1.822.672.766.244 1.463.209 2.014.127.615-.092 1.889-.771 2.156-1.518.266-.746.266-1.385.186-1.518-.08-.133-.293-.213-.613-.373z" />
      </svg>
      <span>WhatsApp&apos;a Geç</span>
    </a>
  );
}
