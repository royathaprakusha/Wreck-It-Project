const articlesData = [
  {
    id: "cara-kerja-panel-ats-pln-genset",
    title: "Cara Kerja Panel ATS untuk Perpindahan Otomatis Listrik PLN ke Genset",
    category: "Panel Listrik",
    excerpt:
      "Pahami cara kerja Automatic Transfer Switch (ATS), fungsi utama pada rumah, kantor, dan pabrik, serta hal penting saat memilih panel ATS genset.",
    seoTitle: "Cara Kerja Panel ATS PLN ke Genset | Wreck It Project",
    seoDescription:
      "Pelajari cara kerja panel ATS untuk perpindahan otomatis listrik PLN ke genset di rumah, kantor, dan pabrik. Panduan teknis oleh Wreck It Project.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/panel2.jpg",
    imageAlt: "Panel ATS otomatis untuk perpindahan listrik PLN ke genset",
    keyTakeaways: [
      "Panel ATS (Automatic Transfer Switch) memindahkan sumber listrik secara otomatis antara jaringan utama (PLN) dan genset saat terjadi pemadaman.",
      "Cocok untuk fasilitas yang membutuhkan kontinuitas daya seperti perkantoran, klinik, gedung komersial, gudang, dan pabrik.",
      "Pemilihan kapasitas panel ATS perlu menyesuaikan daya listrik terpasang, jenis jaringan (1 phase atau 3 phase), serta kapasitas genset.",
    ],
    sections: [
      {
        heading: "Apa Itu Panel ATS?",
        paragraphs: [
          "Panel ATS adalah rangkaian kontrol dan saklar otomatis yang mengelola dua sumber aliran listrik, umumnya dari jaringan PLN sebagai sumber utama dan genset sebagai sumber cadangan.",
          "Saat listrik utama padam mendadak, sistem kontrol pada panel ATS mendeteksi hilangnya tegangan, lalu mengalihkan suplai ke sumber cadangan. Ketika listrik utama kembali stabil, panel otomatis memindahkan beban kembali ke PLN.",
        ],
      },
      {
        heading: "Alur Perpindahan Sumber Listrik pada Panel ATS",
        paragraphs: [
          "Secara umum, proses kerja panel ATS berlangsung dalam urutan yang terukur untuk menjaga keamanan peralatan listrik di sisi beban.",
        ],
        bullets: [
          "Deteksi gangguan: sensor tegangan memantau kondisi jaringan utama apakah mengalami pemadaman atau penurunan tegangan.",
          "Jeda pengamanan: panel memberi jeda singkat agar tidak terjadi perpindahan seketika akibat gangguan sesaat.",
          "Pengalihan ke genset: bila terhubung dengan sistem start otomatis, genset mulai beroperasi dan setelah tegangannya stabil, beban dialihkan ke jalur genset.",
          "Pemulihan ke PLN: saat listrik PLN menyala kembali secara stabil, panel memindahkan beban kembali ke sumber utama dan menyiapkan genset untuk berhenti.",
        ],
      },
      {
        heading: "Kapan Sebuah Bangunan Membutuhkan Panel ATS?",
        paragraphs: [
          "Panel ATS sangat membantu pada lokasi yang aktivitasnya tidak boleh terhenti terlalu lama saat listrik padam.",
        ],
        bullets: [
          "Perkantoran dan ruang server yang membutuhkan pasokan listrik stabil.",
          "Klinik dan fasilitas kesehatan yang mengoperasikan peralatan penting.",
          "Pabrik, gudang, dan rumah pompa agar proses operasional tetap berjalan aman.",
          "Hunian besar dengan genset cadangan yang ingin perpindahan daya tanpa memutus saklar manual.",
        ],
      },
      {
        heading: "Hal yang Perlu Diperhatikan Sebelum Memasang Panel ATS",
        paragraphs: [
          "Agar panel ATS genset bekerja aman dan selaras dengan instalasi yang ada, beberapa aspek teknis perlu diperiksa sejak tahap perencanaan.",
        ],
        bullets: [
          "Kesesuaian kapasitas arus dan daya dengan beban utama bangunan serta kapasitas genset.",
          "Jenis sistem listrik yang digunakan: jaringan 1 phase untuk rumah tangga kecil atau 3 phase untuk gedung dan industri.",
          "Sistem interlock mekanis maupun elektrikal agar kedua sumber listrik tidak pernah bertemu dalam waktu bersamaan.",
          "Kondisi jalur kabel distribusi dan panel utama (LVMDP atau SDP) yang menerima keluaran dari panel ATS.",
        ],
      },
      {
        heading: "Perawatan Rutin agar Panel ATS Tetap Andal",
        paragraphs: [
          "Pemeriksaan berkala membantu memastikan panel siap bekerja saat pemadaman benar-benar terjadi. Teknisi umumnya memeriksa kekencangan terminal kabel, kebersihan bagian dalam panel, indikator kontrol, serta melakukan uji simulasi perpindahan sumber daya secara terjadwal.",
          "Jika Anda merencanakan pemasangan panel ATS Semarang, Kendal, maupun area Jawa Tengah, tim Wreck It Project siap membantu mulai dari pengecekan kebutuhan beban hingga integrasi dengan instalasi listrik di lokasi.",
        ],
      },
    ],
    relatedServiceIds: [
      "instalasi-listrik-baru",
      "perbaikan-instalasi-listrik",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-ats", "panel-lvmdp-sdp"],
  },
  {
    id: "perbedaan-panel-lvmdp-dan-sdp",
    title: "Perbedaan Panel LVMDP dan SDP pada Sistem Distribusi Tegangan Rendah",
    category: "Distribusi Daya",
    excerpt:
      "Kenali perbedaan fungsi, posisi dalam jaringan, dan peran panel LVMDP serta SDP agar pembagian beban listrik gedung dan pabrik lebih rapi dan aman.",
    seoTitle: "Perbedaan Panel LVMDP dan SDP | Wreck It Project",
    seoDescription:
      "Ketahui perbedaan panel LVMDP dan SDP dalam sistem distribusi tegangan rendah gedung dan pabrik. Panduan lengkap dari Wreck It Project.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/panel.jpeg",
    imageAlt: "Panel distribusi tegangan rendah LVMDP dan SDP",
    keyTakeaways: [
      "Panel LVMDP adalah panel pembagi utama yang menerima daya langsung dari sumber utama atau trafo tegangan rendah.",
      "Panel SDP adalah sub-panel yang menerima aliran listrik dari LVMDP untuk didistribusikan ke area, lantai, atau kelompok beban tertentu.",
      "Pemisahan antara LVMDP dan SDP memudahkan pengamanan arus, penelusuran gangguan, serta pengembangan jaringan listrik di masa depan.",
    ],
    sections: [
      {
        heading: "Mengenal Sistem Distribusi Tegangan Rendah",
        paragraphs: [
          "Pada bangunan berskala menengah hingga besar seperti perkantoran, gudang, dan pabrik, aliran listrik tidak disalurkan langsung dari satu titik ke seluruh peralatan. Daya dibagi secara bertahap agar proteksi lebih akurat dan mudah dikendalikan.",
          "Di sinilah panel LVMDP (Low Voltage Main Distribution Panel) dan SDP (Sub Distribution Panel) berperan penting sebagai tulang punggung distribusi daya tegangan rendah.",
        ],
      },
      {
        heading: "Fungsi Panel LVMDP",
        paragraphs: [
          "Panel LVMDP merupakan panel utama yang menjadi pusat penerimaan dan pembagian daya tegangan rendah ke setiap saluran beban.",
        ],
        bullets: [
          "Menerima suplai daya utama dari jaringan PLN, transformator, atau keluaran panel ATS.",
          "Berfungsi sebagai pembatas daya utama dan pengaman utama rangkaian distribusi tegangan rendah.",
          "Membagi daya menuju beberapa panel turunan (SDP), panel kapasitor bank, atau beban besar tertentu.",
          "Memudahkan pemantauan tegangan, arus, dan kondisi beban secara terpusat di ruang panel.",
        ],
      },
      {
        heading: "Fungsi Panel SDP",
        paragraphs: [
          "Panel SDP adalah panel cabang yang menerima daya dari LVMDP untuk menyalurkannya ke zona atau jenis beban yang lebih spesifik.",
        ],
        bullets: [
          "Mengelompokkan jalur listrik berdasarkan lantai, ruangan, lini produksi, atau jenis peralatan.",
          "Membatasi dampak gangguan agar masalah di satu area tidak langsung memadamkan seluruh bangunan.",
          "Mempercepat teknisi saat melakukan perbaikan atau pemeliharaan di area tertentu.",
        ],
      },
      {
        heading: "Ringkasan Perbedaan LVMDP dan SDP",
        paragraphs: [
          "Meskipun sama-sama termasuk panel distribusi tegangan rendah, posisi dan cakupan kerjanya berbeda:",
        ],
        bullets: [
          "Posisi: LVMDP berada di tingkat paling awal (utama), sedangkan SDP berada di tingkat cabang setelah LVMDP.",
          "Cakupan beban: LVMDP menangani total beban bangunan atau fasilitas, sementara SDP menangani sebagian beban di area tertentu.",
          "Tujuan proteksi: LVMDP mengamankan sistem utama, sedangkan SDP mengamankan masing-masing kelompok beban agar lebih selektif.",
        ],
      },
      {
        heading: "Kapan Perlu Menyesuaikan Panel Saat Tambah Daya?",
        paragraphs: [
          "Ketika kapasitas daya listrik ditingkatkan, baik untuk kantor maupun pabrik, kapasitas busbar, pengaman arus, dan ukuran kabel penghubung antara LVMDP dan SDP harus dievaluasi kembali.",
          "Wreck It Project melayani perencanaan, perakitan, dan penyesuaian panel LVMDP SDP Semarang, Kendal, serta Jawa Tengah sebagai bagian dari pekerjaan instalasi baru maupun tambah daya listrik.",
        ],
      },
    ],
    relatedServiceIds: ["instalasi-listrik-baru", "pasang-baru-tambah-daya"],
    relatedProductIds: [
      "panel-lvmdp-sdp",
      "panel-kapasitor-bank-6-step",
      "panel-kapasitor-bank-12-step",
    ],
  },
  {
    id: "kapan-butuh-kapasitor-bank-6-vs-12-step",
    title: "Kapan Pabrik Membutuhkan Panel Kapasitor Bank 6 Step vs 12 Step?",
    category: "Efisiensi Daya",
    excerpt:
      "Bandingkan fungsi panel kapasitor bank 6 step dan 12 step untuk membantu memperbaiki faktor daya (cos phi) pada beban induktif di fasilitas industri.",
    seoTitle: "Panel Kapasitor Bank 6 Step vs 12 Step | Wreck It Project",
    seoDescription:
      "Bandingkan panel kapasitor bank 6 step dan 12 step untuk memperbaiki faktor daya (cos phi) beban induktif pabrik dan gedung di Jawa Tengah.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/kapasitor-bank-12-step-dalam.jpg",
    imageAlt: "Bagian dalam panel kapasitor bank 12 step untuk perbaikan faktor daya",
    keyTakeaways: [
      "Panel kapasitor bank membantu memperbaiki faktor daya (cos phi) pada jaringan yang banyak menggunakan beban induktif seperti motor listrik dan pompa.",
      "Model 6 step umumnya digunakan untuk kapasitas dan variasi beban yang relatif sederhana dan lebih teratur.",
      "Model 12 step dirancang untuk fasilitas dengan variasi beban listrik lebih besar dan berubah-ubah agar koreksi faktor daya berlangsung lebih halus dan bertahap.",
    ],
    sections: [
      {
        heading: "Mengapa Faktor Daya (Cos Phi) Perlu Dijaga?",
        paragraphs: [
          "Gedung perkantoran, rumah pompa, dan pabrik umumnya memiliki banyak beban induktif seperti motor listrik, kompresor, mesin produksi, dan sistem pendingin. Beban induktif ini menghasilkan daya reaktif yang dapat menurunkan nilai faktor daya (cos phi).",
          "Dengan menggunakan panel kapasitor bank, daya reaktif dapat dikompensasi secara otomatis sehingga pemanfaatan daya listrik menjadi lebih stabil dan efisien.",
        ],
      },
      {
        heading: "Apa Maksud Istilah Step pada Panel Kapasitor Bank?",
        paragraphs: [
          "Istilah step menunjukkan jumlah tahap (kelompok) kapasitor yang dapat aktif atau nonaktif secara bertahap mengikuti perubahan beban di lapangan.",
          "Semakin banyak jumlah step yang tersedia, semakin halus penyesuaian kapasitas kapasitor terhadap naik-turunnya beban listrik sehingga tidak mudah terjadi kompensasi berlebih maupun kurang.",
        ],
      },
      {
        heading: "Karakteristik Panel Kapasitor Bank 6 Step",
        paragraphs: [
          "Panel kapasitor bank 6 step mengatur kapasitor dalam 6 tahap secara otomatis. Pilihan ini cocok dipertimbangkan ketika:",
        ],
        bullets: [
          "Total beban induktif berada pada skala menengah.",
          "Pola pemakaian mesin atau peralatan cenderung stabil sepanjang jam operasional.",
          "Ruang panel dan kebutuhan pengelompokan tahap kapasitor bersifat lebih ringkas.",
        ],
      },
      {
        heading: "Karakteristik Panel Kapasitor Bank 12 Step",
        paragraphs: [
          "Panel kapasitor bank 12 step membagi koreksi faktor daya ke dalam 12 tahap yang lebih rapat. Pilihan ini umumnya sesuai untuk:",
        ],
        bullets: [
          "Pabrik atau gedung dengan beban listrik lebih besar dan banyak mesin yang menyala-mati bergantian.",
          "Operasional yang membutuhkan kestabilan cos phi lebih presisi pada berbagai kondisi beban.",
          "Fasilitas yang berpotensi menambah beban induktif di masa mendatang.",
        ],
      },
      {
        heading: "Tentukan Berdasarkan Pengukuran Beban Nyata",
        paragraphs: [
          "Keputusan memilih 6 step atau 12 step sebaiknya tidak hanya didasarkan pada perkiraan luas bangunan. Pengecekan langsung terhadap total daya terpasang, profil beban puncak, serta kondisi panel distribusi utama akan menghasilkan konfigurasi yang lebih tepat.",
          "Tim Wreck It Project dapat membantu survei dan penyesuaian panel kapasitor bank di Kendal, Semarang, serta kawasan industri Jawa Tengah.",
        ],
      },
    ],
    relatedServiceIds: ["inspeksi-perawatan-listrik", "pasang-baru-tambah-daya"],
    relatedProductIds: [
      "panel-kapasitor-bank-6-step",
      "panel-kapasitor-bank-12-step",
      "panel-lvmdp-sdp",
    ],
  },
  {
    id: "tanda-instalasi-listrik-perlu-inspeksi",
    title: "Tanda Instalasi Listrik Rumah, Kantor, dan Pabrik Perlu Inspeksi Ulang",
    category: "Perawatan & Keselamatan",
    excerpt:
      "Kenali gejala awal gangguan instalasi listrik sebelum memicu korsleting atau penghentian operasional, serta langkah pemeriksaan yang perlu dilakukan.",
    seoTitle: "Tanda Instalasi Listrik Perlu Inspeksi | Wreck It Project",
    seoDescription:
      "Kenali tanda instalasi listrik rumah, kantor, dan pabrik perlu inspeksi ulang untuk mencegah korsleting. Layanan perawatan oleh Wreck It Project.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/penangkal.jpeg",
    imageAlt: "Pemeriksaan instalasi proteksi listrik dan penangkal petir bangunan",
    keyTakeaways: [
      "MCB yang sering trip, bau kabel panas, atau sambungan yang berubah warna adalah sinyal bahwa instalasi perlu diperiksa segera.",
      "Pada bangunan 3 phase seperti kantor dan pabrik, ketidakseimbangan beban antar fasa dapat mempercepat panas berlebih pada kabel dan komponen panel.",
      "Inspeksi dan perawatan berkala membantu mendeteksi masalah lebih dini sebelum berkembang menjadi korsleting.",
    ],
    sections: [
      {
        heading: "Jangan Tunggu Sampai Listrik Padam Total",
        paragraphs: [
          "Gangguan kelistrikan jarang muncul tanpa gejala. Sebelum terjadi korsleting besar atau kerusakan peralatan, instalasi biasanya menunjukkan tanda-tanda ringan yang sering diabaikan dalam aktivitas sehari-hari.",
          "Mengenali sinyal ini sejak awal penting untuk menjaga keselamatan penghuni, karyawan, maupun aset bangunan.",
        ],
      },
      {
        heading: "Tanda-Tanda Awal pada Instalasi Listrik",
        paragraphs: [
          "Segera jadwalkan pemeriksaan oleh teknisi berpengalaman apabila Anda menemukan salah satu kondisi berikut:",
        ],
        bullets: [
          "MCB atau pengaman arus sering turun (trip) meski jumlah peralatan yang dipakai dirasa biasa saja.",
          "Lampu sering berkedip atau tegangan terasa tidak stabil saat mesin besar atau pompa menyala.",
          "Tercium bau hangat/hangus di sekitar stop kontak, saklar, atau pintu panel listrik.",
          "Bagian terminal atau bodi stop kontak terasa panas saat disentuh atau tampak berubah warna.",
          "Penambahan beban baru dilakukan berulang kali tanpa penyesuaian kapasitas kabel dan pembagian grup di panel.",
        ],
      },
      {
        heading: "Apa Saja yang Dicek Saat Inspeksi Instalasi Listrik?",
        paragraphs: [
          "Dalam pemeriksaan dan perawatan instalasi listrik pabrik, kantor, maupun rumah, teknisi umumnya memeriksa beberapa titik krusial secara sistematis.",
        ],
        bullets: [
          "Kekencangan terminasi kabel dan kondisi fisik komponen pengaman di dalam panel distribusi.",
          "Keseimbangan arus antar fasa (R, S, T) pada jaringan listrik 3 phase.",
          "Kondisi kabel jalur utama dan percabangan terhadap potensi isolasi yang menurun.",
          "Fungsi panel pendukung seperti panel ATS, panel pompa, dan kapasitor bank.",
          "Sistem pembumian (grounding) serta proteksi penangkal petir elektrostatis pada bangunan.",
        ],
      },
      {
        heading: "Manfaat Perawatan Berkala bagi Gedung dan Pabrik",
        paragraphs: [
          "Perawatan preventif membantu mengurangi risiko gangguan mendadak saat operasional padat. Selain itu, catatan hasil inspeksi memudahkan pengelola fasilitas merencanakan perbaikan atau peremajaan komponen secara bertahap.",
          "Jika Anda membutuhkan jasa perbaikan listrik Semarang, perbaikan korsleting, atau perawatan instalasi listrik pabrik di Kendal dan Jawa Tengah, tim Wreck It Project siap melakukan pengecekan di lokasi.",
        ],
      },
    ],
    relatedServiceIds: [
      "inspeksi-perawatan-listrik",
      "perbaikan-instalasi-listrik",
    ],
    relatedProductIds: ["penangkal-petir", "panel-ats", "panel-pompa"],
  },
  {
    id: "memilih-kontraktor-mekanikal-elektrikal",
    title: "Panduan Memilih Kontraktor Mekanikal Elektrikal untuk Gedung dan Pabrik",
    category: "Mekanikal & Elektrikal",
    excerpt:
      "Daftar kriteria praktis saat memilih kontraktor mekanikal elektrikal dan jasa instalasi mekanikal agar pekerjaan aman, rapi, dan sesuai kebutuhan beban.",
    seoTitle: "Memilih Kontraktor Mekanikal Elektrikal | Wreck It Project",
    seoDescription:
      "Panduan memilih kontraktor mekanikal elektrikal dan jasa instalasi mekanikal untuk gedung, kantor, dan pabrik di Semarang, Kendal, dan Jawa Tengah.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/hero/hero.jpg",
    imageAlt: "Tim teknisi kontraktor mekanikal dan elektrikal Wreck It Project",
    keyTakeaways: [
      "Pilih kontraktor mekanikal elektrikal yang memulai pekerjaan dari pemeriksaan beban dan kondisi lapangan, bukan sekadar menebak kebutuhan.",
      "Pastikan ruang lingkup pekerjaan dijelaskan secara transparan sejak awal, termasuk jalur distribusi, panel, dan pengujian akhir.",
      "Keberadaan alamat kantor yang jelas, rekam jejak proyek, dan dukungan purna jual memudahkan komunikasi selama dan sesudah pengerjaan.",
    ],
    sections: [
      {
        heading: "Mengapa Pemilihan Kontraktor yang Tepat Itu Penting?",
        paragraphs: [
          "Sistem mekanikal dan elektrikal merupakan bagian vital dari operasional sebuah bangunan. Kesalahan perhitungan beban, pemilihan komponen yang kurang sesuai, atau pemasangan yang tidak rapi dapat menimbulkan gangguan berulang di kemudian hari.",
          "Karena itu, memilih mitra kontraktor mekanikal elektrikal perlu mempertimbangkan kesiapan teknis, kejelasan komunikasi, serta kesesuaian pengalaman dengan jenis bangunan Anda.",
        ],
      },
      {
        heading: "Kriteria Utama Saat Mengevaluasi Kontraktor",
        paragraphs: [
          "Gunakan beberapa poin berikut sebagai bahan evaluasi sebelum menunjuk penyedia jasa instalasi mekanikal maupun elektrikal:",
        ],
        bullets: [
          "Proses survei dan analisis beban: kontraktor yang baik akan memahami peralatan yang dipakai, pola operasional, dan rencana penambahan beban ke depan.",
          "Ruang lingkup kerja yang jelas: rincian pekerjaan dari perencanaan, pengadaan panel, pemasangan, hingga pengujian fungsi harus disepakati sebelum pengerjaan dimulai.",
          "Pemahaman integrasi panel dan proteksi: mampu menyelaraskan panel distribusi (LVMDP/SDP), panel kontrol (ATS, pompa), kapasitor bank, serta sistem grounding.",
          "Pengalaman lintas sektor: terbiasa menangani kebutuhan hunian, perkantoran, pabrik, transmisi, maupun fasilitas swasta.",
          "Kemudahan komunikasi dan layanan purna jual: memiliki alamat kantor yang jelas dan jalur kontak aktif untuk konsultasi lanjutan.",
        ],
      },
      {
        heading: "Siapkan Informasi Ini Sebelum Konsultasi Awal",
        paragraphs: [
          "Agar diskusi dengan tim teknis berjalan lebih cepat dan akurat, siapkan beberapa data dasar saat menghubungi kontraktor:",
        ],
        bullets: [
          "Lokasi proyek dan jenis bangunan (rumah, kantor, ruko, gudang, atau pabrik).",
          "Jenis pekerjaan yang dibutuhkan: instalasi baru, tambah daya, perbaikan gangguan, perawatan berkala, atau pengadaan panel.",
          "Kapasitas daya listrik saat ini (jika sudah ada) dan peralatan utama yang dioperasikan.",
          "Gejala kendala yang dirasakan bila tujuan Anda adalah perbaikan atau inspeksi.",
        ],
      },
      {
        heading: "Bekerja Sama dengan Wreck It Project",
        paragraphs: [
          "Didirikan pada 4 Juli 2020 dan berbasis di Boja, Kabupaten Kendal, Wreck It Project melayani jasa mekanikal dan elektrikal untuk rumah tangga, perkantoran, pabrik, lingkungan, transmisi, dan distribusi di Kendal, Semarang, Jawa Tengah, serta kerja sama proyek di Indonesia.",
          "Anda dapat menjadwalkan konsultasi awal melalui halaman Kontak atau langsung menghubungi WhatsApp tim kami untuk mendiskusikan kebutuhan di lokasi Anda.",
        ],
      },
    ],
    relatedServiceIds: [
      "instalasi-listrik-baru",
      "pasang-baru-tambah-daya",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-lvmdp-sdp", "panel-pompa", "panel-ats"],
  },
];

export default articlesData;
