"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  MapPin,
  PencilRuler,
  Ruler,
  ShieldCheck,
  Trees,
  Wrench,
  X,
} from "lucide-react";
import { portfolioItems, PortfolioItem } from "@/data/portfolio";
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

const ITEMS_PER_PAGE = 15;

// Pola indeks bergantian untuk efek dekorasi grayscale acak
const GRAYSCALE_CYCLES: number[][] = [
  [1, 4, 7, 10, 13],
  [0, 3, 8, 11, 14],
  [2, 5, 6, 9, 12],
  [1, 5, 8, 12, 14],
];

/**
 * Gabungan Section Portofolio (Terang #FAF8F5) + Why Me (Solid #C49A6C)
 * dalam 1 viewport desktop (auto-fit window) tanpa mengubah warna dan gaya.
 */
export function PortfolioSection() {
  const [page, setPage] = useState(0);
  const [cycleStep, setCycleStep] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const totalPages = Math.max(
    1,
    Math.ceil(portfolioItems.length / ITEMS_PER_PAGE)
  );
  const startIndex = page * ITEMS_PER_PAGE;
  const visibleItems = portfolioItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  // Efek dekorasi grayscale bergantian secara periodik (default fallback tetap berwarna)
  useEffect(() => {
    setCycleStep(0);
    const timer = setInterval(() => {
      setCycleStep((prev) =>
        prev === null ? 0 : (prev + 1) % GRAYSCALE_CYCLES.length
      );
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedItem && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog.open) {
      dialog.close();
    }
  }, [selectedItem]);

  const activeGrayscaleSet =
    cycleStep === null ? [] : GRAYSCALE_CYCLES[cycleStep];

  return (
    <section
      id="portofolio"
      className="flex min-h-[calc(100dvh-6.35rem)] flex-col justify-between overflow-hidden"
    >
      {/* Bagian Atas: Galeri Portofolio 5x3 (Konsep Terang) */}
      <div className="flex flex-1 flex-col justify-center bg-[#FAF8F5] py-5 text-[#3E2A1E] lg:py-6">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.15rem)] font-extrabold tracking-tight text-[#3E2A1E]">
              Portofolio Karya Kami
            </h2>
          </div>

          {/* Galeri Grid 5 Kolom x 3 Baris (15 item per halaman) */}
          <div
            aria-live="polite"
            className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-3"
          >
            {visibleItems.map((item, idx) => {
              const isGrayscale = activeGrayscaleSet.includes(idx);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Lihat proyek ${item.title} di ${item.location}`}
                  className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#3E2A1E]/10 bg-[#F2ECE4] text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md lg:aspect-[16/9]"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} di ${item.location} karya ImejZ Furniture`}
                    width={320}
                    height={180}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-[transform,filter] duration-700 ease-in-out group-hover:scale-105 group-hover:grayscale-0 ${
                      isGrayscale ? "grayscale" : "grayscale-0"
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3E2A1E]/80 via-[#3E2A1E]/35 to-transparent p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <p className="line-clamp-1 text-[11px] font-bold text-white">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-[#F2ECE4]">
                      {item.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPage((prev) => (prev + 1) % totalPages)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3E2A1E] transition-colors hover:text-[#9E6B43] sm:text-sm"
            >
              {page === 0
                ? "Lihat proyek lainnya"
                : "Kembali ke proyek utama"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-medium text-[#6E5D52]">
              ({page + 1}/{totalPages})
            </span>
          </div>
        </div>
      </div>

      {/* Bagian Bawah: Why Me (Konsep Solid Kayu #C49A6C) */}
      <div
        id="keunggulan"
        className="relative shrink-0 overflow-hidden bg-[#C49A6C] py-5 text-[#3E2A1E] lg:py-6"
      >
        <BlueprintDecorations variant="whyme" tone="solid" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[clamp(1.35rem,1rem+1.2vw,1.75rem)] font-extrabold tracking-tight text-[#3E2A1E]">
            Mengapa imejz furniture?
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {KEUNGGULAN.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FAF8F5]/35 bg-[#FAF8F5]/12 text-[#FAF8F5]">
                    <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 text-xs font-bold text-[#FAF8F5] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 max-w-[24ch] text-[11px] leading-snug text-[#FAF8F5]/90">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Native Dialog Preview Portofolio */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedItem(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedItem(null);
        }}
        aria-labelledby="portfolio-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-[40rem] rounded-3xl border border-[#3E2A1E]/15 bg-[#FAF8F5] p-0 text-[#3E2A1E] shadow-2xl backdrop:bg-[#3E2A1E]/55"
      >
        {selectedItem && (
          <div className="relative p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Tutup pratinjau portofolio"
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-white text-[#3E2A1E] hover:bg-[#F2ECE4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F2ECE4]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                width={520}
                height={390}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4">
              <span className="inline-block rounded-full bg-[#F2ECE4] px-3 py-1 text-xs font-semibold text-[#9E6B43]">
                {selectedItem.category}
              </span>
              <h3
                id="portfolio-dialog-title"
                className="mt-2 text-xl font-extrabold text-[#3E2A1E]"
              >
                {selectedItem.title}
              </h3>
              <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-[#6E5D52]">
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#9E6B43]"
                    aria-hidden="true"
                  />
                  {selectedItem.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Ruler
                    className="h-3.5 w-3.5 text-[#9E6B43]"
                    aria-hidden="true"
                  />
                  Area {selectedItem.dimensions}
                </span>
              </div>
              <a
                href="#kontak"
                onClick={() => setSelectedItem(null)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#9E6B43] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#3E2A1E]"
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
