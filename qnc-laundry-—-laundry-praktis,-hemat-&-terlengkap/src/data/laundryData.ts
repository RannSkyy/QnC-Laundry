import type {
  OutletLocation,
  PartnershipProgram,
  ServiceItem,
  TestimonialItem,
  ValueFeature,
  WhyUsItem,
} from '../types/laundry';

export const HERO_IMAGE = '/src/assets/images/hero_folded_towels_1795709787022.jpg';
export const CONTACT_IMAGE = '/src/assets/images/contact_representative_1795709789940.jpg';

export const VALUE_FEATURES: ValueFeature[] = [
  {
    id: 'pesan-online',
    title: 'Pesan Online 24 Jam',
    description:
      'Jaminan respon cepat dalam pesanan online via Whatsapp maupun website',
    iconClass: 'ri-customer-service-2-line',
  },
  {
    id: 'gratis-antar-jemput',
    title: 'Gratis Antar Jemput',
    description:
      'Anda cukup duduk manis, kami langsung antar jemput pesanan ke alamat Anda',
    iconClass: 'ri-truck-line',
  },
  {
    id: 'hemat-waktu',
    title: 'Hemat Waktu & Fleksibel',
    description:
      'Kami siap melayani Anda sesuai preferensi waktu Anda',
    iconClass: 'ri-user-settings-line',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'kiloan',
    title: 'Laundry Kiloan',
    startingPriceLabel: 'Harga mulai dari Rp 7.000/kg',
    basePrice: 7000,
    unit: 'kg',
    minOrder: 3,
    duration: 'Reguler 24–48 Jam · Express 6 Jam',
    iconClass: 'ri-t-shirt-air-line',
    shortDesc:
      'Cuci, kering, dan setrika uap rapi dengan sistem 1 nota 1 mesin dan pewangi tahan lama.',
    highlights: [
      'Sistem 1 nota 1 mesin (tidak dicampur pelanggan lain)',
      'Proses perekaman CCTV saat sortir & packing',
      'Detergen anti-bakteri & softener food-grade',
      'Gratis antar jemput min. 3 kg di area cakupan outlet',
    ],
    subItems: [
      { name: 'Cuci Komplit Reguler (Cuci + Setrika)', price: 7000, unit: '/kg' },
      { name: 'Cuci Lipat Hemat (Tanpa Setrika)', price: 5500, unit: '/kg' },
      { name: 'Cuci Komplit Express 6 Jam', price: 10500, unit: '/kg' },
      { name: 'Bedcover & Selimut Tebal', price: 25000, unit: '/pcs' },
    ],
  },
  {
    id: 'cuci-kering',
    title: 'Cuci Kering',
    startingPriceLabel: 'Harga mulai dari Rp 10.000/pcs',
    basePrice: 10000,
    unit: 'pcs',
    minOrder: 1,
    duration: 'Reguler 48 Jam · Express 12 Jam',
    iconClass: 'ri-t-shirt-line',
    shortDesc:
      'Perawatan khusus dry-clean & wet-clean untuk jas, kebaya, gaun, batik tulis, dan bahan sensitif.',
    highlights: [
      'Solvent ramah serat kain tanpa merusak warna',
      'Hanger & cover pelindung debu eksklusif',
      'Penghilangan noda spesifik (spotting treatment)',
      'Finishing steamer uap suhu terkontrol',
    ],
    subItems: [
      { name: 'Kemeja / Batik / Blouse Premium', price: 10000, unit: '/pcs' },
      { name: 'Jas / Blazer / Outer Formal', price: 28000, unit: '/pcs' },
      { name: 'Gaun Pesta / Kebaya Payet', price: 45000, unit: '/pcs' },
      { name: 'Jaket Kulit / Suede Treatment', price: 55000, unit: '/pcs' },
    ],
  },
  {
    id: 'sepatu-tas',
    title: 'Sepatu & Tas',
    startingPriceLabel: 'Harga mulai dari Rp 19.000/pcs',
    basePrice: 19000,
    unit: 'pcs',
    minOrder: 1,
    duration: 'Deep Clean 2–3 Hari · Fast Clean 24 Jam',
    iconClass: 'ri-footprint-line',
    shortDesc:
      'Deep cleaning sepatu kanvas, kulit, suede, hingga tas ransel dan handbag menggunakan sikat khusus.',
    highlights: [
      'Pembersihan menyeluruh upper, midsole, outsole & tali',
      'Cairan pembersih pH netral aman untuk suede & leather',
      'UV-C sanitizing & deodorizer anti bau apek',
      'Unyellowing midsole & recoloring opsional',
    ],
    subItems: [
      { name: 'Fast Clean Sneakers (Upper & Midsole)', price: 19000, unit: '/pasang' },
      { name: 'Deep Clean Full Treatment', price: 35000, unit: '/pasang' },
      { name: 'Suede / Leather Premium Care', price: 48000, unit: '/pasang' },
      { name: 'Deep Clean Tas Ransel / Tote Bag', price: 38000, unit: '/pcs' },
    ],
  },
  {
    id: 'setrika',
    title: 'Setrika',
    startingPriceLabel: 'Harga mulai dari Rp 6.000/kg',
    basePrice: 6000,
    unit: 'kg',
    minOrder: 3,
    duration: 'Reguler 24 Jam · Express 4 Jam',
    iconClass: 'ri-shirt-line',
    shortDesc:
      'Jasa setrika uap boiler bertekanan stabil agar pakaian licin sempurna, bebas kusut, dan wangi.',
    highlights: [
      'Setrika uap boiler aman untuk sablon & kain tipis',
      'Pilihan 4 aroma parfum laundry premium tahan lama',
      'Lipatan seragam atau gantung hanger sesuai permintaan',
      'Dikemas rapi dengan plastik klip higienis',
    ],
    subItems: [
      { name: 'Setrika Uap Reguler', price: 6000, unit: '/kg' },
      { name: 'Setrika Uap Express 4 Jam', price: 9000, unit: '/kg' },
      { name: 'Setrika Gantung Kemeja / Gamis', price: 5000, unit: '/pcs' },
      { name: 'Steamer Gorden & Linen Rumah', price: 12000, unit: '/m²' },
    ],
  },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: 'perekaman-pakaian',
    title: 'Perekaman Pakaian',
    description:
      'Sebelum proses pencucian, kami lakukan perekaman hingga Anda tidak takut tertukar atau hilang.',
    image: '/src/assets/images/why_camera_recording_1795709787053.jpg',
    imageAlt: 'Proses perekaman kamera saat sortir pakaian di QnC Laundry',
  },
  {
    id: 'higienis-premium',
    title: 'Higienis & Premium',
    description:
      'Dengan sistem 1 nota 1 mesin, kami menjamin pakaian Anda bersih & wangi menggunakan bahan detergen, sour hingga softener premium',
    image: '/src/assets/images/why_pour_detergent_1795709787640.jpg',
    imageAlt: 'Menuangkan detergen dan softener premium ke mesin cuci modern',
  },
  {
    id: 'ditangani-ahli',
    title: 'Ditangani Oleh Ahli',
    description:
      'Kami menjamin semua proses pencucian, setrika hingga packaging dilakukan secara rapi, dilayani secara profesional cepat tanggap',
    image: '/src/assets/images/why_expert_staff_1795709788740.jpg',
    imageAlt: 'Tim ahli QnC Laundry memegang pakaian bersih yang sudah terlipat rapi',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Wilson Wijaya',
    role: 'Mahasiswa',
    rating: 5,
    quote:
      '"Asli ini laundry tercepat yang pernah aku order. Bisa antar jemput gratis, benar2 membantu buat yg sibuk banget."',
    avatar: '/src/assets/images/avatar_wilson_wijaya_1795709788727.jpg',
    initials: 'WW',
    accentBg: 'bg-orange-500',
  },
  {
    id: 't2',
    name: 'Anna Marie',
    role: 'Ibu Rumah Tangga',
    rating: 5,
    quote:
      '"Selalu jadi langganan, gratis antar jemput, bersih, wangi, cepet lagi. Cocok banget buat ibu2 yg repot banget ngurus rumah & anak"',
    avatar: '/src/assets/images/avatar_anna_marie_1795709788758.jpg',
    initials: 'AM',
    accentBg: 'bg-emerald-600',
  },
  {
    id: 't3',
    name: 'Raka Pratama',
    role: 'Product Designer',
    rating: 5,
    quote:
      '"Fitur perekaman pakaian bikin tenang banget. Kemeja kerja dan sneakers kanvas balik dalam kondisi wangi dan super bersih."',
    initials: 'RP',
    accentBg: 'bg-sky-600',
  },
  {
    id: 't4',
    name: 'Nadia Kusuma',
    role: 'Dokter Residen',
    rating: 5,
    quote:
      '"Jadwal jaga rumah sakit padat banget, untung QnC bisa pesan online 24 jam dan kurirnya selalu tepat waktu jemput."',
    initials: 'NK',
    accentBg: 'bg-violet-600',
  },
  {
    id: 't5',
    name: 'Dimas Setiawan',
    role: 'Pemilik Kos Eksklusif',
    rating: 5,
    quote:
      '"Kami kerjasama partnership untuk 40 kamar kos. Hasil cucian sprei dan handuk selalu konsisten higienis, tidak pernah tertukar."',
    initials: 'DS',
    accentBg: 'bg-amber-600',
  },
  {
    id: 't6',
    name: 'Clarissa Tan',
    role: 'Event Organizer',
    rating: 5,
    quote:
      '"Sering butuh layanan express 6 jam buat jas dan dress tim event. Setrika uapnya rapi banget tanpa merusak payet."',
    initials: 'CT',
    accentBg: 'bg-rose-600',
  },
  {
    id: 't7',
    name: 'Fajar Nugroho',
    role: 'Software Engineer',
    rating: 5,
    quote:
      '"Sudah 2 tahun langganan paket kiloan mingguan. Sistem 1 nota 1 mesin benar-benar terasa bedanya, baju awet dan tidak melar."',
    initials: 'FN',
    accentBg: 'bg-teal-600',
  },
  {
    id: 't8',
    name: 'Maya Puspita',
    role: 'Pegawai Bank',
    rating: 5,
    quote:
      '"Blazer dan sepatu kerja selalu saya percayakan ke QnC Laundry. Wangi lembutnya tahan berhari-hari di lemari."',
    initials: 'MP',
    accentBg: 'bg-indigo-600',
  },
  {
    id: 't9',
    name: 'Hendra Wijaksono',
    role: 'Manajer Hotel Butik',
    rating: 5,
    quote:
      '"Pengiriman linen dan handuk hotel selalu terjadwal rapi. Tim QC mereka responsif dan komunikatif lewat WhatsApp."',
    initials: 'HW',
    accentBg: 'bg-cyan-600',
  },
  {
    id: 't10',
    name: 'Tania Salsabila',
    role: 'Content Creator',
    rating: 5,
    quote:
      '"Tas kanvas favoritku yang kena noda kopi bisa bersih lagi kayak baru. Harga transparan dan pelayanannya ramah."',
    initials: 'TS',
    accentBg: 'bg-fuchsia-600',
  },
];

export const OUTLET_LOCATIONS: OutletLocation[] = [
  {
    id: 'jkt-kemang',
    name: 'QnC Laundry Kemang Flagship',
    city: 'Jakarta',
    address: 'Jl. Kemang Raya No. 48, Jakarta Selatan',
    hours: '07:00 – 22:00 WIB (Order Online 24 Jam)',
    phone: '0811-8800-101',
    isOpen24h: true,
    services: ['kiloan', 'cuci-kering', 'sepatu-tas', 'setrika'],
  },
  {
    id: 'jkt-kelapagading',
    name: 'QnC Laundry Kelapa Gading',
    city: 'Jakarta',
    address: 'Jl. Boulevard Raya Blok QA3 No. 12, Jakarta Utara',
    hours: '07:00 – 21:30 WIB',
    phone: '0811-8800-102',
    services: ['kiloan', 'cuci-kering', 'sepatu-tas', 'setrika'],
  },
  {
    id: 'bdg-dago',
    name: 'QnC Laundry Dago Heritage',
    city: 'Bandung',
    address: 'Jl. Ir. H. Juanda No. 114, Coblong, Bandung',
    hours: '07:00 – 21:00 WIB',
    phone: '0811-8800-201',
    services: ['kiloan', 'cuci-kering', 'sepatu-tas', 'setrika'],
  },
  {
    id: 'sby-citraland',
    name: 'QnC Laundry Citraland',
    city: 'Surabaya',
    address: 'Ruko Taman Gapura Blok B-19, Surabaya Barat',
    hours: '07:00 – 21:00 WIB',
    phone: '0811-8800-301',
    services: ['kiloan', 'cuci-kering', 'setrika'],
  },
  {
    id: 'yk-jakal',
    name: 'QnC Laundry Jakal KM 6',
    city: 'Yogyakarta',
    address: 'Jl. Kaliurang KM 6,2 No. 27, Sleman, Yogyakarta',
    hours: '06:30 – 22:00 WIB (Order Online 24 Jam)',
    phone: '0811-8800-401',
    isOpen24h: true,
    services: ['kiloan', 'cuci-kering', 'sepatu-tas', 'setrika'],
  },
  {
    id: 'tng-bsd',
    name: 'QnC Laundry BSD City',
    city: 'Tangerang',
    address: 'Ruko Golden Boulevard Blok F2 No. 9, BSD City',
    hours: '07:00 – 21:00 WIB',
    phone: '0811-8800-501',
    services: ['kiloan', 'cuci-kering', 'sepatu-tas', 'setrika'],
  },
];

export const PARTNERSHIP_PROGRAMS: PartnershipProgram[] = [
  {
    id: 'kemitraan-express',
    category: 'kemitraan',
    title: 'Kemitraan Gerai Express',
    subtitle: 'Cocok untuk ruko strategis di area perumahan, kampus, atau perkantoran.',
    estimateLabel: 'Investasi mulai Rp 95 Juta · BEP ±12–16 Bulan',
    iconClass: 'ri-store-2-line',
    benefits: [
      '4 Set Mesin Washer & Dryer Komersial kapasitas industri',
      'Sistem POS kasir + integrasi perekaman CCTV Anti Tertukar',
      'Training SOP karyawan, teknisi & strategi pemasaran lokal',
      'Suplai detergen, sour & softener premium langsung dari pusat',
    ],
    topicValue: 'Kemitraan / Franchise',
  },
  {
    id: 'kemitraan-autopilot',
    category: 'kemitraan',
    title: 'Kemitraan Flagship Autopilot',
    subtitle: 'Pengelolaan penuh oleh tim manajemen QnC Laundry dengan laporan profit bulanan.',
    estimateLabel: 'Investasi mulai Rp 185 Juta · Manajemen Terpusat',
    iconClass: 'ri-shield-check-line',
    benefits: [
      'Survei lokasi kelayakan pasar & renovasi interior standar QnC',
      'Rekrutmen, penggajian & pengawasan operasional harian',
      'Dashboard laporan keuangan & omzet real-time setiap hari',
      'Dukungan armada kurir antar jemput gratis area radius 5 km',
    ],
    topicValue: 'Kemitraan / Franchise',
  },
  {
    id: 'partnership-b2b',
    category: 'partnership',
    title: 'Partnership Hotel, Villa & Kos',
    subtitle: 'Kerjasama cuci linen, sprei, handuk & seragam staf dengan jadwal pickup rutin.',
    estimateLabel: 'Harga Kontrak Khusus · SLA Tepat Waktu 99.4%',
    iconClass: 'ri-building-2-line',
    benefits: [
      'Penjemputan & pengantaran terjadwal sesuai okupansi kamar',
      'Proses sanitasi suhu tinggi & pemisahan nota per properti',
      'Invoice bulanan fleksibel dengan termin pembayaran korporat',
      'Garansi cuci ulang gratis jika hasil tidak sesuai standar QC',
    ],
    topicValue: 'Partnership B2B / Corporate',
  },
  {
    id: 'partnership-agen',
    category: 'partnership',
    title: 'Agen Drop-Point & Korporasi',
    subtitle: 'Jadikan properti atau kantor Anda sebagai titik drop-off laundry dengan komisi menarik.',
    estimateLabel: 'Tanpa Biaya Alat · Komisi 20% Per Transaksi',
    iconClass: 'ri-hand-coin-line',
    benefits: [
      'Tanpa perlu membeli mesin cuci atau menyewa teknisi',
      'Kurir pusat menjemput & mengantar cucian setiap hari',
      'Materi promosi, timbangan digital & tas laundry disediakan',
      'Cocok untuk resepsionis apartemen, minimarket & manajemen kos',
    ],
    topicValue: 'Partnership B2B / Corporate',
  },
];

export const PICKUP_TIME_SLOTS: string[] = [
  '08:00 - 10:00 WIB (Pagi)',
  '10:00 - 13:00 WIB (Siang)',
  '13:00 - 16:00 WIB (Sore)',
  '16:00 - 19:00 WIB (Malam)',
  '19:00 - 21:00 WIB (Ekstra Malam)',
];

export const CONTACT_TOPICS: string[] = [
  'Informasi Layanan & Harga',
  'Kemitraan / Franchise',
  'Partnership B2B / Corporate',
  'Jadwal Antar Jemput',
  'Saran & Masukan',
];
