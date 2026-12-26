const projectData = [
  {
    id: 'panel-ats',
    image: '/product/panel2.jpg',
    gallery: ['/product/panel2.jpg', '/product/panel-ats-baru.jpg'],
    category: 'panel',
    name: 'Panel ATS',
    seoTitle: 'Panel ATS Semarang & Genset | Wreck It Project',
    seoDescription:
      'Panel ATS Semarang untuk perpindahan otomatis listrik utama ke genset. Melayani pemasangan panel ATS genset di area Kendal dan Semarang.',
    description:
      'Panel ATS adalah rangkaian listrik yang berfungsi sebagai saklar otomatis. Panel ATS bekerja dengan cara mengendalikan dua sumber aliran listrik. Saat terjadi pemadaman mendadak, maka panel akan mentransfer dari sumber listrik lain seperti genset. Saat pemadaman listrik selesai, panel akan otomatis berpindah. Inilah mengapa Panel ATS disebut sebagai Automatic Transfer Switch. Wreck It Project melayani kebutuhan panel ATS Semarang dan pemasangan panel ATS genset untuk area Kendal serta Jawa Tengah.',
    technicalHighlights: [
      { label: 'Sistem Kerja', value: 'Saklar transfer otomatis (Automatic Transfer Switch)' },
      { label: 'Sumber Daya', value: 'Mengendalikan 2 sumber listrik (PLN & genset)' },
      { label: 'Penyesuaian', value: 'Disesuaikan kapasitas beban dan jaringan lokasi' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Mendeteksi hilangnya pasokan listrik dari sumber utama secara otomatis',
      'Mengalihkan suplai beban ke sumber cadangan seperti genset saat listrik padam',
      'Mengembalikan aliran listrik ke sumber utama ketika pasokan kembali stabil',
      'Membantu menjaga kelangsungan operasional tanpa pemindahan saklar manual',
    ],
    applications: [
      'Gedung perkantoran dan fasilitas komersial',
      'Klinik dan fasilitas kesehatan',
      'Pabrik, gudang, dan rumah pompa',
      'Rumah tangga dengan genset cadangan',
    ],
    relatedServiceIds: [
      'instalasi-listrik-baru',
      'perbaikan-instalasi-listrik',
      'inspeksi-perawatan-listrik',
    ],
    relatedArticleIds: [
      'cara-kerja-panel-ats-pln-genset',
      'panduan-panel-ats-semarang',
      'tanda-instalasi-listrik-perlu-inspeksi',
    ],
    productFaqs: [
      {
        id: 'ats-beda-manual',
        question: 'Apa fungsi utama Panel ATS dibanding saklar pemindah manual?',
        answer:
          'Panel ATS memindahkan beban listrik secara otomatis antara sumber utama dan genset saat terjadi pemadaman maupun saat listrik menyala kembali, sehingga tidak perlu memindah saklar secara manual.',
      },
      {
        id: 'ats-area',
        question: 'Apakah Wreck It Project melayani pemasangan Panel ATS di luar Semarang?',
        answer:
          'Ya. Berbasis di Boja, Kabupaten Kendal, kami melayani pengadaan dan pemasangan panel ATS di Kendal, Semarang, Jawa Tengah, serta kerja sama proyek di Indonesia.',
      },
    ],
  },
  {
    id: 'panel-pompa',
    image: '/product/panel-pompa.jpeg',
    category: 'panel',
    name: 'Panel Pompa',
    seoTitle: 'Panel Pompa Semarang & Kontrol Air | Wreck It Project',
    seoDescription:
      'Panel pompa Semarang untuk mengontrol motor pompa air 1 phase dan 3 phase. Melayani panel kontrol pompa air rumah, gedung, dan industri.',
    description:
      'Panel pompa berfungsi untuk mengontrol motor listrik yang berada di pompa, baik itu di jaringan 1 phase yang biasa ditemukan di pompa air perumahan ataupun untuk jaringan 3 phase yang banyak digunakan untuk kebutuhan yang lebih besar seperti di gedung perkantoran, apartement, rumah sakit, industri, mall, perusahaan kilang minyak, rumah pompa, dll. Kami melayani kebutuhan panel pompa Semarang serta perakitan panel kontrol pompa air untuk area Kendal dan Jawa Tengah.',
    technicalHighlights: [
      { label: 'Jenis Jaringan', value: '1 phase & 3 phase' },
      { label: 'Fungsi Utama', value: 'Kontrol dan pengaman motor pompa listrik' },
      { label: 'Skala Pemakaian', value: 'Perumahan, gedung komersial hingga industri' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Mengatur kerja motor listrik pada sistem pompa air secara terkontrol',
      'Mendukung kebutuhan jaringan 1 phase untuk rumah maupun 3 phase untuk beban besar',
      'Membantu menjaga keamanan motor pompa dari gangguan arus dan beban',
      'Memudahkan pengoperasian dan pemantauan di ruang pompa',
    ],
    applications: [
      'Sistem pompa air perumahan',
      'Gedung perkantoran, apartemen, dan mall',
      'Rumah sakit dan fasilitas layanan publik',
      'Industri, kilang, dan rumah pompa',
    ],
    relatedServiceIds: [
      'instalasi-listrik-baru',
      'perbaikan-instalasi-listrik',
      'inspeksi-perawatan-listrik',
    ],
    relatedProductIds: ['panel-ats', 'panel-lvmdp-sdp', 'panel-kapasitor-bank-6-step'],
    relatedArticleIds: [
      'jasa-instalasi-listrik-semarang',
      'jasa-perbaikan-listrik-semarang',
      'panduan-panel-ats-semarang',
    ],
    productFaqs: [
      {
        id: 'pompa-phase',
        question: 'Apakah Panel Pompa tersedia untuk jaringan 1 phase dan 3 phase?',
        answer:
          'Ya. Panel kontrol pompa dapat disesuaikan untuk motor pompa 1 phase pada kebutuhan perumahan maupun 3 phase untuk gedung, rumah pompa, dan fasilitas industri.',
      },
      {
        id: 'pompa-perawatan',
        question: 'Apakah tersedia layanan inspeksi dan perbaikan Panel Pompa?',
        answer:
          'Ya. Tim kami melayani penelusuran gangguan serta perawatan berkala panel pompa di area Kendal, Semarang, dan Jawa Tengah.',
      },
    ],
  },
  {
    id: 'panel-kapasitor-bank-6-step',
    image: '/product/kapasitor-bank-6-step-dalam.jpg',
    gallery: [
      '/product/kapasitor-bank-6-step-dalam.jpg',
      '/product/kapasitor-bank-6-step-luar.jpg',
    ],
    category: 'panel',
    name: 'Panel Kapasitor Bank 6 Step',
    seoTitle: 'Panel Kapasitor Bank 6 Step | Wreck It Project',
    seoDescription:
      'Panel kapasitor bank 6 step untuk membantu memperbaiki faktor daya (cos phi) beban induktif secara bertahap di Kendal dan Semarang.',
    description:
      'Panel kapasitor bank 6 step dirancang untuk membantu memperbaiki faktor daya (cos phi) pada instalasi listrik beban induktif melalui pengaturan kapasitor bertahap sebanyak 6 step secara otomatis.',
    technicalHighlights: [
      { label: 'Jumlah Tahap', value: '6 step otomatis' },
      { label: 'Tujuan Utama', value: 'Perbaikan faktor daya (cos phi)' },
      { label: 'Jenis Beban', value: 'Instalasi listrik beban induktif' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Membantu memperbaiki nilai faktor daya (cos phi) pada instalasi listrik',
      'Mengaktifkan dan menonaktifkan kapasitor dalam 6 tahap secara otomatis',
      'Menyesuaikan kompensasi daya reaktif pada beban induktif skala menengah',
      'Mendukung kestabilan distribusi daya di panel utama bangunan',
    ],
    applications: [
      'Gedung perkantoran dan fasilitas komersial',
      'Bengkel, gudang, dan usaha dengan beban motor listrik',
      'Pabrik dengan pola beban yang relatif stabil',
    ],
    relatedServiceIds: [
      'pasang-baru-tambah-daya',
      'inspeksi-perawatan-listrik',
    ],
    relatedArticleIds: [
      'kapan-butuh-kapasitor-bank-6-vs-12-step',
      'perbedaan-panel-lvmdp-dan-sdp',
    ],
    productFaqs: [
      {
        id: 'kapasitor-6-fungsi',
        question: 'Apa kegunaan Panel Kapasitor Bank 6 Step?',
        answer:
          'Panel ini membantu memperbaiki faktor daya (cos phi) pada jaringan listrik yang memiliki beban induktif melalui pengaturan kapasitor secara otomatis dalam 6 tahap.',
      },
      {
        id: 'kapasitor-6-vs-12',
        question: 'Kapan sebaiknya memilih 6 step dibanding 12 step?',
        answer:
          'Model 6 step umumnya cocok untuk fasilitas dengan variasi beban yang relatif sederhana dan stabil. Jika variasi beban besar dan sering berubah, model 12 step dapat dipertimbangkan setelah pemeriksaan beban di lokasi.',
      },
    ],
  },
  {
    id: 'panel-kapasitor-bank-12-step',
    image: '/product/kapasitor-bank-12-step-dalam.jpg',
    gallery: [
      '/product/kapasitor-bank-12-step-dalam.jpg',
      '/product/kapasitor-bank-12-step-luar.jpg',
    ],
    category: 'panel',
    name: 'Panel Kapasitor Bank 12 Step',
    seoTitle: 'Panel Kapasitor Bank 12 Step | Wreck It Project',
    seoDescription:
      'Panel kapasitor bank 12 step untuk menjaga stabilitas faktor daya (cos phi) pada fasilitas dengan beban listrik besar di Kendal dan Semarang.',
    description:
      'Panel kapasitor bank 12 step digunakan pada fasilitas dengan variasi beban listrik lebih besar untuk menjaga stabilitas faktor daya (cos phi) secara bertahap dan terkontrol.',
    technicalHighlights: [
      { label: 'Jumlah Tahap', value: '12 step otomatis bertahap' },
      { label: 'Tujuan Utama', value: 'Stabilitas faktor daya (cos phi) beban besar' },
      { label: 'Jenis Beban', value: 'Variasi beban induktif yang tinggi & dinamis' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Menjaga kestabilan faktor daya (cos phi) pada beban listrik yang lebih besar',
      'Membagi pengaturan kapasitor ke dalam 12 tahap agar penyesuaian lebih halus',
      'Merespons perubahan beban induktif secara terkontrol dan bertahap',
      'Mendukung keandalan sistem distribusi tegangan rendah di area industri',
    ],
    applications: [
      'Pabrik dan kawasan industri dengan banyak mesin produksi',
      'Gedung perkantoran besar dan fasilitas komersial',
      'Instalasi rumah pompa dan utilitas dengan beban berubah-ubah',
    ],
    relatedServiceIds: [
      'pasang-baru-tambah-daya',
      'inspeksi-perawatan-listrik',
    ],
    relatedArticleIds: [
      'kapan-butuh-kapasitor-bank-6-vs-12-step',
      'perbedaan-panel-lvmdp-dan-sdp',
    ],
    productFaqs: [
      {
        id: 'kapasitor-12-keunggulan',
        question: 'Apa keunggulan jumlah 12 step pada panel kapasitor bank?',
        answer:
          'Pembagian menjadi 12 tahap membuat koreksi faktor daya berlangsung lebih halus dan terkontrol saat beban listrik di fasilitas besar naik-turun.',
      },
      {
        id: 'kapasitor-12-survei',
        question: 'Bagaimana menentukan kapasitas kapasitor bank yang sesuai?',
        answer:
          'Kapasitas dan jumlah step ditentukan dari pemeriksaan beban terpasang dan kondisi panel distribusi utama di lokasi. Hubungi tim kami untuk menjadwalkan konsultasi.',
      },
    ],
  },
  {
    id: 'smart-home',
    image: '/product/smart.jpg',
    category: 'smart home',
    name: 'Smart Home',
    seoTitle: 'Instalasi Smart Home Semarang | Wreck It Project',
    seoDescription:
      'Layanan instalasi smart home Semarang dan Kendal untuk menghubungkan lampu serta perangkat listrik rumah ke sistem kontrol terpusat.',
    description:
      'Smart Home atau rumah pintar adalah rumah di mana berbagai peralatan listrik dan elektronik dihubungkan ke sistem kontrol komputer pusat, sehingga mereka dapat dinyalakan dan dimatikan pada waktu-waktu tertentu (misalnya, pemanas dapat diatur untuk dihidupkan secara otomatis pada pukul 6:00 pagi hari) atau jika peristiwa tertentu terjadi (lampu dapat diatur untuk menyala hanya ketika sensor fotolistrik mendeteksi bahwa itu gelap). Wreck It Project melayani instalasi smart home Semarang dan Kendal.',
    technicalHighlights: [
      { label: 'Sistem Kontrol', value: 'Kontrol pusat terintegrasi' },
      { label: 'Automasi', value: 'Penjadwalan waktu & pemicu sensor' },
      { label: 'Perangkat', value: 'Pencahayaan dan peralatan listrik rumah' },
      { label: 'Area Layanan', value: 'Kendal, Semarang & Jawa Tengah' },
    ],
    functionPoints: [
      'Menghubungkan peralatan listrik dan elektronik ke satu sistem kontrol terpusat',
      'Mengatur jadwal nyala/mati perangkat secara otomatis pada waktu tertentu',
      'Mengaktifkan pencahayaan otomatis berdasarkan deteksi sensor kondisi gelap',
      'Meningkatkan kenyamanan dan kemudahan kendali kelistrikan hunian',
    ],
    applications: [
      'Rumah tinggal baru maupun renovasi',
      'Hunian modern dengan kebutuhan otomasi pencahayaan',
      'Ruang kantor kecil yang membutuhkan penjadwalan perangkat',
    ],
    relatedServiceIds: ['instalasi-listrik-baru', 'perbaikan-instalasi-listrik'],
    relatedProductIds: ['panel-ats', 'panel-lvmdp-sdp', 'penangkal-petir'],
    relatedArticleIds: [
      'jasa-instalasi-listrik-semarang',
      'jasa-perbaikan-listrik-semarang',
      'tanda-instalasi-listrik-perlu-inspeksi',
    ],
    productFaqs: [
      {
        id: 'smart-home-contoh',
        question: 'Apa contoh penggunaan sistem Smart Home di rumah?',
        answer:
          'Contohnya adalah menjadwalkan pemanas agar menyala otomatis pada jam tertentu di pagi hari, atau mengatur lampu agar menyala hanya ketika sensor fotolistrik mendeteksi kondisi gelap.',
      },
      {
        id: 'smart-home-area',
        question: 'Apakah melayani instalasi Smart Home di Semarang dan Kendal?',
        answer:
          'Ya. Wreck It Project melayani perencanaan dan instalasi smart home untuk wilayah Boja, Kendal, Semarang, dan sekitarnya.',
      },
    ],
  },
  {
    id: 'penangkal-petir',
    image: '/product/penangkal.jpeg',
    category: 'penangkal petir',
    name: 'Penangkal Petir Elektro Statis',
    seoTitle: 'Penangkal Petir Elektrostatis Semarang | Wreck It Project',
    seoDescription:
      'Penangkal petir elektrostatis Semarang dan layanan pasang penangkal petir Kendal untuk proteksi petir bangunan rumah, kantor, dan pabrik.',
    description:
      'Penangkal petir dengan sistem elektrostatik merupakan penangkal petir yang ramah terhadap lingkungan, karena tidak ada radiasi yang ditimbulkannya, yaitu dengan memanfaatkan energi static yang ditimbulkan akibat pergerakan awan yang bermuatan listrik, sehingga tidak berbahaya bagi kesehatan manusia. Kami melayani pengadaan penangkal petir elektrostatis Semarang dan pasang penangkal petir Kendal.',
    technicalHighlights: [
      { label: 'Prinsip Kerja', value: 'Sistem elektrostatik non-radiasi' },
      { label: 'Keamanan', value: 'Ramah lingkungan dan aman bagi kesehatan manusia' },
      { label: 'Dukungan Terkait', value: 'Integrasi sistem grounding bangunan' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Memanfaatkan energi statis dari pergerakan awan bermuatan listrik',
      'Bekerja tanpa menimbulkan radiasi yang berbahaya bagi kesehatan',
      'Melindungi struktur bangunan dan peralatan listrik dari risiko sambaran petir',
      'Dapat diperiksa secara berkala bersama sistem pembumian (grounding)',
    ],
    applications: [
      'Bangunan rumah tangga dan hunian bertingkat',
      'Gedung perkantoran dan fasilitas komersial',
      'Pabrik, gudang, dan area industri',
      'Fasilitas lingkungan dan utilitas luar ruang',
    ],
    relatedServiceIds: ['inspeksi-perawatan-listrik', 'instalasi-listrik-baru'],
    relatedArticleIds: ['tanda-instalasi-listrik-perlu-inspeksi'],
    productFaqs: [
      {
        id: 'petir-aman',
        question: 'Apakah penangkal petir elektrostatis aman bagi lingkungan?',
        answer:
          'Ya. Sistem elektrostatik tidak menimbulkan radiasi karena memanfaatkan energi statis dari pergerakan awan bermuatan listrik.',
      },
      {
        id: 'petir-inspeksi',
        question: 'Apakah Wreck It Project juga mengecek sistem grounding penangkal petir?',
        answer:
          'Ya. Pengecekan sistem grounding penangkal petir termasuk dalam layanan inspeksi dan perawatan instalasi listrik kami.',
      },
    ],
  },
  {
    id: 'panel-lvmdp-sdp',
    image: '/product/panel.jpeg',
    gallery: [
      '/product/panel.jpeg',
      '/product/panel-mdp-sdp-1.jpg',
      '/product/panel-mdp-sdp-2.jpg',
    ],
    category: 'panel',
    name: 'Panel LVMDP & SDP',
    seoTitle: 'Panel LVMDP SDP Semarang | Wreck It Project',
    seoDescription:
      'Panel LVMDP SDP Semarang untuk pembagian utama saluran distribusi tegangan rendah, pembatas daya, dan pengaman beban di Kendal dan Semarang.',
    description:
      'Panel LVMDP merupakan peralatan listrik yang terdiri dari beberapa komponen listrik, yang berfungsi sebagai pembagi utama saluran distribusi tegangan rendah ke setiap saluran beban, sebagai pembatas daya utama, dan pengaman pada rangkaian utama sistem distribusi tegangan rendah. Wreck It Project melayani kebutuhan panel LVMDP SDP Semarang serta wilayah Kendal dan Jawa Tengah.',
    technicalHighlights: [
      { label: 'Level Distribusi', value: 'Distribusi utama (LVMDP) & sub-distribusi (SDP)' },
      { label: 'Fungsi Utama', value: 'Pembagi daya, pembatas daya & pengaman rangkaian' },
      { label: 'Sistem Tegangan', value: 'Distribusi tegangan rendah' },
      { label: 'Area Layanan', value: 'Kendal, Semarang, Jawa Tengah & Indonesia' },
    ],
    functionPoints: [
      'Membagi saluran distribusi tegangan rendah ke setiap jalur beban atau sub-panel',
      'Berfungsi sebagai pembatas daya utama pada sistem kelistrikan bangunan',
      'Melindungi rangkaian utama dari gangguan arus melalui komponen pengaman',
      'Memudahkan pemisahan zona beban agar perawatan lebih terarah dan aman',
    ],
    applications: [
      'Pabrik, gudang, dan fasilitas industri',
      'Gedung perkantoran dan bangunan komersial',
      'Fasilitas transmisi, distribusi, dan utilitas swasta',
    ],
    relatedServiceIds: [
      'instalasi-listrik-baru',
      'pasang-baru-tambah-daya',
      'inspeksi-perawatan-listrik',
    ],
    relatedProductIds: ['panel-ats', 'panel-kapasitor-bank-6-step', 'panel-kapasitor-bank-12-step'],
    relatedArticleIds: [
      'perbedaan-panel-lvmdp-dan-sdp',
      'jasa-instalasi-listrik-semarang',
      'panduan-panel-ats-semarang',
      'jasa-perbaikan-listrik-semarang',
    ],
    productFaqs: [
      {
        id: 'lvmdp-fungsi',
        question: 'Apa perbedaan utama antara Panel LVMDP dan SDP?',
        answer:
          'LVMDP adalah panel pembagi utama pada sistem distribusi tegangan rendah, sedangkan SDP adalah panel cabang yang menerima daya dari LVMDP untuk menyalurkannya ke area atau kelompok beban tertentu.',
      },
      {
        id: 'lvmdp-tambah-daya',
        question: 'Apakah Panel LVMDP perlu dicek saat tambah daya listrik?',
        answer:
          'Ya. Saat kapasitas daya meningkat, panel distribusi dan pengaman arus perlu dievaluasi dan disesuaikan agar tetap aman untuk menanggung beban baru.',
      },
    ],
  },
];

export default projectData;
