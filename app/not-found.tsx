import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#FAF8F5] px-4 text-center text-[#3E2A1E]">
      <p className="text-xs font-bold tracking-[0.2em] text-[#9E6B43] uppercase">
        404 · Halaman Tidak Ditemukan
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
        Halaman yang Anda cari tidak tersedia.
      </h1>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-md bg-[#9E6B43] px-6 py-3 text-sm font-bold text-[#FAF8F5] transition-colors hover:bg-[#3E2A1E]"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
