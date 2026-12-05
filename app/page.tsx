import type { Metadata } from "next";
import { LandingPageClient } from "@/components/LandingPageClient";
import { FAQ_ITEMS } from "@/data/faq";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Showcase Kitchen Set, Mebel Custom & Desain Interior ImejZ Furniture",
  description:
    "Cuplikan karya kitchen set minimalis, wardrobe full plafon, dan desain interior custom karya workshop ImejZ Furniture di Karang Tengah, Tangerang.",
  thumbnailUrl: "https://imejz-furniture.com/images/kitchen/Kitchenset-030.webp",
  contentUrl: "https://imejz-furniture.com/videos/hero-web-imejz.mp4",
  embedUrl: "https://imejz-furniture.com/",
  uploadDate: "2026-12-04T00:00:00+07:00",
};

export default function HomePage() {
  return (
    <>
      <LandingPageClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
    </>
  );
}
