"use client";

import React, { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "62818732172";

const SECTION_CONTEXT: Record<string, { label: string; message: string }> = {
  hero: {
    label: "Konsultasi",
    message:
      "Halo imejz furniture, saya ingin berkonsultasi mengenai furnitur & interior custom.",
  },
  "office-room": {
    label: "Office Room",
    message:
      "Halo imejz furniture, saya sedang melihat katalog Office Room & Ruang Kerja dan ingin berkonsultasi.",
  },
  "kitchen-set": {
    label: "Kitchen Set",
    message:
      "Halo imejz furniture, saya sedang melihat katalog Kitchen Set & Ruang Makan dan ingin berkonsultasi.",
  },
  "living-room": {
    label: "Living Room",
    message:
      "Halo imejz furniture, saya sedang melihat katalog Living Room & Ruang Keluarga dan ingin berkonsultasi.",
  },
  bedroom: {
    label: "Bedroom",
    message:
      "Halo imejz furniture, saya sedang melihat katalog Bedroom & Ruang Tidur dan ingin berkonsultasi.",
  },
  "custom-interior": {
    label: "Custom Interior",
    message:
      "Halo imejz furniture, saya ingin konsultasi mengenai layanan Custom Interior & Solusi Ruang.",
  },
  portofolio: {
    label: "Portofolio",
    message:
      "Halo imejz furniture, saya tertarik setelah melihat Portofolio Karya Anda dan ingin konsultasi proyek.",
  },
  keunggulan: {
    label: "Konsultasi",
    message:
      "Halo imejz furniture, saya ingin mengetahui lebih lanjut mengenai pembuatan furnitur custom.",
  },
  kontak: {
    label: "Hubungi Kami",
    message:
      "Halo imejz furniture, saya ingin menjadwalkan konsultasi & survei proyek interior.",
  },
  "hero-tentang": {
    label: "Tentang Kami",
    message:
      "Halo imejz furniture, saya sedang membaca profil imejz furniture dan ingin berkonsultasi.",
  },
  "kisah-kami": {
    label: "Filosofi",
    message:
      "Halo imejz furniture, saya tertarik dengan pendekatan desain imejz furniture dan ingin konsultasi.",
  },
  "jejak-langkah": {
    label: "Konsultasi",
    message:
      "Halo imejz furniture, saya ingin berkonsultasi mengenai proyek furnitur custom.",
  },
  "standar-kerja": {
    label: "Standar Kerja",
    message:
      "Halo imejz furniture, saya ingin konsultasi mengenai standar material & pengerjaan custom.",
  },
  "proses-kerja": {
    label: "Proses Kerja",
    message:
      "Halo imejz furniture, saya ingin memulai langkah konsultasi & survei lokasi.",
  },
};

export function FloatingWhatsApp() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const ids = Object.keys(SECTION_CONTEXT);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: "-12% 0px -18% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = SECTION_CONTEXT[activeId] ?? SECTION_CONTEXT.hero;
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    current.message
  )}`;

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat WhatsApp imejz furniture (${current.label}) ke 0818732172`}
      className="group fixed right-5 bottom-16 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#FAF8F5]/30 bg-[#25D366] p-3.5 text-white shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-2xl lg:bottom-6"
    >
      {/* Tooltip label section aktif saat hover di desktop */}
      <span className="hidden max-w-0 overflow-hidden text-xs font-bold whitespace-nowrap transition-all duration-300 group-hover:max-w-[160px] group-hover:pl-1 sm:inline-block">
        Chat WA · {current.label}
      </span>

      {/* Ikon Resmi WhatsApp SVG */}
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.47 1.71 6.41L3.1 28.8l6.54-1.72a12.76 12.76 0 0 0 6.37 1.69h.01c7.07 0 12.81-5.74 12.81-12.81S23.08 3.2 16.01 3.2Zm7.46 18.08c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.25-.41-2.15-.8-3.78-1.63-6.24-5.44-6.43-5.7-.19-.25-1.54-2.05-1.54-3.91 0-1.86.98-2.78 1.32-3.16.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.24.01.55-.09.86.66.31.76 1.07 2.61 1.16 2.8.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.5-.57.67-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.09.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.28.72.44.1.16.1.91-.21 1.79Z" />
      </svg>
    </a>
  );
}
