"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { ProductItem } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { BlueprintDecorations } from "./BlueprintDecorations";

interface CatalogCarouselSectionProps {
  id: string;
  variant: "office" | "kitchen";
  tone: "solid" | "light";
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

export function CatalogCarouselSection({
  id,
  variant,
  tone,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  products,
  onSelectProduct,
}: CatalogCarouselSectionProps) {
  const isSolid = tone === "solid";

  return (
    <section
      id={id}
      className={`relative flex min-h-[680px] flex-col justify-center overflow-hidden py-10 lg:min-h-[calc(100dvh-6.35rem)] lg:py-12 ${
        isSolid ? "bg-[#C49A6C] text-[#3E2A1E]" : "bg-[#FAF8F5] text-[#3E2A1E]"
      }`}
    >
      <BlueprintDecorations variant={variant} tone={tone} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#2B1B10]">
            {title}
          </h2>
          <p
            className={`mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base ${
              isSolid ? "text-[#FAF8F5]" : "text-[#6E5D52]"
            }`}
          >
            {subtitle}
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href={ctaHref}
              className={`inline-flex min-h-11 items-center gap-2 rounded-md px-6 py-2.5 text-sm font-bold shadow-sm transition-colors ${
                isSolid
                  ? "bg-[#2E1E14] text-[#FAF8F5] hover:bg-[#1f140d]"
                  : "bg-[#9E6B43] text-white hover:bg-[#3E2A1E]"
              }`}
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Marquee Produk Berjalan Halus (jeda otomatis saat hover/fokus) */}
        <div className="marquee-viewport relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="animate-imejz-marquee flex w-max gap-4 py-1">
            {/* Set Pertama (Aksesibel) */}
            {products.map((product) => (
              <div
                key={product.id}
                className="w-[240px] shrink-0 sm:w-[235px] lg:w-[238px]"
              >
                <ProductCard product={product} onSelect={onSelectProduct} />
              </div>
            ))}

            {/* Set Kedua (Duplikat untuk loop marquee mulus) */}
            <div aria-hidden="true" className="flex shrink-0 gap-4">
              {products.map((product) => (
                <div
                  key={`${product.id}-dup`}
                  className="w-[240px] shrink-0 sm:w-[235px] lg:w-[238px]"
                >
                  <ProductCard
                    product={product}
                    onSelect={onSelectProduct}
                    isHiddenSlide
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
