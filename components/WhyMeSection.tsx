import React from "react";
import { PencilRuler, Trees, Wrench, ShieldCheck } from "lucide-react";
import { BlueprintDecorations } from "./BlueprintDecorations";

const KEUNGGULAN = [
  {
    icon: PencilRuler,
    title: "Desain Presisi & Custom",
    description: "Ukuran disesuaikan akurat dengan kondisi ruangan Anda.",
  },
  {
    icon: Trees,
    title: "Material Kayu Premium",
    description: "Pilihan kayu solid, multiplek grade A, dan HPL tahan lama.",
  },
  {
    icon: Wrench,
    title: "Tukang Ahli Berpengalaman",
    description: "Dikerjakan pengrajin mebel terampil dengan finishing rapi.",
  },
  {
    icon: ShieldCheck,
    title: "Garansi Kepuasan",
    description: "Garansi konstruksi dan layanan purna jual yang responsif.",
  },
];

export function WhyMeSection() {
  return (
    <section
      id="keunggulan"
      className="relative overflow-hidden bg-[#C49A6C] py-8 text-[#3E2A1E] lg:py-9"
    >
      <BlueprintDecorations variant="whyme" tone="solid" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-[clamp(1.5rem,1.1rem+1.4vw,2rem)] font-extrabold tracking-tight text-[#3E2A1E]">
          Mengapa imejz furniture?
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
          {KEUNGGULAN.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FAF8F5]/35 bg-[#FAF8F5]/12 text-[#FAF8F5]">
                  <Icon className="h-6 w-6 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[#FAF8F5]">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-[24ch] text-[11px] leading-snug text-[#FAF8F5]/90">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
