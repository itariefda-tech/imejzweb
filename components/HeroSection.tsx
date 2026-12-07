"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CinematicVideoWidget } from "./CinematicVideoWidget";

const HERO_SLIDES = [
  {
    src: "/images/kitchen/Kitchenset-030.webp",
    alt: "Kitchen set & kitchen island kayu hangat dengan kabinet kaca LED karya imejz furniture",
  },
  {
    src: "/images/living/Livingroom-025.webp",
    alt: "Ruang tamu dan lounge modern hangat dengan panel kayu custom imejz furniture",
  },
  {
    src: "/images/bedroom/Bedroom_015.webp",
    alt: "Set kamar tidur utama kayu oak dengan lemari built-in dan meja rias custom",
  },
];

/**
 * Lapisan SVG dekoratif blueprint & siluet arsitektural khusus Hero Section
 * Mereplikasi garis penggaris kiri, lampu gantung, kabinet & grid tengah,
 * lengkungan pintu (arch), set meja-kursi wireframe bawah, serta serat kayu tepi.
 */
function HeroBlueprintSvg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden select-none"
    >
      {/* 1. Garis skala penggaris vertikal di tepi kiri */}
      <svg
        className="absolute top-0 left-0 h-full w-7 opacity-55"
        viewBox="0 0 28 700"
        preserveAspectRatio="none"
        fill="none"
      >
        <line x1="0.5" y1="0" x2="0.5" y2="700" stroke="#9E6B43" strokeWidth="1" />
        {Array.from({ length: 70 }).map((_, idx) => {
          const y = idx * 10;
          const isMajor = idx % 5 === 0;
          return (
            <line
              key={idx}
              x1="0"
              y1={y}
              x2={isMajor ? 18 : 9}
              y2={y}
              stroke={isMajor ? "#9E6B43" : "#C8A986"}
              strokeWidth={isMajor ? "1.2" : "1"}
            />
          );
        })}
      </svg>

      {/* 2. Kontur serat kayu organik di pinggir kiri */}
      <svg
        className="absolute top-1/4 -left-4 hidden h-80 w-24 opacity-45 sm:block"
        viewBox="0 0 90 320"
        fill="none"
      >
        <path d="M0 10C40 40 55 90 30 155C10 205 28 265 65 310" stroke="#C8A986" strokeWidth="1.2" />
        <path d="M0 35C28 62 40 102 20 155C4 198 18 250 48 295" stroke="#9E6B43" strokeWidth="1" />
        <path d="M0 65C18 88 24 118 10 158C0 190 10 232 30 272" stroke="#C8A986" strokeWidth="1" />
      </svg>

      {/* 3. Kontur serat kayu organik di pinggir kanan atas */}
      <svg
        className="absolute -top-4 -right-4 h-64 w-56 opacity-40"
        viewBox="0 0 220 240"
        fill="none"
      >
        <path d="M220 15C165 30 140 72 155 120C168 162 200 180 220 205" stroke="#C8A986" strokeWidth="1.3" />
        <path d="M220 42C180 56 162 88 174 126C184 158 205 174 220 192" stroke="#9E6B43" strokeWidth="1.1" />
        <path d="M220 72C195 82 184 106 192 132C198 152 210 164 220 176" stroke="#C8A986" strokeWidth="1" />
      </svg>

      {/* 4. Garis blueprint vertikal & horizontal bersilangan di area kiri-tengah */}
      <svg
        className="absolute inset-0 h-full w-full lg:w-[58%]"
        viewBox="0 0 820 720"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Garis konstruksi vertikal & horizontal */}
        <line x1="210" y1="0" x2="210" y2="720" stroke="#C8A986" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="430" y1="0" x2="430" y2="720" stroke="#C8A986" strokeWidth="1" strokeOpacity="0.42" />
        <line x1="655" y1="0" x2="655" y2="720" stroke="#9E6B43" strokeWidth="1" strokeOpacity="0.35" />
        <line x1="40" y1="155" x2="800" y2="155" stroke="#C8A986" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="340" y1="455" x2="800" y2="455" stroke="#9E6B43" strokeWidth="1" strokeOpacity="0.38" />

        {/* Sketsa lampu gantung (pendant lamps) kiri atas */}
        <g stroke="#9E6B43" strokeOpacity="0.5" strokeWidth="1.25">
          <line x1="230" y1="0" x2="230" y2="115" />
          <path d="M180 155 L280 155 L254 115 L206 115 Z" />
          <ellipse cx="230" cy="155" rx="50" ry="9" />
          <line x1="212" y1="115" x2="200" y2="155" strokeOpacity="0.35" />
          <line x1="248" y1="115" x2="260" y2="155" strokeOpacity="0.35" />

          <line x1="335" y1="0" x2="335" y2="75" />
          <path d="M295 112 L375 112 L356 75 L314 75 Z" />
          <ellipse cx="335" cy="112" rx="40" ry="7" />

          {/* Panah skala dimensi di sebelah kiri lampu */}
          <line x1="145" y1="115" x2="145" y2="155" strokeWidth="1" />
          <line x1="138" y1="115" x2="152" y2="115" strokeWidth="1" />
          <line x1="138" y1="155" x2="152" y2="155" strokeWidth="1" />
          <path d="M141 122 L145 115 L149 122" strokeWidth="1" />
          <path d="M141 148 L145 155 L149 148" strokeWidth="1" />
        </g>

        {/* Lampu gantung kecil & panah dimensi kanan atas */}
        <g stroke="#9E6B43" strokeOpacity="0.45" strokeWidth="1.15">
          <line x1="560" y1="0" x2="560" y2="165" />
          <path d="M542 195 L578 195 L566 165 L554 165 Z" />
          <line x1="485" y1="88" x2="720" y2="88" />
          <path d="M492 84 L485 88 L492 92" />
        </g>

        {/* Sketsa kabinet dapur & grid ubin di tengah */}
        <g stroke="#9E6B43" strokeOpacity="0.38" strokeWidth="1.15">
          <rect x="495" y="135" width="235" height="115" />
          <line x1="554" y1="135" x2="554" y2="250" />
          <line x1="612" y1="135" x2="612" y2="250" />
          <line x1="670" y1="135" x2="670" y2="250" />
          {/* Grid keramik dapur */}
          <rect x="495" y="250" width="235" height="75" strokeOpacity="0.28" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
            <line
              key={`grid-v-${col}`}
              x1={524 + col * 26}
              y1="250"
              x2={524 + col * 26}
              y2="325"
              strokeOpacity="0.25"
            />
          ))}
          {[1, 2].map((row) => (
            <line
              key={`grid-h-${row}`}
              x1="495"
              y1={250 + row * 25}
              x2="730"
              y2={250 + row * 25}
              strokeOpacity="0.25"
            />
          ))}
          {/* Counter bawah */}
          <rect x="495" y="325" width="235" height="95" />
          <line x1="575" y1="325" x2="575" y2="420" />
          <line x1="655" y1="325" x2="655" y2="420" />
        </g>

        {/* Siluet pintu / lengkungan (arch) di bawah tengah */}
        <g stroke="#9E6B43" strokeOpacity="0.45" strokeWidth="1.25">
          <path d="M535 720 V555 C535 495 665 495 665 555 V720" />
          <path d="M548 720 V558 C548 510 652 510 652 558 V720" strokeOpacity="0.35" />
          <line x1="600" y1="518" x2="600" y2="720" />
          <circle cx="590" cy="635" r="3" />
          <circle cx="610" cy="635" r="3" />
        </g>

        {/* Wireframe set meja makan & 3 kursi di bagian kiri bawah */}
        <g stroke="#9E6B43" strokeOpacity="0.52" strokeWidth="1.2">
          {/* Permukaan & kaki meja */}
          <rect x="135" y="560" width="295" height="12" rx="2" />
          <line x1="158" y1="572" x2="158" y2="715" />
          <line x1="408" y1="572" x2="408" y2="715" />
          <line x1="185" y1="572" x2="185" y2="695" strokeOpacity="0.35" />
          <line x1="382" y1="572" x2="382" y2="695" strokeOpacity="0.35" />

          {/* Kursi kiri (wireframe mesh) */}
          <path d="M68 545 C75 512 122 512 128 545 L122 612 L74 612 Z" />
          <line x1="88" y1="524" x2="85" y2="612" strokeOpacity="0.4" />
          <line x1="108" y1="524" x2="111" y2="612" strokeOpacity="0.4" />
          <line x1="72" y1="565" x2="125" y2="565" strokeOpacity="0.4" />
          <line x1="73" y1="588" x2="123" y2="588" strokeOpacity="0.4" />
          <line x1="78" y1="612" x2="70" y2="715" />
          <line x1="118" y1="612" x2="126" y2="715" />

          {/* Kursi tengah (wireframe mesh) */}
          <path d="M238 538 C248 504 318 504 328 538 L320 618 L246 618 Z" />
          <line x1="262" y1="515" x2="258" y2="618" strokeOpacity="0.4" />
          <line x1="283" y1="512" x2="283" y2="618" strokeOpacity="0.4" />
          <line x1="304" y1="515" x2="308" y2="618" strokeOpacity="0.4" />
          <line x1="243" y1="558" x2="323" y2="558" strokeOpacity="0.4" />
          <line x1="245" y1="585" x2="321" y2="585" strokeOpacity="0.4" />
          <line x1="252" y1="618" x2="246" y2="718" />
          <line x1="314" y1="618" x2="320" y2="718" />

          {/* Kursi kanan (wireframe mesh) */}
          <path d="M432 545 C438 512 485 512 492 545 L486 612 L438 612 Z" />
          <line x1="452" y1="524" x2="449" y2="612" strokeOpacity="0.4" />
          <line x1="472" y1="524" x2="475" y2="612" strokeOpacity="0.4" />
          <line x1="436" y1="565" x2="489" y2="565" strokeOpacity="0.4" />
          <line x1="437" y1="588" x2="487" y2="588" strokeOpacity="0.4" />
          <line x1="442" y1="612" x2="434" y2="715" />
          <line x1="482" y1="612" x2="490" y2="715" />
        </g>
      </svg>
    </div>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[680px] w-full flex-col overflow-hidden bg-[#FAF8F5] lg:min-h-[calc(100dvh-6.35rem)] lg:flex-row lg:items-start"
    >
      {/* Latar blok cream vertikal halus di sisi kiri (meniru panel krem 01-hero-terang.jpg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[48%] lg:flex"
      >
        <div className="h-full w-[42%] bg-[#FAF8F5]" />
        <div className="h-full w-[58%] bg-[#F5EFE6]" />
      </div>

      {/* Sisi Kanan: Foto Interior Full-Bleed Edge-to-Edge dengan Crossfade */}
      <div className="relative h-72 w-full shrink-0 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:z-[1] lg:h-full lg:w-[56%]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width={1440}
              height={960}
              fetchPriority={idx === 0 ? "high" : "low"}
              loading={idx === 0 ? undefined : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Transisi gradasi halus dari area kiri ke foto sisi kanan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F5EFE6] lg:via-[#F5EFE6]/65 lg:via-18% lg:to-transparent"
        />
      </div>

      {/* Dekorasi Garis Tipis & Blueprint (z-5, di atas gradasi namun di bawah teks) */}
      <HeroBlueprintSvg />

      {/* Konten Teks, Tombol & Cinematic Video Widget Sisi Kiri (z-10) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-start px-6 pt-8 pb-10 sm:px-10 lg:px-12 lg:pt-[clamp(1.25rem,3.6dvh,3.5rem)] lg:pb-[clamp(1.25rem,3.4dvh,3rem)]">
        <div className="w-full max-w-xl lg:w-[50%]">
          <h1 className="text-balance text-[clamp(1.85rem,1.25rem_+_2.4vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#3E2A1E] lg:text-[clamp(1.65rem,min(1.35rem_+_2.4vw,-0.9rem_+_6.9dvh),3.35rem)]">
            Custom Kitchen Set, Mebel &amp; Desain Interior Jakarta dan Tangerang.
          </h1>
          <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-[#5C4B3F] sm:text-base lg:mt-[clamp(0.625rem,1.8dvh,1.25rem)] lg:text-[clamp(0.8125rem,0.49rem_+_0.86dvh,1rem)] lg:leading-[1.55]">
            Spesialis pembuatan kitchen set minimalis, furnitur kayu, mebel
            custom, dan desain interior rumah maupun kantor. Dikerjakan presisi
            dari workshop kami di Karang Tengah, Tangerang untuk melayani area
            Jakarta Barat, Tangerang, dan Jabodetabek.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 lg:mt-[clamp(0.875rem,2.4dvh,1.75rem)]">
            <a
              href="#portofolio"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#9E6B43] px-7 py-2.5 text-sm font-bold text-[#FAF8F5] shadow-sm transition-colors hover:bg-[#3E2A1E] lg:min-h-12 lg:py-3"
            >
              Lihat Portofolio
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#3E2A1E] transition-colors hover:text-[#9E6B43] lg:min-h-12"
            >
              Cara Pemesanan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Cinematic Video Widget tepat di bawah teks & tombol */}
          <CinematicVideoWidget
            heroRef={heroRef}
            className="mt-6 w-full max-w-[340px] sm:max-w-[380px] lg:mt-[clamp(0.875rem,2.6dvh,1.75rem)] lg:max-w-[clamp(250px,38dvh,400px)]"
          />
        </div>
      </div>
    </section>
  );
}
