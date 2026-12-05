export interface WoodSwatch {
  name: string;
  hex: string;
  grainHex: string;
}

export type ProductCategory =
  | "office"
  | "kitchen"
  | "living"
  | "bedroom"
  | "custom";

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  dimensions: string;
  description: string;
  image: string;
  swatches: WoodSwatch[];
}

export interface CustomServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  estimate: string;
}

export const WOOD_SWATCHES: Record<string, WoodSwatch> = {
  oakMuda: { name: "Oak Muda", hex: "#D6B78F", grainHex: "#B8956A" },
  jatiMedium: { name: "Jati Hangat", hex: "#A87447", grainHex: "#875730" },
  walnutTua: { name: "Walnut Tua", hex: "#4E3424", grainHex: "#362216" },
  birch: { name: "Birch Natural", hex: "#E5D2B5", grainHex: "#C9B18D" },
  teakKlasik: { name: "Teak Klasik", hex: "#8E5B36", grainHex: "#6D4223" },
};

/**
 * Data produk Office Room (10 item untuk slider 5 kartu per halaman)
 * Menggunakan foto proyek nyata di `public/images/office/`.
 */
export const officeProducts: ProductItem[] = [
  {
    id: "office-direktur-oak",
    name: "Meja Kerja Direktur Oak",
    category: "office",
    dimensions: "180 × 80 × 75 cm",
    description:
      "Meja kerja eksekutif dengan dua laci pedestal penuh, jalur kabel tersembunyi, dan permukaan kayu oak tahan gores.",
    image: "/images/office/Officeroom_016.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "office-rak-buku-modular",
    name: "Rak Buku & Arsip Modular",
    category: "office",
    dimensions: "120 × 35 × 180 cm",
    description:
      "Sistem rak terbuka built-in dengan pencahayaan LED hangat dan kabinet penyimpanan bawah yang rapi.",
    image: "/images/office/Officeroom_020.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "office-meja-meeting-jati",
    name: "Meja Meeting Kayu Jati",
    category: "office",
    dimensions: "240 × 110 × 75 cm",
    description:
      "Meja rapat berkapasitas 6–8 orang dengan grommet power outlet terintegrasi di bagian tengah.",
    image: "/images/office/Officeroom_015.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "office-meja-minimalis-birch",
    name: "Meja Kerja Minimalis Birch",
    category: "office",
    dimensions: "140 × 65 × 74 cm",
    description:
      "Desain minimalis ramping dengan kabinet gantung dan pencahayaan kerja di bawah rak untuk ruang kerja nyaman.",
    image: "/images/bedroom/Bedroom_018.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
  {
    id: "office-kabinet-credenza",
    name: "Kabinet Laci & Credenza",
    category: "office",
    dimensions: "150 × 45 × 75 cm",
    description:
      "Penyimpanan dokumen dan perlengkapan kantor dengan engsel soft-close serta rak pajang ber-LED.",
    image: "/images/living/Livingroom_015.webp",
    swatches: [WOOD_SWATCHES.jatiMedium, WOOD_SWATCHES.walnutTua],
  },
  {
    id: "office-meja-sudut-l",
    name: "Meja Kerja Sudut L-Shape",
    category: "office",
    dimensions: "160 × 140 × 75 cm",
    description:
      "Memaksimalkan sudut ruangan dengan area kerja ganda dan laci arsip terintegrasi.",
    image: "/images/office/Officeroom_020.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "office-partisi-kisi",
    name: "Partisi Kantor Kayu Kisi",
    category: "office",
    dimensions: "120 × 18 × 210 cm",
    description:
      "Penyekat ruang kerja kisi kayu solid dengan planter box yang menjaga privasi tanpa menghalangi cahaya.",
    image: "/images/office/Officeroom_018.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.teakKlasik],
  },
  {
    id: "office-rak-arsip-tinggi",
    name: "Backdrop & Rak Display Kaca",
    category: "office",
    dimensions: "100 × 40 × 210 cm",
    description:
      "Panel dinding ruang rapat lengkap dengan rak kaca display dan pencahayaan LED ambient.",
    image: "/images/office/Officeroom_017.webp",
    swatches: [WOOD_SWATCHES.jatiMedium, WOOD_SWATCHES.walnutTua],
  },
  {
    id: "office-meja-resepsionis",
    name: "Partisi & Signage Resepsionis",
    category: "office",
    dimensions: "200 × 70 × 105 cm",
    description:
      "Konter dan panel penerima tamu dengan kisi dekoratif laser-cut dan lapisan kayu hangat.",
    image: "/images/custom/Custom-017.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "office-compact-home",
    name: "Koridor Partisi Kisi Berulang",
    category: "office",
    dimensions: "120 × 35 × 220 cm",
    description:
      "Rangkaian partisi kisi kayu untuk pembatas lorong kantor dan area kerja terbuka.",
    image: "/images/office/Officeroom_021.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
];

/**
 * Data produk Kitchen Set (10 item untuk slider 5 kartu per halaman)
 * Menggunakan foto proyek nyata di `public/images/kitchen/` & `public/images/hero/`.
 */
export const kitchenProducts: ProductItem[] = [
  {
    id: "kitchen-minimalis-oak",
    name: "Kitchen Set Minimalis Oak",
    category: "kitchen",
    dimensions: "Custom sesuai ukuran dapur",
    description:
      "Kabinet atas-bawah berlapis HPL serat oak tahan lembap dengan top table solid surface anti noda.",
    image: "/images/kitchen/Kitchenset-025.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-island-jati",
    name: "Kitchen Island & Kabinet LED",
    category: "kitchen",
    dimensions: "160 × 80 × 90 cm",
    description:
      "Kitchen island fluted kayu dengan top table marmer dan lemari pajang kaca berpencahayaan LED hangat.",
    image: "/images/kitchen/Kitchenset-030.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-kabinet-l-birch",
    name: "Kabinet Dapur L-Shape Kaca",
    category: "kitchen",
    dimensions: "280 × 180 × 240 cm",
    description:
      "Tata letak L-shape efisien dengan kabinet atas kaca berbingkai hitam dan backsplash kayu hangat.",
    image: "/images/kitchen/Kitchenset_015.webp",
    swatches: [
      WOOD_SWATCHES.birch,
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-meja-makan-4-kursi",
    name: "Kitchen Set L-Shape Marmer",
    category: "kitchen",
    dimensions: "240 × 160 × 90 cm",
    description:
      "Dapur L-shape kayu gelap dengan top table marmer putih, coffee corner, dan lampu gantung hangat.",
    image: "/images/kitchen/Kitchenset-026.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-rak-pantry",
    name: "Rak Pantry & Kabinet Fluted",
    category: "kitchen",
    dimensions: "220 × 60 × 240 cm",
    description:
      "Kabinet pantry penuh berpintu fluted krem dengan backsplash marmer dan rak display LED.",
    image: "/images/kitchen/Kitchenset-029.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-u-shape-modern",
    name: "Kitchen Set & Pantry Minimalis",
    category: "kitchen",
    dimensions: "Custom sesuai ukuran dapur",
    description:
      "Dapur bersih dengan kabinet pantry tertutup penuh, backsplash marmer, dan pencahayaan LED.",
    image: "/images/kitchen/Kitchenset-029.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-mini-bar",
    name: "Kabinet Dapur Kaca & Kayu",
    category: "kitchen",
    dimensions: "220 × 60 × 220 cm",
    description:
      "Kitchen set L-shape dengan kabinet atas kaca aluminium hitam dan meja persiapan luas.",
    image: "/images/kitchen/Kitchenset_015.webp",
    swatches: [WOOD_SWATCHES.jatiMedium, WOOD_SWATCHES.teakKlasik],
  },
  {
    id: "kitchen-kabinet-fluted",
    name: "Kitchen Set L-Shape Coffee Bar",
    category: "kitchen",
    dimensions: "240 × 160 × 90 cm",
    description:
      "Sudut dapur dan coffee bar elegan dengan top table marmer putih serta lampu gantung hangat.",
    image: "/images/kitchen/Kitchenset-026.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
  {
    id: "kitchen-meja-makan-6-kursi",
    name: "Kabinet Dapur Linear Hangat",
    category: "kitchen",
    dimensions: "200 × 60 × 220 cm",
    description:
      "Kitchen set satu garis dengan wastafel tanam dan pencahayaan kerja di bawah kabinet atas.",
    image: "/images/kitchen/Kitchenset-025.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "kitchen-apartemen-compact",
    name: "Dapur Premium & Mini Bar",
    category: "kitchen",
    dimensions: "Custom sesuai ruang",
    description:
      "Desain dapur elegan dengan island bar dua kursi dan kabinet kaca ber-LED.",
    image: "/images/kitchen/Kitchenset-030.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
];

/**
 * Data produk Living Room (7 item sesuai seluruh aset di `public/images/living/`)
 */
export const livingProducts: ProductItem[] = [
  {
    id: "living-backdrop-tv-oak",
    name: "Rak Pajang & Kabinet LED Oak",
    category: "living",
    dimensions: "240 × 40 × 210 cm",
    description:
      "Kabinet penyimpanan ruang keluarga dengan rak terbuka berpencahayaan LED hangat dan pintu bawah penuh.",
    image: "/images/living/Livingroom_015.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "living-coffee-table-jati",
    name: "Lounge & Ruang Tamu Panel Kayu",
    category: "living",
    dimensions: "Custom sesuai luas ruang",
    description:
      "Penataan ruang tamu dengan kursi rotan, meja kopi bundar, dan panel dinding kayu ber-LED.",
    image: "/images/living/Livingroom-025.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "living-credenza-rendah",
    name: "Set Meja Bundar Marmer & Panel",
    category: "living",
    dimensions: "Custom sesuai ruang",
    description:
      "Kombinasi meja marmer bundar, kursi berlengan, dan panel dinding kayu bertekstur hangat.",
    image: "/images/living/Livingroom-029.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "living-panel-dinding-klasik",
    name: "Panel Dinding & Lantai Kayu",
    category: "living",
    dimensions: "Custom sesuai lebar dinding",
    description:
      "Bingkai panel dinding dekoratif dan lantai kayu hangat untuk koridor maupun ruang tamu.",
    image: "/images/living/Livingroom_016.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.jatiMedium],
  },
  {
    id: "living-lobi-resepsionis",
    name: "Area Terima Tamu & Credenza",
    category: "living",
    dimensions: "Custom sesuai ruang",
    description:
      "Konsep ruang tunggu hangat dengan panel dinding kayu vertikal, lampu gantung, dan meja resepsionis marmer.",
    image: "/images/living/Livingroom-026.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "living-sudut-santai",
    name: "Sudut Duduk & Meja Konsol Rotan",
    category: "living",
    dimensions: "140 × 45 × 80 cm",
    description:
      "Kabinet konsol beraksen anyaman rotan dengan lampu dinding hangat untuk sudut ruang keluarga.",
    image: "/images/living/Livingroom-027.webp",
    swatches: [WOOD_SWATCHES.jatiMedium, WOOD_SWATCHES.walnutTua],
  },
  {
    id: "living-sofa-cermin-radial",
    name: "Sofa Rotan & Cermin Dekoratif",
    category: "living",
    dimensions: "200 × 80 × 78 cm",
    description:
      "Set sofa panjang beraksen rotan dipadukan dengan cermin bundar dan meja samping minimalis.",
    image: "/images/living/Livingroom-028.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.jatiMedium],
  },
  {
    id: "living-credenza-metal-marmer",
    name: "Credenza Metal Kuningan & Marmer",
    category: "living",
    dimensions: "120 × 45 × 85 cm",
    description:
      "Kabinet aksen ruang tamu dengan pintu metal perforated kuningan dan top table marmer putih.",
    image: "/images/custom/Custom-015.webp",
    swatches: [WOOD_SWATCHES.walnutTua, WOOD_SWATCHES.jatiMedium],
  },
  {
    id: "living-rak-display-minimalis",
    name: "Rak Pajang & Konsol Minimalis",
    category: "living",
    dimensions: "240 × 40 × 220 cm",
    description:
      "Rak dinding terbuka dengan pencahayaan LED hangat terintegrasi dan meja konsol kayu.",
    image: "/images/custom/Custom-019.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.birch],
  },
  {
    id: "living-dining-panel-kuningan",
    name: "Set Meja Makan & Panel Dinding Aksen Kuningan",
    category: "living",
    dimensions: "240 × 110 × 76 cm",
    description:
      "Meja makan kayu walnut dengan list kuningan elegan, kursi berlapis kain krem, serta wall panel geometris biru-krem.",
    image: "/images/living/Livingroom-030.webp",
    swatches: [WOOD_SWATCHES.walnutTua, WOOD_SWATCHES.jatiMedium],
  },
];

/**
 * Data produk Bedroom (9 item = 3 kelompok × 3 kartu)
 */
export const bedroomProducts: ProductItem[] = [
  {
    id: "bedroom-tempat-tidur-jati",
    name: "Kamar Tidur Utama LED Hangat",
    category: "bedroom",
    dimensions: "160 × 200 cm / 180 × 200 cm",
    description:
      "Penataan kamar tidur lengkap dengan panel headboard LED, nakas, rak pajang, dan backdrop TV.",
    image: "/images/bedroom/Bedroom-025.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "bedroom-lemari-sliding-oak",
    name: "Lemari Pakaian Sliding Kaca Gelap",
    category: "bedroom",
    dimensions: "180 × 60 × 240 cm",
    description:
      "Lemari pakaian custom hingga plafon dengan pintu geser kaca tempered gelap dan pencahayaan LED.",
    image: "/images/bedroom/Bedroom_017.webp",
    swatches: [
      WOOD_SWATCHES.oakMuda,
      WOOD_SWATCHES.jatiMedium,
      WOOD_SWATCHES.walnutTua,
    ],
  },
  {
    id: "bedroom-nakas-meja-rias",
    name: "Set Kamar & Meja Rias Oak",
    category: "bedroom",
    dimensions: "Custom lebar dinding kamar",
    description:
      "Set kamar tidur lengkap dengan lemari built-in, meja rias cermin oval, dan nakas samping.",
    image: "/images/bedroom/Bedroom_015.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.walnutTua],
  },
  {
    id: "bedroom-wardrobe-cermin-tinggi",
    name: "Wardrobe Tinggi & Pintu Cermin",
    category: "bedroom",
    dimensions: "220 × 60 × 260 cm",
    description:
      "Lemari pakaian built-in dua nada putih-kayu dengan cermin full-height untuk kesan kamar lebih luas.",
    image: "/images/bedroom/Bedroom_016.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
  {
    id: "bedroom-meja-belajar-kabinet",
    name: "Meja Belajar & Rak Vertikal LED",
    category: "bedroom",
    dimensions: "140 × 55 × 240 cm",
    description:
      "Area kerja dan belajar terpadu di kamar tidur lengkap dengan kabinet atas dan rak terbuka ber-LED.",
    image: "/images/bedroom/Bedroom_018.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
  {
    id: "bedroom-headboard-kisi-led",
    name: "Headboard Kisi Kayu & Panel LED",
    category: "bedroom",
    dimensions: "Custom lebar dinding",
    description:
      "Panel sandaran tempat tidur beraksen kisi kayu vertikal kiri-kanan dengan pencahayaan LED hangat.",
    image: "/images/bedroom/Bedroom_019.webp",
    swatches: [WOOD_SWATCHES.jatiMedium, WOOD_SWATCHES.walnutTua],
  },
  {
    id: "bedroom-walkin-minimalis",
    name: "Walk-in Closet Minimalis LED",
    category: "bedroom",
    dimensions: "300 × 240 cm",
    description:
      "Area ganti pakaian terbuka dengan rak pajang ber-LED hangat, gantungan ganda, dan cermin full-height.",
    image: "/images/custom/Custom-019.webp",
    swatches: [WOOD_SWATCHES.oakMuda, WOOD_SWATCHES.birch],
  },
  {
    id: "bedroom-kabinet-kisi-atas",
    name: "Kabinet Penyimpanan Atas Pintu",
    category: "bedroom",
    dimensions: "240 × 45 × 80 cm",
    description:
      "Kabinet gantung tinggi beraksen kisi ukiran kayu untuk memaksimalkan ruang penyimpanan di atas pintu kamar.",
    image: "/images/custom/Custom-018.webp",
    swatches: [WOOD_SWATCHES.birch, WOOD_SWATCHES.oakMuda],
  },
  {
    id: "bedroom-credenza-samping",
    name: "Credenza Kamar Metal & Marmer",
    category: "bedroom",
    dimensions: "110 × 42 × 80 cm",
    description:
      "Kabinet penyimpanan serbaguna untuk kamar tidur utama dengan pintu perforated kuningan dan top marmer.",
    image: "/images/custom/Custom-015.webp",
    swatches: [WOOD_SWATCHES.walnutTua, WOOD_SWATCHES.jatiMedium],
  },
];

/**
 * Layanan Custom Interior (9 kartu = 3 kelompok × 3 kartu di section Custom Interior)
 */
export const customServices: CustomServiceItem[] = [
  {
    id: "custom-partisi-backdrop",
    title: "Showroom & Walk-in Display",
    subtitle: "Penataan Ruang Komersial & Hunian",
    description:
      "Konsep interior minimalis dengan rak display ber-LED, meja kasir kayu, dan cermin full-height.",
    image: "/images/custom/Custom-019.webp",
    estimate: "Estimasi pengerjaan 14–21 hari kerja",
  },
  {
    id: "custom-walkin-wardrobe",
    title: "Credenza & Kabinet Custom",
    subtitle: "Detail Material Kombinasi",
    description:
      "Kabinet custom kombinasi kayu gelap, panel metal perforated kuningan, dan top table marmer.",
    image: "/images/custom/Custom-015.webp",
    estimate: "Estimasi pengerjaan 14–21 hari kerja",
  },
  {
    id: "custom-kitchen-premium",
    title: "Kitchen Set & Island Premium",
    subtitle: "Dapur Ergonomis",
    description:
      "Perancangan dapur custom lengkap dengan survei ukuran di lokasi, desain 3D, dan instalasi rapi.",
    image: "/images/kitchen/Kitchenset-030.webp",
    estimate: "Estimasi pengerjaan 21–30 hari kerja",
  },
  {
    id: "custom-kabinet-teras",
    title: "Kabinet Teras & Outdoor",
    subtitle: "Tahan Cuaca & Rapi",
    description:
      "Kabinet penyimpanan teras dengan pintu metal perforated perunggu yang kokoh dan berventilasi.",
    image: "/images/custom/Custom-016.jpeg",
    estimate: "Estimasi pengerjaan 12–18 hari kerja",
  },
  {
    id: "custom-signage-lasercut",
    title: "Partisi & Signage Laser-Cut",
    subtitle: "Identitas Ruang Kantor",
    description:
      "Panel penerima tamu kombinasi kayu jati hangat dan ukiran motif geometris presisi CNC.",
    image: "/images/custom/Custom-017.webp",
    estimate: "Estimasi pengerjaan 10–14 hari kerja",
  },
  {
    id: "custom-kabinet-kisi-atas",
    title: "Kabinet Penyimpanan Atas Pintu",
    subtitle: "Solusi Ruang Maksimal",
    description:
      "Memanfaatkan area dinding atas pintu sebagai kabinet penyimpanan tertutup dengan aksen kisi kayu.",
    image: "/images/custom/Custom-018.webp",
    estimate: "Estimasi pengerjaan 10–15 hari kerja",
  },
  {
    id: "custom-partisi-planter",
    title: "Partisi Kisi & Planter Box",
    subtitle: "Penyekat Ruang Alami",
    description:
      "Partisi kisi kayu vertikal lengkap dengan planter box tanaman untuk suasana ruang kerja segar.",
    image: "/images/office/Officeroom_018.webp",
    estimate: "Estimasi pengerjaan 12–16 hari kerja",
  },
  {
    id: "custom-wardrobe-cermin",
    title: "Wardrobe Tinggi & Pintu Cermin",
    subtitle: "Penyimpanan Presisi",
    description:
      "Lemari pakaian custom dari lantai ke plafon dengan pintu cermin full-height dan pencahayaan hangat.",
    image: "/images/bedroom/Bedroom_016.webp",
    estimate: "Estimasi pengerjaan 18–25 hari kerja",
  },
  {
    id: "custom-pantry-fluted",
    title: "Pantry Fluted & Backsplash",
    subtitle: "Dapur Bersih Minimalis",
    description:
      "Kabinet pantry berpintu fluted krem dengan backsplash marmer dan rak display LED tersembunyi.",
    image: "/images/kitchen/Kitchenset-029.webp",
    estimate: "Estimasi pengerjaan 18–24 hari kerja",
  },
];

export const allCatalogProducts: ProductItem[] = [
  ...officeProducts,
  ...kitchenProducts,
  ...livingProducts,
  ...bedroomProducts,
];
