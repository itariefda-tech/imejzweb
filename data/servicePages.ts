export interface ServiceSpecItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  slug: string;
  breadcrumbLabel: string;
  badge: string;
  h1: string;
  lead: string;
  heroImage: string;
  heroImageAlt: string;
  specsTitle: string;
  specsSubtitle: string;
  specs: ServiceSpecItem[];
  catalogTitle: string;
  catalogSubtitle: string;
  areaTitle: string;
  areaDescription: string;
  areas: string[];
  faqs: ServiceFaqItem[];
  relatedLinks: { label: string; href: string }[];
}

export const KITCHEN_SET_PAGE: ServicePageContent = {
  slug: "/kitchen-set-tangerang-jakarta-barat/",
  breadcrumbLabel: "Kitchen Set Custom",
  badge: "Workshop Karang Tengah • Tangerang & Jakarta Barat",
  h1: "Jasa Custom Kitchen Set Minimalis Tangerang & Jakarta Barat",
  lead: "Pembuatan kitchen set HPL, multiplek meranti, blokmin, dan PVC board anti rayap yang dirancang presisi mengikuti ukuran dapur Anda. Gratis survei lokasi dan konsultasi desain untuk area Karang Tengah, Tangerang, Kembangan, Puri Indah, Meruya, Kebon Jeruk, dan Jabodetabek.",
  heroImage: "/images/kitchen/Kitchenset-030.webp",
  heroImageAlt:
    "Custom kitchen set minimalis dan kitchen island karya workshop ImejZ Furniture Tangerang",
  specsTitle: "Spesifikasi Material & Estimasi Kitchen Set",
  specsSubtitle:
    "Semua kabinet dapur dibuat langsung oleh pengrajin workshop kami dengan standar konstruksi tahan lembap dan engsel soft-close.",
  specs: [
    {
      title: "Rangka Multiplek Meranti / Blokmin",
      description:
        "Menggunakan multiplek meranti dan blokmin pilihan ketebalan 18 mm yang kokoh menahan beban kabinet atas, kompor tanam, dan sink.",
    },
    {
      title: "Opsi PVC Board Anti Rayap",
      description:
        "Tersedia material PVC board 100% tahan air dan anti rayap khusus untuk area kabinet bawah dekat pipa air atau dapur lembap.",
    },
    {
      title: "Finishing HPL Taco & Cat Duco",
      description:
        "Pilihan motif serat kayu natural, matte modern, atau cat duco klasik dengan edging rapi dan aksesori engsel slow-motion.",
    },
    {
      title: "Estimasi Transparan per Meter",
      description:
        "Kisaran mulai Rp 2,1 juta – Rp 3,5 juta per meter lari tergantung material rangka, jenis finishing, dan kebutuhan top table granit/marmer.",
    },
  ],
  catalogTitle: "Inspirasi Desain & Modul Kitchen Set",
  catalogSubtitle:
    "Klik kartu atau pilih warna motif kayu untuk melihat dimensi standar dan detail pengerjaan custom.",
  areaTitle: "Layanan Survei Gratis Tangerang, Jakarta Barat & Sekitarnya",
  areaDescription:
    "Tim teknis kami berangkat langsung dari workshop di Parung Jaya, Karang Tengah untuk pengukuran presisi dan pemasangan rapi di lokasi Anda.",
  areas: [
    "Karang Tengah & Ciledug",
    "Kota Tangerang & Alam Sutera",
    "BSD City & Gading Serpong",
    "Kembangan & Puri Indah",
    "Meruya & Kebon Jeruk",
    "Jakarta Barat & Jabodetabek",
  ],
  faqs: [
    {
      question:
        "Berapa harga pembuatan kitchen set custom per meter di Tangerang dan Jakarta Barat?",
      answer:
        "Estimasi harga kitchen set custom di ImejZ Furniture mulai dari Rp 2,1 juta hingga Rp 3,5 juta per meter lari tergantung pilihan bahan (multiplek meranti, blokmin, atau PVC board anti rayap) dan finishing (HPL atau Cat Duco). Konsultasi dan survei ukur lokasi gratis.",
    },
    {
      question:
        "Apakah melayani survei kitchen set ke Puri Indah, Meruya, dan Kebon Jeruk?",
      answer:
        "Ya, lokasi workshop kami di Karang Tengah berbatasan langsung dengan Jakarta Barat sehingga tim kami rutin mengerjakan survei dan instalasi kitchen set di Kembangan, Puri Indah, Meruya, Kebon Jeruk, Ciledug, BSD, dan seluruh Jabodetabek.",
    },
    {
      question:
        "Berapa lama proses pembuatan hingga pemasangan kitchen set?",
      answer:
        "Setelah desain 3D disepakati dan DP dikonfirmasi, proses produksi di workshop memakan waktu sekitar 14–21 hari kerja, diikuti instalasi di rumah Anda selama 1–3 hari kerja.",
    },
  ],
  relatedLinks: [
    { label: "Lemari & Wardrobe Custom", href: "/lemari-wardrobe-custom/" },
    {
      label: "Furnitur Kantor & Interior Custom",
      href: "/furnitur-kantor-interior-custom/",
    },
    { label: "Profil & Standar Workshop", href: "/tentang/" },
  ],
};

export const WARDROBE_PAGE: ServicePageContent = {
  slug: "/lemari-wardrobe-custom/",
  breadcrumbLabel: "Lemari & Wardrobe Custom",
  badge: "Built-In Full Plafon • Tangerang & Jakarta Barat",
  h1: "Custom Lemari Pakaian, Wardrobe Full Plafon & Walk-In Closet",
  lead: "Solusi lemari pakaian custom hingga plafon (floor-to-ceiling), pintu sliding hemat ruang, walk-in closet, dan set kamar tidur kayu presisi tanpa celah debu. Melayani Karang Tengah, Tangerang, Jakarta Barat, dan Jabodetabek.",
  heroImage: "/images/bedroom/Bedroom-025.webp",
  heroImageAlt:
    "Lemari pakaian wardrobe custom full plafon dan set kamar tidur ImejZ Furniture",
  specsTitle: "Keunggulan Wardrobe & Mebel Kamar Custom",
  specsSubtitle:
    "Kompartemen dalam lemari disesuaikan penuh dengan kebutuhan gantungan baju panjang, laci aksesori, hingga cermin tersembunyi.",
  specs: [
    {
      title: "Desain Full Plafon Tanpa Celah Debu",
      description:
        "Memanfaatkan ruang vertikal kamar tidur secara maksimal sehingga kapasitas simpan jauh lebih lega dan tampilan menyatu dengan dinding.",
    },
    {
      title: "Pintu Swing, Sliding & Kaca Minimalis",
      description:
        "Tersedia pilihan pintu sliding untuk kamar mungil, pintu swing dengan handle tanam, hingga pintu kaca frame aluminium dengan lampu LED sensor.",
    },
    {
      title: "Rangka Kokoh & Finishing Hangat",
      description:
        "Dibangun dari multiplek/blokmin 18 mm berlapis HPL motif kayu oak, walnut, atau warna solid matte yang mudah dibersihkan.",
    },
    {
      title: "Terintegrasi Meja Rias & Nakas",
      description:
        "Dapat digabungkan dalam satu kesatuan desain bersama dipan tempat tidur, nakas samping, dan meja rias atau meja kerja kamar.",
    },
  ],
  catalogTitle: "Koleksi Wardrobe & Set Kamar Tidur Custom",
  catalogSubtitle:
    "Pilih model dan variasi motif serat kayu untuk disesuaikan dengan ukuran kamar tidur Anda.",
  areaTitle: "Cakupan Pemasangan Wardrobe & Kamar Tidur",
  areaDescription:
    "Dari pengukuran presisi dinding tidak siku hingga pemasangan panel rapi di rumah tinggal maupun apartemen di Jakarta Barat & Tangerang.",
  areas: [
    "Karang Tengah & Green Lake City",
    "Puri Indah & Kembangan",
    "Meruya & Kebon Jeruk",
    "Kota Tangerang & Ciledug",
    "BSD & Serpong",
    "Apartemen & Perumahan Jabodetabek",
  ],
  faqs: [
    {
      question:
        "Apa keuntungan membuat lemari pakaian custom full plafon dibanding lemari jadi?",
      answer:
        "Lemari custom full plafon mengikuti ukuran tinggi dan lebar dinding kamar Anda hingga ke langit-langit sehingga tidak menyisakan celah penumpuk debu di bagian atas dan memberi ruang penyimpanan ekstra untuk koper maupun bedcover.",
    },
    {
      question:
        "Apakah bisa memesan wardrobe pintu sliding untuk kamar ukuran terbatas?",
      answer:
        "Bisa. Tim kami biasa merancang wardrobe pintu geser (sliding) atau kombinasi cermin penuh agar ruang gerak di kamar tidur tetap lega tanpa terganggu bukaan pintu.",
    },
    {
      question:
        "Berapa kisaran biaya pembuatan lemari wardrobe custom?",
      answer:
        "Biaya dihitung transparan per meter persegi bidang lemari sesuai ketebalan multiplek, jenis rel sliding/engsel soft-close, serta pilihan finishing HPL atau Duco. Hubungi kami untuk survei dan estimasi gratis.",
    },
  ],
  relatedLinks: [
    {
      label: "Custom Kitchen Set Tangerang & Jakarta Barat",
      href: "/kitchen-set-tangerang-jakarta-barat/",
    },
    {
      label: "Furnitur Kantor & Interior Custom",
      href: "/furnitur-kantor-interior-custom/",
    },
    { label: "Profil & Standar Workshop", href: "/tentang/" },
  ],
};

export const OFFICE_INTERIOR_PAGE: ServicePageContent = {
  slug: "/furnitur-kantor-interior-custom/",
  breadcrumbLabel: "Furnitur Kantor & Interior",
  badge: "Ruang Kerja & Ruang Keluarga • Jabodetabek",
  h1: "Furnitur Kantor Custom, Kabinet TV & Desain Interior",
  lead: "Pembuatan meja kerja ergonomis, meja meeting, partisi ruang, rak arsip, hingga backdrop TV dan credenza ruang keluarga. Dikerjakan presisi dari workshop Karang Tengah untuk perkantoran dan hunian di Tangerang, Jakarta Barat, serta Jabodetabek.",
  heroImage: "/images/office/Officeroom_018.webp",
  heroImageAlt:
    "Furnitur kantor custom dan partisi ruang kerja kayu ImejZ Furniture",
  specsTitle: "Solusi Mebel Kantor & Ruang Keluarga Presisi",
  specsSubtitle:
    "Dirancang untuk mendukung alur kerja produktif sekaligus menghadirkan estetika interior yang profesional dan hangat.",
  specs: [
    {
      title: "Workstation & Meja Meeting Custom",
      description:
        "Ukuran panjang, jalur kabel tersembunyi (cable management), dan laci arsip disesuaikan persis dengan denah kantor atau home office Anda.",
    },
    {
      title: "Backdrop TV & Kabinet Ruang Tamu",
      description:
        "Panel dinding kayu (wallpanel WPC/kayu lapis HPL), kabinet TV gantung, dan credenza penyimpanan kabel agar ruang keluarga tampak rapi.",
    },
    {
      title: "Partisi Ruangan & Rak Display",
      description:
        "Pembatas ruang semi-terbuka dengan kisi kayu atau rak pajang built-in yang tetap menjaga pencahayaan dan sirkulasi udara.",
    },
    {
      title: "Kapasitas Proyek Rumah & Komersial",
      description:
        "Melayani kebutuhan 1 unit meja kerja rumah, backdrop TV apartemen, hingga pengadaan interior kantor, klinik, dan ruang usaha.",
    },
  ],
  catalogTitle: "Katalog Office Room & Living Room Custom",
  catalogSubtitle:
    "Telusuri modul meja kerja, rak arsip, dan backdrop TV yang dapat dimodifikasi ukuran maupun warnanya.",
  areaTitle: "Area Layanan Kantor & Hunian",
  areaDescription:
    "Siap melakukan survei lokasi kerja, apartemen, ruko, maupun rumah tinggal di kawasan bisnis Jakarta Barat dan Tangerang.",
  areas: [
    "Kawasan Bisnis Puri Indah & Kembangan",
    "Kebon Jeruk & Meruya",
    "Karang Tengah & Ciledug",
    "Kota Tangerang & Bandara Soekarno-Hatta",
    "BSD City, Alam Sutera & Gading Serpong",
    "Seluruh Area Jabodetabek",
  ],
  faqs: [
    {
      question:
        "Apakah ImejZ Furniture melayani pembuatan furnitur untuk kantor skala kecil maupun ruko?",
      answer:
        "Ya, kami melayani pemesanan satuan untuk home office maupun paket lengkap meja kerja, meja meeting, partisi, dan lemari arsip untuk kantor, ruko, dan klinik di area Tangerang, Jakarta Barat, dan Jabodetabek.",
    },
    {
      question:
        "Apakah backdrop TV dan kabinet ruang keluarga bisa menyesuaikan ukuran TV dan stopkontak?",
      answer:
        "Tentu. Saat survei lokasi, tim kami memetakan posisi stopkontak, router internet, dan ukuran TV agar jalur kabel tertanam rapi di balik panel backdrop.",
    },
    {
      question:
        "Bagaimana cara konsultasi desain dan penawaran proyek interior kantor?",
      answer:
        "Anda dapat mengirim denah atau foto ruangan via WhatsApp 0818732172 atau formulir kontak, lalu menjadwalkan survei gratis untuk mendapatkan gambar konsep dan RAB transparan.",
    },
  ],
  relatedLinks: [
    {
      label: "Custom Kitchen Set Tangerang & Jakarta Barat",
      href: "/kitchen-set-tangerang-jakarta-barat/",
    },
    { label: "Lemari & Wardrobe Custom", href: "/lemari-wardrobe-custom/" },
    { label: "Profil & Standar Workshop", href: "/tentang/" },
  ],
};
