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
  title: "Wreck It Project — Jasa Instalasi, Perbaikan & Panel Listrik Semarang",
  description:
    "Jasa instalasi listrik baru, tambah daya, perbaikan korsleting, inspeksi panel ATS/LVMDP, smart home, dan penangkal petir di Semarang dan Jawa Tengah sejak 2020.",
  locale: "id_ID",
  phone: "+62 888-0390-5669",
  phoneRaw: "+6288803905669",
  whatsappNumber: "6288803905669",
  whatsappUrl: "https://wa.me/6288803905669",
  email: "wreckitproject77@gmail.com",
  foundingDate: "2020-07-04",
  // TO CONFIRM: isi dengan format Schema.org, mis. "Mo-Sa 08:00-17:00"
  openingHours: "[JAM_OPERASIONAL]",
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
  ogImage: "/hero/hero.jpg",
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
  ],
  // TO CONFIRM: isi dengan kutipan testimoni resmi dari klien ([TESTIMONI_LIST]).
  testimonials: [] as Array<{ quote: string; author: string; role?: string }>,
};

export type SiteConfig = typeof siteConfig;
