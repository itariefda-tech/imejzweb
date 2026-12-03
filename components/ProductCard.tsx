"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
  layout?: "vertical" | "horizontal";
  onSelect: (product: ProductItem) => void;
  isHiddenSlide?: boolean;
}

export function ProductCard({
  product,
  layout = "vertical",
  onSelect,
  isHiddenSlide = false,
}: ProductCardProps) {
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const activeSwatch = product.swatches[selectedSwatchIdx] ?? product.swatches[0];

  if (layout === "horizontal") {
    return (
      <article className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#3E2A1E]/8 bg-[#FAF8F5] p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:items-center sm:p-5">
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold leading-snug text-[#3E2A1E]">
              {product.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#6E5D52]">
              {product.dimensions}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {product.swatches.map((swatch, idx) => {
              const isActive = idx === selectedSwatchIdx;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => setSelectedSwatchIdx(idx)}
                  aria-label={`Pilih warna kayu ${swatch.name} untuk ${product.name}`}
                  aria-pressed={isActive}
                  title={swatch.name}
                  className={`h-7 w-7 rounded-md border transition-transform ${
                    isActive
                      ? "scale-105 border-[#3E2A1E] ring-2 ring-[#9E6B43]/50"
                      : "border-[#3E2A1E]/20 hover:scale-105"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.grainHex} 100%)`,
                  }}
                />
              );
            })}
            <span className="ml-1 text-xs font-medium text-[#6E5D52]">
              {activeSwatch?.name}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 sm:w-44 md:w-52 shrink-0">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2ECE4]">
            <img
              src={product.image}
              alt={`${product.name} — ${product.category} custom ImejZ Furniture`}
              width={320}
              height={200}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2A1E] transition-colors hover:text-[#9E6B43]"
          >
            Lihat Detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#3E2A1E]/8 bg-[#FAF8F5] p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2ECE4]">
          <img
            src={product.image}
            alt={`${product.name} — ${product.category} custom ImejZ Furniture`}
            width={320}
            height={240}
            loading="lazy"
            fetchPriority={isHiddenSlide ? "low" : undefined}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-3 line-clamp-1 text-[15px] font-bold text-[#3E2A1E]">
          {product.name}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#6E5D52]">
          {product.dimensions}
        </p>

        {/* Swatch Pilihan Warna Kayu */}
        <div className="mt-2.5 flex items-center gap-2">
          {product.swatches.map((swatch, idx) => {
            const isActive = idx === selectedSwatchIdx;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedSwatchIdx(idx)}
                aria-label={`Pilih warna ${swatch.name} untuk ${product.name}`}
                aria-pressed={isActive}
                title={swatch.name}
                className={`h-6 w-6 rounded-md border transition-transform ${
                  isActive
                    ? "scale-105 border-[#3E2A1E] ring-2 ring-[#9E6B43]/50"
                    : "border-[#3E2A1E]/20 hover:scale-105"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.grainHex} 100%)`,
                }}
              />
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(product)}
        className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#3E2A1E] transition-colors hover:text-[#9E6B43]"
      >
        Lihat Detail
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </article>
  );
}
