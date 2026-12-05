"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, X } from "lucide-react";
import { customServices, CustomServiceItem } from "@/data/products";
import { BlueprintDecorations } from "./BlueprintDecorations";

const ITEMS_PER_GROUP = 3;

export function CustomInteriorSection() {
  const totalGroups = Math.max(
    1,
    Math.ceil(customServices.length / ITEMS_PER_GROUP)
  );
  const [groupIndex, setGroupIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedService, setSelectedService] =
    useState<CustomServiceItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (totalGroups <= 1 || isPaused || selectedService) return;
    const timer = setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % totalGroups);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalGroups, isPaused, selectedService]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService && !dialog.open) {
      dialog.showModal();
    } else if (!selectedService && dialog.open) {
      dialog.close();
    }
  }, [selectedService]);

  const startIndex = groupIndex * ITEMS_PER_GROUP;
  const visibleServices = customServices.slice(
    startIndex,
    startIndex + ITEMS_PER_GROUP
  );

  return (
    <section
      id="custom-interior"
      className="relative flex min-h-[calc(100dvh-6.35rem)] flex-col justify-center overflow-hidden bg-[#C49A6C] py-12 text-[#3E2A1E] lg:py-14"
    >
      <BlueprintDecorations variant="custom" tone="solid" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]">
            Custom Interior &amp; Solusi Ruang
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF8F5] sm:text-base">
            Jasa desain interior dan pembuatan mebel custom mulai dari kitchen
            set HPL &amp; multiplek, lemari pakaian wardrobe full plafon,
            kabinet TV, hingga furnitur kantor untuk area Karang Tengah,
            Tangerang, Jakarta Barat, dan Jabodetabek.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="#kontak"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#3E2A1E] px-6 py-2.5 text-sm font-bold text-[#FAF8F5] shadow-sm transition-colors hover:bg-[#2a1c13]"
            >
              Konsultasi Interior Gratis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Slideshow Berkelompok 3 Kartu (dari total 9 layanan) */}
        <div
          className="mt-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            aria-live="polite"
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#3E2A1E]/10 bg-[#FAF8F5] p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    aria-label={`Perbesar gambar ${service.title}`}
                    className="block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2ECE4]"
                  >
                    <img
                      src={service.image}
                      alt={`${service.title} — ${service.subtitle} custom ImejZ Furniture`}
                      width={420}
                      height={262}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-[#9E6B43] uppercase">
                    {service.subtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#3E2A1E]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E5D52]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F2ECE4] pt-3">
                  <span className="text-xs font-medium text-[#6E5D52]">
                    {service.estimate}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#3E2A1E] transition-colors hover:text-[#9E6B43]"
                  >
                    Lihat Detail
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Kontrol Navigasi Kelompok (Prev / Dots / Next) */}
          {totalGroups > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setGroupIndex(
                    (prev) => (prev - 1 + totalGroups) % totalGroups
                  )
                }
                aria-label="Kelompok Custom Interior sebelumnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-[#FAF8F5]/95 text-[#3E2A1E] shadow-xs transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Kelompok layanan Custom Interior"
              >
                {Array.from({ length: totalGroups }).map((_, idx) => {
                  const isActive = idx === groupIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Kelompok ${idx + 1} dari ${totalGroups}`}
                      onClick={() => setGroupIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-7 bg-[#3E2A1E]"
                          : "w-2.5 bg-[#FAF8F5]/65 hover:bg-[#FAF8F5]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setGroupIndex((prev) => (prev + 1) % totalGroups)
                }
                aria-label="Kelompok Custom Interior berikutnya"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-[#FAF8F5]/95 text-[#3E2A1E] shadow-xs transition-colors hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Native Dialog Modal Pratinjau Gambar Besar Custom Interior */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedService(null);
        }}
        aria-labelledby="custom-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-[#3E2A1E]/15 bg-[#FAF8F5] p-0 text-[#3E2A1E] shadow-2xl backdrop:bg-[#3E2A1E]/60 backdrop:backdrop-blur-xs"
      >
        {selectedService && (
          <div className="relative p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup pratinjau layanan"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-white text-[#3E2A1E] shadow-xs hover:bg-[#F2ECE4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F2ECE4]">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                width={960}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5">
              <span className="inline-block rounded-full bg-[#F2ECE4] px-3 py-1 text-xs font-semibold tracking-wide text-[#9E6B43] uppercase">
                {selectedService.subtitle}
              </span>
              <h3
                id="custom-dialog-title"
                className="mt-2 text-2xl font-extrabold text-[#3E2A1E]"
              >
                {selectedService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6E5D52]">
                {selectedService.description}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#3E2A1E]">
                <Clock className="h-4 w-4 text-[#9E6B43]" aria-hidden="true" />
                <span>{selectedService.estimate}</span>
              </div>

              <a
                href="#kontak"
                onClick={() => setSelectedService(null)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9E6B43] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#3E2A1E]"
              >
                Konsultasi Desain Serupa
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
