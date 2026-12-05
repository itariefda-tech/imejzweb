import type { Metadata } from "next";
import { TentangClient } from "@/components/TentangClient";

export const metadata: Metadata = {
  title: "Tentang ImejZ Furniture | Custom Kitchen Set & Interior Kayu",
  description:
    "Mengenal filosofi, pengalaman lebih dari dua dekade, dan standar pengerjaan kitchen set, mebel, serta interior custom dari ImejZ Furniture di Jakarta dan Tangerang.",
  alternates: {
    canonical: "/tentang/",
  },
  openGraph: {
    title: "Tentang ImejZ Furniture | Custom Kitchen Set & Interior Kayu",
    description:
      "Mengenal filosofi, pengalaman lebih dari dua dekade, dan standar pengerjaan kitchen set, mebel, serta interior custom dari ImejZ Furniture di Jakarta dan Tangerang.",
    url: "https://imejz-furniture.com/tentang/",
    siteName: "ImejZ Furniture",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tentang ImejZ Furniture — Custom Kitchen Set & Interior Kayu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang ImejZ Furniture | Custom Kitchen Set & Interior Kayu",
    description:
      "Mengenal filosofi, pengalaman lebih dari dua dekade, dan standar pengerjaan kitchen set, mebel, serta interior custom dari ImejZ Furniture di Jakarta dan Tangerang.",
    images: ["/og-image.jpg"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Beranda",
      item: "https://imejz-furniture.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tentang Kami",
      item: "https://imejz-furniture.com/tentang/",
    },
  ],
};

export default function TentangPage() {
  return (
    <>
      <TentangClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
