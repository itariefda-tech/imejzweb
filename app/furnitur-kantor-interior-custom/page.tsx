import type { Metadata } from "next";
import { ServiceLandingClient } from "@/components/ServiceLandingClient";
import { livingProducts, officeProducts } from "@/data/products";
import { OFFICE_INTERIOR_PAGE } from "@/data/servicePages";

const PAGE_TITLE =
  "Furnitur Kantor Custom, Kabinet TV & Desain Interior | ImejZ Furniture";
const PAGE_DESCRIPTION =
  "Pembuatan meja kerja ergonomis, partisi kantor, rak arsip, backdrop TV, dan desain interior custom di Karang Tengah, Tangerang, Jakarta Barat & Jabodetabek.";
const PAGE_URL = `https://imejz-furniture.com${OFFICE_INTERIOR_PAGE.slug}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: OFFICE_INTERIOR_PAGE.slug,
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
      name: OFFICE_INTERIOR_PAGE.breadcrumbLabel,
      item: PAGE_URL,
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: OFFICE_INTERIOR_PAGE.faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const combinedProducts = [
  ...officeProducts.slice(0, 4),
  ...livingProducts.slice(0, 4),
];

export default function OfficeInteriorLandingPage() {
  return (
    <>
      <ServiceLandingClient
        content={OFFICE_INTERIOR_PAGE}
        products={combinedProducts}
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
