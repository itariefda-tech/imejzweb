"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { ProductItem } from "@/data/products";
import { INSIGHT_ARTICLES, InsightCategory } from "@/data/insights";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductDetailModal } from "./ProductDetailModal";

const CATEGORIES: Array<"Semua" | InsightCategory> = [
  "Semua",
  "Material & Finishing",
  "Kitchen Set",
  "Wardrobe & Ruang",
];

function formatDateId(dateIso: string): string {
  return new Date(dateIso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function InsightIndexClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [activeCategory, setActiveCategory] = useState<
    "Semua" | InsightCategory
  >("Semua");

  const filteredArticles = useMemo(() => {
    if (activeCategory === "Semua") return INSIGHT_ARTICLES;
    return INSIGHT_ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-dvh bg-[#FAF8F5] text-[#3E2A1E]">
      <Navbar onSelectProduct={setSelectedProduct} />

      <main id="konten-utama">
        {/* Header Insight */}
        <section className="border-b border-[#3E2A1E]/10 bg-[#F2ECE4]/55 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-xs font-medium text-[#6E5D52]"
            >
              <Link href="/" className="transition-colors hover:text-[#9E6B43]">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#3E2A1E]">Insight</span>
            </nav>

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9E6B43]/12 px-3.5 py-1 text-xs font-bold text-[#9E6B43]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Panduan Material &amp; Desain Interior
              </span>
              <h1 className="mt-3 text-[clamp(1.9rem,1.25rem+2.2vw,2.9rem)] font-extrabold leading-[1.12] tracking-tight text-[#3E2A1E]">
                Insight &amp; Panduan Custom Kitchen Set, Wardrobe &amp; Mebel
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4B3F] sm:text-base">
                Kumpulan artikel teknis, perbandingan material kayu (multiplek,
                blokmin, PVC board), tips finishing HPL vs Cat Duco, serta
                panduan menghitung estimasi biaya langsung dari tim workshop
                ImejZ Furniture di Karang Tengah, Tangerang.
              </p>
            </div>

            {/* Filter Kategori */}
            <div
              className="mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter kategori artikel insight"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                      isActive
                        ? "bg-[#3E2A1E] text-[#FAF8F5]"
                        : "border border-[#3E2A1E]/15 bg-[#FAF8F5] text-[#3E2A1E] hover:border-[#9E6B43] hover:text-[#9E6B43]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Daftar Artikel */}
        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {filteredArticles.map((article, idx) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#3E2A1E]/12 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link
                    href={`/insight/${article.slug}/`}
                    className="block aspect-[16/10] overflow-hidden bg-[#F2ECE4]"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      width={800}
                      height={500}
                      fetchPriority={idx === 0 ? "high" : undefined}
                      loading={idx === 0 ? undefined : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E5D52]">
                        <span className="rounded-full bg-[#F2ECE4] px-2.5 py-0.5 font-bold text-[#9E6B43]">
                          {article.category}
                        </span>
                        <time dateTime={article.updatedAt}>
                          {formatDateId(article.updatedAt)}
                        </time>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.readingTimeMinutes} menit baca
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg font-extrabold leading-snug text-[#3E2A1E] sm:text-xl">
                        <Link
                          href={`/insight/${article.slug}/`}
                          className="transition-colors hover:text-[#9E6B43]"
                        >
                          {article.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C4B3F]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#F2ECE4] pt-4">
                      <Link
                        href={`/insight/${article.slug}/`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9E6B43] transition-colors hover:text-[#3E2A1E]"
                      >
                        Baca Panduan Lengkap
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Banner Layanan Terkait */}
            <div className="mt-12 rounded-2xl border border-[#3E2A1E]/12 bg-[#F2ECE4]/75 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2 className="text-xl font-extrabold text-[#3E2A1E] sm:text-2xl">
                    Siap Mewujudkan Kitchen Set atau Furnitur Custom Anda?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4B3F]">
                    Jadwalkan survei ukur gratis bersama tim workshop kami di
                    Karang Tengah, Tangerang untuk wilayah Tangerang, Jakarta
                    Barat, dan Jabodetabek.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/kitchen-set-tangerang-jakarta-barat/"
                    className="inline-flex min-h-11 items-center rounded-xl bg-[#9E6B43] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#3E2A1E]"
                  >
                    Layanan Kitchen Set
                  </Link>
                  <Link
                    href="/lemari-wardrobe-custom/"
                    className="inline-flex min-h-11 items-center rounded-xl border border-[#3E2A1E]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#3E2A1E] transition-colors hover:border-[#9E6B43] hover:text-[#9E6B43]"
                  >
                    Wardrobe Custom
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
