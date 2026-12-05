"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ProductItem } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { BlueprintDecorations } from "./BlueprintDecorations";

interface SplitRoomSectionProps {
  id: string;
  variant: "living" | "bedroom";
  tone: "solid" | "light";
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

const ITEMS_PER_GROUP = 3;

export function SplitRoomSection({
  id,
  variant,
  tone,
  title,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  products,
  onSelectProduct,
}: SplitRoomSectionProps) {
  const isSolid = tone === "solid";
  const bgImage =
    variant === "living"
      ? "/images/living/Livingroom-025.webp"
      : "/images/bedroom/Bedroom_015.webp";

  const totalGroups = Math.max(1, Math.ceil(products.length / ITEMS_PER_GROUP));
  const [groupIndex, setGroupIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (totalGroups <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % totalGroups);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalGroups, isPaused]);

  const startIndex = groupIndex * ITEMS_PER_GROUP;
  const visibleGroup = products.slice(startIndex, startIndex + ITEMS_PER_GROUP);

  return (
    <section
      id={id}
      className={`relative flex min-h-[calc(100dvh-6.35rem)] items-center overflow-hidden py-12 lg:py-14 ${
        isSolid
          ? "bg-[#D2B089] text-[#3E2A1E]"
          : "bg-[#FAF8F5] text-[#3E2A1E]"
      }`}
    >
      {/* Background Image + Overlay Solid 55% & Gradasi 35-65 */}
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 ${
          isSolid
            ? "bg-gradient-to-r from-[#D2B089] via-[#D2B089]/88 via-65% to-[#D2B089]/55"
            : "bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/88 via-65% to-[#FAF8F5]/55"
        }`}
      />

      <BlueprintDecorations variant={variant} tone={tone} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Kolom Kiri: Teks, Judul & Tombol CTA */}
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]">
            {title}
          </h2>
          <p
            className={`mt-4 max-w-md text-sm leading-relaxed sm:text-base ${
              isSolid ? "text-[#FAF8F5]" : "text-[#6E5D52]"
            }`}
          >
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={primaryCtaHref}
              className={`inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-2.5 text-sm font-bold shadow-sm transition-colors ${
                isSolid
                  ? "bg-[#3E2A1E] text-[#FAF8F5] hover:bg-[#2a1c13]"
                  : "bg-[#9E6B43] text-white hover:bg-[#3E2A1E]"
              }`}
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryCtaHref}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold transition-colors ${
                isSolid
                  ? "text-[#FAF8F5] hover:bg-[#3E2A1E]/10"
                  : "text-[#9E6B43] hover:bg-[#F2ECE4]"
              }`}
            >
              {secondaryCtaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Kolom Kanan: Slideshow Berkelompok (3 Kartu per Slide) */}
        <div
          className="lg:col-span-7"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div aria-live="polite" className="flex flex-col gap-4">
            {visibleGroup.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                layout="horizontal"
                onSelect={onSelectProduct}
              />
            ))}
          </div>

          {/* Kontrol Navigasi Kelompok (Prev / Dots / Next) */}
          {totalGroups > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label={`Kelompok produk ${title}`}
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
                          ? isSolid
                            ? "w-7 bg-[#3E2A1E]"
                            : "w-7 bg-[#9E6B43]"
                          : isSolid
                            ? "w-2.5 bg-[#FAF8F5]/70 hover:bg-[#FAF8F5]"
                            : "w-2.5 bg-[#3E2A1E]/25 hover:bg-[#3E2A1E]/50"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setGroupIndex(
                      (prev) => (prev - 1 + totalGroups) % totalGroups
                    )
                  }
                  aria-label={`Kelompok ${title} sebelumnya`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-[#FAF8F5]/95 text-[#3E2A1E] shadow-xs transition-colors hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGroupIndex((prev) => (prev + 1) % totalGroups)
                  }
                  aria-label={`Kelompok ${title} berikutnya`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-[#FAF8F5]/95 text-[#3E2A1E] shadow-xs transition-colors hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
