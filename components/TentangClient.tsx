"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Hammer,
  History,
  Layers,
  MessageCircle,
  PenTool,
  Quote,
  Ruler,
  Sparkles,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { ProductItem } from "@/data/products";
import { Navbar } from "./Navbar";
import { ProductDetailModal } from "./ProductDetailModal";
import { BlueprintDecorations } from "./BlueprintDecorations";
import { Footer } from "./Footer";

const WORKSHOP_SLIDES = [
  {
    src: "/images/workshop/workshop-015.webp",
    alt: "Suasana pengerjaan furnitur dan kabinet kayu di workshop imejz furniture",
  },
  {
    src: "/images/workshop/workshop-016.webp",
    alt: "Proses produksi dan perakitan mebel custom di workshop imejz furniture",
  },
  {
    src: "/images/workshop/workshop-017.webp",
    alt: "Detail pengerjaan material kayu presisi oleh tim imejz furniture",
  },
  {
    src: "/images/workshop/workshop-018.webp",
    alt: "Aktivitas finishing dan quality control furnitur di workshop imejz furniture",
  },
  {
    src: "/images/workshop/workshop-019.webp",
    alt: "Tim produksi imejz furniture berdiskusi dan memeriksa proses pengerjaan di workshop",
  },
];

const TENTANG_HERO_SLIDES = [
  {
    src: "/images/bedroom/Bedroom_019.webp",
    alt: "Detail panel kisi kayu hangat dan pencahayaan LED karya imejz furniture",
    caption: "Detail pengerjaan panel kisi kayu & pencahayaan ambient custom.",
  },
  {
    src: "/images/office/Officeroom_018.webp",
    alt: "Partisi kisi kayu solid dengan planter box untuk ruang kantor modern",
    caption: "Partisi kisi kayu solid dengan presisi sambungan rapi.",
  },
  {
    src: "/images/living/Livingroom_015.webp",
    alt: "Kabinet dan rak pajang kayu hangat dengan pencahayaan LED tersembunyi",
    caption: "Kabinet display kayu hangat dengan tata cahaya LED terintegrasi.",
  },
  {
    src: "/images/bedroom/Bedroom_015.webp",
    alt: "Set kamar tidur utama lengkap dengan lemari built-in dan meja rias",
    caption: "Penataan ruang tidur terpadu dari lantai hingga plafon.",
  },
];

const MILESTONES = [
  { value: "20+", label: "Tahun Pengalaman" },
  { value: "500+", label: "Proyek Hunian & Kantor" },
  { value: "100%", label: "Kayu & Material Terpilih" },
];

const JEJAK_LANGKAH = [
  {
    year: "2001",
    title: "Langkah Pertama",
    icon: Compass,
    desc: "Suparno mendirikan workshop IMEJZ dengan komitmen pada ketelitian pengerjaan kustom.",
  },
  {
    year: "2010",
    title: "Ekspansi Kualitas",
    icon: TrendingUp,
    desc: "Berkembang menangani proyek komersial dan residensial premium di berbagai kota.",
  },
  {
    year: "2016",
    title: "Perpaduan Material",
    icon: Layers,
    desc: "Penyempurnaan desain dengan memadukan elemen material premium dan pencahayaan terintegrasi.",
  },
  {
    year: "2021",
    title: "Dua Dekade",
    icon: Award,
    desc: "Membuktikan konsistensi berkarya dari proyek lokal hingga penjuru Labuan Bajo.",
  },
];

const PROSES_KERJA = [
  {
    step: "01",
    title: "Konsultasi",
    icon: MessageCircle,
    desc: "Memahami kebutuhan, gaya, fungsi, dan ekspektasi ruang Anda.",
  },
  {
    step: "02",
    title: "Survey Lokasi",
    icon: Ruler,
    desc: "Melihat kondisi ruang secara langsung agar perencanaan lebih akurat.",
  },
  {
    step: "03",
    title: "Perancangan",
    icon: PenTool,
    desc: "Menyusun konsep, material, dan solusi terbaik sesuai kebutuhan.",
  },
  {
    step: "04",
    title: "Produksi",
    icon: Hammer,
    desc: "Pengerjaan dilakukan dengan ketelitian dan standar kualitas yang konsisten.",
  },
  {
    step: "05",
    title: "Instalasi",
    icon: Wrench,
    desc: "Tim melakukan pemasangan dengan rapi dan terukur.",
  },
  {
    step: "06",
    title: "Serah Terima",
    icon: CheckCircle2,
    desc: "Final checking untuk memastikan hasil sesuai ekspektasi.",
  },
];

const NILAI_KARYA = [
  {
    icon: Compass,
    title: "Presisi Ukuran & Ruang",
    desc: "Setiap sudut diukur langsung di lokasi agar furnitur menyatu tanpa celah.",
  },
  {
    icon: Hammer,
    title: "Keahlian Pengrajin Lokal",
    desc: "Dikerjakan tangan terampil dengan sambungan kokoh dan finishing halus.",
  },
  {
    icon: Sparkles,
    title: "Estetika Kayu Hangat",
    desc: "Memadukan serat kayu alami dengan pencahayaan lembut yang menenangkan.",
  },
  {
    icon: Award,
    title: "Garansi Konstruksi",
    desc: "Komitmen ketahanan jangka panjang dan layanan purna jual yang responsif.",
  },
];

const TENTANG_SECTIONS = [
  { id: "hero-tentang", num: "01", label: "Pengantar", icon: Sparkles },
  { id: "kisah-kami", num: "02", label: "Filosofi", icon: Quote },
  { id: "jejak-langkah", num: "03", label: "Jejak Langkah", icon: History },
  { id: "standar-kerja", num: "04", label: "Standar Kerja", icon: Award },
  { id: "proses-kerja", num: "05", label: "Proses Kerja", icon: Layers },
];

export function TentangClient() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [workshopSlideIdx, setWorkshopSlideIdx] = useState(0);
  const [activeSection, setActiveSection] = useState("hero-tentang");

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % TENTANG_HERO_SLIDES.length);
      setWorkshopSlideIdx((prev) => (prev + 1) % WORKSHOP_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = TENTANG_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-10% 0px -20% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-dvh bg-[#241811] text-[#FAF8F5]">
      <Navbar onSelectProduct={setSelectedProduct} />

      <main id="konten-utama">
        {/* Floating Vertical Navbar (Desktop — Opacity 30% & Renggang dengan Ikon) */}
        <nav
          aria-label="Navigasi bagian halaman Tentang"
          className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col gap-3.5 rounded-2xl border border-[#D9BC9A]/25 bg-[#1B120C]/30 p-3 shadow-2xl backdrop-blur-md transition-colors duration-300 hover:bg-[#1B120C]/65 lg:flex"
        >
          {TENTANG_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            const NavIcon = sec.icon;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center justify-end gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#C49A6C]/25 text-[#FAF8F5]"
                    : "text-[#D8CBB8]/80 hover:bg-[#FAF8F5]/10 hover:text-[#FAF8F5]"
                }`}
              >
                <span
                  className={`max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-[120px] ${
                    isActive ? "max-w-[120px] font-semibold text-[#D9BC9A]" : ""
                  }`}
                >
                  {sec.label}
                </span>
                <NavIcon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive
                      ? "text-[#D9BC9A]"
                      : "text-[#D9BC9A]/60 group-hover:text-[#D9BC9A]"
                  }`}
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition-all duration-200 ${
                    isActive
                      ? "scale-125 bg-[#C49A6C] ring-4 ring-[#C49A6C]/25"
                      : "bg-[#D9BC9A]/40 group-hover:bg-[#D9BC9A]"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Floating Mini Navbar (Mobile & Tablet — Opacity 30%) */}
        <nav
          aria-label="Navigasi cepat bagian Tentang"
          className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D9BC9A]/25 bg-[#1B120C]/30 px-3.5 py-2 shadow-2xl backdrop-blur-md lg:hidden"
        >
          {TENTANG_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            const NavIcon = sec.icon;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-label={`${sec.num} ${sec.label}`}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-[#C49A6C] text-[#1B120C]"
                    : "text-[#D8CBB8]/85 hover:text-[#FAF8F5]"
                }`}
              >
                <NavIcon className="h-3 w-3" aria-hidden="true" />
                <span>{sec.num}</span>
              </a>
            );
          })}
        </nav>

        {/* 1. Hero Tentang — Nuansa Kayu Gelap + Dekorasi Siluet Blueprint */}
        <section
          id="hero-tentang"
          className="relative flex min-h-[calc(100dvh-6.35rem)] items-center overflow-hidden bg-gradient-to-br from-[#2B1D14] via-[#3E2A1E] to-[#231710] py-14 lg:py-0"
        >
          <BlueprintDecorations variant="custom" tone="solid" />

          {/* Aksen radial hangat di latar belakang */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C49A6C]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.22em] text-[#D9BC9A] uppercase">
                Tentang imejz furniture
              </p>
              <h1 className="mt-4 text-[clamp(2rem,1.35rem+2.4vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-[#FAF8F5]">
                Keahlian Custom Kitchen Set, Mebel &amp; Interior Kayu Bermakna.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E5D7C6] sm:text-lg">
                Sejak lebih dari dua dekade lalu, imejz furniture tumbuh dari
                bengkel mebel keluarga menjadi mitra interior custom yang
                mengutamakan ketelitian, proporsi ruang, dan kehangatan kayu
                alami.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#kisah-kami"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#C49A6C] px-7 py-3 text-sm font-bold text-[#241811] shadow-sm transition-colors hover:bg-[#D9BC9A]"
                >
                  Baca Filosofi Kami
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/#portofolio"
                  className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-[#D9BC9A] transition-colors hover:text-[#FAF8F5]"
                >
                  Lihat Portofolio Karya
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Statistik Singkat */}
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#D9BC9A]/20 pt-6">
                {MILESTONES.map((item) => (
                  <div key={item.label}>
                    <p className="text-2xl font-extrabold text-[#D9BC9A] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[#E5D7C6]/80">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Slideshow 4 Aset Karya Kayu Hangat di Sisi Kanan Hero */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-[#D9BC9A]/25 bg-[#1D130D] shadow-2xl">
                {TENTANG_HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroSlideIdx;
                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      width={720}
                      height={756}
                      fetchPriority={idx === 0 ? "high" : "low"}
                      loading={idx === 0 ? undefined : "lazy"}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );
                })}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241811]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                  <p className="text-xs font-medium text-[#F2ECE4]">
                    {TENTANG_HERO_SLIDES[heroSlideIdx]?.caption}
                  </p>
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    {TENTANG_HERO_SLIDES.map((s, idx) => (
                      <span
                        key={s.src}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === heroSlideIdx
                            ? "w-4 bg-[#D9BC9A]"
                            : "w-1.5 bg-[#FAF8F5]/45"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Section Kisah & Filosofi (Di bawah Hero, sesuai referensi gambar yang diupload) */}
        <section
          id="kisah-kami"
          className="relative flex min-h-[calc(100dvh-6.35rem)] items-center overflow-hidden bg-[#1B120C] py-16 text-[#FAF8F5] lg:py-20"
        >
          <BlueprintDecorations variant="office" tone="solid" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            {/* Kolom Kiri: Foto Founder (media_1796036737354_1930042b.jpg) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[#D9BC9A]/20 bg-[#140D09] shadow-2xl">
                <img
                  src="/images/about/founder-suparno.webp"
                  alt="Suparno, Founder imejz furniture sedang meninjau gambar kerja proyek"
                  width={600}
                  height={880}
                  loading="lazy"
                  className="aspect-[3/4.2] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Kolom Kanan: Narasi & Kutipan Persis Referensi */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.24em] text-[#C49A6C] uppercase">
                Tentang Imejz
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,1.3rem+2.2vw,3.15rem)] font-semibold leading-[1.15] tracking-tight text-[#FAF8F5]">
                Merancang Harmoni, Bukan Sekadar Interior.
              </h2>

              <blockquote className="mt-7 border-l-2 border-[#C49A6C] pl-5 font-serif text-lg italic leading-relaxed text-[#F2ECE4] sm:text-xl">
                &ldquo;Setiap ruang punya bahasanya sendiri. Tugas kami adalah
                menerjemahkannya.&rdquo;
              </blockquote>

              <div className="mt-7 space-y-5 text-sm leading-relaxed text-[#D8CBB8] sm:text-base">
                <p>
                  Kami percaya bahwa ruang yang nyaman tidak tercipta dari
                  benda-benda yang mahal, melainkan dari keseimbangan setiap
                  elemennya.
                </p>
                <p>
                  Ketika cahaya, material, bentuk, dan fungsi saling berbicara
                  dalam bahasa yang sama, sebuah rumah berubah menjadi tempat
                  yang benar-benar hidup.
                </p>
                <p>
                  Selama lebih dari dua dekade, IMEJZ hadir dengan pendekatan
                  yang sederhana: memahami kebutuhan ruang, lalu membangunnya
                  dengan ketelitian dan pengalaman.
                </p>
              </div>

              <p className="mt-8 text-xs font-bold tracking-[0.2em] text-[#C49A6C] uppercase">
                — Suparno, Founder Imejz
              </p>
            </div>
          </div>
        </section>

        {/* 3. Section Jejak Langkah (Konsep 50% Full-Bleed: Konten di Kiri, Foto di Kanan) */}
        <section
          id="jejak-langkah"
          className="relative flex min-h-[calc(100dvh-6.35rem)] flex-col overflow-hidden border-t border-[#D9BC9A]/15 bg-[#160F0A] text-[#FAF8F5] lg:flex-row lg:items-center"
        >
          {/* Sisi Kanan: Foto Slideshow Full-Bleed 48% Lebar Window */}
          <div className="relative h-72 w-full shrink-0 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:z-[1] lg:h-full lg:w-[48%]">
            {WORKSHOP_SLIDES.map((slide, idx) => {
              const isActive = idx === workshopSlideIdx;
              return (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  width={1200}
                  height={900}
                  loading={idx === 0 ? "eager" : "lazy"}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              );
            })}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160F0A] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#160F0A] lg:via-[#160F0A]/65 lg:via-20% lg:to-transparent"
            />
          </div>

          <BlueprintDecorations variant="living" tone="solid" />

          {/* Sisi Kiri: Konten Jejak Langkah */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:grid lg:grid-cols-12 lg:px-8 lg:py-16">
            <div className="lg:col-span-6 lg:pr-6">
              <p className="text-xs font-bold tracking-[0.24em] text-[#C49A6C] uppercase">
                Jejak Langkah
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#FAF8F5] sm:text-3xl lg:text-4xl">
                Perjalanan Membentuk Cara Kami Bekerja
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CBB8]">
                Setiap proyek meninggalkan pelajaran yang menyempurnakan
                pendekatan kami.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {JEJAK_LANGKAH.map((step) => {
                  const StepIcon = step.icon;
                  return (
                    <div
                      key={step.year}
                      className="rounded-2xl border border-[#D9BC9A]/20 bg-[#1F140E]/90 p-5 backdrop-blur-xs"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-serif text-2xl font-semibold text-[#C49A6C]">
                          {step.year}
                        </p>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C49A6C]/20 text-[#D9BC9A]">
                          <StepIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#FAF8F5] sm:text-base">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Pilar Keahlian imejz furniture (Konsep 50% Full-Bleed Berlawanan dengan Hero Beranda: Foto di Kiri, Konten di Kanan) */}
        <section
          id="standar-kerja"
          className="relative flex min-h-[calc(100dvh-6.35rem)] flex-col overflow-hidden border-t border-[#D9BC9A]/15 bg-[#2B1D14] lg:flex-row lg:items-center"
        >
          {/* Sisi Kiri: Foto Full-Bleed 50% Lebar Window */}
          <div className="relative h-72 w-full shrink-0 sm:h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:z-[1] lg:h-full lg:w-[48%]">
            <img
              src="/images/kitchen/Kitchenset-026.webp"
              alt="Detail presisi pengerjaan kitchen set dan kabinet kayu imejz furniture"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1D14] via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#2B1D14] lg:via-[#2B1D14]/65 lg:via-20% lg:to-transparent"
            />
          </div>

          <BlueprintDecorations variant="whyme" tone="solid" />

          {/* Sisi Kanan: Konten Standar Pengerjaan */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:grid lg:grid-cols-12 lg:px-8 lg:py-16">
            <div className="lg:col-span-6 lg:col-start-7 lg:pl-6">
              <p className="text-xs font-bold tracking-[0.24em] text-[#C49A6C] uppercase">
                Komitmen Kualitas
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#FAF8F5] sm:text-3xl lg:text-4xl">
                Standar Pengerjaan Kami
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CBB8]">
                Fondasi yang menjaga kualitas setiap proyek custom interior dan
                mebel imejz furniture.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {NILAI_KARYA.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#D9BC9A]/20 bg-[#1F140E]/90 p-5 backdrop-blur-xs"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C49A6C]/20 text-[#D9BC9A]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#FAF8F5] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  href="/#kontak"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#9E6B43] px-7 py-3 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#C49A6C] hover:text-[#241811]"
                >
                  Konsultasikan Proyek Anda
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Section Proses Kerja (01 - 06) */}
        <section
          id="proses-kerja"
          className="relative flex min-h-[calc(100dvh-6.35rem)] items-center overflow-hidden border-t border-[#D9BC9A]/15 bg-[#1B120C] py-16 text-[#FAF8F5] lg:py-20"
        >
          {/* Background Image + Overlay Solid 50% & Gradasi 35-65 */}
          <img
            src="/images/bedroom/Bedroom-025.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#1B120C] via-[#1B120C]/88 via-65% to-[#1B120C]/50"
          />

          <BlueprintDecorations variant="bedroom" tone="solid" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.24em] text-[#C49A6C] uppercase">
                Proses Kerja
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.9rem,1.25rem+2vw,2.9rem)] font-semibold leading-[1.15] tracking-tight text-[#FAF8F5]">
                Proses yang Jelas, Dari Awal Sampai Selesai
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8CBB8]">
                Kami percaya hasil yang baik lahir dari proses yang
                terstruktur, transparan, dan nyaman untuk klien.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {PROSES_KERJA.map((item) => {
                const ProsesIcon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex flex-col rounded-2xl border border-[#D9BC9A]/12 bg-[#231710]/65 p-7"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-4xl font-normal text-[#C49A6C]/55">
                        {item.step}
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C49A6C]/30 bg-[#C49A6C]/10 text-[#D9BC9A]">
                        <ProsesIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-semibold text-[#FAF8F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#D8CBB8]/90 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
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
