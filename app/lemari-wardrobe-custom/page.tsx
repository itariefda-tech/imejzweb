import type { Metadata } from "next";
import { ServiceLandingClient } from "@/components/ServiceLandingClient";
import { bedroomProducts } from "@/data/products";
import { WARDROBE_PAGE } from "@/data/servicePages";

const PAGE_TITLE =
  "Custom Lemari Pakaian & Wardrobe Full Plafon | ImejZ Furniture";
const PAGE_DESCRIPTION =
  "Jasa pembuatan lemari pakaian custom full plafon, pintu sliding, walk-in closet, dan set kamar tidur kayu presisi di Tangerang, Jakarta Barat, dan Jabodetabek.";
const PAGE_URL = `https://imejz-furniture.com${WARDROBE_PAGE.slug}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: WARDROBE_PAGE.slug,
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
      name: WARDROBE_PAGE.breadcrumbLabel,
      item: PAGE_URL,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: WARDROBE_PAGE.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function WardrobeLandingPage() {
  return (
    <>
      <ServiceLandingClient
        content={WARDROBE_PAGE}
        products={bedroomProducts}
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
