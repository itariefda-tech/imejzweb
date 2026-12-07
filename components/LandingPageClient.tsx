"use client";

import React, { useState } from "react";
import {
  officeProducts,
  kitchenProducts,
  livingProducts,
  bedroomProducts,
  ProductItem,
} from "@/data/products";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { CatalogCarouselSection } from "./CatalogCarouselSection";
import { SplitRoomSection } from "./SplitRoomSection";
import { CustomInteriorSection } from "./CustomInteriorSection";
import { ReelsSection } from "./ReelsSection";
import { PortfolioSection } from "./PortfolioSection";
import { FaqSection } from "./FaqSection";
import { ContactFooterSection } from "./ContactFooterSection";
import { ProductDetailModal } from "./ProductDetailModal";
import { HomeFloatingSectionNav } from "./HomeFloatingSectionNav";

export function LandingPageClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  return (
    <div className="min-h-dvh bg-[#FAF8F5] text-[#3E2A1E]">
      <Navbar onSelectProduct={setSelectedProduct} />

      <main id="konten-utama">
        {/* 1. Hero Section — Konsep Terang */}
        <HeroSection />

        {/* 2. Office Room — Konsep Solid Kayu (#C49A6C) + Slider 5 Kartu */}
        <CatalogCarouselSection
          id="office-room"
          variant="office"
          tone="solid"
          title="Office Room & Ruang Kerja."
          subtitle="Furnitur kantor custom seperti meja kerja ergonomis, rak arsip, dan partisi kayu presisi untuk produktivitas ruang kerja di Tangerang, Jakarta Barat, dan Jabodetabek."
          ctaLabel="Lihat Semua Produk Office"
          ctaHref="/furnitur-kantor-interior-custom/"
          products={officeProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 3. Kitchen Set — Konsep Terang (#FAF8F5) + Slider 5 Kartu */}
        <CatalogCarouselSection
          id="kitchen-set"
          variant="kitchen"
          tone="light"
          title="Kitchen Set & Ruang Makan."
          subtitle="Spesialis custom kitchen set HPL & multiplek, kabinet dapur minimalis, dan kitchen island presisi menyesuaikan tata ruang dapur Anda."
          ctaLabel="Lihat Semua Kitchen Set"
          ctaHref="/kitchen-set-tangerang-jakarta-barat/"
          products={kitchenProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 4. Living Room — Konsep Solid Kayu Hangat (#D2B089) + Side-by-Side */}
        <SplitRoomSection
          id="living-room"
          variant="living"
          tone="solid"
          title="Living Room & Ruang Keluarga."
          subtitle="Kabinet TV, backdrop TV minimalis, credenza, coffee table, dan rak pajang kayu custom untuk ruang keluarga yang hangat dan tertata."
          primaryCtaLabel="Lihat Furnitur & Interior Custom"
          primaryCtaHref="/furnitur-kantor-interior-custom/"
          secondaryCtaLabel="Cara Pemesanan"
          secondaryCtaHref="#kontak"
          products={livingProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 5. Bedroom — Konsep Terang (#FAF8F5) + Side-by-Side */}
        <SplitRoomSection
          id="bedroom"
          variant="bedroom"
          tone="light"
          title="Bedroom & Ruang Tidur."
          subtitle="Lemari pakaian / wardrobe custom full plafon, tempat tidur kayu, dan meja nakas fungsional yang pas untuk ukuran kamar Anda."
          primaryCtaLabel="Lihat Wardrobe & Bedroom Custom"
          primaryCtaHref="/lemari-wardrobe-custom/"
          secondaryCtaLabel="Cara Pemesanan"
          secondaryCtaHref="#kontak"
          products={bedroomProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 6. Custom Interior — Konsep Solid Kayu (#C49A6C) + Center-Solid */}
        <CustomInteriorSection />

        {/* 7. Reels Video Medsos — 1 Tampilan Carousel Manual */}
        <ReelsSection />

        {/* 8. Portofolio + Why Me (1 Section Auto-Fit Window) */}
        <PortfolioSection />

        {/* 8. FAQ SEO-Friendly */}
        <FaqSection />
      </main>

      {/* 8. Form Contact Us + Footer (1 Viewport Auto-Fit Window) */}
      <ContactFooterSection />

      {/* Modal Detail Produk */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Navigasi Ikon Vertikal Floating Khusus Halaman Beranda */}
      <HomeFloatingSectionNav />
    </div>
  );
}
