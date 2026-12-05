import type { Metadata } from "next";
import { InsightIndexClient } from "@/components/InsightIndexClient";
import { INSIGHT_ARTICLES } from "@/data/insights";

const PAGE_TITLE =
  "Insight & Panduan Kitchen Set, Wardrobe & Interior Custom | ImejZ Furniture";
const PAGE_DESCRIPTION =
  "Panduan material kayu (multiplek meranti, blokmin, PVC anti rayap), tips finishing HPL vs Cat Duco, dan cara menghitung harga kitchen set per meter dari workshop ImejZ Furniture Tangerang.";
const PAGE_URL = "https://imejz-furniture.com/insight/";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/insight/",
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
      name: "Insight",
      item: PAGE_URL,
    },
  ],
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: INSIGHT_ARTICLES.map((article, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `https://imejz-furniture.com/insight/${article.slug}/`,
      name: article.title,
    })),
  },
};

export default function InsightPage() {
  return (
    <>
      <InsightIndexClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
    </>
  );
}
