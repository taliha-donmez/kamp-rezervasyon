import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-main",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dikilitas-kamp-rezervasyon.vercel.app"),
  title: "Dikilitaş Kamp Alanı | Bozyazı Çadır, Karavan & Tahta Çadır Rezervasyon",
  description:
    "Mersin Bozyazı'da kızılçam ormanı ve turkuaz deniz kenarında yer alan Dikilitaş Tabiat Parkı Kamp Alanı için online çadır, karavan ve hazır tahta çadır rezervasyonu.",
  keywords: [
    "Dikilitaş Kamp Alanı",
    "Dikilitaş Tabiat Parkı",
    "Bozyazı kamp alanı",
    "Mersin çadır kampı",
    "Mersin karavan kampı",
    "denize sıfır kamp",
  ],
  openGraph: {
    title: "Dikilitaş Kamp Alanı | Online Rezervasyon",
    description:
      "Bozyazı, Mersin'de kızılçam ağaçları ve turkuaz Akdeniz koyunda çadır, karavan ve tahta çadır rezervasyonu.",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/hero-koy.jpg",
        width: 1200,
        height: 675,
        alt: "Dikilitaş Kamp Alanı koy ve kızılçam manzarası",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
