import prisma from '@/lib/prisma';

export interface LandingHeroData {
  enabled?: boolean;
  title: string;
  subtitle: string;
  backgroundImage: string;
  bannerImage1?: string;
  bannerImage2?: string;
  bannerImage3?: string;
  slide2Enabled?: boolean;
  slide2Title?: string;
  slide2Subtitle?: string;
  slide2ButtonText?: string;
  slide2ButtonLink?: string;
  slide3Enabled?: boolean;
  slide3Title?: string;
  slide3Subtitle?: string;
  slide3ButtonText?: string;
  slide3ButtonLink?: string;
  badgeText: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  statsNumber: string;
  statsLabel: string;
  showHighlight?: boolean;
  slides?: Array<{
    title: string;
    subtitle: string;
    image: string;
  }>;
}

export interface LandingAboutData {
  badge: string;
  title: string;
  description: string;
  features: string[];
  experienceYears: number;
  experienceLabel: string;
  mainImage: string;
  phoneConsult: string;
}

export interface LandingServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image?: string;
  link: string;
}

export interface LandingServicesData {
  badge: string;
  title: string;
  subtitle: string;
  items: LandingServiceItem[];
}

export interface LandingWhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface LandingWhyChooseData {
  badge: string;
  title: string;
  subtitle: string;
  items: LandingWhyChooseItem[];
}

export interface LandingProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface LandingProcessData {
  enabled?: boolean;
  badge: string;
  title: string;
  subtitle: string;
  startLabel?: string;
  endLabel?: string;
  steps: LandingProcessStep[];
}

export interface LandingCtaData {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  phoneText: string;
  phoneNumber: string;
}

export interface LandingCounterItem {
  number: number;
  suffix: string;
  label: string;
}

export interface LandingCountersData {
  items: LandingCounterItem[];
}

export interface LandingTestimonialItem {
  name: string;
  role: string;
  project: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface LandingTestimonialsData {
  badge: string;
  title: string;
  subtitle: string;
  items: LandingTestimonialItem[];
}

export interface LandingSocialItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  enabled: boolean;
}

export interface LandingSocialsData {
  showInHeader: boolean;
  showInFooter: boolean;
  items: LandingSocialItem[];
}

export interface LandingFooterData {
  enabled?: boolean;
  companyName: string;
  tagline: string;
  addressYogyakarta: string;
  addressJawaBarat: string;
  operationalHours: string;
  phone: string;
  whatsapp: string;
  email: string;
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
    tiktok?: string;
    twitter?: string;
    threads?: string;
    pinterest?: string;
    telegram?: string;
    whatsapp?: string;
    website?: string;
  };
  copyright: string;
}

export interface LandingSettingsData {
  imgbb_api_key?: string;
  maintenance_mode?: boolean;
}

// Default Data Fallbacks
export const DEFAULT_LANDING_DATA: Record<string, any> = {
  hero: {
    enabled: true,
    title: 'Bangun Hunian & Gedung Masa Depan Bersama Halo Bangun',
    subtitle: 'Jasa arsitektur, konstruksi baru, dan renovasi terpercaya di D.I. Yogyakarta, Jateng & Jabar dengan transparansi Kurva S dan live CCTV.',
    backgroundImage: '/main-assets/img/hero/hero_bg_1_1.png',
    bannerImage1: '/main-assets/img/hero/hero_thumb_1_1.png',
    bannerImage2: '/main-assets/img/hero/hero_thumb_1_2.png',
    bannerImage3: '/main-assets/img/hero/hero_thumb_1_3.png',
    slide2Enabled: true,
    slide2Title: 'Konstruksi Standar SNI dengan Garansi Tertulis',
    slide2Subtitle: 'Rencana Anggaran Biaya (RAB) mengikat tanpa biaya tersembunyi, dilindungi perjanjian SPKPR resmi bermaterai.',
    slide2ButtonText: 'Portofolio Proyek',
    slide2ButtonLink: '/portfolio',
    slide3Enabled: true,
    slide3Title: 'Transparansi Penuh Proyek di Ruang Klien',
    slide3Subtitle: 'Akses mandiri dokumen proyek, pemantauan CCTV harian, jadwal termin pembayaran, dan persetujuan Addendum secara digital.',
    slide3ButtonText: 'Masuk Portal Klien',
    slide3ButtonLink: '/login',
    badgeText: 'KONTRAKTOR & ARSITEK BERPENGALAMAN',
    primaryButtonText: 'Konsultasi Proyek via WA',
    primaryButtonLink: 'https://wa.me/6282135450404',
    secondaryButtonText: 'Portal Klien',
    secondaryButtonLink: '/login',
    statsNumber: '150+',
    statsLabel: 'Proyek Selesai Tepat Waktu',
    showHighlight: true,
    slides: [
      {
        title: 'Bangun Hunian & Gedung Masa Depan Bersama Halo Bangun',
        subtitle: 'Jasa arsitektur, konstruksi baru, dan renovasi terpercaya di D.I. Yogyakarta, Jateng & Jabar dengan transparansi Kurva S dan live CCTV.',
        image: '/main-assets/img/hero/hero_bg_1_1.png',
      },
      {
        title: 'Transparansi Penuh Pengawasan Proyek Lapangan',
        subtitle: 'Pantau perkembangan progres mingguan dengan Kurva S riil, foto harian, dan monitoring CCTV secara real-time langsung di gawai Anda.',
        image: '/main-assets/img/hero/hero_bg_1_2.png',
      },
    ],
  },
  about: {
    enabled: true,
    badge: 'TENTANG HALO BANGUN',
    title: 'Mitra Terpercaya Solusi Rancang Bangun & Renovasi Berkualitas',
    description: 'Halo Bangun adalah perusahaan jasa arsitektur, konstruksi bangunan baru, dan renovasi profesional yang beroperasi di wilayah D.I. Yogyakarta, Jawa Tengah, dan Jawa Barat. Kami mengutamakan transparansi anggaran, ketepatan jadwal, serta standar mutu bahan bangunan bergaransi.',
    features: [
      'Perjanjian Kontrak Kerja & Garansi Konstruksi Tertulis',
      'RAB Mengikat Tanpa Biaya Tersembunyi di Lapangan',
      'Laporan Progres Berkala Mingguan (Kurva S Rencana vs Riil)',
      'Akses Live CCTV Proyek 24 Jam untuk Klien',
      'Tim Arsitek & Tenaga Ahli Lapangan Berpengalaman',
    ],
    experienceYears: 12,
    experienceLabel: 'Tahun Pengalaman Rancang Bangun',
    mainImage: '/main-assets/img/normal/about_1-1.png',
    phoneConsult: '0821-3545-0404',
  },
  services: {
    enabled: true,
    badge: 'LAYANAN UTAMA KAMI',
    title: 'Solusi Lengkap Kebutuhan Proyek Konstruksi Anda',
    subtitle: 'Kami menyediakan 4 pilar layanan utama untuk mewujudkan impian hunian maupun fasilitas bisnis yang kokoh, fungsional, dan estetis.',
    items: [
      {
        id: 'arsitektur',
        title: 'Jasa Desain Arsitektur',
        subtitle: 'Konsep Desain & 3D Eksklusif',
        description: 'Perencanaan desain arsitektur mendalam, gambar kerja detail, 3D visual render realistis, hingga animasi konsep tata ruang sesuai gaya hidup dan budget Anda.',
        icon: 'ri-pencil-ruler-2-line',
        image: '/main-assets/img/icon/service-icon1-1.png',
        link: '/layanan/desain-arsitektur',
      },
      {
        id: 'pembangunan',
        title: 'Jasa Renovasi & Pembangunan',
        subtitle: 'Konstruksi Baru & Renovasi Total',
        description: 'Pengerjaan pembangunan rumah baru, villa joglo, gedung kantor, serta renovasi bertahap dengan pengawasan mandor profesional dan standar mutu bergaransi.',
        icon: 'ri-building-line',
        image: '/main-assets/img/icon/service-icon1-2.png',
        link: '/layanan/konstruksi',
      },
      {
        id: 'rab',
        title: 'Jasa Perhitungan RAB',
        subtitle: 'Transparan & Efisien Biaya',
        description: 'Perhitungan Rencana Anggaran Biaya (RAB) terperinci dan transparan, spesifikasi material jelas tanpa biaya tak terduga yang membebani pemilik proyek.',
        icon: 'ri-calculator-line',
        image: '/main-assets/img/icon/service-icon1-3.png',
        link: '/layanan/renovasi',
      },
      {
        id: 'pbg',
        title: 'Jasa Pengurusan PBG',
        subtitle: 'Khusus Wilayah D.I. Yogyakarta',
        description: 'Layanan asistensi pengurusan Persetujuan Bangunan Gedung (PBG) resmi untuk kelancaran administrasi dan legalitas properti di area D.I. Yogyakarta.',
        icon: 'ri-file-shield-line',
        image: '/main-assets/img/icon/service-icon1-4.png',
        link: '/layanan/pengurusan-izin-pbg',
      },
    ],
  },
  whyChoose: {
    enabled: true,
    badge: 'MENGAPA HALO BANGUN?',
    title: 'Standar Unggul Menjamin Ketenangan Pikiran Anda',
    subtitle: 'Kami mengubah pengalaman membangun rumah menjadi proses yang tenang, transparan, dan terukur secara sistematis.',
    items: [
      {
        id: 'tenaga-ahli',
        title: 'Tenaga Kerja Berpengalaman',
        description: 'Didukung oleh tim mandor, tukang terlatih, dan insinyur pengawas yang berdedikasi tinggi serta berpengalaman lebih dari satu dekade.',
        icon: 'ri-team-line',
      },
      {
        id: 'garansi-tertulis',
        title: 'Perjanjian & Garansi Tertulis',
        description: 'Perlindungan garansi pemeliharaan tertulis resmi setelah BAST ditandatangani untuk menjamin kenyamanan Anda jangka panjang.',
        icon: 'ri-shield-check-line',
      },
      {
        id: 'rab-mengikat',
        title: 'RAB Mengikat Tanpa Jebakan',
        description: 'Rincian biaya mengikat sejak awal tanpa manipulasi atau penambahan biaya tersembunyi yang memberatkan di tengah pengerjaan.',
        icon: 'ri-money-dollar-circle-line',
      },
      {
        id: 'pantauan-cctv',
        title: 'Laporan Progres & Live CCTV',
        description: 'Laporan harian terintegrasi, Kurva S mingguan transparan, serta link live streaming CCTV proyek di genggaman smartphone Anda.',
        icon: 'ri-live-line',
      },
      {
        id: 'ruang-klien',
        title: 'Dashboard Khusus Klien',
        description: 'Setiap klien mendapatkan portal digital pribadi untuk mengunduh dokumen SPKPR, desain, melacak termin, dan menyetujui addendum.',
        icon: 'ri-user-settings-line',
      },
    ],
  },
  process: {
    enabled: true,
    badge: 'ALUR PEMESANAN',
    title: 'Tahap Pemesanan & Alur Kerja Halo Bangun',
    subtitle: 'Alur terstruktur dari konsultasi awal, survey, desain, pembahasan RAB, kontrak kerja hingga masa pemeliharaan.',
    startLabel: 'Tahap Pemesanan',
    endLabel: 'Masa Pemeliharaan / Retensi',
    steps: [
      {
        step: 'Tahap 1',
        title: 'Konsultasi',
        description: 'Diskusi kebutuhan ruang, konsep bangunan, gaya arsitektur, dan estimasi awal anggaran.',
        icon: 'infographic-chat',
      },
      {
        step: 'Tahap 2',
        title: 'Survey',
        description: 'Peninjauan dan pengukuran langsung kondisi lahan serta akses di lokasi proyek.',
        icon: 'infographic-eye',
      },
      {
        step: 'Tahap 3',
        title: 'Perencanaan (Desain Arsitektur)',
        description: 'Penyusunan denah 2D, visualisasi 3D render, serta gambar kerja arsitektur & struktur.',
        icon: 'infographic-puzzle',
      },
      {
        step: 'Tahap 4',
        title: 'Pembahasan RAB',
        description: 'Penyusunan dan pembahasan detail Rencana Anggaran Biaya & spesifikasi material.',
        icon: 'infographic-discuss',
      },
      {
        step: 'Tahap 5',
        title: 'Kontrak Kerja',
        description: 'Penandatanganan perjanjian SPKPR resmi lengkap dengan jadwal termin & Kurva S.',
        icon: 'infographic-contract',
      },
      {
        step: 'Tahap 6',
        title: 'Pelaksanaan Pembangunan',
        description: 'Pengerjaan fisik oleh tenaga ahli dengan pengawasan ketat, laporan harian, dan live CCTV.',
        icon: 'infographic-build',
      },
      {
        step: 'Tahap 7',
        title: 'Serah Terima Bangunan',
        description: 'Inspeksi akhir, penandatanganan BAST serah terima bangunan, dan garansi pemeliharaan.',
        icon: 'infographic-handover',
      },
    ],
  },
  cta: {
    enabled: true,
    title: 'Siap Mewujudkan Rumah Impian atau Renovasi Proyek Anda?',
    subtitle: 'Konsultasikan rencana Anda bersama tim arsitek dan estimator ahli Halo Bangun hari ini tanpa biaya awal.',
    buttonText: 'Konsultasi Gratis via WhatsApp',
    buttonLink: 'https://wa.me/6282135450404',
    phoneText: 'Hotline Cepat:',
    phoneNumber: '0821-3545-0404',
  },
  counters: {
    enabled: true,
    items: [
      { number: 150, suffix: '+', label: 'Proyek Selesai' },
      { number: 98, suffix: '%', label: 'Kepuasan Klien' },
      { number: 35, suffix: '+', label: 'Tenaga Ahli Konstruksi' },
      { number: 12, suffix: ' Th', label: 'Pengalaman Industri' },
    ],
  },
  testimonials: {
    enabled: true,
    badge: 'TESTIMONI KLIEN',
    title: 'Apa Kata Klien yang Telah Mempercayakan Proyeknya',
    subtitle: 'Kepercayaan dan kepuasan klien adalah prioritas utama mutu pengerjaan kami.',
    items: [
      {
        name: 'Ibu Theresia Wulandari',
        role: 'Pemilik Rumah Tinggal',
        project: 'Pembangunan Rumah Tinggal 2 Lantai, Yogyakarta',
        comment: 'Sangat terbantu dengan Portal Klien Halo Bangun. Setiap minggu Kurva S diperbarui dan bisa pantau CCTV lapangan dari kantor tanpa harus sering ke lokasi proyek.',
        rating: 5,
        avatar: '/main-assets/img/testimonial/testi_1_1.png',
      },
      {
        name: 'Mas Reza Fahlevi',
        role: 'Owner Café',
        project: 'Renovasi Arsitektur & Interior Café, Sleman',
        comment: 'RAB sangat transparan dan addendum tercatat rapi secara digital. Pengerjaan renovasi interior selesai tepat waktu sebelum soft-opening café kami.',
        rating: 5,
        avatar: '/main-assets/img/testimonial/testi_1_2.png',
      },
      {
        name: 'Bapak Hendra Kusuma',
        role: 'Keluarga Ndalem Sukoharjo',
        project: 'Pembangunan Ndalem Joglo Tradisional',
        comment: 'Struktur kayu dan atap joglo dikerjakan sangat presisi. Serah terima kunci lancar dan sertifikat garansi resmi langsung diterbitkan.',
        rating: 5,
        avatar: '/main-assets/img/testimonial/testi_1_3.png',
      },
    ],
  },
  footer: {
    enabled: true,
    companyName: 'Halo Bangun',
    tagline: 'Jasa Arsitektur, Konstruksi Baru & Renovasi Terpercaya. Membangun dengan Transparansi, Integritas, dan Komitmen Mutu.',
    addressYogyakarta: 'Jl. Palagan Tentara Pelajar Km. 9, Sleman, D.I. Yogyakarta',
    addressJawaBarat: 'Jl. Raya Pajajaran No. 88, Bogor, Jawa Barat',
    operationalHours: 'Senin – Sabtu: 08.00 – 21.00 WIB (Minggu Libur / Janji Temu)',
    phone: '0821-3545-0404',
    whatsapp: 'https://wa.me/6282135450404',
    email: 'kontak@halobangun.id',
    socials: {
      instagram: 'https://instagram.com/halobangun',
      facebook: 'https://facebook.com/halobangun',
      youtube: 'https://youtube.com/@halobangun',
      linkedin: 'https://linkedin.com/company/halobangun',
      tiktok: '',
      twitter: '',
      threads: '',
      pinterest: '',
      telegram: '',
      whatsapp: '',
      website: '',
    },
    copyright: '© 2026 Halo Bangun. Seluruh Hak Cipta Dilindungi.',
  },
  socials: {
    showInHeader: true,
    showInFooter: true,
    items: [
      { id: 'soc-instagram', platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/halobangun', enabled: true },
      { id: 'soc-facebook', platform: 'facebook', label: 'Facebook', url: 'https://facebook.com/halobangun', enabled: true },
      { id: 'soc-youtube', platform: 'youtube', label: 'YouTube', url: 'https://youtube.com/@halobangun', enabled: true },
      { id: 'soc-tiktok', platform: 'tiktok', label: 'TikTok', url: '', enabled: true },
      { id: 'soc-linkedin', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/halobangun', enabled: true },
      { id: 'soc-twitter', platform: 'twitter', label: 'X (Twitter)', url: '', enabled: true },
      { id: 'soc-threads', platform: 'threads', label: 'Threads', url: '', enabled: true },
      { id: 'soc-pinterest', platform: 'pinterest', label: 'Pinterest', url: '', enabled: true },
      { id: 'soc-telegram', platform: 'telegram', label: 'Telegram', url: '', enabled: true },
      { id: 'soc-whatsapp', platform: 'whatsapp', label: 'WhatsApp', url: '', enabled: true },
      { id: 'soc-website', platform: 'website', label: 'Website / Lainnya', url: '', enabled: true },
    ],
  },
  settings: {
    imgbb_api_key: '',
    maintenance_mode: false,
  },
};

/**
 * Get dynamic section content from DB with automatic fallback to DEFAULT_LANDING_DATA
 */
export async function getLandingSectionContent<T = any>(section: string): Promise<T> {
  const defaultVal = DEFAULT_LANDING_DATA[section] || {};
  try {
    const record = await prisma.landingPageContent.findUnique({
      where: { section },
    });
    if (record && record.data) {
      // Merge with default so missing keys don't break UI
      if (typeof defaultVal === 'object' && !Array.isArray(defaultVal)) {
        return { ...defaultVal, ...(record.data as any) };
      }
      return record.data as any;
    }
  } catch (error) {
    console.error(`Error loading section ${section}:`, error);
  }
  return defaultVal as T;
}

/**
 * Get all sections merged with defaults
 */
export async function getAllLandingContent(): Promise<Record<string, any>> {
  const result: Record<string, any> = { ...DEFAULT_LANDING_DATA };
  try {
    const records = await prisma.landingPageContent.findMany();
    const hasSocialsRecord = records.some((r) => r.section === 'socials');
    for (const r of records) {
      if (result[r.section] && typeof result[r.section] === 'object' && !Array.isArray(result[r.section])) {
        result[r.section] = { ...result[r.section], ...(r.data as any) };
      } else {
        result[r.section] = r.data;
      }
    }
    if (!hasSocialsRecord && result.footer?.socials) {
      const legacy = result.footer.socials;
      const legacyItems = [
        { id: 'soc-instagram', platform: 'instagram', label: 'Instagram', url: legacy.instagram || '', enabled: true },
        { id: 'soc-facebook', platform: 'facebook', label: 'Facebook', url: legacy.facebook || '', enabled: true },
        { id: 'soc-youtube', platform: 'youtube', label: 'YouTube', url: legacy.youtube || '', enabled: true },
        { id: 'soc-tiktok', platform: 'tiktok', label: 'TikTok', url: legacy.tiktok || '', enabled: true },
        { id: 'soc-linkedin', platform: 'linkedin', label: 'LinkedIn', url: legacy.linkedin || '', enabled: true },
        { id: 'soc-twitter', platform: 'twitter', label: 'X (Twitter)', url: legacy.twitter || '', enabled: true },
        { id: 'soc-threads', platform: 'threads', label: 'Threads', url: legacy.threads || '', enabled: true },
        { id: 'soc-pinterest', platform: 'pinterest', label: 'Pinterest', url: legacy.pinterest || '', enabled: true },
        { id: 'soc-telegram', platform: 'telegram', label: 'Telegram', url: legacy.telegram || '', enabled: true },
        { id: 'soc-whatsapp', platform: 'whatsapp', label: 'WhatsApp', url: legacy.whatsapp || '', enabled: true },
        { id: 'soc-website', platform: 'website', label: 'Website / Lainnya', url: legacy.website || '', enabled: true },
      ];
      result.socials = {
        showInHeader: true,
        showInFooter: true,
        items: legacyItems,
      };
    }
  } catch (error) {
    console.error('Error loading all landing contents:', error);
  }
  return result;
}

/**
 * Save section data to DB
 */
export async function saveLandingSectionContent(section: string, data: any) {
  return await prisma.landingPageContent.upsert({
    where: { section },
    update: { data },
    create: { section, data },
  });
}

