"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Menu, X, MessageSquareText, ArrowRight } from "lucide-react";
import { allCatalogProducts, ProductItem } from "@/data/products";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onSelectProduct: (product: ProductItem) => void;
}

const NAV_LINKS = [
  { label: "Office Room", href: "/#office-room" },
  { label: "Kitchen Set", href: "/#kitchen-set" },
  { label: "Living Room", href: "/#living-room" },
  { label: "Bedroom", href: "/#bedroom" },
  { label: "Custom Interior", href: "/#custom-interior" },
  { label: "Portofolio", href: "/#portofolio" },
  { label: "Insight", href: "/insight/" },
  { label: "Tentang", href: "/tentang/" },
];

export function Navbar({ onSelectProduct }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return allCatalogProducts
      .filter(
        (item) =>
          item.name.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed) ||
          item.description.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [query]);

  return (
    <header className="sticky top-0 z-40 overflow-visible border-b border-[#3E2A1E]/12 bg-[#FAF8F5]/95 backdrop-blur-md">
      {/* Dekorasi siluet garis tipis arsitektural di latar Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Garis skala penggaris tipis di tepi atas */}
        <svg
          className="absolute top-0 left-0 h-3 w-full opacity-40"
          viewBox="0 0 1200 12"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 120 }).map((_, idx) => {
            const x = idx * 10;
            const isMajor = idx % 5 === 0;
            return (
              <line
                key={idx}
                x1={x}
                y1="0"
                x2={x}
                y2={isMajor ? 9 : 4}
                stroke={isMajor ? "#9E6B43" : "#C49A6C"}
                strokeWidth="1"
              />
            );
          })}
        </svg>

        {/* Kontur serat kayu halus di kiri & kanan */}
        <svg
          className="absolute top-0 left-0 h-full w-44 opacity-30"
          viewBox="0 0 180 92"
          fill="none"
        >
          <path
            d="M0 78C45 68 85 45 140 12"
            stroke="#C49A6C"
            strokeWidth="1.1"
          />
          <path
            d="M0 88C55 78 95 56 160 22"
            stroke="#9E6B43"
            strokeWidth="1"
          />
        </svg>
        <svg
          className="absolute top-0 right-0 h-full w-48 opacity-30"
          viewBox="0 0 200 92"
          fill="none"
        >
          <path
            d="M200 18C150 32 115 58 60 86"
            stroke="#C49A6C"
            strokeWidth="1.1"
          />
          <path
            d="M200 32C158 44 126 68 82 90"
            stroke="#9E6B43"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex h-[6.35rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand di kiri dengan animasi gerak hover */}
        <Link
          href="/"
          className="group flex shrink-0 items-center transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.03]"
        >
          <BrandLogo className="h-12 w-auto sm:h-13" />
        </Link>

        {/* Navigasi Desktop dengan animasi gerak & garis bawah meluncur */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-3 lg:flex xl:gap-5"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-2.5 py-2 text-sm font-semibold whitespace-nowrap text-[#3E2A1E]/85 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#F2ECE4]/75 hover:text-[#9E6B43]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-1 left-2.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#9E6B43] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        {/* Kolom Pencarian & Tombol Ringkas di kanan */}
        <div className="flex items-center gap-3">
          <search className="group relative hidden sm:block">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchResults.length > 0) {
                  onSelectProduct(searchResults[0]);
                  setSearchFocused(false);
                }
              }}
              className="relative flex items-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            >
              <label htmlFor="navbar-search" className="visually-hidden">
                Cari produk furnitur
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E5D52] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-[#9E6B43]"
              />
              <input
                id="navbar-search"
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Cari produk..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="h-10 w-44 rounded-full border border-[#3E2A1E]/15 bg-[#F2ECE4]/80 pr-3 pl-9 text-sm text-[#3E2A1E] placeholder:text-[#6E5D52]/80 transition-all duration-300 hover:border-[#9E6B43]/50 focus:w-56 focus:border-[#9E6B43] focus:bg-white md:w-52 md:focus:w-60"
              />
            </form>

            {/* Dropdown Hasil Pencarian */}
            {searchFocused && query.trim().length > 0 && (
              <div
                role="region"
                aria-label="Hasil pencarian produk"
                className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#3E2A1E]/10 bg-white p-2 shadow-xl"
              >
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-[#F2ECE4]">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseDown={() => {
                            onSelectProduct(item);
                            setQuery("");
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#FAF8F5]"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#3E2A1E]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#6E5D52] capitalize">
                              {item.category} · {item.dimensions}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#9E6B43]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-3 py-4 text-center text-xs text-[#6E5D52]">
                    Produk &ldquo;{query}&rdquo; tidak ditemukan.
                  </p>
                )}
              </div>
            )}
          </search>

          <Link
            href="/#kontak"
            aria-label="Konsultasi proyek furnitur"
            title="Konsultasi Gratis"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-[#F2ECE4]/70 text-[#3E2A1E] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:border-[#9E6B43] hover:bg-[#9E6B43] hover:text-white hover:shadow-md"
          >
            <MessageSquareText
              className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              aria-hidden="true"
            />
          </Link>

          {/* Tombol Drawer Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3E2A1E]/15 bg-[#F2ECE4]/70 text-[#3E2A1E] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#3E2A1E]/10 bg-[#FAF8F5] px-4 py-4 lg:hidden"
        >
          <search className="mb-4 block sm:hidden">
            <label htmlFor="mobile-search" className="visually-hidden">
              Cari produk furnitur
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 h-4 w-4 text-[#6E5D52]"
              />
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari produk..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="h-11 w-full rounded-xl border border-[#3E2A1E]/15 bg-white pr-3 pl-9 text-base text-[#3E2A1E]"
              />
            </div>
            {query.trim().length > 0 && searchResults.length > 0 && (
              <ul className="mt-2 divide-y divide-[#F2ECE4] rounded-xl border border-[#3E2A1E]/10 bg-white p-1">
                {searchResults.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(item);
                        setMobileOpen(false);
                        setQuery("");
                      }}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium text-[#3E2A1E]"
                    >
                      <span>{item.name}</span>
                      <span className="text-xs text-[#9E6B43] capitalize">
                        {item.category}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </search>

          <nav aria-label="Navigasi seluler">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#3E2A1E] transition-colors hover:bg-[#F2ECE4]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
