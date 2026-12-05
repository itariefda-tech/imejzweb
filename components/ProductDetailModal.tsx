"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Ruler, MessageCircle } from "lucide-react";
import { ProductItem } from "@/data/products";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

/**
 * Dialog detail produk menggunakan elemen native `<dialog>` + `.showModal()`
 * agar pengelolaan fokus, inert backdrop, dan tombol Escape berjalan bawaan browser.
 */
export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setSelectedIdx(0);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

  const activeSwatch = product.swatches[selectedIdx] ?? product.swatches[0];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="modal-product-title"
      className="m-auto w-[calc(100%-2rem)] max-w-[59rem] rounded-3xl border border-[#3E2A1E]/15 bg-[#FAF8F5] p-0 text-[#3E2A1E] shadow-2xl backdrop:bg-[#3E2A1E]/55 backdrop:backdrop-blur-xs"
    >
      <div className="relative grid gap-8 p-6 sm:grid-cols-2 sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3E2A1E]/15 bg-white text-[#3E2A1E] transition-colors hover:bg-[#F2ECE4]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F2ECE4] sm:aspect-square">
          <img
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#F2ECE4] px-3 py-1 text-xs font-semibold tracking-wide text-[#9E6B43] uppercase">
              {product.category}
            </span>
            <h2
              id="modal-product-title"
              className="mt-2 text-2xl font-extrabold leading-tight text-[#3E2A1E]"
            >
              {product.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5D52]">
              {product.description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#3E2A1E]">
              <Ruler className="h-4 w-4 text-[#9E6B43]" aria-hidden="true" />
              <span>Dimensi standar: {product.dimensions} (bisa custom)</span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-[#3E2A1E]">
                Pilihan Finishing Kayu:{" "}
                <span className="text-[#9E6B43]">{activeSwatch?.name}</span>
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                {product.swatches.map((swatch, idx) => (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`Pilih finishing ${swatch.name}`}
                    aria-pressed={idx === selectedIdx}
                    className={`h-8 w-8 rounded-lg border transition-transform ${
                      idx === selectedIdx
                        ? "scale-105 border-[#3E2A1E] ring-2 ring-[#9E6B43]"
                        : "border-[#3E2A1E]/20"
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${swatch.hex} 0%, ${swatch.grainHex} 100%)`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link
              href="/#kontak"
              onClick={onClose}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#9E6B43] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#3E2A1E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Pesan &amp; Konsultasi
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
