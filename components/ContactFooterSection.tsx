"use client";

import React, { useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { BlueprintDecorations } from "./BlueprintDecorations";
import { Footer } from "./Footer";

interface FormErrors {
  nama?: string;
  whatsapp?: string;
  proyek?: string;
}

export function ContactFooterSection() {
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [proyek, setProyek] = useState("");
  const [pesan, setPesan] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const namaRef = useRef<HTMLInputElement>(null);
  const waRef = useRef<HTMLInputElement>(null);
  const proyekRef = useRef<HTMLSelectElement>(null);

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    if (field === "nama" && value.trim().length < 2) {
      return "Masukkan nama lengkap minimal 2 karakter.";
    }
    if (field === "whatsapp") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 15) {
        return "Masukkan nomor WhatsApp yang valid (9–15 digit).";
      }
    }
    if (field === "proyek" && !value) {
      return "Pilih jenis proyek yang ingin dikonsultasikan.";
    }
    return undefined;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      nama: validateField("nama", nama),
      whatsapp: validateField("whatsapp", whatsapp),
      proyek: validateField("proyek", proyek),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (hasError) {
      if (nextErrors.nama) namaRef.current?.focus();
      else if (nextErrors.whatsapp) waRef.current?.focus();
      else if (nextErrors.proyek) proyekRef.current?.focus();
      return;
    }

    setSubmitted(true);
    setNama("");
    setWhatsapp("");
    setProyek("");
    setPesan("");
    setErrors({});
  };

  return (
    <div className="flex min-h-[calc(100dvh-6.35rem)] flex-col justify-between">
      {/* Section Contact Us */}
      <section
        id="kontak"
        className="relative flex flex-1 items-center overflow-hidden bg-[#F2ECE4] py-6 text-[#3E2A1E] lg:py-7"
      >
        {/* Background Image + Overlay Solid 75% & Gradasi 35-65 */}
        <img
          src="/images/custom/Custom-019.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#F2ECE4] via-[#F2ECE4]/88 via-65% to-[#F2ECE4]/55"
        />

        <BlueprintDecorations variant="contact" tone="light" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Info Kontak di Kiri */}
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="text-[clamp(1.6rem,1.1rem+1.6vw,2.2rem)] font-extrabold leading-tight tracking-tight text-[#3E2A1E]"
            >
              Mulai Proyek Impian Anda Bersama Kami.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6E5D52] sm:text-sm">
              Ceritakan kebutuhan ruangan atau furnitur custom Anda. Tim desainer
              kami siap membantu survei lokasi dan estimasi anggaran transparan.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#3E2A1E] sm:text-sm">
              <li className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#9E6B43]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>0818732172 (WhatsApp Konsultasi)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#9E6B43]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>imejz.id@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-[#9E6B43]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  Workshop IMEJZ: Jl. Parung Jaya No.57, RT.001/RW.003, Parung
                  Jaya, Kec. Karang Tengah, Kota Tangerang, Banten 15159
                </span>
              </li>
            </ul>
          </div>

          {/* Form Konsultasi di Kanan (-30% lebih ringkas) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-heading"
              className="mx-auto w-full max-w-lg space-y-2.5 rounded-2xl border border-[#3E2A1E]/10 bg-[#FAF8F5]/85 p-4 shadow-sm sm:p-5 lg:mr-0 lg:ml-auto"
            >
              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-700/20 bg-emerald-50 p-3 text-xs text-emerald-900"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">Permintaan konsultasi terkirim!</p>
                    <p className="mt-0.5 text-[11px]">
                      Tim imejz furniture akan segera menghubungi Anda melalui
                      WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-nama"
                  className="mb-1 block text-[11px] font-bold text-[#3E2A1E]"
                >
                  Nama Lengkap <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={namaRef}
                  id="contact-nama"
                  name="nama"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  value={nama}
                  onChange={(e) => {
                    setNama(e.target.value);
                    if (errors.nama) {
                      setErrors((prev) => ({
                        ...prev,
                        nama: validateField("nama", e.target.value),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setErrors((prev) => ({
                      ...prev,
                      nama: validateField("nama", nama),
                    }))
                  }
                  aria-invalid={Boolean(errors.nama)}
                  aria-describedby={errors.nama ? "err-nama" : undefined}
                  placeholder="Contoh: Budi Santoso"
                  className="field-control h-9 w-full rounded-full border border-[#3E2A1E]/20 bg-white px-4 text-base text-[#3E2A1E] placeholder:text-[#6E5D52]/70 sm:text-sm"
                />
                {errors.nama && (
                  <p id="err-nama" className="mt-0.5 text-[11px] font-medium text-red-700">
                    {errors.nama}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-wa"
                  className="mb-1 block text-[11px] font-bold text-[#3E2A1E]"
                >
                  Nomor WhatsApp <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={waRef}
                  id="contact-wa"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(e.target.value);
                    if (errors.whatsapp) {
                      setErrors((prev) => ({
                        ...prev,
                        whatsapp: validateField("whatsapp", e.target.value),
                      }));
                    }
                  }}
                  onBlur={() =>
                    setErrors((prev) => ({
                      ...prev,
                      whatsapp: validateField("whatsapp", whatsapp),
                    }))
                  }
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? "err-wa" : undefined}
                  placeholder="Contoh: 081234567890"
                  className="field-control h-9 w-full rounded-full border border-[#3E2A1E]/20 bg-white px-4 text-base text-[#3E2A1E] placeholder:text-[#6E5D52]/70 sm:text-sm"
                />
                {errors.whatsapp && (
                  <p id="err-wa" className="mt-0.5 text-[11px] font-medium text-red-700">
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-proyek"
                  className="mb-1 block text-[11px] font-bold text-[#3E2A1E]"
                >
                  Jenis Proyek <span aria-hidden="true">*</span>
                </label>
                <select
                  ref={proyekRef}
                  id="contact-proyek"
                  name="proyek"
                  required
                  value={proyek}
                  onChange={(e) => {
                    setProyek(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      proyek: validateField("proyek", e.target.value),
                    }));
                  }}
                  onBlur={() =>
                    setErrors((prev) => ({
                      ...prev,
                      proyek: validateField("proyek", proyek),
                    }))
                  }
                  aria-invalid={Boolean(errors.proyek)}
                  aria-describedby={errors.proyek ? "err-proyek" : undefined}
                  className="field-control h-9 w-full rounded-full border border-[#3E2A1E]/20 bg-white px-4 text-base text-[#3E2A1E] sm:text-sm"
                >
                  <option value="">Pilih jenis proyek...</option>
                  <option value="Kitchen Set">Kitchen Set &amp; Ruang Makan</option>
                  <option value="Office Room">Office Room &amp; Ruang Kerja</option>
                  <option value="Living Room">Living Room &amp; Backdrop TV</option>
                  <option value="Bedroom">Bedroom &amp; Wardrobe</option>
                  <option value="Custom Interior">Custom Interior Seluruh Rumah</option>
                </select>
                {errors.proyek && (
                  <p id="err-proyek" className="mt-0.5 text-[11px] font-medium text-red-700">
                    {errors.proyek}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-pesan"
                  className="mb-1 block text-[11px] font-bold text-[#3E2A1E]"
                >
                  Pesan &amp; Perkiraan Ukuran Ruang
                </label>
                <textarea
                  id="contact-pesan"
                  name="pesan"
                  rows={2}
                  enterKeyHint="done"
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  placeholder="Ukuran ruangan, gaya kayu favorit, atau jadwal survei..."
                  className="w-full rounded-2xl border border-[#3E2A1E]/20 bg-white px-4 py-2 text-base text-[#3E2A1E] placeholder:text-[#6E5D52]/70 sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full rounded-full bg-[#3E2A1E] px-5 py-2 text-xs font-bold text-[#FAF8F5] shadow-sm transition-colors hover:bg-[#9E6B43] sm:text-sm"
              >
                Kirim Permintaan Konsultasi
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Shared Footer Kayu Gelap Hangat (#3E2A1E) */}
      <Footer />
    </div>
  );
}
