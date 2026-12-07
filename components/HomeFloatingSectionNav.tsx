"use client";

import React, { useEffect, useState } from "react";
import {
  BedDouble,
  Briefcase,
  Film,
  HelpCircle,
  Home,
  Images,
  Layers,
  Mail,
  Sofa,
  UtensilsCrossed,
} from "lucide-react";

interface SectionNavItem {
  id: string;
  label: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const HOME_SECTION_NAV: SectionNavItem[] = [
  { id: "hero", label: "Beranda", Icon: Home },
  { id: "office-room", label: "Office Room", Icon: Briefcase },
  { id: "kitchen-set", label: "Kitchen Set", Icon: UtensilsCrossed },
  { id: "living-room", label: "Living Room", Icon: Sofa },
  { id: "bedroom", label: "Bedroom", Icon: BedDouble },
  { id: "custom-interior", label: "Custom Interior", Icon: Layers },
  { id: "reels", label: "Reels", Icon: Film },
  { id: "portofolio", label: "Portofolio", Icon: Images },
  { id: "faq", label: "Informasi & Workshop", Icon: HelpCircle },
  { id: "kontak", label: "Kontak", Icon: Mail },
];

export function HomeFloatingSectionNav() {
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const ids = HOME_SECTION_NAV.map((item) => item.id);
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
      { threshold: [0.15, 0.4, 0.7], rootMargin: "-12% 0px -18% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveId(sectionId);
  };

  return (
    <nav
      aria-label="Navigasi cepat section beranda"
      className="fixed top-1/2 right-1.5 z-30 flex -translate-y-1/2 flex-col items-center gap-1 overflow-hidden rounded-full border border-[#D9BC9A]/30 bg-gradient-to-b from-[#3E2A1E]/95 via-[#2F1F16]/95 to-[#3E2A1E]/95 p-1.5 shadow-[0_16px_38px_-10px_rgba(30,18,12,0.55)] backdrop-blur-md sm:right-3.5 sm:gap-1.5 sm:p-2"
    >
      {/* Lapisan efek shimmer menyapu penuh dari atas hingga bawah panel */}
      <span
        aria-hidden="true"
        className="floating-wood-shimmer pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_35%,rgba(217,188,154,0.26)_50%,transparent_65%,transparent_100%)]"
      />

      {/* Image pemanis ukuran ±1.5 cm x 1.5 cm (~56px di desktop, 44px di mobile) */}
      <a
        href="#hero"
        onClick={(e) => handleClick(e, "hero")}
        aria-label="Kembali ke atas beranda"
        title="ImejZ Furniture"
        className="relative z-10 block h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#D9BC9A]/65 bg-[#2B1B10] shadow-xs transition-transform duration-200 hover:scale-105 sm:h-14 sm:w-14"
      >
        <img
          src="/images/kitchen/Kitchenset-030.webp"
          alt=""
          aria-hidden="true"
          width={56}
          height={56}
          className="h-full w-full object-cover"
        />
      </a>

      <span
        aria-hidden="true"
        className="relative z-10 my-0.5 h-px w-6 bg-[#D9BC9A]/25 sm:w-7"
      />

      {/* Deretan tombol icon saja tanpa label teks */}
      <ul className="relative z-10 flex flex-col items-center gap-1">
        {HOME_SECTION_NAV.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                aria-label={label}
                title={label}
                aria-current={isActive ? "location" : undefined}
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 sm:h-8 sm:w-8 ${
                  isActive
                    ? "scale-105 bg-[#C49A6C] text-[#2B1B10] shadow-xs"
                    : "text-[#E5D7C6]/85 hover:bg-[#FAF8F5]/14 hover:text-[#FAF8F5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
