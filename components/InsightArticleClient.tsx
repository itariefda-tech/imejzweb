"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  UserCheck,
} from "lucide-react";
import { ProductItem } from "@/data/products";
import { INSIGHT_ARTICLES, InsightArticle } from "@/data/insights";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProductDetailModal } from "./ProductDetailModal";
import { KitchenEstimateCalculator } from "./KitchenEstimateCalculator";

interface InsightArticleClientProps {
  article: InsightArticle;
}

function formatDateId(dateIso: string): string {
  return new Date(dateIso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function InsightArticleClient({ article }: InsightArticleClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const relatedArticles = INSIGHT_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 2);

  return (
    <div className="min-h-dvh bg-[#FAF8F5] text-[#3E2A1E]">
      <Navbar onSelectProduct={setSelectedProduct} />

      <main id="konten-utama">
        <article className="py-10 sm:py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E5D52]"
            >
              <Link href="/" className="transition-colors hover:text-[#9E6B43]">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/insight/"
                className="transition-colors hover:text-[#9E6B43]"
              >
                Insight
              </Link>
              <span aria-hidden="true">/</span>
              <span className="line-clamp-1 font-semibold text-[#3E2A1E]">
                {article.title}
              </span>
            </nav>

            {/* Header Artikel */}
            <header>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E5D52]">
                <span className="rounded-full bg-[#9E6B43]/12 px-3 py-1 font-bold text-[#9E6B43]">
                  {article.category}
                </span>
                <time dateTime={article.updatedAt}>
                  Diperbarui {formatDateId(article.updatedAt)}
                </time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readingTimeMinutes} menit baca
                </span>
              </div>

              <h1 className="mt-4 text-[clamp(1.75rem,1.2rem+2vw,2.65rem)] font-extrabold leading-[1.15] tracking-tight text-[#3E2A1E]">
                {article.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#5C4B3F]">
                {article.excerpt}
              </p>

              {/* E-E-A-T Author Badge */}
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#3E2A1E]/10 bg-[#F2ECE4]/55 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3E2A1E] text-[#FAF8F5]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-xs">
                  <p className="font-bold text-[#3E2A1E]">
                    Ditulis &amp; Ditinjau oleh {article.authorName}
                  </p>
                  <p className="text-[#6E5D52]">{article.authorRole}</p>
                </div>
              </div>
            </header>

            {/* Cover Image */}
            <figure className="mt-7 overflow-hidden rounded-2xl border border-[#3E2A1E]/10 bg-[#F2ECE4]">
              <img
                src={article.coverImage}
                alt={article.coverAlt}
                width={1200}
                height={750}
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />
            </figure>

            {/* Daftar Isi (Table of Contents) */}
            <aside
              aria-label="Daftar isi artikel"
              className="mt-8 rounded-2xl border border-[#3E2A1E]/12 bg-white p-5 shadow-xs"
            >
              <p className="text-xs font-extrabold tracking-wider text-[#9E6B43] uppercase">
                Daftar Isi Pembahasan
              </p>
              <ol className="mt-3 space-y-1.5 text-sm font-semibold text-[#3E2A1E]">
                {article.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex items-baseline gap-2 transition-colors hover:text-[#9E6B43]"
                    >
                      <span className="text-xs text-[#9E6B43]">
                        {index + 1}.
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            {/* Konten Bagian Demi Bagian */}
            <div className="mt-9 space-y-9">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <h2 className="text-xl font-extrabold tracking-tight text-[#3E2A1E] sm:text-2xl">
                    {section.heading}
                  </h2>

                  <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#5C4B3F] sm:text-base">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3E2A1E] sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-[#9E6B43]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.tip && (
                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#9E6B43]/30 bg-[#F2ECE4]/70 p-4 text-sm leading-relaxed text-[#3E2A1E]">
                      <Lightbulb
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#9E6B43]"
                        aria-hidden="true"
                      />
                      <p>
                        <strong className="font-bold">Tips Workshop: </strong>
                        {section.tip}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Kalkulator Interaktif jika artikel terkait estimasi biaya */}
            {article.showCalculator && <KitchenEstimateCalculator />}

            {/* Contextual Funnel CTA */}
            <div className="mt-10 rounded-2xl bg-[#3E2A1E] p-6 text-[#FAF8F5] shadow-md sm:p-8">
              <h2 className="text-xl font-extrabold sm:text-2xl">
                Butuh Rekomendasi Material &amp; Pengukuran Langsung?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
                Konsultasikan ukuran ruangan Anda dengan workshop ImejZ
                Furniture (Karang Tengah, Tangerang). Gratis survei &amp; sampel
                bahan untuk area Tangerang, Jakarta Barat, dan Jabodetabek.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={article.relatedServiceHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C49A6C] px-5 py-2.5 text-sm font-bold text-[#2B1B10] transition-colors hover:bg-[#D9BC9A]"
                >
                  <span>{article.relatedServiceLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#kontak"
                  className="inline-flex min-h-11 items-center rounded-xl border border-[#D9BC9A]/35 px-5 py-2.5 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
                >
                  Jadwalkan Survei Gratis
                </Link>
              </div>
            </div>

            {/* FAQ Artikel */}
            {article.faqs.length > 0 && (
              <section className="mt-12">
                <h2 className="text-xl font-extrabold text-[#3E2A1E] sm:text-2xl">
                  Tanya Jawab Seputar Topik Ini
                </h2>
                <div className="mt-4 space-y-3">
                  {article.faqs.map((faq, idx) => (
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
              </section>
            )}

            {/* Baca Juga */}
            <section className="mt-12 border-t border-[#3E2A1E]/12 pt-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-[#3E2A1E]">
                  Insight &amp; Panduan Lainnya
                </h2>
                <Link
                  href="/insight/"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#9E6B43] hover:text-[#3E2A1E]"
                >
                  Semua Artikel
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedArticles.map((item) => (
                  <article
                    key={item.slug}
                    className="rounded-2xl border border-[#3E2A1E]/12 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <span className="text-xs font-bold text-[#9E6B43]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-base font-extrabold leading-snug text-[#3E2A1E]">
                      <Link
                        href={`/insight/${item.slug}/`}
                        className="hover:text-[#9E6B43]"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6E5D52]">
                      {item.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
