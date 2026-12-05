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
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ImejZ Furniture — Custom Kitchen Set, Mebel & Desain Interior Tangerang dan Jakarta Barat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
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
  email: "imejz.id@gmail.com",
  priceRange: "$$",
  hasMap:
    "https://www.google.com/maps/place/Imejz+furniture+office/@-6.2048068,106.7065473,20.6z/data=!4m15!1m8!3m7!1s0x2e69f9dd2b42a7b7:0x8aef767dbf55215!2sJl.+Parung+Jaya+No.57,+RT.001%2FRW.003,+Parung+Jaya,+Kec.+Karang+Tengah,+Kota+Tangerang,+Banten+15159,+Indonesia!3b1!8m2!3d-6.1982149!4d106.7117615!16s%2Fg%2F11pkjc7hl0!3m5!1s0x2e69f90167dd188d:0x7bcc4281031957f5!8m2!3d-6.2048316!4d106.7065454!16s%2Fg%2F11n3pp7j_k",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Jl. Parung Jaya No.57, RT.001/RW.003, Parung Jaya, Kec. Karang Tengah",
    addressLocality: "Kota Tangerang",
    addressRegion: "Banten",
    postalCode: "15159",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.2048316,
    longitude: 106.7065454,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  areaServed: [
    { "@type": "Place", name: "Karang Tengah, Kota Tangerang" },
    { "@type": "City", name: "Kota Tangerang" },
    { "@type": "Place", name: "Ciledug" },
    { "@type": "Place", name: "BSD City" },
    { "@type": "City", name: "Jakarta Barat" },
    { "@type": "Place", name: "Kembangan" },
    { "@type": "Place", name: "Puri Indah" },
    { "@type": "Place", name: "Meruya" },
    { "@type": "Place", name: "Kebon Jeruk" },
    { "@type": "Place", name: "Jabodetabek" },
  ],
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
