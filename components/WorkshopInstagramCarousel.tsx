"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

interface WorkshopReelItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  caption: string;
}

const WORKSHOP_REELS: WorkshopReelItem[] = [
  {
    id: "reel-1",
    src: "/videos/workshop/workshop-reel-1.mp4",
    poster: "/videos/workshop/workshop-reel-1.webp",
    title: "Suasana Workshop Karang Tengah",
    caption:
      "Semua proyek kitchen set, wardrobe, dan mebel custom dikerjakan langsung di workshop kami di Karang Tengah, Kota Tangerang oleh pengrajin berpengalaman.",
  },
  {
    id: "reel-2",
    src: "/videos/workshop/workshop-reel-2.mp4",
    poster: "/videos/workshop/workshop-reel-2.webp",
    title: "Proses Potong & Perakitan Presisi",
    caption:
      "Mulai dari pemotongan panel multiplek meranti & blokmin 18 mm, pelapisan HPL dan edging PVC rapat, hingga perakitan rangka kabinet yang kokoh.",
  },
  {
    id: "reel-3",
    src: "/videos/workshop/workshop-reel-3.mp4",
    poster: "/videos/workshop/workshop-reel-3.webp",
    title: "Detail Finishing & Engsel Soft-Close",
    caption:
      "Penyetelan engsel pintu slow-motion, rel laci full extension, dan pemeriksaan kerapian setiap sudut sambungan sebelum proses kirim.",
  },
  {
    id: "reel-4",
    src: "/videos/workshop/workshop-reel-4.mp4",
    poster: "/videos/workshop/workshop-reel-4.webp",
    title: "Quality Control Workshop ImejZ",
    caption:
      "Setiap modul dapur, lemari pakaian full plafon, dan kabinet TV dicek kesesuaian ukurannya terhadap gambar kerja 3D sebelum dikirim.",
  },
  {
    id: "reel-5",
    src: "/videos/workshop/workshop-reel-5.mp4",
    poster: "/videos/workshop/workshop-reel-5.webp",
    title: "Siap Pasang Jabodetabek",
    caption:
      "Unit siap diberangkatkan untuk pemasangan rapi di Tangerang, BSD, Kembangan, Puri Indah, Meruya, Kebon Jeruk, dan seluruh Jabodetabek.",
  },
];

export function WorkshopInstagramCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const programmaticScrollRef = useRef(false);

  const total = WORKSHOP_REELS.length;
  const activeReel = WORKSHOP_REELS[activeIndex] ?? WORKSHOP_REELS[0];

  const syncVideos = useCallback(
    (targetIdx: number, shouldPlay: boolean) => {
      videoRefs.current.forEach((video, idx) => {
        if (!video) return;
        video.muted = isMuted;
        if (idx === targetIdx) {
          if (shouldPlay) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        } else {
          video.pause();
        }
      });
    },
    [isMuted]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const shouldPlay = inView && !userPaused;
    setIsPlaying(shouldPlay);
    syncVideos(activeIndex, shouldPlay);
  }, [inView, userPaused, activeIndex, syncVideos]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      const track = trackRef.current;
      if (track) {
        programmaticScrollRef.current = true;
        track.scrollTo({
          left: normalized * track.clientWidth,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
        setTimeout(() => {
          programmaticScrollRef.current = false;
        }, 420);
      }
      setActiveIndex(normalized);
      const item = WORKSHOP_REELS[normalized];
      if (item) {
        setStatusAnnouncement(`Video ${normalized + 1} dari ${total}: ${item.title}`);
      }
    },
    [total]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const handleScroll = () => {
      if (programmaticScrollRef.current) return;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (!track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        const clamped = Math.max(0, Math.min(total - 1, idx));
        if (clamped !== activeIndex) {
          setActiveIndex(clamped);
          const item = WORKSHOP_REELS[clamped];
          if (item) {
            setStatusAnnouncement(
              `Video ${clamped + 1} dari ${total}: ${item.title}`
            );
          }
        }
      }, 90);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [activeIndex, total]);

  const handleTogglePlay = () => {
    const nextPaused = !userPaused;
    setUserPaused(nextPaused);
    const shouldPlay = !nextPaused;
    setIsPlaying(shouldPlay);
    syncVideos(activeIndex, shouldPlay);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    videoRefs.current.forEach((v) => {
      if (v) v.muted = nextMuted;
    });
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri video Instagram workshop ImejZ Furniture"
      className="mx-auto w-full max-w-[350px] rounded-3xl border border-[#3E2A1E]/15 bg-[#FAF8F5]/95 p-3 shadow-[0_22px_50px_-14px_rgba(62,42,30,0.24)] backdrop-blur-md"
    >
      {/* Header Postingan Instagram */}
      <div className="mb-2.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#9E6B43] via-[#C49A6C] to-[#D9BC9A] p-0.5">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-[#3E2A1E] text-[11px] font-extrabold text-[#FAF8F5]">
              IZ
            </span>
          </span>
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-[#3E2A1E]">
              @imejz.furniture
            </p>
            <p className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6E5D52]">
              <MapPin className="h-2.5 w-2.5 text-[#9E6B43]" aria-hidden="true" />
              Workshop Karang Tengah
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#F2ECE4] px-2.5 py-0.5 text-[11px] font-bold text-[#9E6B43]">
          {activeIndex + 1}/{total}
        </span>
      </div>

      {/* Viewport Portrait Instagram (4:5) + Kontrol Carousel */}
      <div className="relative overflow-hidden rounded-2xl bg-[#2B1B10]">
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Slide video workshop"
          className="workshop-ig-track"
        >
          {WORKSHOP_REELS.map((reel, idx) => (
            <div
              key={reel.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} dari ${total}: ${reel.title}`}
              className="workshop-ig-slide relative aspect-[4/5] w-full overflow-hidden"
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={reel.src}
                poster={reel.poster}
                muted={isMuted}
                playsInline
                preload={idx === 0 ? "metadata" : "none"}
                onEnded={() => goToSlide(idx + 1)}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Gradien halus bawah agar tombol kontrol tetap terbaca */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2B1B10]/75 via-[#2B1B10]/25 to-transparent"
        />

        {/* Tombol Prev / Next */}
        <div className="pointer-events-none absolute inset-x-2 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Video workshop sebelumnya"
            className="pointer-events-auto inline-flex h-8 w-8 touch-manipulation items-center justify-center rounded-full bg-[#3E2A1E]/70 text-[#FAF8F5] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#3E2A1E]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Video workshop berikutnya"
            className="pointer-events-auto inline-flex h-8 w-8 touch-manipulation items-center justify-center rounded-full bg-[#3E2A1E]/70 text-[#FAF8F5] shadow-sm backdrop-blur-xs transition-colors hover:bg-[#3E2A1E]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Kontrol Play/Pause, Label Reel, dan Mute/Unmute */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Jeda video workshop" : "Putar video workshop"}
            className="inline-flex h-8 w-8 touch-manipulation items-center justify-center rounded-full bg-[#3E2A1E]/75 text-[#FAF8F5] backdrop-blur-xs transition-colors hover:bg-[#3E2A1E]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <span className="truncate rounded-full bg-[#3E2A1E]/65 px-2.5 py-1 text-[11px] font-semibold text-[#FAF8F5] backdrop-blur-xs">
            {activeReel.title}
          </span>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Aktifkan suara video" : "Bisukan suara video"}
            className="inline-flex h-8 w-8 touch-manipulation items-center justify-center rounded-full bg-[#3E2A1E]/75 text-[#FAF8F5] backdrop-blur-xs transition-colors hover:bg-[#3E2A1E]"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Marker Slide Carousel (Target >= 24x24px via padding transparan) */}
      <nav
        aria-label="Pilih slide video workshop"
        className="mt-2.5 flex items-center justify-center gap-1"
      >
        {WORKSHOP_REELS.map((reel, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={reel.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Slide ${idx + 1}: ${reel.title}`}
              className="flex h-6 min-w-6 cursor-pointer touch-manipulation items-center justify-center px-1"
            >
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-5 bg-[#9E6B43]"
                    : "w-2 bg-[#3E2A1E]/25 hover:bg-[#3E2A1E]/45"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Narasi Workshop di Bawah Video (Caption ala Instagram) */}
      <div className="mt-2 border-t border-[#3E2A1E]/10 px-1 pt-2.5">
        <p className="text-xs leading-relaxed text-[#5C4B3F]">
          <strong className="font-bold text-[#3E2A1E]">imejz.furniture</strong>{" "}
          {activeReel.caption}
        </p>
        <div className="mt-2 flex items-center justify-between text-[11px] font-semibold">
          <span className="text-[#9E6B43]">#WorkshopImejZ #CustomInterior</span>
          <Link
            href="/tentang/"
            className="text-[#3E2A1E] underline-offset-2 hover:text-[#9E6B43] hover:underline"
          >
            Profil Workshop →
          </Link>
        </div>
      </div>

      {/* Live region untuk pembaca layar saat slide berubah */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {statusAnnouncement}
      </p>
    </div>
  );
}
