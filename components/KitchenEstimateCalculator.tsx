"use client";

import React, { useMemo, useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";

interface MaterialTier {
  id: string;
  label: string;
  minPerMeter: number;
  maxPerMeter: number;
  note: string;
}

const MATERIAL_TIERS: MaterialTier[] = [
  {
    id: "multiplek-hpl",
    label: "Multiplek Meranti 18 mm + HPL",
    minPerMeter: 2_100_000,
    maxPerMeter: 2_500_000,
    note: "Paling populer, kuat menahan beban & engsel soft-close.",
  },
  {
    id: "blokmin-hpl",
    label: "Blokmin 18 mm + HPL Premium",
    minPerMeter: 2_300_000,
    maxPerMeter: 2_700_000,
    note: "Permukaan rata berlapis melamin dalam, ekonomis & rapi.",
  },
  {
    id: "pvc-hpl",
    label: "PVC Board Anti Rayap + HPL",
    minPerMeter: 2_900_000,
    maxPerMeter: 3_500_000,
    note: "100% tahan air & anti rayap, ideal untuk area basah/sink.",
  },
  {
    id: "multiplek-duco",
    label: "Multiplek Meranti + Cat Duco",
    minPerMeter: 3_100_000,
    maxPerMeter: 3_800_000,
    note: "Tampilan klasik/seamless dengan pintu profil custom.",
  },
];

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function KitchenEstimateCalculator() {
  const [upperMeters, setUpperMeters] = useState(3);
  const [lowerMeters, setLowerMeters] = useState(3);
  const [tierId, setTierId] = useState(MATERIAL_TIERS[0].id);

  const selectedTier =
    MATERIAL_TIERS.find((t) => t.id === tierId) ?? MATERIAL_TIERS[0];

  const { totalMeters, minTotal, maxTotal } = useMemo(() => {
    const safeUpper = Math.max(0, Math.min(20, upperMeters));
    const safeLower = Math.max(0, Math.min(20, lowerMeters));
    const total = safeUpper + safeLower;
    return {
      totalMeters: total,
      minTotal: total * selectedTier.minPerMeter,
      maxTotal: total * selectedTier.maxPerMeter,
    };
  }, [upperMeters, lowerMeters, selectedTier]);

  const whatsappUrl = useMemo(() => {
    const msg = `Halo ImejZ Furniture, saya mencoba kalkulator estimasi kitchen set di website:\n- Kabinet Atas: ${upperMeters} m'\n- Kabinet Bawah: ${lowerMeters} m'\n- Material: ${selectedTier.label}\n- Estimasi Awal: ${formatRupiah(minTotal)} - ${formatRupiah(maxTotal)}\n\nSaya ingin konsultasi dan jadwalkan survei gratis.`;
    return `https://wa.me/62818732172?text=${encodeURIComponent(msg)}`;
  }, [upperMeters, lowerMeters, selectedTier, minTotal, maxTotal]);

  return (
    <div className="my-7 rounded-2xl border border-[#9E6B43]/30 bg-[#F2ECE4]/75 p-5 shadow-xs sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9E6B43] text-[#FAF8F5]">
          <Calculator className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-extrabold text-[#3E2A1E] sm:text-lg">
            Simulasi Kalkulator Estimasi Kitchen Set
          </h3>
          <p className="text-xs text-[#6E5D52]">
            Hitung perkiraan awal biaya kabinet sebelum survei lokasi (belum termasuk top table granit/elektronik).
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="calc-upper"
            className="mb-1.5 block text-xs font-bold text-[#3E2A1E]"
          >
            Panjang Kabinet Atas (m&apos;)
          </label>
          <input
            id="calc-upper"
            type="number"
            min={0}
            max={20}
            step={0.5}
            value={upperMeters}
            onChange={(e) => setUpperMeters(Number(e.target.value) || 0)}
            className="h-10 w-full rounded-xl border border-[#3E2A1E]/20 bg-white px-3.5 text-sm font-semibold text-[#3E2A1E]"
          />
        </div>

        <div>
          <label
            htmlFor="calc-lower"
            className="mb-1.5 block text-xs font-bold text-[#3E2A1E]"
          >
            Panjang Kabinet Bawah (m&apos;)
          </label>
          <input
            id="calc-lower"
            type="number"
            min={0}
            max={20}
            step={0.5}
            value={lowerMeters}
            onChange={(e) => setLowerMeters(Number(e.target.value) || 0)}
            className="h-10 w-full rounded-xl border border-[#3E2A1E]/20 bg-white px-3.5 text-sm font-semibold text-[#3E2A1E]"
          />
        </div>

        <div>
          <label
            htmlFor="calc-material"
            className="mb-1.5 block text-xs font-bold text-[#3E2A1E]"
          >
            Pilihan Material &amp; Finishing
          </label>
          <select
            id="calc-material"
            value={tierId}
            onChange={(e) => setTierId(e.target.value)}
            className="h-10 w-full rounded-xl border border-[#3E2A1E]/20 bg-white px-3 text-sm font-semibold text-[#3E2A1E]"
          >
            {MATERIAL_TIERS.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-2.5 text-xs text-[#6E5D52]">{selectedTier.note}</p>

      <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#3E2A1E]/12 bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#6E5D52] uppercase">
            Total Volume: {totalMeters} Meter Lari
          </p>
          <p className="mt-1 text-lg font-extrabold text-[#3E2A1E] sm:text-xl">
            {formatRupiah(minTotal)} – {formatRupiah(maxTotal)}
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#9E6B43] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#3E2A1E] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Konsultasi Hitungan via WhatsApp
        </a>
      </div>
    </div>
  );
}
