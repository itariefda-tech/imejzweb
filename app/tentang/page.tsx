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
  },
};

export default function TentangPage() {
  return <TentangClient />;
}
