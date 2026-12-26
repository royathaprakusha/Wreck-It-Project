/**
 * Konfigurasi terpusat situs & placeholder identitas bisnis.
 * Jangan mengarang data baru. Nilai yang diawali `[` dan diakhiri `]`
 * adalah placeholder yang wajib dikonfirmasi perusahaan sebelum rilis produksi.
 */
export const siteConfig = {
  name: "Wreck It Project",
  legalName: "Wreck It Project",
  tagline: "Presisi elektrikal untuk keandalan jangka panjang.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://wreckitproject.my.id").replace(/\/+$/, ""),
  title: "Jasa Instalasi & Panel Listrik Semarang | Wreck It Project",
  description:
    "Kontraktor mekanikal elektrikal dan jasa instalasi listrik di Kendal, Semarang, serta Jawa Tengah. Panel ATS & LVMDP sejak 2020.",
  locale: "id_ID",
  phone: "+62 888-0390-5669",
  phoneRaw: "+6288803905669",
  whatsappNumber: "6288803905669",
  whatsappUrl: "https://wa.me/6288803905669",
  contacts: [
    {
      name: "Habisaputra",
      phone: "+62 888-0390-5669",
      phoneRaw: "+6288803905669",
      whatsappNumber: "6288803905669",
    },
    {
      name: "Digdo",
      phone: "+62 896-4632-6817",
      phoneRaw: "+6289646326817",
      whatsappNumber: "6289646326817",
    },
    {
      name: "Tyo",
      phone: "+62 859-5082-1708",
      phoneRaw: "+6285950821708",
      whatsappNumber: "6285950821708",
    },
    {
      name: "Ibnu",
      phone: "+62 895-3933-50699",
      phoneRaw: "+62895393350699",
      whatsappNumber: "62895393350699",
    },
    {
      name: "Ibnu 2",
      phone: "+62 895-6338-19395",
      phoneRaw: "+62895633819395",
      whatsappNumber: "62895633819395",
    },
    {
      name: "Ariprtm",
      phone: "+62 821-3630-6742",
      phoneRaw: "+6282136306742",
      whatsappNumber: "6282136306742",
    },
  ],
  email: "wreckitproject77@gmail.com",
  foundingDate: "2020-07-04",
  openingHours: "Mo-Su 08:00-22:00",
  openingHoursDisplay: "Buka setiap hari, 08.00-22.00 WIB",
  address: {
    streetAddress: "Klesem RT 02/09, Desa Boja, Kec. Boja",
    addressLocality: "Kabupaten Kendal",
    addressRegion: "Jawa Tengah",
    postalCode: "51381",
    addressCountry: "ID",
  },
  geo: {
    latitude: -7.099223,
    longitude: 110.285359,
  },
  areaServed: ["Kendal", "Semarang", "Jawa Tengah", "Indonesia"],
  // TO CONFIRM: sediakan gambar Open Graph khusus 1200x630 (WebP/JPEG)
  ogImage: "/hero/hero-baru.jpeg",
  logo: "/wreck-it-logo.png",
  mapsUrl: "https://maps.app.goo.gl/kVwAB1hWUeaADFpv8",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-7.099223,110.285359&hl=id&z=16&output=embed",
  workflowSteps: [
    {
      step: "01",
      title: "Konsultasi Awal",
      description:
        "Sampaikan kendala, kebutuhan instalasi, atau jenis panel melalui WhatsApp maupun telepon.",
    },
    {
      step: "02",
      title: "Survei & Estimasi",
      description:
        "Tim memeriksa kondisi jaringan dan kebutuhan beban di lokasi, lalu menyusun penawaran kerja.",
    },
    {
      step: "03",
      title: "Pengerjaan",
      description:
        "Instalasi, tambah daya, perbaikan, atau perakitan panel dilakukan sesuai ruang lingkup yang disepakati.",
    },
    {
      step: "04",
      title: "Serah Terima & Garansi",
      description:
        "Pengujian fungsi dilakukan sebelum serah terima, disertai dukungan purna jual dan garansi resmi perusahaan.",
    },
  ],
  faqs: [
    {
      id: "area-layanan",
      question: "Di mana saja area layanan Wreck It Project?",
      answer:
        "Kantor kami berada di Boja, Kabupaten Kendal. Kami melayani pekerjaan di Kendal, Semarang, Jawa Tengah, serta kerja sama proyek perusahaan dan instansi di Indonesia.",
    },
    {
      id: "cara-konsultasi",
      question: "Bagaimana cara berkonsultasi atau menjadwalkan survei lokasi?",
      answer:
        "Anda dapat menghubungi kami langsung melalui tombol WhatsApp atau telepon di halaman ini, lalu sebutkan lokasi serta kebutuhan listrik Anda. Jadwal survei akan dikonfirmasi oleh tim kami.",
    },
    {
      id: "jenis-proyek",
      question: "Apakah melayani rumah tangga sekaligus gedung dan pabrik?",
      answer:
        "Ya. Kami menangani instalasi dan perbaikan untuk rumah tangga, perkantoran, pabrik, sistem transmisi, distribusi, hingga fasilitas swasta.",
    },
    {
      id: "layanan-me",
      question: "Layanan mekanikal dan elektrikal apa saja yang ditangani?",
      answer:
        "Sebagai kontraktor mekanikal elektrikal, kami melayani pemasangan instalasi listrik baru, pengurusan pasang baru dan tambah daya listrik, perbaikan instalasi listrik dan korsleting, serta inspeksi dan perawatan instalasi listrik pabrik maupun gedung.",
    },
    {
      id: "produk-panel",
      question: "Panel listrik apa saja yang tersedia di Wreck It Project?",
      answer:
        "Katalog produk kami mencakup Panel ATS, Panel Pompa (1 phase dan 3 phase), Panel Kapasitor Bank 6 Step, Panel Kapasitor Bank 12 Step, Panel LVMDP & SDP, sistem Smart Home, serta Penangkal Petir Elektro Statis.",
    },
    {
      id: "tambah-daya",
      question: "Apakah membantu pengurusan pasang baru dan tambah daya listrik?",
      answer:
        "Ya. Kami mendampingi mulai dari konsultasi kebutuhan kapasitas daya, pengajuan administrasi pasang baru atau tambah daya, hingga evaluasi dan penyesuaian panel distribusi serta pengaman arus di lokasi.",
    },
    {
      id: "inspeksi-berkala",
      question: "Kapan instalasi listrik rumah atau pabrik perlu diinspeksi ulang?",
      answer:
        "Sebaiknya segera lakukan pemeriksaan bila MCB sering trip, lampu berkedip saat beban besar menyala, tercium bau hangat di sekitar panel atau stop kontak, atau setelah ada penambahan beban baru tanpa penyesuaian jaringan.",
    },
    {
      id: "jam-operasional",
      question: "Kapan jam operasional layanan Wreck It Project?",
      answer:
        "Wreck It Project beroperasi setiap hari pukul 08.00 sampai 22.00 WIB. Anda dapat menghubungi telepon/WhatsApp +62 888-0390-5669 atau email wreckitproject77@gmail.com.",
    },
  ],
  // TO CONFIRM: isi dengan kutipan testimoni resmi dari klien ([TESTIMONI_LIST]).
  testimonials: [] as Array<{ quote: string; author: string; role?: string }>,
};

export type SiteConfig = typeof siteConfig;
