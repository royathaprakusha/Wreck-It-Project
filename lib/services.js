const servicesData = [
  {
    id: "instalasi-listrik-baru",
    iconName: "ClipboardPlus",
    title: "Pemasangan Instalasi Listrik Baru",
    description:
      "Jasa instalasi listrik Semarang dan Kendal untuk bangunan rumah tangga, perkantoran, maupun area industri dengan perencanaan beban yang presisi.",
    specs: "Panel & Distribusi · Rumah & Industri · Standar SNI",
    seoTitle: "Jasa Instalasi Listrik Baru Semarang | Wreck It Project",
    seoDescription:
      "Jasa instalasi listrik baru di Kendal, Semarang, dan Jawa Tengah untuk rumah, kantor, dan pabrik. Perencanaan beban dan panel oleh Wreck It Project.",
    lead: "Wreck It Project melayani jasa instalasi listrik baru untuk rumah tangga, perkantoran, pabrik, serta sistem transmisi dan distribusi di Kendal, Semarang, Jawa Tengah, hingga kerja sama proyek di Indonesia.",
    scope: [
      "Perencanaan jalur instalasi dan perhitungan pembagian beban listrik",
      "Pemasangan kabel, titik lampu, stop kontak, dan sistem pengaman",
      "Integrasi dan perakitan panel distribusi (LVMDP, SDP, maupun panel kontrol)",
      "Pengecekan fungsi rangkaian sebelum serah terima pekerjaan",
    ],
    segments: [
      "Rumah tangga dan hunian baru",
      "Kantor, ruko, dan fasilitas komersial",
      "Pabrik, gudang, dan area industri",
      "Sistem lingkungan, transmisi, dan distribusi",
    ],
    relatedProductIds: ["panel-lvmdp-sdp", "smart-home", "penangkal-petir"],
    documentation: [
      {
        src: "/dokumentasi/pemasangan-rangka-trafo-tiang-listrik.jpeg",
        alt: "Tim teknisi memasang rangka dudukan trafo pada tiang listrik distribusi dengan crane",
        caption: "Pemasangan rangka dudukan trafo pada tiang distribusi outdoor menggunakan crane dan alat pelindung diri.",
        portrait: true,
      },
      {
        src: "/product/panel-mdp-sdp-1.jpg",
        alt: "Panel distribusi tegangan rendah LVMDP dan SDP",
        caption: "Dokumentasi panel distribusi tegangan rendah (LVMDP/SDP) untuk pembagian beban.",
        portrait: false,
      },
    ],
  },
  {
    id: "pasang-baru-tambah-daya",
    iconName: "Lightbulb",
    title: "Pengurusan Pasang Baru & Tambah Daya Listrik",
    description:
      "Pendampingan menyeluruh mulai dari pengajuan administrasi hingga penyesuaian panel untuk kebutuhan pasang listrik baru Kendal maupun tambah daya listrik Semarang.",
    specs: "Kapasitas Daya · LVMDP & SDP · Transmisi",
    seoTitle: "Pasang Baru & Tambah Daya Listrik | Wreck It Project",
    seoDescription:
      "Layanan pasang listrik baru Kendal dan tambah daya listrik Semarang. Pendampingan administrasi hingga penyesuaian panel untuk rumah dan industri.",
    lead: "Saat kebutuhan beban listrik bertambah, jaringan dan panel pengaman perlu disesuaikan. Wreck It Project mendampingi proses pasang listrik baru di Kendal serta tambah daya listrik di Semarang dan Jawa Tengah.",
    scope: [
      "Konsultasi kebutuhan kapasitas daya sesuai peralatan yang digunakan",
      "Pendampingan pengajuan administrasi pasang baru atau tambah daya",
      "Evaluasi dan penyesuaian panel distribusi serta pengaman arus",
      "Pengujian beban setelah kapasitas daya disesuaikan",
    ],
    segments: [
      "Hunian yang menambah beban AC, pompa, atau peralatan rumah",
      "Usaha, restoran, klinik, dan perkantoran yang berkembang",
      "Pabrik dan fasilitas industri dengan kebutuhan daya 3 phase",
    ],
    relatedProductIds: ["panel-lvmdp-sdp", "panel-kapasitor-bank-6-step", "panel-kapasitor-bank-12-step"],
    documentation: [
      {
        src: "/product/panel-mdp-sdp-2.jpg",
        alt: "Dokumentasi penyesuaian panel distribusi tegangan rendah",
        caption: "Penataan pengaman dan jalur distribusi pada panel tegangan rendah saat penyesuaian beban.",
        portrait: false,
      },
      {
        src: "/product/panel-ats-baru.jpg",
        alt: "Panel ATS otomatis untuk integrasi sumber daya utama dan cadangan",
        caption: "Integrasi panel ATS untuk kebutuhan suplai daya utama dan genset.",
        portrait: false,
      },
    ],
  },
  {
    id: "perbaikan-instalasi-listrik",
    iconName: "Settings",
    title: "Perbaikan Instalasi Listrik",
    description:
      "Jasa perbaikan listrik Semarang dan Kendal, termasuk penelusuran gangguan arus, perbaikan korsleting listrik Semarang, serta ketidakseimbangan fasa untuk memulihkan keandalan operasional.",
    specs: "Troubleshooting · Proteksi Arus · Respons Cepat",
    seoTitle: "Jasa Perbaikan Listrik Semarang & Kendal | Wreck It Project",
    seoDescription:
      "Jasa perbaikan listrik di Semarang dan Kendal untuk gangguan arus, korsleting, dan ketidakseimbangan fasa pada rumah, kantor, maupun pabrik.",
    lead: "Gangguan arus dan korsleting dapat menghambat aktivitas rumah maupun operasional usaha. Tim Wreck It Project melayani jasa perbaikan listrik di Kendal, Boja, Semarang, dan Jawa Tengah.",
    scope: [
      "Penelusuran titik gangguan arus, kebocoran, dan korsleting listrik",
      "Pemeriksaan MCB, pengaman arus, dan sambungan kabel di panel",
      "Penyeimbangan fasa pada jaringan listrik 3 phase",
      "Perbaikan komponen instalasi mekanikal dan elektrikal terkait",
    ],
    segments: [
      "Rumah tangga yang sering mengalami trip atau korsleting",
      "Gedung perkantoran, sekolah, dan fasilitas layanan publik",
      "Pabrik, gudang, dan ruang panel industri",
    ],
    relatedProductIds: ["panel-ats", "panel-pompa", "panel-lvmdp-sdp"],
    documentation: [
      {
        src: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
        alt: "Teknisi listrik mengukur tegangan pada terminal breaker panel listrik dengan clamp meter",
        caption: "Penelusuran dan pengukuran tegangan pada terminal breaker panel menggunakan clamp meter digital.",
        portrait: true,
      },
    ],
  },
  {
    id: "inspeksi-perawatan-listrik",
    iconName: "Wrench",
    title: "Inspeksi & Perawatan Instalasi Listrik",
    description:
      "Layanan perawatan instalasi listrik pabrik, perkantoran, audit berkala panel ATS dan pompa, serta pengecekan sistem grounding penangkal petir.",
    specs: "Preventive Audit · Panel ATS · Grounding System",
    seoTitle: "Perawatan Instalasi Listrik Pabrik | Wreck It Project",
    seoDescription:
      "Layanan inspeksi dan perawatan instalasi listrik pabrik, kantor, panel ATS, panel pompa, dan grounding di Kendal, Semarang, serta Jawa Tengah.",
    lead: "Pemeriksaan berkala membantu mencegah kerusakan dini pada panel dan jaringan listrik. Sebagai kontraktor mekanikal elektrikal, Wreck It Project melayani inspeksi serta perawatan instalasi listrik pabrik, gedung, dan fasilitas swasta.",
    scope: [
      "Inspeksi visual dan pengecekan koneksi pada panel LVMDP, SDP, ATS, dan pompa",
      "Evaluasi sistem kapasitor bank untuk menjaga kestabilan beban",
      "Pemeriksaan sistem grounding dan penangkal petir elektrostatis",
      "Rekomendasi perbaikan apabila ditemukan potensi gangguan pada instalasi",
    ],
    segments: [
      "Pabrik dan kawasan industri di Jawa Tengah dan Indonesia",
      "Gedung perkantoran, lembaga keuangan, dan fasilitas kesehatan",
      "Rumah pompa, gudang logistik, dan fasilitas lingkungan",
    ],
    relatedProductIds: ["panel-ats", "panel-pompa", "penangkal-petir"],
    documentation: [
      {
        src: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
        alt: "Teknisi melakukan pengukuran tegangan pada panel listrik dengan clamp meter digital",
        caption: "Pengecekan tegangan pada breaker dan kabel panel listrik saat inspeksi berkala.",
        portrait: true,
      },
      {
        src: "/dokumentasi/monitoring-panel-kontrol-purifikasi-oli-trafo.jpeg",
        alt: "Teknisi memantau indikator suhu dan inverter pada panel kontrol mesin purifikasi oli trafo",
        caption: "Monitoring indikator suhu dan kontrol pada mesin purifikasi oli trafo.",
        portrait: true,
      },
      {
        src: "/dokumentasi/pengoperasian-panel-mesin-purifikasi-oli-trafo.jpeg",
        alt: "Dua teknisi memeriksa panel kontrol mesin purifikasi oli trafo mobile",
        caption: "Pemeriksaan operasional unit mesin purifikasi oli trafo mobile di lapangan.",
        portrait: true,
      },
    ],
  },
];

export default servicesData;
