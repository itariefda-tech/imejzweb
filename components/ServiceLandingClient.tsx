"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, MapPin } from "lucide-react";
import { ProductItem } from "@/data/products";
import { ServicePageContent } from "@/data/servicePages";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductCard } from "./ProductCard";
import { ProductDetailModal } from "./ProductDetailModal";

interface ServiceLandingClientProps {
  content: ServicePageContent;
  products: ProductItem[];
}

export function ServiceLandingClient({
  content,
  products,
}: ServiceLandingClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  return (
    <div className="min-h-dvh bg-[#FAF8F5] text-[#3E2A1E]">
      <Navbar onSelectProduct={setSelectedProduct} />

      <main id="konten-utama">
        {/* Hero Banner Halaman Layanan */}
        <section className="relative overflow-hidden border-b border-[#3E2A1E]/10 bg-[#F2ECE4]/55 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E5D52]"
            >
              <Link href="/" className="transition-colors hover:text-[#9E6B43]">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#3E2A1E]">
                {content.breadcrumbLabel}
              </span>
            </nav>

            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#9E6B43]/12 px-3.5 py-1 text-xs font-bold tracking-wide text-[#9E6B43]">
                  {content.badge}
                </span>
                <h1 className="mt-4 text-[clamp(1.9rem,1.25rem+2.3vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-[#3E2A1E]">
                  {content.h1}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C4B3F] sm:text-base">
                  {content.lead}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#kontak"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#9E6B43] px-6 py-3 text-sm font-bold text-[#FAF8F5] shadow-sm transition-colors hover:bg-[#3E2A1E]"
                  >
                    Konsultasi &amp; Survei Gratis
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="https://wa.me/62818732172"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#3E2A1E]/20 bg-[#FAF8F5] px-5 py-3 text-sm font-semibold text-[#3E2A1E] transition-colors hover:border-[#9E6B43] hover:text-[#9E6B43]"
                  >
                    Chat WhatsApp 0818732172
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#3E2A1E]/12 bg-[#FAF8F5] p-2 shadow-md">
                  <img
                    src={content.heroImage}
                    alt={content.heroImageAlt}
                    width={960}
                    height={640}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spesifikasi Material & Keunggulan */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.6rem,1.1rem+1.8vw,2.35rem)] font-extrabold tracking-tight text-[#3E2A1E]">
                {content.specsTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6E5D52] sm:text-base">
                {content.specsSubtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {content.specs.map((spec) => (
                <article
                  key={spec.title}
                  className="rounded-2xl border border-[#3E2A1E]/10 bg-white p-5 shadow-xs"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-[#9E6B43]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-bold text-[#3E2A1E]">
                    {spec.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E5D52]">
                    {spec.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Katalog Produk Terkait */}
        <section className="border-y border-[#3E2A1E]/10 bg-[#F2ECE4]/50 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="text-[clamp(1.6rem,1.1rem+1.8vw,2.35rem)] font-extrabold tracking-tight text-[#3E2A1E]">
                  {content.catalogTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5D52] sm:text-base">
                  {content.catalogSubtitle}
                </p>
              </div>
              <Link
                href="/#portofolio"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#9E6B43] transition-colors hover:text-[#3E2A1E]"
              >
                Lihat Portofolio Proyek
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Area Layanan & FAQ */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Area Layanan */}
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#3E2A1E]">
                {content.areaTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6E5D52]">
                {content.areaDescription}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {content.areas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-[#3E2A1E]/10 bg-white px-4 py-2.5 text-sm font-semibold text-[#3E2A1E]"
                  >
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#9E6B43]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              {/* Tautan Silang ke Layanan Lainnya */}
              <div className="mt-7 rounded-2xl border border-[#3E2A1E]/10 bg-[#F2ECE4]/60 p-5">
                <h3 className="text-sm font-bold tracking-wide text-[#3E2A1E] uppercase">
                  Layanan Custom Lainnya
                </h3>
                <ul className="mt-3 space-y-2">
                  {content.relatedLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E6B43] transition-colors hover:text-[#3E2A1E]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQ Khusus Layanan */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#3E2A1E]">
                Pertanyaan Umum Seputar {content.breadcrumbLabel}
              </h2>
              <div className="mt-5 space-y-3">
                {content.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group rounded-2xl border border-[#3E2A1E]/12 bg-white shadow-xs transition-colors open:border-[#9E6B43]/40"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left select-none [&::-webkit-details-marker]:hidden">
                      <h3 className="text-sm font-bold leading-snug text-[#3E2A1E] sm:text-base">
                        {faq.question}
                      </h3>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-[#9E6B43] transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="border-t border-[#3E2A1E]/8 px-5 pt-3 pb-4 text-sm leading-relaxed text-[#5C4B3F]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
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
