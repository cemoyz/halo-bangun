export interface ServiceHighlight {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  slug: string;
  title: string;
  menuLabel: string;
  badge: string;
  shortDescription: string;
  heroImage: string;
  secondaryImage: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  highlights: ServiceHighlight[];
  processTitle: string;
  processSteps: ServiceStep[];
  deliverablesTitle: string;
  deliverablesDescription: string;
  deliverables: string[];
  faqs: ServiceFaq[];
  whatsappMessage: string;
}

export const SERVICE_MENU_ITEMS = [
  {
    slug: 'desain-arsitektur',
    label: 'Desain Arsitektur',
    href: '/layanan/desain-arsitektur',
  },
  {
    slug: 'konstruksi',
    label: 'Konstruksi',
    href: '/layanan/konstruksi',
  },
  {
    slug: 'renovasi',
    label: 'Renovasi',
    href: '/layanan/renovasi',
  },
  {
    slug: 'pengurusan-izin-pbg',
    label: 'Pengurusan Izin PBG',
    href: '/layanan/pengurusan-izin-pbg',
  },
] as const;

export const SERVICES_DETAIL_MAP: Record<string, ServiceDetailData> = {
  'desain-arsitektur': {
    slug: 'desain-arsitektur',
    title: 'Desain Arsitektur',
    menuLabel: 'Desain Arsitektur',
    badge: 'LAYANAN ARSITEKTUR',
    shortDescription:
      'Perencanaan denah fungsional, fasad estetis, visualisasi 3D render realistis, serta gambar kerja DED & struktur standar SNI.',
    heroImage: '/main-assets/img/service/service_details1_1.png',
    secondaryImage: '/main-assets/img/service/service_details1_2.png',
    overviewTitle: 'Perencanaan Desain Arsitektur Fungsional & Siap Bangun',
    overviewParagraphs: [
      'Halo Bangun menghadirkan layanan desain arsitektur menyeluruh untuk hunian pribadi, villa, kosan eksklusif, kafe, kantor, hingga fasilitas publik di wilayah D.I. Yogyakarta, Jawa Tengah, dan Jawa Barat.',
      'Setiap rancangan disusun dengan memadukan karakter estetika pemilik, efisiensi sirkulasi udara dan pencahayaan alami, ketahanan struktur sesuai standar SNI, serta kesesuaian anggaran konstruksi agar gambar desain benar-benar realistis saat dieksekusi di lapangan.',
    ],
    highlights: [
      {
        title: 'Konsep & Tata Ruang Optimal',
        description:
          'Analisis kontur lahan, orientasi matahari, dan kebutuhan ruang keluarga maupun komersial secara ergonomis.',
        icon: '/main-assets/img/icon/service-icon1-1.png',
      },
      {
        title: 'Visualisasi 3D Render Realistis',
        description:
          'Gambaran eksterior dan interior lengkap dengan material, tekstur, serta pencahayaan sebelum proyek dibangun.',
        icon: '/main-assets/img/icon/service-icon1-2.png',
      },
      {
        title: 'Gambar Kerja DED & MEP Lengkap',
        description:
          'Detail Engineering Design (arsitektur, struktur pembesian SNI, plumbing, dan kelistrikan) siap eksekusi.',
        icon: '/main-assets/img/icon/service-icon1-3.png',
      },
    ],
    processTitle: 'Alur Pengerjaan Desain Arsitektur',
    processSteps: [
      {
        number: '01',
        title: 'Konsultasi & Survei Lahan',
        description:
          'Pengukuran aktual dimensi lahan, cek kondisi sekitar, serta diskusi gaya arsitektur dan target anggaran.',
      },
      {
        number: '02',
        title: 'Pengembangan Denah & Konsep 3D',
        description:
          'Penyusunan layout denah 2D dan pemodelan fasad 3D dengan sesi revisi terarah hingga desain disepakati.',
      },
      {
        number: '03',
        title: 'Penyusunan Gambar Kerja (DED)',
        description:
          'Pembuatan detail gambar arsitektur, perhitungan struktur beton/baja standar SNI, dan jalur utilitas MEP.',
      },
      {
        number: '04',
        title: 'Asistensi RAB & Serah Terima Paket',
        description:
          'Penyusunan estimasi RAB siap bangun beserta penyerahan hardcopy & softcopy dokumen desain lengkap.',
      },
    ],
    deliverablesTitle: 'Dokumen yang Anda Terima',
    deliverablesDescription:
      'Seluruh paket desain arsitektur diserahkan dalam format cetak dan digital terstruktur agar mudah digunakan untuk pengajuan PBG maupun pelaksanaan konstruksi.',
    deliverables: [
      'Denah 2D, Tampak & Potongan Lengkap',
      'Render 3D Eksterior & Konsep Interior',
      'Gambar Struktur & Pembesian Standar SNI',
      'Gambar Mekanikal, Elektrikal & Plumbing (MEP)',
    ],
    faqs: [
      {
        question: 'Berapa lama waktu pengerjaan paket desain arsitektur?',
        answer:
          'Rata-rata pengerjaan memakan waktu 2 hingga 4 minggu tergantung luas bangunan, kompleksitas desain, serta kecepatan umpan balik saat tahap revisi denah dan 3D.',
      },
      {
        question: 'Apakah desain bisa disesuaikan dengan target anggaran bangun saya?',
        answer:
          'Ya. Sejak tahap konsep awal, tim arsitek kami berkoordinasi langsung dengan estimator agar pemilihan material, bentang struktur, dan elevasi bangunan tetap selaras dengan budget pembangunan Anda.',
      },
      {
        question: 'Apakah gambar desain Halo Bangun bisa dipakai untuk pengurusan PBG?',
        answer:
          'Bisa. Dokumen gambar teknis arsitektur, struktur, dan MEP kami disusun mengikuti kaidah teknis yang dibutuhkan dalam sistem SIMBG untuk pengurusan izin PBG.',
      },
    ],
    whatsappMessage:
      'Halo Bangun, saya ingin konsultasi mengenai layanan Desain Arsitektur.',
  },

  konstruksi: {
    slug: 'konstruksi',
    title: 'Konstruksi',
    menuLabel: 'Konstruksi',
    badge: 'LAYANAN KONSTRUKSI BARU',
    shortDescription:
      'Pembangunan rumah tinggal, villa, kosan, hingga bangunan komersial dari nol dengan RAB mengikat, Kurva S, Live CCTV, dan garansi tertulis.',
    heroImage: '/main-assets/img/project/project1_1.png',
    secondaryImage: '/main-assets/img/normal/about_1-1.png',
    overviewTitle: 'Konstruksi Bangunan Baru Standar SNI dengan Transparansi Penuh',
    overviewParagraphs: [
      'Layanan konstruksi Halo Bangun mencakup pembangunan fisik dari persiapan lahan, pondasi, struktur utama, dinding, atap, hingga finishing menyeluruh untuk rumah tinggal, villa, kosan eksklusif, maupun gedung komersial.',
      'Setiap proyek dilindungi kontrak kerja SPKPR resmi dengan Rencana Anggaran Biaya (RAB) yang mengikat tanpa biaya tersembunyi. Anda dapat memantau kemajuan proyek setiap saat melalui Portal Klien yang memuat grafik Kurva S mingguan, laporan harian mandor, riwayat termin, serta link Live CCTV lapangan.',
    ],
    highlights: [
      {
        title: 'RAB Mengikat & Kontrak SPKPR',
        description:
          'Spesifikasi material, volume pekerjaan, dan jadwal termin tertuang jelas dalam perjanjian hukum bermaterai.',
        icon: '/main-assets/img/icon/service-icon1-2.png',
      },
      {
        title: 'Monitoring Kurva S & Live CCTV',
        description:
          'Pantau progres rencana vs realisasi mingguan serta kondisi aktual lapangan langsung lewat Portal Klien.',
        icon: '/main-assets/img/icon/service-icon1-3.png',
      },
      {
        title: 'Garansi Pemeliharaan Tertulis',
        description:
          'Setiap serah terima kunci (BAST) disertai sertifikat garansi pemeliharaan dan struktur secara tertulis.',
        icon: '/main-assets/img/icon/service-icon1-4.png',
      },
    ],
    processTitle: 'Tahapan Pelaksanaan Konstruksi',
    processSteps: [
      {
        number: '01',
        title: 'Survei Lokasi & Finalisasi RAB',
        description:
          'Verifikasi kondisi tanah, akses material, gambar kerja DED, dan kesepakatan spesifikasi bahan bangunan.',
      },
      {
        number: '02',
        title: 'Kontrak SPKPR & Jadwal Kurva S',
        description:
          'Penandatanganan perjanjian kerja resmi, penetapan bobot pekerjaan mingguan, dan aktivasi akun Portal Klien.',
      },
      {
        number: '03',
        title: 'Eksekusi Lapangan Terawasi',
        description:
          'Pengerjaan oleh tim tukang berpengalaman dengan kontrol kualitas Project Manager dan laporan harian.',
      },
      {
        number: '04',
        title: 'Inspeksi Akhir, BAST & Garansi',
        description:
          'Pengecekan checklist mutu bersama pemilik proyek, penandatanganan BAST, dan aktivasi masa garansi.',
      },
    ],
    deliverablesTitle: 'Jaminan Mutu & Fasilitas Proyek',
    deliverablesDescription:
      'Kami memastikan pemilik proyek tidak perlu khawatir soal pembengkakan biaya maupun keterlambatan tanpa kejelasan di lapangan.',
    deliverables: [
      'Pekerjaan Struktur & Pembesian Standar SNI',
      'Akses Portal Klien (Kurva S, Dokumen & Termin)',
      'Laporan Harian Foto Progres & Cuaca Lapangan',
      'Sertifikat Garansi Pemeliharaan Resmi',
    ],
    faqs: [
      {
        question: 'Apakah biaya konstruksi bisa berubah di tengah jalan?',
        answer:
          'Tidak untuk item pekerjaan yang sudah disepakati di RAB awal. Perubahan biaya hanya terjadi jika pemilik proyek mengajukan penambahan/perubahan lingkup kerja melalui dokumen Addendum resmi yang disetujui bersama.',
      },
      {
        question: 'Bagaimana sistem pembayaran proyek konstruksi di Halo Bangun?',
        answer:
          'Pembayaran dilakukan secara bertahap (termin) berdasarkan persentase progres fisik nyata di lapangan yang terverifikasi pada Kurva S dan berita acara opname.',
      },
      {
        question: 'Apakah saya bisa memantau proyek jika berada di luar kota?',
        answer:
          'Sangat bisa. Seluruh klien mendapatkan akses Portal Klien untuk melihat foto laporan harian, grafik Kurva S, jadwal termin, dokumen legalitas, serta pantauan CCTV proyek.',
      },
    ],
    whatsappMessage:
      'Halo Bangun, saya ingin konsultasi mengenai layanan Konstruksi bangunan baru.',
  },

  renovasi: {
    slug: 'renovasi',
    title: 'Renovasi',
    menuLabel: 'Renovasi',
    badge: 'LAYANAN RENOVASI TERPADU',
    shortDescription:
      'Renovasi rumah tinggal, penambahan lantai, perbaikan struktur/atap, hingga peremajaan kafe dan ruang usaha secara rapi dan terukur.',
    heroImage: '/main-assets/img/project/project1_3.png',
    secondaryImage: '/main-assets/img/normal/process-thumb2-1.png',
    overviewTitle: 'Solusi Renovasi Presisi, Rapi & Minim Risiko Pembengkakan Biaya',
    overviewParagraphs: [
      'Pekerjaan renovasi memiliki tantangan khusus dibandingkan bangun baru, seperti kondisi struktur eksisting, jalur pipa lama, hingga manajemen kebersihan area sekitar. Tim Halo Bangun melakukan audit teknis menyeluruh sebelum menyusun RAB renovasi agar tidak ada pekerjaan tersembunyi yang luput dihitung.',
      'Baik untuk renovasi fasad modern, penambahan lantai 2, perbaikan kebocoran atap & dak, maupun transformasi interior kafe, ruko, dan asrama, seluruh pekerjaan dijalankan dengan jadwal terukur dan pengendalian addendum digital.',
    ],
    highlights: [
      {
        title: 'Audit Kondisi Bangunan Eksisting',
        description:
          'Pengecekan kondisi pondasi, kolom eksisting, instalasi air/listrik lama, dan titik rawan rembesan sebelum mulai.',
        icon: '/main-assets/img/icon/service-icon1-1.png',
      },
      {
        title: 'Manajemen Addendum Transparan',
        description:
          'Bila ditemukan penyesuaian teknis di lapangan, pengajuan addendum tercatat transparan lengkap dengan rincian biaya.',
        icon: '/main-assets/img/icon/service-icon1-2.png',
      },
      {
        title: 'Eksekusi Rapi & Tepat Jadwal',
        description:
          'Pengamanan area eksisting dan pembuangan puing teratur agar lingkungan sekitar tetap aman dan nyaman.',
        icon: '/main-assets/img/icon/service-icon1-5.png',
      },
    ],
    processTitle: 'Tahapan Layanan Renovasi',
    processSteps: [
      {
        number: '01',
        title: 'Inspeksi Teknis & Pengukuran Ulang',
        description:
          'Survei detail bagian bangunan yang akan direnovasi, cek kekuatan struktur lama, dan identifikasi kebutuhan.',
      },
      {
        number: '02',
        title: 'Desain Penyesuaian & RAB Renovasi',
        description:
          'Penyusunan gambar rencana renovasi serta rincian biaya bongkaran, perkuatan struktur, dan finishing baru.',
      },
      {
        number: '03',
        title: 'Bongkaran & Pengerjaan Bertahap',
        description:
          'Pembongkaran terkontrol, pengerjaan struktur/utilitas/finishing dengan laporan progres harian ke klien.',
      },
      {
        number: '04',
        title: 'Uji Fungsi & Serah Terima Bergaransi',
        description:
          'Pengecekan uji kebocoran, kelistrikan, aliran air, dan serah terima lengkap dengan garansi pemeliharaan.',
      },
    ],
    deliverablesTitle: 'Cakupan Pekerjaan Renovasi',
    deliverablesDescription:
      'Kami menangani renovasi parsial hingga renovasi total untuk bangunan residensial maupun komersial.',
    deliverables: [
      'Renovasi Fasad & Tata Ulang Interior',
      'Penambahan Lantai & Perkuatan Struktur',
      'Perbaikan Atap, Plafon & Waterproofing Dak',
      'Peremajaan Instalasi Listrik, Air & Sanitasi',
    ],
    faqs: [
      {
        question: 'Apakah Halo Bangun melayani renovasi parsial seperti atap atau fasad saja?',
        answer:
          'Ya, kami melayani renovasi terarah seperti peremajaan fasad, ganti rangka atap baja ringan, renovasi kamar mandi/dapur, penambahan lantai, hingga renovasi total bangunan.',
      },
      {
        question: 'Bagaimana jika rumah masih ditempati saat proses renovasi?',
        answer:
          'Kami akan mengatur zonasi kerja, sekat pengaman debu, jadwal pekerjaan berisik, dan manajemen akses tukang agar aktivitas penghuni tetap aman dan seminimal mungkin terganggu.',
      },
      {
        question: 'Apakah hasil renovasi juga mendapat garansi?',
        answer:
          'Ya, seluruh pekerjaan renovasi yang dikerjakan tim Halo Bangun dilengkapi garansi pemeliharaan tertulis sesuai lingkup pekerjaan yang disepakati dalam kontrak.',
      },
    ],
    whatsappMessage:
      'Halo Bangun, saya ingin konsultasi mengenai layanan Renovasi bangunan.',
  },

  'pengurusan-izin-pbg': {
    slug: 'pengurusan-izin-pbg',
    title: 'Pengurusan Izin PBG',
    menuLabel: 'Pengurusan Izin PBG',
    badge: 'LEGALITAS & PERIZINAN BANGUNAN',
    shortDescription:
      'Asistensi lengkap pengurusan Persetujuan Bangunan Gedung (PBG) resmi melalui SIMBG untuk hunian dan bangunan usaha di area D.I. Yogyakarta.',
    heroImage: '/main-assets/img/service/service_details1_2.png',
    secondaryImage: '/main-assets/img/service/service_details1_1.png',
    overviewTitle: 'Asistensi Resmi Pengurusan Izin PBG (Pengganti IMB) via SIMBG',
    overviewParagraphs: [
      'Sesuai regulasi terbaru, Persetujuan Bangunan Gedung (PBG) merupakan syarat wajib pengganti IMB sebelum mendirikan atau mengubah bangunan. Proses pengajuan di sistem SIMBG menuntut kelengkapan dokumen administrasi dan gambar teknis yang presisi sesuai ketentuan tata ruang daerah.',
      'Halo Bangun menyediakan layanan pendampingan pengurusan PBG khususnya untuk wilayah D.I. Yogyakarta (Kota Yogyakarta, Kabupaten Sleman, Bantul, Kulon Progo, dan Gunungkidul). Kami membantu mulai dari pengecekan KDB/KLB/GSB, penyiapan gambar arsitektur-struktur-MEP berstandar, hingga pemantauan verifikasi sampai SK PBG terbit.',
    ],
    highlights: [
      {
        title: 'Kesesuaian Tata Ruang (KKPR/KRK)',
        description:
          'Pengecekan zonasi lahan, Koefisien Dasar Bangunan (KDB), KLB, dan Garis Sempadan Bangunan (GSB) sebelum gambar diajukan.',
        icon: '/main-assets/img/icon/service-icon1-4.png',
      },
      {
        title: 'Kelengkapan Gambar Teknis SIMBG',
        description:
          'Penyiapan dokumen gambar arsitektur, perhitungan struktur, dan utilitas MEP sesuai standar dinas teknis terkait.',
        icon: '/main-assets/img/icon/service-icon1-1.png',
      },
      {
        title: 'Pendampingan Konsultasi TPA/TPT',
        description:
          'Asistensi perbaikan catatan teknis apabila ada masukan dari Tim Penilai Teknis / Tim Profesi Ahli hingga disetujui.',
        icon: '/main-assets/img/icon/service-icon1-3.png',
      },
    ],
    processTitle: 'Alur Pengurusan Izin PBG',
    processSteps: [
      {
        number: '01',
        title: 'Verifikasi Berkas & Tata Ruang',
        description:
          'Pemeriksaan sertifikat tanah, KTP/NPWP, KKPR/KRK, serta kesesuaian rencana bangunan dengan peraturan daerah.',
      },
      {
        number: '02',
        title: 'Penyiapan Dokumen & Gambar Teknis',
        description:
          'Penyusunan gambar arsitektur, gambar struktur, instalasi MEP, dan perhitungan teknis sesuai format unggah SIMBG.',
      },
      {
        number: '03',
        title: 'Registrasi & Tindak Lanjut SIMBG',
        description:
          'Pengunggahan berkas ke portal SIMBG, pemantauan verifikasi berkas, dan tindak lanjut revisi catatan TPT/TPA.',
      },
      {
        number: '04',
        title: 'SKRD & Penerbitan SK PBG Resmi',
        description:
          'Pendampingan hingga terbit Surat Ketetapan Retribusi Daerah (SKRD) dan terbitnya dokumen resmi SK PBG.',
      },
    ],
    deliverablesTitle: 'Kelengkapan Layanan Asistensi PBG',
    deliverablesDescription:
      'Memudahkan pemilik bangunan agar tidak terkendala revisi teknis berulang saat mengajukan perizinan di SIMBG.',
    deliverables: [
      'Cek Kesesuaian Zonasi, KDB, KLB & Sempadan',
      'Paket Gambar Teknis Arsitektur, Struktur & MEP',
      'Perhitungan Teknis Bangunan Sesuai Ketentuan',
      'Monitoring Pengajuan SIMBG Hingga SK PBG Terbit',
    ],
    faqs: [
      {
        question: 'Apa perbedaan PBG dan IMB?',
        answer:
          'PBG (Persetujuan Bangunan Gedung) adalah perizinan resmi yang menggantikan IMB berdasarkan UU Cipta Kerja dan PP No. 16 Tahun 2021. Fokus utamanya adalah memastikan rencana teknis bangunan memenuhi standar keselamatan, kesehatan, kenyamanan, dan kemudahan.',
      },
      {
        question: 'Dokumen apa saja yang perlu disiapkan pemilik tanah?',
        answer:
          'Umumnya meliputi fotokopi/scan KTP pemohon, sertifikat tanah (SHM/SHGB), bukti bayar PBB terakhir, serta dokumen KRK/KKPR atau gambar rencana bangunan jika sudah tersedia.',
      },
      {
        question: 'Wilayah mana saja yang dilayani untuk pengurusan PBG?',
        answer:
          'Saat ini layanan asistensi pengurusan izin PBG kami difokuskan untuk area D.I. Yogyakarta (Sleman, Bantul, Kota Yogyakarta, Kulon Progo, Gunungkidul) dan dapat dikombinasikan dengan paket desain atau konstruksi Halo Bangun.',
      },
    ],
    whatsappMessage:
      'Halo Bangun, saya ingin konsultasi mengenai layanan Pengurusan Izin PBG.',
  },
};

export function getServiceBySlug(slug: string): ServiceDetailData | null {
  return SERVICES_DETAIL_MAP[slug] || null;
}

export function getAllServices(): ServiceDetailData[] {
  return SERVICE_MENU_ITEMS.map((item) => SERVICES_DETAIL_MAP[item.slug]);
}
