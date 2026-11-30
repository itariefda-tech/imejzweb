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
import { PortfolioSection } from "./PortfolioSection";
import { ContactFooterSection } from "./ContactFooterSection";
import { ProductDetailModal } from "./ProductDetailModal";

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
          subtitle="Meja kerja ergonomis, rak arsip, dan partisi kayu custom untuk produktivitas maksimal di kantor maupun rumah."
          ctaLabel="Lihat Semua Produk Office"
          ctaHref="#kontak"
          products={officeProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 3. Kitchen Set — Konsep Terang (#FAF8F5) + Slider 5 Kartu */}
        <CatalogCarouselSection
          id="kitchen-set"
          variant="kitchen"
          tone="light"
          title="Kitchen Set & Ruang Makan."
          subtitle="Kabinet dapur fungsional, kitchen island, dan meja makan kayu custom yang presisi menyesuaikan ukuran dapur Anda."
          ctaLabel="Lihat Semua Kitchen Set"
          ctaHref="#kontak"
          products={kitchenProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 4. Living Room — Konsep Solid Kayu Hangat (#D2B089) + Side-by-Side */}
        <SplitRoomSection
          id="living-room"
          variant="living"
          tone="solid"
          title="Living Room & Ruang Keluarga."
          subtitle="Backdrop TV, credenza, coffee table, dan rak pajang kayu custom untuk suasana kumpul keluarga yang hangat."
          primaryCtaLabel="Lihat Portofolio Living Room"
          primaryCtaHref="#portofolio"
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
          subtitle="Lemari pakaian custom, tempat tidur kayu, dan nakas fungsional untuk istirahat yang berkualitas."
          primaryCtaLabel="Lihat Semua Bedroom"
          primaryCtaHref="#portofolio"
          secondaryCtaLabel="Cara Pemesanan"
          secondaryCtaHref="#kontak"
          products={bedroomProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 6. Custom Interior — Konsep Solid Kayu (#C49A6C) + Center-Solid */}
        <CustomInteriorSection />

        {/* 7. Portofolio + Why Me (1 Section Auto-Fit Window) */}
        <PortfolioSection />
      </main>

      {/* 8. Form Contact Us + Footer (1 Viewport Auto-Fit Window) */}
      <ContactFooterSection />

      {/* Modal Detail Produk */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
