"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Share2,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const WORKSHOP_ADDRESS =
  "Jl. Parung Jaya No.57, RT.001/RW.003, Parung Jaya, Kec. Karang Tengah, Kota Tangerang, Banten 15159";

const MAPS_COORDS = "-6.2048316,106.7065454";

const MAPS_EMBED_URL = `https://www.google.com/maps?q=${MAPS_COORDS}&z=18&output=embed`;

const MAPS_EXTERNAL_URL =
  "https://www.google.com/maps/place/Imejz+furniture+office/@-6.2048068,106.7065473,20.6z/data=!4m15!1m8!3m7!1s0x2e69f9dd2b42a7b7:0x8aef767dbf55215!2sJl.+Parung+Jaya+No.57,+RT.001%2FRW.003,+Parung+Jaya,+Kec.+Karang+Tengah,+Kota+Tangerang,+Banten+15159,+Indonesia!3b1!8m2!3d-6.1982149!4d106.7117615!16s%2Fg%2F11pkjc7hl0!3m5!1s0x2e69f90167dd188d:0x7bcc4281031957f5!8m2!3d-6.2048316!4d106.7065454!16s%2Fg%2F11n3pp7j_k";

/**
 * Shared Footer UI bernuansa kayu gelap hangat (#3E2A1E)
 * untuk Beranda (/) dan halaman Tentang (/tentang).
 */
export function Footer() {
  return (
    <footer className="shrink-0 border-t border-[#D9BC9A]/15 bg-[#3E2A1E] pt-8 pb-5 text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {/* Kolom 1: Brand & Deskripsi */}
          <div className="lg:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-[#FAF8F5] px-3.5 py-2 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
            >
              <BrandLogo className="h-[4.5rem] w-auto sm:h-[4.875rem]" />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#E5D7C6]/90 sm:text-[13px]">
              IMEJZ Furniture adalah perusahaan interior dan custom furniture
              yang menghadirkan desain yang fungsional, elegan, serta dikerjakan
              dengan perhatian tinggi terhadap detail dan kualitas.
            </p>
          </div>

          {/* Kolom 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-[#FAF8F5]">Quick Links</h3>
            <nav aria-label="Tautan cepat footer" className="mt-4">
              <ul className="space-y-2.5 text-xs font-medium text-[#E5D7C6]/90 sm:text-[13px]">
                <li>
                  <Link href="/kitchen-set-tangerang-jakarta-barat/" className="transition-colors hover:text-[#D9BC9A]">
                    Kitchen Set Custom
                  </Link>
                </li>
                <li>
                  <Link href="/lemari-wardrobe-custom/" className="transition-colors hover:text-[#D9BC9A]">
                    Wardrobe &amp; Lemari
                  </Link>
                </li>
                <li>
                  <Link href="/furnitur-kantor-interior-custom/" className="transition-colors hover:text-[#D9BC9A]">
                    Furnitur Kantor &amp; TV
                  </Link>
                </li>
                <li>
                  <Link href="/insight/" className="transition-colors hover:text-[#D9BC9A]">
                    Insight &amp; Panduan
                  </Link>
                </li>
                <li>
                  <Link href="/tentang/" className="transition-colors hover:text-[#D9BC9A]">
                    Tentang
                  </Link>
                </li>
                <li>
                  <Link href="/#portofolio" className="transition-colors hover:text-[#D9BC9A]">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/#kontak" className="transition-colors hover:text-[#D9BC9A]">
                    Kontak
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Kolom 3: Workshop IMEJZ */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-bold text-[#FAF8F5]">
              Workshop IMEJZ
            </h3>
            <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#E5D7C6]/90 sm:text-[13px]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BC9A]"
                  aria-hidden="true"
                />
                <span>{WORKSHOP_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#D9BC9A]"
                  aria-hidden="true"
                />
                <a
                  href="tel:0818732172"
                  className="transition-colors hover:text-[#D9BC9A]"
                >
                  0818732172
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#D9BC9A]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:imejz.id@gmail.com"
                  className="transition-colors hover:text-[#D9BC9A]"
                >
                  imejz.id@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BC9A]"
                  aria-hidden="true"
                />
                <span>
                  Senin – Sabtu
                  <br />
                  09.00 – 17.00
                </span>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Peta Google Maps & Link Medsos di bawah Map */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-xl border border-[#D9BC9A]/25 bg-[#2B1D14] shadow-md">
              <iframe
                title="Peta Lokasi Workshop IMEJZ Furniture, Karang Tengah, Kota Tangerang"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-32 w-full border-0"
              />
            </div>
            <a
              href={MAPS_EXTERNAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D9BC9A] uppercase transition-colors hover:text-[#FAF8F5]"
            >
              Lihat di Google Maps
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {/* Ikon Sosial Media & Kontak di bawah Map */}
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.instagram.com/imejz.furniture/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram IMEJZ Furniture"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9BC9A]/25 text-[#FAF8F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:bg-[#9E6B43]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok IMEJZ Furniture"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9BC9A]/25 text-[#FAF8F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:bg-[#9E6B43]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/garasiamal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook IMEJZ Furniture"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9BC9A]/25 text-[#FAF8F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:bg-[#9E6B43]"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="tel:0818732172"
                aria-label="Telepon atau WhatsApp 0818732172"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9BC9A]/25 text-[#FAF8F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:bg-[#9E6B43]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Garis pemisah & Identitas Lokal + Copyright */}
        <div className="mt-6 border-t border-[#D9BC9A]/15 pt-4 text-center text-xs text-[#D9BC9A]/85">
          <p className="mx-auto max-w-4xl text-[11px] leading-relaxed text-[#E5D7C6]/90 sm:text-xs">
            ImejZ Furniture — Workshop: Jl. Parung Jaya No.57, RT.001/RW.003,
            Parung Jaya, Kec. Karang Tengah, Kota Tangerang, Banten 15159 |
            Melayani Custom Kitchen Set &amp; Interior Tangerang, Jakarta Barat,
            dan Jabodetabek.
          </p>
          <p className="mt-2 font-semibold text-[#FAF8F5]">
            © 2026 IMEJZ Furniture
          </p>
          <p className="mt-0.5 text-[11px] text-[#D9BC9A]/70">
            Merancang ruang yang nyaman untuk ditinggali. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
