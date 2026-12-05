export type InsightCategory =
  | "Material & Finishing"
  | "Kitchen Set"
  | "Wardrobe & Ruang";

export interface InsightSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface InsightFaq {
  question: string;
  answer: string;
}

export interface InsightArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: InsightCategory;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  coverImage: string;
  coverAlt: string;
  keywords: string[];
  authorName: string;
  authorRole: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  showCalculator?: boolean;
  sections: InsightSection[];
  faqs: InsightFaq[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "perbandingan-multiplek-blokmin-pvc-board-kitchen-set",
    title:
      "Multiplek Meranti vs Blokmin vs PVC Board: Mana yang Terbaik untuk Kitchen Set Anti Rayap?",
    metaTitle:
      "Multiplek vs Blokmin vs PVC Board untuk Kitchen Set Anti Rayap | ImejZ",
    metaDescription:
      "Panduan lengkap memilih material rangka kitchen set terbaik: perbandingan kekuatan, ketahanan air & rayap, serta estimasi harga multiplek meranti, blokmin, dan PVC board.",
    excerpt:
      "Memilih bahan inti kabinet menentukan awet tidaknya kitchen set hingga 10–15 tahun. Simak perbandingan objektif multiplek meranti, blokmin, dan PVC board sebelum memesan.",
    category: "Material & Finishing",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 5,
    coverImage: "/images/kitchen/Kitchenset-030.webp",
    coverAlt:
      "Custom kitchen set multiplek meranti dan kabinet island karya ImejZ Furniture Tangerang",
    keywords: [
      "material kitchen set anti rayap",
      "multiplek meranti vs blokmin",
      "kitchen set pvc board",
      "custom kitchen set tangerang",
      "kitchen set jakarta barat",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/kitchen-set-tangerang-jakarta-barat/",
    relatedServiceLabel: "Lihat Layanan Custom Kitchen Set Tangerang & Jakarta Barat",
    sections: [
      {
        id: "kenapa-material-inti-penting",
        heading: "Mengapa Pemilihan Material Inti Kitchen Set Sangat Menentukan?",
        paragraphs: [
          "Area dapur memiliki tingkat kelembapan, uap panas masakan, dan risiko rembesan air paling tinggi dibanding ruangan lain di rumah. Banyak pemilik rumah di Tangerang dan Jakarta Barat kecewa karena kabinet dapur mereka menggelembung atau rapuh dimakan rayap baru dalam 1–2 tahun akibat memakai papan partikel (particle board) atau MDF biasa.",
          "Di workshop ImejZ Furniture Karang Tengah, kami hanya merekomendasikan tiga material struktur utama yang teruji kuat untuk penggunaan jangka panjang: Multiplek Meranti (Plywood), Blokmin (Blockboard Melamin), dan PVC Board.",
        ],
      },
      {
        id: "kelebihan-multiplek-meranti",
        heading: "1. Multiplek Meranti (Plywood 18 mm): Standar Kuat & Fleksibel",
        paragraphs: [
          "Multiplek atau plywood dibuat dari beberapa lapisan vinir kayu yang disusun bersilang dan dipress dengan tekanan tinggi. Jenis kayu meranti memiliki kepadatan serat yang baik sehingga sekrup engsel soft-close dan rel laci tertanam sangat kuat.",
        ],
        bullets: [
          "Kelebihan: Daya pegang sekrup paling kuat, cocok untuk kabinet gantung beban berat, tahan lentur, dan mudah dibentuk sudut melengkung.",
          "Kekurangan: Tetap berbahan dasar kayu sehingga perlu pelapisan HPL/edging rapat di area sekitar bak cuci piring.",
          "Rekomendasi terbaik: Kabinet atas kitchen set, lemari pakaian full plafon, dan backdrop TV.",
        ],
      },
      {
        id: "karakteristik-blokmin",
        heading: "2. Blokmin (Blockboard): Ekonomis & Permukaan Rata",
        paragraphs: [
          "Blokmin tersusun dari potongan balok kayu lunak yang disusun sejajar dan dilapisi lembaran vinir serta lapisan melamin putih di salah satu atau kedua sisinya. Harganya sedikit lebih hemat dibanding multiplek meranti penuh.",
        ],
        bullets: [
          "Kelebihan: Bagian dalam sudah rapi berlapis melamin putih, tidak mudah melengkung untuk bidang pintu tinggi, dan harga lebih terjangkau.",
          "Kekurangan: Daya cengkeram sekrup sedikit di bawah plywood meranti penuh apabila terkena air terus-menerus.",
          "Rekomendasi terbaik: Wardrobe kamar tidur, rak buku, dan kabinet dapur area kering.",
        ],
      },
      {
        id: "keunggulan-pvc-board",
        heading: "3. PVC Board: Solusi 100% Tahan Air & Anti Rayap",
        paragraphs: [
          "Bagi rumah tapak di area lembap atau lokasi yang memiliki riwayat rayap tanah (seperti beberapa area perumahan di Tangerang, Ciledug, Meruya, dan Kebon Jeruk), PVC board padat adalah investasi terbaik.",
        ],
        bullets: [
          "Kelebihan: Tidak mengandung selulosa kayu sama sekali, sehingga 100% anti rayap, anti lapuk, dan tidak menggelembung bila terkena rembesan air pipa sink.",
          "Kekurangan: Harga material lebih tinggi dibanding multiplek dan membutuhkan teknik sekrup khusus agar sambungan kokoh.",
          "Rekomendasi terbaik: Kabinet bawah kitchen set (terutama modul bak cuci piring / sink).",
        ],
        tip: "Kombinasi favorit klien ImejZ Furniture: menggunakan PVC Board untuk kabinet bawah area sink yang rawan basah, dan Multiplek Meranti 18 mm untuk kabinet atas agar biaya tetap efisien namun perlindungan anti rayap maksimal.",
      },
    ],
    faqs: [
      {
        question:
          "Apakah kitchen set multiplek pasti cepat dimakan rayap?",
        answer:
          "Tidak selalu, terutama bila konstruksi dinding dapur kering dan semua sisi kayu tertutup rapat oleh HPL dan edging PVC. Namun jika rumah memiliki riwayat rayap atau kebocoran pipa, kami menyarankan kombinasi PVC board pada kabinet bawah.",
      },
      {
        question:
          "Ketebalan bahan berapa mm yang ideal untuk rangka kitchen set?",
        answer:
          "Standar produksi ImejZ Furniture menggunakan ketebalan 18 mm untuk rangka utama, ambalan, dan daun pintu agar kabinet tidak melendut saat menampung peralatan masak berat.",
      },
    ],
  },
  {
    slug: "cara-menghitung-estimasi-harga-kitchen-set-per-meter",
    title:
      "Cara Menghitung Estimasi Harga Kitchen Set Custom per Meter di Tangerang & Jakarta Barat",
    metaTitle:
      "Harga Kitchen Set Custom per Meter Tangerang & Jakarta Barat | ImejZ",
    metaDescription:
      "Pahami rumus cara menghitung harga kitchen set per meter lari, komponen biaya kabinet atas/bawah, top table granit, serta simulasi kalkulator estimasi gratis.",
    excerpt:
      "Bingung membedakan harga kabinet atas, kabinet bawah, dan meja granit? Pelajari rumus hitungan per meter lari beserta kalkulator simulasi sebelum Anda survei lokasi.",
    category: "Kitchen Set",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 6,
    coverImage: "/images/kitchen/Kitchenset-026.webp",
    coverAlt:
      "Estimasi pembuatan kitchen set custom HPL kayu hangat di Karang Tengah Tangerang",
    keywords: [
      "harga kitchen set per meter",
      "cara menghitung biaya kitchen set",
      "estimasi kitchen set tangerang",
      "jasa kitchen set jakarta barat",
      "custom kitchen set murah berkualitas",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/kitchen-set-tangerang-jakarta-barat/",
    relatedServiceLabel: "Konsultasi & Jadwalkan Survei Kitchen Set Gratis",
    showCalculator: true,
    sections: [
      {
        id: "rumus-meter-lari",
        heading: "Apa Itu Hitungan Meter Lari (m') pada Kitchen Set?",
        paragraphs: [
          "Dalam industri interior dan mebel custom di Tangerang maupun Jakarta Barat, harga kitchen set umumnya dihitung per meter lari (m'), yaitu panjang horizontal kabinet yang menempel di dinding — diukur terpisah antara kabinet atas dan kabinet bawah.",
          "Misalnya dapur lurus sepanjang 3 meter dengan kabinet atas 3 meter dan kabinet bawah 3 meter, maka total volumenya adalah 3 m' (atas) + 3 m' (bawah) = 6 meter lari. Jika bentuk dapur L atau U, panjang sisi sudut hanya dihitung satu kali agar tidak terjadi hitungan ganda yang merugikan klien.",
        ],
      },
      {
        id: "komponen-pembentuk-harga",
        heading: "4 Komponen Utama yang Memengaruhi Total Biaya",
        paragraphs: [
          "Agar Anda bisa membandingkan penawaran vendor dengan adil, pastikan empat elemen ini tertulis jelas di RAB:",
        ],
        bullets: [
          "Material Rangka & Finishing: Multiplek Meranti + HPL (Rp 2,1 jt – 2,5 jt/m'), Blokmin + HPL (Rp 2,3 jt – 2,7 jt/m'), PVC Board Anti Rayap + HPL (Rp 2,9 jt – 3,5 jt/m'), atau Cat Duco (Rp 3,1 jt – 3,8 jt/m').",
          "Top Table (Meja Dapur): Granit alam, marmer, atau solid surface dihitung terpisah per meter lari jika meja beton bawaan rumah belum ada.",
          "Backsplash (Dinding Tengah): Keramik subway, mozaik, atau kaca cermin/tempered glass antara kabinet atas dan bawah.",
          "Aksesori Tambahan: Rak piring tarik stainless, rak bumbu botol, lampu LED strip sensor, dan engsel/rel soft-close premium.",
        ],
        tip: "Gunakan kalkulator simulasi di bawah ini untuk mendapatkan gambaran awal anggaran dapur Anda sebelum menjadwalkan survei ukur gratis dari workshop kami.",
      },
      {
        id: "apa-yang-sudah-termasuk",
        heading: "Apa Saja yang Sudah Termasuk di Paket ImejZ Furniture?",
        paragraphs: [
          "Setiap pemesanan custom kitchen set di ImejZ Furniture sudah mencakup survei pengukuran lokasi (area Karang Tengah, Tangerang, BSD, Kembangan, Puri Indah, Meruya, Kebon Jeruk, dan Jabodetabek), gambar kerja 3D sebelum produksi, engsel pintu slow-motion, serta biaya kirim dan pemasangan rapi di lokasi.",
        ],
      },
    ],
    faqs: [
      {
        question:
          "Apakah meja beton dapur yang sudah ada di rumah bisa dipasangi kabinet bawah saja?",
        answer:
          "Bisa. Jika rumah sudah memiliki meja cor beton, kami cukup membuatkan rangka pintu, laci, dan rak dalam (tanpa perlu top table granit baru) sehingga biayanya lebih hemat.",
      },
      {
        question:
          "Apakah survei ukur ke lokasi dikenakan biaya?",
        answer:
          "Gratis untuk wilayah Tangerang, Jakarta Barat, dan sekitarnya. Tim kami membawa sampel bahan multiplek, PVC board, dan katalog motif HPL langsung saat survei.",
      },
    ],
  },
  {
    slug: "tips-desain-lemari-pakaian-full-plafon-sliding",
    title:
      "Tips Desain Lemari Pakaian Full Plafon & Pintu Sliding untuk Kamar Tidur Minimalis",
    metaTitle:
      "Desain Lemari Pakaian Full Plafon & Sliding Custom | ImejZ Furniture",
    metaDescription:
      "Inspirasi dan tips merancang lemari pakaian custom full plafon, pintu sliding hemat ruang, serta pembagian kompartemen wardrobe agar kamar tidur rapi tanpa debu.",
    excerpt:
      "Memaksimalkan dinding kamar hingga plafon membuat kapasitas simpan naik hingga 40% sekaligus bebas debu di bagian atas lemari. Simak panduan ukuran dan tata dalamnya.",
    category: "Wardrobe & Ruang",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 4,
    coverImage: "/images/bedroom/Bedroom-025.webp",
    coverAlt:
      "Lemari pakaian wardrobe custom full plafon warna kayu oak karya ImejZ Furniture",
    keywords: [
      "lemari pakaian custom full plafon",
      "custom wardrobe tangerang",
      "lemari sliding minimalis",
      "walk in closet jakarta barat",
      "mebel kamar tidur custom",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/lemari-wardrobe-custom/",
    relatedServiceLabel: "Jelajahi Layanan Lemari & Wardrobe Custom",
    sections: [
      {
        id: "keunggulan-full-plafon",
        heading: "Mengapa Lemari Full Plafon Lebih Unggul dari Lemari Jadi?",
        paragraphs: [
          "Lemari pakaian pabrikan standar umumnya berhenti di ketinggian 200–210 cm, menyisakan ruang kosong di atasnya yang sering menjadi sarang debu dan membuat barang terlihat berantakan.",
          "Dengan custom wardrobe full plafon (mengikuti tinggi plafon 270–320 cm), bagian paling atas bisa dimanfaatkan sebagai kompartemen penyimpanan koper, selimut cadangan, dan bedcover dengan tampilan bersih menyatu ke dinding.",
        ],
      },
      {
        id: "pilih-pintu-sliding-atau-swing",
        heading: "Pintu Sliding vs Pintu Swing: Pilih Sesuai Jarak Ranjang",
        paragraphs: [
          "Jarak antara muka lemari dan sisi tempat tidur menjadi penentu utama mekanisme pintu yang nyaman:",
        ],
        bullets: [
          "Pilih Pintu Sliding (Geser): Ideal bila jarak antara lemari dan tepi ranjang kurang dari 75 cm. Tambahkan cermin full body di salah satu daun pintu untuk memberi kesan kamar dua kali lebih luas.",
          "Pilih Pintu Swing (Buka Tutup): Ideal bila ruang gerak di depan lemari cukup lega (≥ 85 cm). Keunggulannya adalah seluruh sisi dalam lemari dapat dibuka sekaligus dan perawatan engsel jauh lebih mudah.",
        ],
      },
      {
        id: "pembagian-kompartemen-dalam",
        heading: "Komposisi Kompartemen Dalam Wardrobe yang Efisien",
        paragraphs: [
          "Agar lemari tidak cepat berantakan, sesuaikan rasio ruang gantung dan rak lipat sejak tahap desain 3D:",
        ],
        bullets: [
          "Gantungan Baju Panjang (tinggi 140–150 cm): Untuk gamis, dress, dan jas/mantel.",
          "Gantungan Baju Pendek 2 Tingkat (masing-masing 90–100 cm): Efektif menggandakan kapasitas kemeja dan celana kerja.",
          "Laci Aksesori & Pakaian Dalam: Gunakan rel double-track full extension agar bagian terdalam laci mudah dijangkau.",
        ],
        tip: "Untuk kamar anak atau ruang kerja terpadu di rumah, sisi samping lemari wardrobe dapat langsung disambung dengan meja belajar/kerja gantung agar hemat ruang dan senada warna kayunya.",
      },
    ],
    faqs: [
      {
        question:
          "Berapa kedalaman ideal lemari pakaian custom agar gantungan baju tidak terjepit pintu?",
        answer:
          "Kedalaman bersih ideal untuk lemari pintu swing adalah 58–60 cm, sedangkan untuk lemari pintu sliding disarankan total kedalaman 62–65 cm karena rel geser memakan ruang sekitar 6–8 cm.",
      },
      {
        question:
          "Apakah lemari full plafon bisa dipasang di apartemen dengan dinding tidak rata?",
        answer:
          "Bisa. Saat survei lokasi, tim kami mengukur kemiringan lantai dan dinding dengan laser ukur lalu menambahkan lis penutup (filler) yang dipotong presisi mengikuti kontur dinding dan plafon.",
      },
    ],
  },
  {
    slug: "finishing-hpl-vs-cat-duco-iklim-tropis",
    title:
      "Finishing HPL vs Cat Duco: Panduan Memilih Lapisan Mebel Custom Tahan Lama",
    metaTitle:
      "Finishing HPL vs Cat Duco untuk Mebel & Kitchen Set | ImejZ Furniture",
    metaDescription:
      "Bandingkan ketahanan gores, tampilan estetika, waktu pengerjaan, dan biaya antara finishing HPL dan Cat Duco untuk kitchen set, backdrop TV, serta furnitur kantor.",
    excerpt:
      "HPL unggul dari sisi ketahanan gores dan efisiensi biaya, sementara Cat Duco menawarkan kemewahan tanpa sambungan garis tepi. Ketahui mana yang paling cocok untuk proyek Anda.",
    category: "Material & Finishing",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 4,
    coverImage: "/images/living/Livingroom-025.webp",
    coverAlt:
      "Backdrop TV dan interior ruang tamu dengan finishing kayu hangat ImejZ Furniture",
    keywords: [
      "finishing hpl vs cat duco",
      "kitchen set hpl tangerang",
      "mebel custom cat duco",
      "desain interior jakarta barat",
      "kabinet tv minimalis",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/furnitur-kantor-interior-custom/",
    relatedServiceLabel: "Lihat Katalog Furnitur Kantor, Kabinet TV & Interior",
    sections: [
      {
        id: "mengenal-finishing-hpl",
        heading: "1. Finishing HPL (High Pressure Laminate): Praktis & Tahan Gores",
        paragraphs: [
          "HPL adalah material pelapis berbentuk lembaran resin keras yang sangat populer untuk kitchen set minimalis, meja kantor, backdrop TV, hingga lemari pakaian modern. Pilihan motifnya sangat beragam mulai dari serat kayu oak, walnut, beton ekspos, hingga warna solid matte.",
        ],
        bullets: [
          "Ketahanan: Tahan gores ringan, tahan panas alat dapur sehari-hari, dan sangat mudah dilap dari noda minyak atau kopi.",
          "Waktu Produksi: Lebih cepat (sekitar 2–3 minggu) karena tidak melewati proses dempul berlapis dan pengeringan cat.",
          "Biaya: Lebih hemat hingga 25–35% dibanding finishing cat duco.",
        ],
      },
      {
        id: "mengenal-cat-duco",
        heading: "2. Finishing Cat Duco: Mewah, Klasik & Seamless",
        paragraphs: [
          "Cat Duco adalah teknik pengecatan semprot menggunakan kompresor di ruang bebas debu setelah permukaan kayu didempul halus berkali-kali. Hasilnya menyatu mulus tanpa garis sambungan edging.",
        ],
        bullets: [
          "Estetika: Satu-satunya pilihan yang tepat bila Anda menginginkan pintu profil klasik (American/classic style), ukiran tali air, atau sudut melengkung tanpa sambungan.",
          "Pilihan Warna: Bebas mencampur warna kustom (custom tinting) dalam tampilan doff, satin, maupun glossy.",
          "Catatan Perawatan: Lebih sensitif terhadap benturan benda keras tajam dibanding HPL sehingga perlu kehati-hatian ekstra di dapur aktif.",
        ],
      },
      {
        id: "rekomendasi-pemilihan",
        heading: "Kesimpulan: Kapan Memilih HPL dan Kapan Memilih Duco?",
        paragraphs: [
          "Untuk penggunaan harian yang intens seperti kitchen set keluarga, meja kerja kantor, atau apartemen sewa di Jakarta Barat dan Tangerang, HPL berkualitas tinggi sudah sangat memadai dan jauh lebih tahan banting.",
          "Sementara untuk konsep interior klasik modern, ruang tamu representatif, atau kabinet dengan detail profil timbul (shaker door), Cat Duco memberikan nilai estetika tak tertandingi.",
        ],
        tip: "Ingin melihat perbedaan langsung tekstur HPL serat kayu dan sampel Cat Duco? Tim ImejZ Furniture selalu membawa sampel fisik saat kunjungan survei lokasi.",
      },
    ],
    faqs: [
      {
        question:
          "Apakah pinggiran HPL mudah mengelupas jika terkena uap panas dapur?",
        answer:
          "Pengelupasan biasanya terjadi bila memakai edging kertas tipis dan lem berkualitas rendah. Di ImejZ Furniture, kami menggunakan edging PVC tebal dengan pengeleman presisi agar sambungan sudut rapat dan tahan uap.",
      },
      {
        question:
          "Bisakah mengombinasikan finishing HPL dan Cat Duco dalam satu ruangan?",
        answer:
          "Bisa. Misalnya badan kabinet dan rak dalam memakai HPL motif kayu agar tahan gores, sedangkan muka pintu utama memakai aksen profil Cat Duco.",
      },
    ],
  },
  {
    slug: "persiapan-sebelum-survei-kitchen-set-dan-wardrobe-custom",
    title:
      "7 Hal yang Perlu Disiapkan Sebelum Survei Lokasi Kitchen Set & Wardrobe Custom",
    metaTitle:
      "7 Persiapan Sebelum Survei Kitchen Set & Wardrobe Custom | ImejZ",
    metaDescription:
      "Panduan praktis sebelum tim survei kitchen set dan lemari custom datang ke rumah Anda di Tangerang, Jakarta Barat, Puri Indah, Kembangan, atau BSD agar desain cepat tepat.",
    excerpt:
      "Survei lokasi gratis jauh lebih efektif jika Anda sudah menyiapkan daftar elektronik dapur, titik keran air, hingga referensi warna kayu. Simak 7 checklist pentingnya.",
    category: "Kitchen Set",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 5,
    coverImage: "/images/kitchen/Kitchenset-025.webp",
    coverAlt:
      "Hasil pemasangan kitchen set custom presisi setelah survei lokasi di Tangerang & Jakarta Barat",
    keywords: [
      "survei kitchen set gratis",
      "persiapan buat kitchen set custom",
      "jasa kitchen set tangerang",
      "custom kitchen set jakarta barat",
      "wardrobe custom karang tengah",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/kitchen-set-tangerang-jakarta-barat/",
    relatedServiceLabel: "Jadwalkan Survei Gratis Sekarang",
    sections: [
      {
        id: "pentingnya-persiapan-survei",
        heading: "Mengapa Persiapan Sebelum Survei Menghemat Waktu & Biaya?",
        paragraphs: [
          "Tahap survei dan pengukuran lapangan adalah fondasi dari proyek custom furniture yang presisi. Ketika ukuran peralatan dapur, posisi stopkontak, serta kebutuhan penyimpanan sudah dipetakan sejak awal, proses pembuatan gambar 3D dan penawaran harga bisa selesai lebih cepat tanpa revisi berulang.",
          "Tim teknis ImejZ Furniture dari workshop Karang Tengah rutin melayani survei gratis untuk rumah tinggal, ruko, dan apartemen di Tangerang, Ciledug, BSD, Kembangan, Puri Indah, Meruya, Kebon Jeruk, dan seluruh Jabodetabek.",
        ],
      },
      {
        id: "daftar-elektronik-dapur",
        heading: "1. Tentukan Daftar & Ukuran Peralatan Elektronik Dapur",
        paragraphs: [
          "Peralatan seperti kulkas, kompor tanam (built-in hob), cooker hood, oven tanam, microwave, hingga dispenser galon bawah membutuhkan rongga ukuran dan ventilasi panas yang spesifik.",
        ],
        bullets: [
          "Catat dimensi atau tipe kulkas (1 pintu, 2 pintu, atau side-by-side) beserta ruang bukaan pintunya.",
          "Informasikan ukuran lubang tanam kompor dan jenis cooker hood (sistem cerobong keluar atau resirkulasi filter).",
          "Siapkan rencana posisi magic com, air fryer, atau coffee maker agar disediakan rak tarik atau stopkontak khusus.",
        ],
      },
      {
        id: "titik-air-listrik-plumbing",
        heading: "2. Pastikan Titik Pipa Air, Pembuangan & Stopkontak",
        paragraphs: [
          "Memindahkan jalur pipa air kotor atau stopkontak setelah kabinet terpasang akan memakan biaya tukang sipil tambahan. Saat survei lokasi, tim kami akan memeriksa kesesuaian titik keran bak cuci piring (sink), saluran buang floor drain, dan tinggi stopkontak backsplash.",
        ],
      },
      {
        id: "referensi-warna-dan-budget",
        heading: "3. Kumpulkan Referensi Gaya, Warna Kayu & Kisaran Anggaran",
        paragraphs: [
          "Menyiapkan 2–3 foto inspirasi membantu desainer menangkap selera Anda—apakah cenderung hangat dengan serat kayu oak/jati, minimalis modern matte, atau semi-klasik dengan profil pintu Cat Duco.",
        ],
        bullets: [
          "Siapkan kisaran budget proyek agar tim dapat merekomendasikan kombinasi material terbaik (misal Multiplek Meranti + HPL atau PVC Board anti rayap).",
          "Pastikan akses masuk barang di perumahan atau surat izin kerja (fit-out) jika lokasi berada di apartemen Jakarta Barat atau Tangerang.",
        ],
        tip: "Saat kunjungan survei gratis dari ImejZ Furniture, tim kami selalu membawa sampel fisik multiplek 18 mm, blokmin, PVC board, dan katalog HPL sehingga Anda bisa membandingkan langsung di bawah pencahayaan rumah Anda.",
      },
    ],
    faqs: [
      {
        question:
          "Kapan waktu terbaik memesan kitchen set saat rumah masih direnovasi?",
        answer:
          "Waktu paling ideal adalah setelah pekerjaan acian dinding, keramik lantai, serta jalur pipa air dan listrik selesai 100% agar ukuran kabinet yang diukur tidak berubah lagi.",
      },
      {
        question:
          "Apakah jadwal survei bisa dilakukan di hari Sabtu?",
        answer:
          "Bisa. Workshop dan tim survei kami beroperasi Senin hingga Sabtu pukul 09.00–17.00 WIB, dengan perjanjian jadwal terlebih dahulu via WhatsApp 0818732172.",
      },
    ],
  },
  {
    slug: "tips-menata-backdrop-tv-dan-ruang-kerja-minimalis",
    title:
      "Tips Menata Backdrop TV, Jalur Kabel & Ruang Kerja Minimalis di Rumah dan Kantor",
    metaTitle:
      "Tips Desain Backdrop TV & Ruang Kerja Minimalis Custom | ImejZ Furniture",
    metaDescription:
      "Cara merancang backdrop TV gantung tanpa kabel berantakan sekaligus menyatukan meja kerja ergonomis di rumah atau kantor untuk area Tangerang & Jakarta Barat.",
    excerpt:
      "Ruang keluarga dan area kerja di rumah sering tampak semrawut karena kabel TV, router, dan charger. Pelajari trik desain backdrop TV custom dan workstation rapi.",
    category: "Wardrobe & Ruang",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 5,
    coverImage: "/images/office/Officeroom_018.webp",
    coverAlt:
      "Desain ruang kerja, rak partisi, dan kabinet custom rapi karya ImejZ Furniture",
    keywords: [
      "backdrop tv minimalis custom",
      "kabinet tv karang tengah",
      "furnitur kantor custom tangerang",
      "meja kerja ergonomis jakarta barat",
      "desain interior jabodetabek",
    ],
    authorName: "Suparno & Tim Workshop ImejZ",
    authorRole: "Founder & Kepala Produksi (20+ Tahun Pengalaman)",
    relatedServiceHref: "/furnitur-kantor-interior-custom/",
    relatedServiceLabel: "Lihat Katalog Furnitur Kantor & Kabinet TV Custom",
    sections: [
      {
        id: "masalah-kabel-ruang-keluarga",
        heading: "Mengatasi Kabel Berantakan dengan Backdrop TV Custom",
        paragraphs: [
          "TV layar lebar, set-top box, konsol game, soundbar, hingga router Wi-Fi sering menghasilkan gulungan kabel yang merusak estetika ruang tamu atau ruang keluarga.",
          "Solusi paling efektif pada hunian modern di Tangerang dan Jakarta Barat adalah memasang panel backdrop TV custom berjarak 4–6 cm dari dinding asli (sistem rongga rangka belakang) sehingga seluruh kabel listrik dan HDMI tersembunyi rapi dari stopkontak menuju unit TV.",
        ],
      },
      {
        id: "proporsi-ukuran-backdrop-tv",
        heading: "Proporsi Ukuran Kabinet TV & Jarak Pandang Ideal",
        paragraphs: [
          "Agar backdrop TV nyaman dipandang dan tidak membuat ruangan terasa sempit, ikuti panduan proporsi berikut:",
        ],
        bullets: [
          "Lebar Kabinet Bawah (Credenza): Buat minimal 30–40 cm lebih lebar di sisi kiri dan kanan dibanding lebar fisik TV agar tampak seimbang.",
          "Tinggi Pusat Layar TV: Posisikan bagian tengah layar sejajar pandangan mata saat duduk di sofa (sekitar 95–110 cm dari lantai).",
          "Model Credenza Melayang (Floating): Menggantung kabinet 20–25 cm di atas lantai memberi kesan ruangan lebih luas dan memudahkan robot vacuum atau sapu membersihkan kolong.",
        ],
      },
      {
        id: "menyatukan-meja-kerja-ergonomis",
        heading: "Menyatukan Meja Kerja Ergonomis & Partisi Kantor Custom",
        paragraphs: [
          "Untuk konsep work-from-home maupun ruang kantor ruko, meja kerja custom dapat dibuat menyambung dengan rak arsip atau partisi kisi kayu vertikal sebagai pembatas visual yang hangat tanpa menutup cahaya ruangan.",
        ],
        bullets: [
          "Tinggi Meja Kerja Ideal: 72–75 cm dengan kedalaman permukaan minimal 60 cm untuk kenyamanan jarak monitor dan pergelangan tangan.",
          "Grommet & Tray Kabel Bawah Meja: Wajib disertakan agar kabel monitor, PC, dan adaptor laptop tidak menjuntai ke lantai.",
          "Pencahayaan Aksen LED: Tambahkan LED strip warm white (3000K) di balik kisi panel backdrop atau ambalan rak buku untuk suasana kerja yang fokus namun nyaman.",
        ],
        tip: "Seluruh modul backdrop TV, credenza, meja kerja, dan partisi ruangan di ImejZ Furniture dapat dibuat menggunakan warna HPL yang seragam dengan kitchen set atau wardrobe Anda agar interior satu rumah terlihat menyatu.",
      },
    ],
    faqs: [
      {
        question:
          "Apakah dinding partisi gipsum kuat menahan backdrop TV gantung?",
        answer:
          "Bisa dengan teknik penguatan rangka (hollow/holo tambahan atau penopang langsung dari lantai/credenza bawah). Saat survei lokasi, tim kami mengecek jenis dinding rumah Anda untuk menentukan konstruksi paling aman.",
      },
      {
        question:
          "Apakah ImejZ Furniture menerima pesanan meja kerja kantor dalam jumlah beberapa unit sekaligus?",
        answer:
          "Ya, kami melayani pembuatan workstation, meja meeting, rak arsip, dan backdrop resepsionis baik untuk ruang kerja pribadi di rumah maupun kantor dan klinik di area Tangerang, Jakarta Barat, dan Jabodetabek.",
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((article) => article.slug === slug);
}
