"use client";

import React, { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Film } from "lucide-react";
import { BlueprintDecorations } from "./BlueprintDecorations";

interface ReelVideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  category: string;
  description: string;
}

const SOCIAL_REELS: ReelVideoItem[] = [
  {
    id: "all-products-promo",
    src: "/videos/reels/imejz-all-products-promo-9x16-51s.mp4",
    poster: "/videos/reels/imejz-all-products-promo-9x16-51s.webp",
    title: "Katalog Lengkap Custom Furniture",
    category: "Promo Medsos",
    description:
      "Cuplikan lengkap produk unggulan ImejZ Furniture mulai dari kitchen set, wardrobe, ruang keluarga, hingga furnitur kantor.",
  },
  {
    id: "kitchen-set-promo",
    src: "/videos/reels/imejz-kitchen-set-promo-9x16-51s.mp4",
    poster: "/videos/reels/imejz-kitchen-set-promo-9x16-51s.webp",
    title: "Kitchen Set Custom HPL & Multiplek",
    category: "Reels Produk",
    description:
      "Inspirasi desain kitchen set presisi dengan finishing HPL rapi dan engsel soft-close untuk dapur modern.",
  },
  {
    id: "commercial-stamp",
    src: "/videos/reels/imejz-commercial-stamp-9x16-58s.mp4",
    poster: "/videos/reels/imejz-commercial-stamp-9x16-58s.webp",
    title: "Showcase Karya & Standar Workshop",
    category: "Reels Komersial",
    description:
      "Rangkaian hasil proyek interior custom ImejZ Furniture yang dikerjakan langsung oleh pengrajin berpengalaman.",
  },
  {
    id: "idcard-v3-promo",
    src: "/videos/reels/imejz-idcard-v3-promo-9x16-51s.mp4",
    poster: "/videos/reels/imejz-idcard-v3-promo-9x16-51s.webp",
    title: "Identitas Resmi Workshop ImejZ",
    category: "Branding Medsos",
    description:
      "Profil resmi ImejZ Furniture & Interior Custom yang berlokasi di Karang Tengah, Kota Tangerang.",
  },
  {
    id: "insight-tips-promo",
    src: "/videos/reels/imejz-insight-tips-promo-9x16-51s.mp4",
    poster: "/videos/reels/imejz-insight-tips-promo-9x16-51s.webp",
    title: "Tips & Insight Furnitur Custom",
    category: "Edukasi Medsos",
    description:
      "Panduan singkat memilih material multiplek, HPL, dan tata ruang agar furnitur awet dan fungsional.",
  },
  {
    id: "workshop-casual",
    src: "/videos/reels/imejz-workshop-casual-9x16.mp4",
    poster: "/videos/reels/imejz-workshop-casual-9x16.webp",
    title: "Suasana Produksi Workshop ImejZ",
    category: "Behind The Scenes",
    description:
      "Dokumentasi keseharian tim pengrajin saat memotong, merakit, dan finishing unit pesanan pelanggan.",
  },
];

export function ReelsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const total = SOCIAL_REELS.length;
  const activeReel = SOCIAL_REELS[activeIndex] ?? SOCIAL_REELS[0];

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex(normalized);
      const item = SOCIAL_REELS[normalized];
      if (item) {
        setStatusAnnouncement(
          `Reels ${normalized + 1} dari ${total}: ${item.title}`
        );
      }
    },
    [total]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    }
  };

  return (
    <section
      id="reels"
      aria-labelledby="reels-heading"
      className="relative flex min-h-[calc(100dvh-6.35rem)] flex-col justify-center overflow-hidden border-b border-[#3E2A1E]/10 bg-[#F2ECE4] py-12 text-[#3E2A1E] lg:py-14"
    >
      <BlueprintDecorations variant="custom" tone="light" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9E6B43]/30 bg-[#FAF8F5] px-3.5 py-1 text-xs font-bold tracking-wider text-[#9E6B43] uppercase">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Reels &amp; Video Medsos
          </span>
          <h2
            id="reels-heading"
            className="mt-3 text-[clamp(1.85rem,1.2rem+2.2vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]"
          >
            Cuplikan Reels Karya ImejZ
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#6E5D52] sm:text-base">
            Kumpulan video reels resmi hasil produksi dan konten media sosial
            kami. Gunakan tombol panah kiri dan kanan untuk berpindah video.
          </p>
        </div>

        {/* Carousel 1 Tampilan (Tanpa Marquee & Tanpa Autoplay) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Carousel video reels media sosial ImejZ Furniture"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="mx-auto mt-8 max-w-3xl outline-none"
        >
          <div className="flex items-center justify-center gap-2.5 sm:gap-6">
            {/* Tombol Slide Kiri */}
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Video reels sebelumnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#3E2A1E]/20 bg-[#FAF8F5] text-[#3E2A1E] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#9E6B43] hover:bg-[#3E2A1E] hover:text-[#FAF8F5] sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </button>

            {/* 1 Tampilan Video Reels (9:16) */}
            <div className="w-full min-w-0 max-w-[300px] rounded-3xl border border-[#3E2A1E]/15 bg-[#FAF8F5] p-3 shadow-[0_22px_50px_-14px_rgba(62,42,30,0.2)] sm:max-w-[340px]">
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                <span className="truncate text-xs font-bold tracking-wide text-[#9E6B43] uppercase">
                  {activeReel.category}
                </span>
                <span className="shrink-0 rounded-full bg-[#F2ECE4] px-2.5 py-0.5 text-xs font-bold text-[#3E2A1E]">
                  {activeIndex + 1} / {total}
                </span>
              </div>

              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#2B1B10]">
                <video
                  key={activeReel.id}
                  ref={videoRef}
                  src={activeReel.src}
                  poster={activeReel.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={activeReel.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 px-1">
                <h3 className="text-sm font-extrabold text-[#3E2A1E] sm:text-base">
                  {activeReel.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D52]">
                  {activeReel.description}
                </p>
              </div>
            </div>

            {/* Tombol Slide Kanan */}
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Video reels berikutnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#3E2A1E]/20 bg-[#FAF8F5] text-[#3E2A1E] shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-[#9E6B43] hover:bg-[#3E2A1E] hover:text-[#FAF8F5] sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Indikator Slide */}
          <nav
            aria-label="Pilih video reels"
            className="mt-5 flex items-center justify-center gap-1.5"
          >
            {SOCIAL_REELS.map((reel, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`Reels ${idx + 1}: ${reel.title}`}
                  className="flex h-6 min-w-6 cursor-pointer touch-manipulation items-center justify-center px-1"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-6 bg-[#9E6B43]"
                        : "w-2 bg-[#3E2A1E]/25 hover:bg-[#3E2A1E]/45"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <p className="visually-hidden" role="status" aria-live="polite">
            {statusAnnouncement}
          </p>
        </div>
      </div>
    </section>
  );
}
