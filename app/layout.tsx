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

const SITE_TITLE =
  "ImejZ Furniture | Custom Kitchen Set, Mebel & Interior Jakarta dan Tangerang";
const SITE_DESCRIPTION =
  "Jasa pembuatan kitchen set, furnitur kayu, mebel, dan desain interior custom di Jakarta Barat dan Tangerang. Desain hangat, fungsional, dan presisi. Konsultasi & survei gratis.";

export const metadata: Metadata = {
  metadataBase: new URL("https://imejz-furniture.com"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "https://imejz-furniture.com/",
    siteName: "ImejZ Furniture",
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon-browser.png", sizes: "32x32", type: "image/png" },
      { url: "/logo-google.png", sizes: "144x144", type: "image/png" },
    ],
    shortcut: "/favicon-browser.png",
    apple: "/logo-google.png",
  },
};

const furnitureStoreJsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "ImejZ Furniture",
  url: "https://imejz-furniture.com/",
  logo: "https://imejz-furniture.com/logo-google.png",
  image: "https://imejz-furniture.com/logo-google.png",
  telephone: "+62-818-7321-72",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Jl. Parung Jaya No.57, RT.001/RW.003, Parung Jaya, Kec. Karang Tengah",
    addressLocality: "Kota Tangerang",
    addressRegion: "Banten",
    postalCode: "15159",
    addressCountry: "ID",
  },
  sameAs: ["https://www.instagram.com/imejz.furniture/"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(furnitureStoreJsonLd),
          }}
        />
      </body>
    </html>
  );
}
