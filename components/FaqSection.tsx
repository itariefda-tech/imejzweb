"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { BlueprintDecorations } from "./BlueprintDecorations";
import { WorkshopInstagramCarousel } from "./WorkshopInstagramCarousel";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative flex min-h-[calc(100dvh-6.35rem)] flex-col justify-center overflow-hidden bg-[#FAF8F5] py-10 text-[#3E2A1E] lg:py-12"
    >
      {/* Background Image dengan opacity 70% + gradasi halus agar teks tetap kontras */}
      <img
        src="/images/kitchen/Kitchenset-029.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#FAF8F5]/75 via-[#FAF8F5]/55 to-[#FAF8F5]/80"
      />

      {/* Dekorasi Siluet Garis Arsitektural */}
      <BlueprintDecorations variant="faq" tone="light" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Carousel Video Portrait Ala Instagram + Narasi Workshop */}
          <div className="lg:col-span-5">
            <WorkshopInstagramCarousel />
          </div>

          {/* Kolom Kanan: Informasi & Pertanyaan Umum (FAQ) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#3E2A1E]/10 bg-[#FAF8F5]/85 px-5 py-4 shadow-xs backdrop-blur-xs sm:px-7 sm:py-5">
              <p className="text-xs font-bold tracking-widest text-[#9E6B43] uppercase">
                Informasi &amp; Pertanyaan Umum
              </p>
              <h2
                id="faq-heading"
                className="mt-1.5 text-[clamp(1.6rem,1.1rem+1.7vw,2.25rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]"
              >
                Pertanyaan Seputar Workshop &amp; Custom Mebel
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4B3F]">
                Lihat langsung aktivitas produksi di workshop Karang Tengah
                kami, beserta jawaban seputar estimasi harga, material kayu, dan
                area layanan Tangerang &amp; Jakarta Barat.
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-2xl border border-[#3E2A1E]/14 bg-[#FAF8F5]/92 shadow-xs backdrop-blur-sm transition-colors hover:border-[#9E6B43]/45"
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm font-bold text-[#3E2A1E] transition-colors hover:text-[#9E6B43] sm:px-6 sm:py-3.5 sm:text-[15px]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#9E6B43] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="border-t border-[#3E2A1E]/10 bg-white/88 px-5 py-3 text-sm leading-relaxed text-[#5C4B3F] sm:px-6"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
