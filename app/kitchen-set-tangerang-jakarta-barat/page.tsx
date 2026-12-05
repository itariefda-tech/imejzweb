import type { Metadata } from "next";
import { ServiceLandingClient } from "@/components/ServiceLandingClient";
import { kitchenProducts } from "@/data/products";
import { KITCHEN_SET_PAGE } from "@/data/servicePages";

const PAGE_TITLE =
  "Jasa Custom Kitchen Set Tangerang & Jakarta Barat | ImejZ Furniture";
const PAGE_DESCRIPTION =
  "Spesialis pembuatan kitchen set minimalis HPL, multiplek meranti, blokmin, dan PVC board anti rayap di Karang Tengah, Tangerang, Puri Indah, Kembangan, Meruya & Kebon Jeruk. Survei gratis.";
const PAGE_URL = `https://imejz-furniture.com${KITCHEN_SET_PAGE.slug}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: KITCHEN_SET_PAGE.slug,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "ImejZ Furniture",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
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
      name: KITCHEN_SET_PAGE.breadcrumbLabel,
      item: PAGE_URL,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: KITCHEN_SET_PAGE.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function KitchenSetLandingPage() {
  return (
    <>
      <ServiceLandingClient
        content={KITCHEN_SET_PAGE}
        products={kitchenProducts}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
