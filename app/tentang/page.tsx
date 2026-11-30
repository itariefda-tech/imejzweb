import type { Metadata } from "next";
import { TentangClient } from "@/components/TentangClient";

export const metadata: Metadata = {
  title: "Tentang imejz furniture | Merancang Harmoni Interior Kayu",
  description:
    "Mengenal filosofi, pengalaman lebih dari dua dekade, dan standar pengerjaan furnitur serta interior custom dari imejz furniture.",
};

export default function TentangPage() {
  return <TentangClient />;
}
