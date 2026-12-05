# Rancangan Roadmap Dukungan SEO — `imejz-furniture.com`

Dokumen ini menjadi panduan eksekusi bertahap (*point by point*) untuk memperkuat visibilitas **ImejZ Furniture** di Google Search & Google Maps pada kata kunci utama (*custom kitchen set, custom furniture, mebel custom, desain interior*) dan lokal (*Karang Tengah, Tangerang, Jakarta Barat, Kembangan, Puri Indah, Meruya, Kebon Jeruk, Jabodetabek*).

> **Status saat ini (Baseline):**
> - Metadata dasar, canonical, Open Graph teks, dan `FurnitureStore` JSON-LD sudah terpasang di [app/layout.tsx](file:///d:/Github/imejzweb/app/layout.tsx).
> - `sitemap.xml` dan `robots.txt` statis sudah aktif untuk `/` dan `/tentang/`.
> - Copywriting SEO lokal, `FaqSection`, JSON-LD `FAQPage`, dan identitas footer konsisten Google Business Profile sudah aktif di halaman utama.

---

## Poin 1 — Penguatan Schema Markup (`JSON-LD`) Lokal & Media *(Selesai)*
**Target:** Memperkaya *rich results* Google Search, Local Pack, dan Video Search.

- [x] **1.1 Lengkapi `FurnitureStore` JSON-LD di [app/layout.tsx](file:///d:/Github/imejzweb/app/layout.tsx):**
  - Tambahkan `geo` (`GeoCoordinates`: latitude `-6.2048316`, longitude `106.7065454`).
  - Tambahkan `openingHoursSpecification` (Senin–Sabtu, `09:00`–`17:00`).
  - Tambahkan `areaServed` (Karang Tengah, Kota Tangerang, Ciledug, BSD, Jakarta Barat, Kembangan, Puri Indah, Meruya, Kebon Jeruk, Jabodetabek).
  - Tambahkan `priceRange` (mis. `"$$"`) dan `email` (`imejz.id@gmail.com`).
- [x] **1.2 Tambah `VideoObject` JSON-LD untuk Showcase Hero:**
  - Daftarkan metadata video [hero-web-imejz.mp4](file:///d:/Github/imejzweb/public/videos/hero-web-imejz.mp4) (`name`, `description`, `thumbnailUrl`, `contentUrl`, `uploadDate`) dan tambahkan atribut `poster` pada elemen `<video>` di [CinematicVideoWidget.tsx](file:///d:/Github/imejzweb/components/CinematicVideoWidget.tsx).
- [x] **1.3 Tambah `BreadcrumbList` JSON-LD:**
  - Terapkan di halaman [app/tentang/page.tsx](file:///d:/Github/imejzweb/app/tentang/page.tsx) serta setiap halaman layanan baru pada Poin 4.

---

## Poin 2 — Optimasi Teknis Server & Social Share (`.htaccess` & `og:image`) *(Selesai)*
**Target:** Mencegah duplikasi URL kanonik, mempercepat caching browser di cPanel Rumahweb, dan meningkatkan CTR saat link dibagikan.

- [x] **2.1 Buat & pasang `og:image` (`1200×630` px) + Twitter Card:**
  - Siapkan gambar pratinjau brand/workshop di `public/og-image.jpg` (atau `.png`).
  - Daftarkan `openGraph.images` dan `twitter` metadata (`summary_large_image`) di [app/layout.tsx](file:///d:/Github/imejzweb/app/layout.tsx) serta halaman turunan.
- [x] **2.2 Perkuat [public/.htaccess](file:///d:/Github/imejzweb/public/.htaccess) untuk Apache/cPanel Rumahweb:**
  - Redirect paksa `http://` → `https://` dan `www.imejz-furniture.com` → `imejz-furniture.com` (canonical domain tunggal).
  - Aktifkan `mod_expires` / `Cache-Control` untuk aset statis (`.jpg`, `.jpeg`, `.webp`, `.png`, `.mp4`, `.css`, `.js`, `.woff2`).
  - Aktifkan kompresi `mod_deflate` untuk HTML, CSS, JS, SVG, dan JSON/XML.

---

## Poin 3 — Optimasi Core Web Vitals (Kompresi Video & Gambar Statis) *(Selesai)*
**Target:** Mempercepat *Largest Contentful Paint (LCP)* & menghemat bandwidth pengguna mobile karena `next.config.ts` memakai `output: "export"` dengan `images: { unoptimized: true }`.

- [x] **3.1 Kompresi Video Hero (`hero-web-imejz.mp4`):**
  - Saat ini ukuran file [hero-web-imejz.mp4](file:///d:/Github/imejzweb/public/videos/hero-web-imejz.mp4) adalah ~20 MB.
  - Encode ulang ke versi web-optimized (H.264 `CRF 28`, `faststart` moov atom di depan, target ukuran ~7.89 MB dari 19.1 MB).
- [x] **3.2 Konversi & Optimasi Gambar ke WebP lewat [optimize-images.mjs](file:///d:/Github/imejzweb/scripts/optimize-images.mjs):**
  - Tambahkan output `.webp` (atau konversi aset berat di `public/images/` dengan `sharp`) sambil memastikan semua referensi di [data/products.ts](file:///d:/Github/imejzweb/data/products.ts) dan komponen UI tetap valid.
  - Pastikan atribut `width`, `height`, `loading="lazy"` (untuk gambar *below-the-fold*), dan `fetchPriority="high"` (untuk gambar hero pertama) konsisten.

---

## Poin 4 — Halaman Layanan & Area Khusus (*Dedicated SEO Landing Pages*) *(Selesai)*
**Target:** Menangkap pencarian high-intent dengan URL khusus yang lebih kuat peringkatnya daripada satu halaman utama saja.

- [x] **4.1 Halaman `/kitchen-set-tangerang-jakarta-barat/`:**
  - Fokus pada *custom kitchen set minimalis, HPL, multiplek meranti, blokmin, dan PVC anti rayap* di Karang Tengah, Tangerang, Puri Indah, Kembangan, Meruya, Kebon Jeruk.
  - Memuat rincian spesifikasi material, kisaran estimasi per meter, galeri dari `kitchenProducts` ([data/products.ts](file:///d:/Github/imejzweb/data/products.ts)), FAQ spesifik kitchen set, dan CTA survei gratis.
- [x] **4.2 Halaman `/lemari-wardrobe-custom/`:**
  - Fokus pada *lemari pakaian custom full plafon, sliding, dan walk-in closet* menggunakan data `bedroomProducts`.
- [x] **4.3 Halaman `/furnitur-kantor-interior-custom/`:**
  - Fokus pada *meja kerja ergonomis, kabinet arsip, backdrop TV, partisi ruang, dan desain interior rumah/kantor* menggunakan data `officeProducts` & `livingProducts`.
- [x] **4.4 Perbarui [app/sitemap.ts](file:///d:/Github/imejzweb/app/sitemap.ts) & Internal Linking:**
  - Daftarkan semua route baru di `sitemap.ts` dan tambahkan tautan internal alami dari beranda ([LandingPageClient.tsx](file:///d:/Github/imejzweb/components/LandingPageClient.tsx), [Footer.tsx](file:///d:/Github/imejzweb/components/Footer.tsx), serta tautan silang antar halaman layanan).

---

## Poin 5 — Konten Edukasi (*Top-of-Funnel*) & Ekosistem Lokal Off-Page
**Target:** Menarik calon klien sejak fase riset dan memperkuat sinyal otoritas lokal di Google Business Profile (GBP).

- [x] **5.1 Halaman Panduan / Artikel (`/insight/`):**
  - Disiapkan 4 artikel edukasi & komersial (diperluas ke `/insight/` + `/insight/[slug]/`):
    1. *Multiplek Meranti vs Blokmin vs PVC Board: Mana yang Terbaik untuk Kitchen Set Anti Rayap?*
    2. *Cara Menghitung Estimasi Harga Kitchen Set Custom per Meter di Tangerang & Jakarta Barat* (+ Kalkulator Simulasi Interaktif)
    3. *Tips Desain Lemari Pakaian Full Plafon & Pintu Sliding untuk Kamar Tidur Minimalis*
    4. *Finishing HPL vs Cat Duco: Panduan Memilih Lapisan Mebel Custom Tahan Lama*
  - Dilengkapi `BlogPosting`, `CollectionPage`, `BreadcrumbList`, dan `FAQPage` JSON-LD, E-E-A-T author box, Table of Contents, dan internal link menuju halaman layanan & form konsultasi.
- [ ] **5.2 Sinkronisasi Google Search Console & Google Business Profile (Non-Kode / Operasional):**
  - Submit `https://imejz-furniture.com/sitemap.xml` di Google Search Console dan pantau laporan *Search Queries* & *Core Web Vitals*.
  - Update profil GBP *Imejz furniture office* (foto proyek berkala, kategori layanan konsisten, dan ajakan review klien dengan penyebutan kota/area proyek).
  - Panduan checklist lengkap operasional di luar website tersedia di [SEO-OFFPAGE-STRATEGY.md](file:///d:/Github/imejzweb/docs/SEO-OFFPAGE-STRATEGY.md).

---

## Urutan Eksekusi yang Disarankan
1. **Poin 1 + Poin 2** *(Quick wins teknis: JSON-LD lengkap, `og:image`, dan `.htaccess`)*
2. **Poin 3** *(Optimasi ukuran video & WebP agar skor PageSpeed mobile tinggi)*
3. **Poin 4** *(Pembuatan halaman layanan khusus + update `sitemap.ts` & internal linking)*
4. **Poin 5** *(Artikel panduan + checklist submit Google Search Console & GBP)*

Setiap selesai 1 poin, dilakukan verifikasi `npm run build` dan deploy ke `/public_html` Rumahweb.

---

## Log Output & Verifikasi Eksekusi

### Baseline (Pra-Roadmap — SEO Copywriting, FAQ & Video Widget)
- **File terkait:** `components/HeroSection.tsx`, `components/CinematicVideoWidget.tsx`, `components/LandingPageClient.tsx`, `components/CustomInteriorSection.tsx`, `components/FaqSection.tsx`, `components/Footer.tsx`, `data/faq.ts`, `app/page.tsx`, `public/videos/hero-web-imejz.mp4`.
- **Hasil:** Copywriting SEO lokal (*Karang Tengah, Tangerang, Jakarta Barat, Kembangan, Puri Indah, Meruya, Kebon Jeruk, Jabodetabek*), 5 item FAQ + schema `FAQPage`, identitas footer GBP, serta widget video hero terpasang. Build statis (`next build`) dan deploy FTP ke `/public_html` (`202.10.43.21:21`) selesai dengan exit code `0`.

### Output Poin 1 — Schema Markup (`JSON-LD`) Lokal & Media
- **File diubah:**
  - `app/layout.tsx`: Melengkapi `FurnitureStore` JSON-LD dengan `email`, `priceRange`, `hasMap`, `geo` (`-6.2048316, 106.7065454`), `openingHoursSpecification` (Senin–Sabtu `09:00–17:00`), dan `areaServed` (10 wilayah target).
  - `components/CinematicVideoWidget.tsx`: Menambahkan prop `posterSrc` (default `/images/kitchen/Kitchenset-030.jpg`) pada elemen `<video>`.
  - `app/page.tsx`: Menambahkan schema `VideoObject` JSON-LD untuk `/videos/hero-web-imejz.mp4`.
  - `app/tentang/page.tsx`: Menambahkan schema `BreadcrumbList` JSON-LD (*Beranda → Tentang Kami*).
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 66s`, `Generating static pages (7/7)`, `Exporting (2/2)`).

### Output Poin 2 — Teknis Server (`.htaccess`) & Social Share (`og:image`)
- **File dibuat & diubah:**
  - `public/og-image.jpg`: Dibuat dengan `sharp` berukuran `1200x630` format JPEG.
  - `app/layout.tsx` & `app/tentang/page.tsx`: Menambahkan `openGraph.images` (`/og-image.jpg`, `1200x630`) dan metadata `twitter` (`summary_large_image`).
  - `public/.htaccess`: Menambahkan redirect kanonik `301` (`http://` → `https://` dan `www.` → `imejz-furniture.com`, mengecualikan `/.well-known/acme-challenge/`), kompresi Gzip (`mod_deflate`), dan browser caching (`mod_expires`).
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 5.4s`, durasi total `24s`, `Generating static pages (7/7)`, `Exporting (2/2)`).
  - Ringkasan route output:
    - `/` (`16 kB`, First Load JS `135 kB`)
    - `/tentang` (`8.42 kB`, First Load JS `127 kB`)
    - `/robots.txt`, `/sitemap.xml`, `/_not-found` (`131 B`, First Load JS `103 kB`)

### Output Poin 3 — Optimasi Core Web Vitals (Kompresi Video & WebP)
- **Kompresi Video (`public/videos/hero-web-imejz.mp4`):**
  - Di-encode ulang menggunakan `ffmpeg` (`scale=960:-2`, `libx264`, `-preset slow -crf 28`, `-movflags +faststart`, audio `aac 96k`).
  - Ukuran turun dari **19.1 MB** (`20.029.187` bytes) menjadi **7.89 MB** (~58.7% lebih ringan).
- **Konversi Gambar ke WebP (`scripts/optimize-images.mjs`):**
  - Script `optimize-images.mjs` diperbarui untuk menghasilkan WebP (`MAX_WIDTH = 1280`, `WEBP_QUALITY = 80`, `effort = 5`).
  - Hasil eksekusi: **36/37 file** di `public/images/` terkonversi ke `.webp` (1 file `Custom-016.jpeg` tetap `.jpeg` karena lebih kecil dari hasil WebP). Total ukuran aset gambar turun dari **4.73 MB → 2.64 MB** (~44.2% lebih ringan).
  - **96 referensi** di `app/page.tsx`, `components/CinematicVideoWidget.tsx`, `components/ContactFooterSection.tsx`, `components/HeroSection.tsx`, `components/SplitRoomSection.tsx`, `components/TentangClient.tsx`, `data/portfolio.ts`, dan `data/products.ts` diperbarui ke `.webp` (`98` total referensi `/images/` terverifikasi ada di `public/`, `0` missing).
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 3.8s`, durasi total `21s`, `Generating static pages (7/7)`, `Exporting (2/2)`).
  - Ringkasan route output:
    - `/` (`16 kB`, First Load JS `135 kB`)
    - `/tentang` (`8.41 kB`, First Load JS `127 kB`)
    - `/robots.txt`, `/sitemap.xml`, `/_not-found` (`131 B`, First Load JS `103 kB`)

### Output Poin 5.1 — Halaman Insight / Panduan SEO (`/insight/` & `/insight/[slug]/`)
- **File dibuat:**
  - `data/insights.ts`: 4 artikel panduan SEO dengan target kata kunci lokal & teknis, metadata unik, E-E-A-T author (*Suparno & Tim Workshop ImejZ*), FAQ, serta tautan ke halaman layanan terkait.
  - `components/KitchenEstimateCalculator.tsx`: Kalkulator simulasi estimasi harga kitchen set per meter lari dengan tombol konsultasi WhatsApp terisi otomatis.
  - `components/InsightIndexClient.tsx`: Halaman indeks `/insight/` dengan breadcrumb, filter kategori (*Semua*, *Material & Finishing*, *Kitchen Set*, *Wardrobe & Ruang*), dan kartu artikel.
  - `components/InsightArticleClient.tsx`: Template artikel dengan breadcrumb, E-E-A-T badge, Table of Contents, konten terstruktur `<h2>`, tips workshop, kalkulator interaktif, CTA layanan, FAQ akordeon, dan seksi *Baca Juga*.
  - `app/insight/page.tsx`: Metadata kanonik, `BreadcrumbList`, dan `CollectionPage` JSON-LD.
  - `app/insight/[slug]/page.tsx`: `generateStaticParams` (SSG), `generateMetadata` dinamis, serta `BlogPosting`, `BreadcrumbList`, dan `FAQPage` JSON-LD.
- **File diubah:**
  - `components/Navbar.tsx`: Menambahkan menu `Insight` (`/insight`).
  - `components/Footer.tsx`: Menambahkan link `Insight & Panduan` (`/insight/`) di *Quick Links*.
  - `app/sitemap.ts`: Menambahkan `/insight/` (`priority: 0.85`) dan 4 URL `/insight/[slug]/` (`priority: 0.8`).
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 3.9s`, durasi total `21s`, `Generating static pages (15/15)`, `Exporting (2/2)`).
  - Ringkasan route baru:
    - `/insight` (`2.27 kB`, First Load JS `126 kB`)
    - `/insight/[slug]` (4 artikel SSG, `4.29 kB`, First Load JS `128 kB`)

### Output Poin 4 — Halaman Layanan & Area Khusus (*Dedicated SEO Landing Pages*)
- **File dibuat:**
  - `data/servicePages.ts`: Konten terstruktur, spesifikasi material, daftar area layanan, FAQ, dan tautan silang untuk 3 layanan utama.
  - `components/ServiceLandingClient.tsx`: Template halaman layanan dengan breadcrumb, hero CTA, kartu spesifikasi, grid katalog `ProductCard` + `ProductDetailModal`, area layanan, dan akordeon FAQ.
  - `app/kitchen-set-tangerang-jakarta-barat/page.tsx`: Metadata kanonik, `BreadcrumbList` JSON-LD, dan `FAQPage` JSON-LD khusus Kitchen Set.
  - `app/lemari-wardrobe-custom/page.tsx`: Metadata kanonik, `BreadcrumbList` JSON-LD, dan `FAQPage` JSON-LD khusus Wardrobe & Bedroom.
  - `app/furnitur-kantor-interior-custom/page.tsx`: Metadata kanonik, `BreadcrumbList` JSON-LD, dan `FAQPage` JSON-LD khusus Furnitur Kantor & Kabinet TV.
- **File diubah (Sitemap & Internal Linking):**
  - `app/sitemap.ts`: Menambahkan 3 route baru dengan `priority: 0.9` (`weekly`).
  - `components/LandingPageClient.tsx`: Menghubungkan CTA section *Office Room*, *Kitchen Set*, *Living Room*, dan *Bedroom* ke halaman layanan masing-masing.
  - `components/Footer.tsx`: Menambahkan link menuju `/kitchen-set-tangerang-jakarta-barat/`, `/lemari-wardrobe-custom/`, dan `/furnitur-kantor-interior-custom/` di *Quick Links*.
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 3.8s`, durasi total `21s`, `Generating static pages (10/10)`, `Exporting (2/2)`).
  - Ringkasan route output:
    - `/` (`16.1 kB`, First Load JS `135 kB`)
    - `/kitchen-set-tangerang-jakarta-barat` (`128 B`, First Load JS `120 kB`)
    - `/lemari-wardrobe-custom` (`128 B`, First Load JS `120 kB`)
    - `/furnitur-kantor-interior-custom` (`128 B`, First Load JS `120 kB`)
    - `/tentang` (`8.41 kB`, First Load JS `127 kB`)
    - `/robots.txt`, `/sitemap.xml`, `/_not-found` (`131 B`, First Load JS `103 kB`)

### Output Poin 5.1 — Halaman Insight / Panduan SEO (`/insight/` & `/insight/[slug]/`)
- **File dibuat:**
  - `data/insights.ts`: 4 artikel panduan SEO dengan target kata kunci lokal & teknis, metadata unik, E-E-A-T author (*Suparno & Tim Workshop ImejZ*), FAQ, serta tautan ke halaman layanan terkait.
  - `components/KitchenEstimateCalculator.tsx`: Kalkulator simulasi estimasi harga kitchen set per meter lari dengan tombol konsultasi WhatsApp terisi otomatis.
  - `components/InsightIndexClient.tsx`: Halaman indeks `/insight/` dengan breadcrumb, filter kategori (*Semua*, *Material & Finishing*, *Kitchen Set*, *Wardrobe & Ruang*), dan kartu artikel.
  - `components/InsightArticleClient.tsx`: Template artikel dengan breadcrumb, E-E-A-T badge, Table of Contents, konten terstruktur `<h2>`, tips workshop, kalkulator interaktif, CTA layanan, FAQ akordeon, dan seksi *Baca Juga*.
  - `app/insight/page.tsx`: Metadata kanonik, `BreadcrumbList`, dan `CollectionPage` JSON-LD.
  - `app/insight/[slug]/page.tsx`: `generateStaticParams` (SSG), `generateMetadata` dinamis, serta `BlogPosting`, `BreadcrumbList`, dan `FAQPage` JSON-LD.
- **File diubah:**
  - `components/Navbar.tsx`: Menambahkan menu `Insight` (`/insight`).
  - `components/Footer.tsx`: Menambahkan link `Insight & Panduan` (`/insight/`) di *Quick Links*.
  - `app/sitemap.ts`: Menambahkan `/insight/` (`priority: 0.85`) dan 4 URL `/insight/[slug]/` (`priority: 0.8`).
- **Verifikasi build (`.\node_modules\.bin\next.cmd build`):**
  - Status: Exit code `0` (`Compiled successfully in 3.9s`, durasi total `21s`, `Generating static pages (15/15)`, `Exporting (2/2)`).
  - Ringkasan route baru:
    - `/insight` (`2.27 kB`, First Load JS `126 kB`)
    - `/insight/[slug]` (4 artikel SSG, `4.29 kB`, First Load JS `128 kB`)
