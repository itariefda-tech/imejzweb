"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#FAF8F5] py-14 text-[#3E2A1E] lg:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-widest text-[#9E6B43] uppercase">
            Informasi &amp; Pertanyaan Umum
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-[clamp(1.75rem,1.2rem+1.8vw,2.45rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]"
          >
            Pertanyaan Seputar Custom Kitchen Set &amp; Mebel
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#6E5D52] sm:text-base">
            Temukan informasi lengkap mengenai estimasi harga, pilihan material,
            jangkauan survei di Tangerang &amp; Jakarta Barat, hingga proses
            pemasangan furnitur custom Anda.
          </p>
        </div>

        <div className="mt-9 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#3E2A1E]/12 bg-[#F2ECE4]/55 transition-colors hover:border-[#9E6B43]/35"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#3E2A1E] transition-colors hover:text-[#9E6B43] sm:px-6 sm:py-5 sm:text-base"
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
                  className="border-t border-[#3E2A1E]/10 bg-[#FAF8F5]/80 px-5 py-4 text-sm leading-relaxed text-[#5C4B3F] sm:px-6"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
