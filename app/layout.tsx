import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "imejz furniture | Furnitur, Mebel & Interior Custom Hangat",
  description:
    "Katalog furnitur kayu, kitchen set, office room, living room, bedroom, dan interior custom presisi dari imejz furniture. Desain hangat, fungsional, dan tahan lama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="font-sans antialiased selection:bg-[#9E6B43]/20 selection:text-[#3E2A1E]">
        <a
          href="#konten-utama"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#3E2A1E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF8F5]"
        >
          Lewati ke konten utama
        </a>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
