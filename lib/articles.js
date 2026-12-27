const articlesData = [
  {
    id: "cara-kerja-panel-ats-pln-genset",
    title: "Cara Kerja Panel ATS untuk Perpindahan Otomatis Listrik PLN ke Genset",
    category: "Panel Listrik",
    excerpt:
      "Penjelasan urutan kerja Automatic Transfer Switch (ATS) dari deteksi padam hingga kembali ke PLN, fitur interlock pengaman, serta hal teknis yang perlu disiapkan sebelum pemasangan.",
    seoTitle: "Cara Kerja Panel ATS PLN ke Genset | Wreck It Project",
    seoDescription:
      "Pahami urutan kerja panel ATS dari deteksi padam hingga kembali ke PLN, peran interlock, dan persiapan pemasangan. Konsultasikan kebutuhan Anda.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-28",
    readTime: "6 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/panel2.jpg",
    imageAlt: "Panel ATS otomatis untuk perpindahan listrik PLN ke genset",
    keyTakeaways: [
      "Panel ATS memantau sumber listrik utama (PLN) dan memindahkan beban ke genset saat tegangan utama hilang, lalu mengembalikannya ketika PLN stabil.",
      "Sistem interlock mekanis maupun elektrikal menjaga agar kedua sumber listrik tidak pernah aktif bersamaan di busbar beban.",
      "Kapasitas panel ATS harus mengikuti total beban prioritas, jenis jaringan (1 phase atau 3 phase), dan keluaran genset yang terpasang.",
    ],
    sections: [
      {
        heading: "Apa Itu Panel ATS dan Apa Bedanya dengan Saklar Manual?",
        paragraphs: [
          "Panel ATS (Automatic Transfer Switch) adalah rangkaian kontrol dan saklar otomatis yang mengelola dua sumber aliran listrik: jaringan PLN sebagai sumber utama dan genset sebagai sumber cadangan.",
          "Pada saklar pemindah manual, operator harus turun ke ruang panel untuk mematikan jalur PLN, menyalakan genset, menunggu tegangan stabil, lalu memindahkan tuas ke posisi genset. Panel ATS menjalankan seluruh urutan perpindahan sumber tersebut secara otomatis sehingga waktu padam lebih singkat dan risiko salah urutan operasi berkurang.",
        ],
        links: [
          { href: "/produk/panel-ats", label: "Produk Panel ATS" },
          { href: "/artikel/panduan-panel-ats-semarang", label: "Panduan memilih Panel ATS Semarang" },
        ],
      },
      {
        heading: "Urutan Kerja Panel ATS Saat Listrik PLN Padam dan Menyala Kembali",
        paragraphs: [
          "Perpindahan daya yang aman tidak dilakukan secara instan dalam satu kedipan mata. Kontrol panel ATS memberi jeda waktu terukur agar lonjakan arus dan gangguan sesaat tidak merusak beban di gedung maupun pabrik.",
        ],
        table: {
          headers: ["Tahap", "Kondisi Jaringan", "Tindakan Panel ATS"],
          rows: [
            ["1. Normal", "Tegangan PLN stabil", "Kontaktor atau motorized breaker sisi PLN menutup, beban menerima daya dari PLN."],
            ["2. Deteksi Gangguan", "PLN padam atau turun tegangan", "Sensor tegangan mencatat hilangnya suplai utama dan menjalankan timer jeda pengaman."],
            ["3. Pemutusan Sisi PLN", "Gangguan melewati batas jeda", "Jalur PLN dibuka terlebih dahulu agar tidak bertabrakan dengan sumber cadangan."],
            ["4. Transfer ke Genset", "Tegangan genset sudah stabil", "Jalur genset menutup untuk menyuplai beban prioritas (atau seluruh beban sesuai desain)."],
            ["5. Pemulihan ke PLN", "Listrik PLN kembali stabil", "Setelah timer konfirmasi selesai, panel melepas genset dan memindahkan beban kembali ke PLN."],
          ],
        },
      },
      {
        heading: "Komponen Utama di Dalam Panel ATS",
        paragraphs: [
          "Meski ukuran boks panel berbeda antara hunian besar, perkantoran, dan pabrik, fungsi komponen intinya serupa.",
        ],
        bullets: [
          "Kontaktor atau Motorized MCCB / ACB: saklar berkapasitas beban yang membuka dan menutup jalur listrik dari PLN dan genset.",
          "Modul Kontrol / Relay Sensor Tegangan: membaca ada-tidaknya tegangan, urutan fasa pada jaringan 3 phase, serta mengatur jeda waktu perpindahan.",
          "Interlock Mekanis dan Elektrikal: pengaman ganda yang memastikan jalur PLN dan genset tidak bisa aktif bersamaan pada beban yang sama.",
          "Terminal Kontrol dan Indikator Depan: lampu penanda sumber aktif, selektor mode manual/otomatis, dan tombol darurat bila diperlukan.",
          "Busbar dan Kabel Kontrol Rapi: memudahkan penelusuran jalur saat inspeksi atau penggantian komponen.",
        ],
      },
      {
        heading: "Kapan Bangunan Membutuhkan Panel ATS?",
        paragraphs: [
          "Pemasangan panel ATS terasa paling jelas manfaatnya pada lokasi yang operasionalnya terganggu bila listrik terputus lebih dari beberapa menit.",
        ],
        bullets: [
          "Gedung perkantoran, ruang kerja tim, dan perangkat jaringan yang membutuhkan pasokan stabil.",
          "Klinik serta fasilitas kesehatan yang menjalankan peralatan layanan pasien.",
          "Pabrik, gudang, dan rumah pompa agar proses utilitas tetap terkendali.",
          "Hunian dengan genset cadangan yang penghuninya menginginkan perpindahan daya otomatis tanpa keluar rumah saat malam atau hujan.",
        ],
        links: [
          { href: "/layanan/instalasi-listrik-baru", label: "Layanan pemasangan instalasi listrik baru" },
        ],
      },
      {
        heading: "Checklist Teknis Sebelum Memasang Panel ATS",
        paragraphs: [
          "Sebelum menentukan ukuran panel ATS, teknisi perlu mencocokkan beberapa data dari lapangan agar sistem selaras dengan instalasi yang sudah ada.",
        ],
        bullets: [
          "Jenis jaringan listrik: sistem 1 phase untuk beban rumah kecil atau 3 phase untuk kantor, rumah pompa, dan pabrik.",
          "Daftar beban yang disuplai genset: seluruh beban bangunan atau hanya beban prioritas saja.",
          "Kapasitas daya terpasang PLN dan kapasitas keluaran genset yang digunakan.",
          "Kondisi panel distribusi utama: keluaran panel ATS umumnya masuk ke panel LVMDP lalu dibagi ke SDP di setiap lantai atau area.",
          "Ruang penempatan panel: area kering, memiliki ventilasi cukup, dan mudah diakses teknisi untuk pengecekan.",
        ],
        links: [
          { href: "/produk/panel-lvmdp-sdp", label: "Panel LVMDP & SDP" },
          { href: "/layanan/pasang-baru-tambah-daya", label: "Layanan pasang baru & tambah daya listrik" },
        ],
      },
      {
        heading: "Perawatan Rutin agar Panel ATS Siap Saat Dibutuhkan",
        paragraphs: [
          "Panel ATS sering bekerja diam di latar belakang selama berminggu-minggu hingga listrik padam. Pemeriksaan terjadwal membantu menemukan potensi kendala sebelum benar-benar terjadi pemadaman.",
        ],
        bullets: [
          "Pembersihan debu di dalam boks panel dan pemeriksaan tanda panas berlebih di sekitar terminal.",
          "Pengecekan kekencangan baut busbar, kabel daya, dan konektor kabel kontrol.",
          "Pengukuran tegangan dan arus beban menggunakan alat ukur seperti clamp meter digital.",
          "Uji simulasi perpindahan sumber (PLN ke genset dan kembali ke PLN) pada jam operasional yang aman.",
        ],
        links: [
          { href: "/layanan/inspeksi-perawatan-listrik", label: "Layanan inspeksi & perawatan listrik" },
          { href: "/layanan/perbaikan-instalasi-listrik", label: "Layanan perbaikan instalasi listrik" },
        ],
      },
    ],
    relatedServiceIds: [
      "instalasi-listrik-baru",
      "perbaikan-instalasi-listrik",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-ats", "panel-lvmdp-sdp"],
    documentation: [
      {
        src: "/product/panel-ats-baru.jpg",
        alt: "Dokumentasi panel ATS otomatis untuk perpindahan daya PLN dan genset",
        caption: "Contoh panel ATS (Automatic Transfer Switch) untuk mengelola perpindahan sumber listrik utama dan cadangan.",
        portrait: false,
      },
      {
        src: "/product/panel2.jpg",
        alt: "Rangkaian kontrol dan komponen dalam panel ATS Wreck It Project",
        caption: "Susunan rangkaian kontrol otomatis di dalam panel ATS.",
        portrait: false,
      },
    ],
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
    documentation: [
      {
        src: "/product/panel-mdp-sdp-1.jpg",
        alt: "Dokumentasi panel distribusi tegangan rendah LVMDP dan SDP",
        caption: "Dokumentasi panel distribusi tegangan rendah untuk pembagian dan pengamanan beban.",
        portrait: false,
      },
      {
        src: "/product/panel-mdp-sdp-2.jpg",
        alt: "Detail penataan komponen di dalam panel distribusi LVMDP dan SDP",
        caption: "Penataan jalur kabel dan pengaman pada panel distribusi tegangan rendah.",
        portrait: false,
      },
    ],
  },
  {
    id: "kapan-butuh-kapasitor-bank-6-vs-12-step",
    title: "Perbedaan Panel Kapasitor Bank 6 Step dan 12 Step untuk Industri",
    category: "Efisiensi Daya",
    excerpt:
      "Perbandingan langsung panel kapasitor bank 6 step dan 12 step untuk membantu memperbaiki faktor daya (cos phi) pada beban induktif pabrik, gudang, dan gedung.",
    seoTitle: "Panel Kapasitor Bank 6 Step vs 12 Step | Wreck It Project",
    seoDescription:
      "Bandingkan panel kapasitor bank 6 step dan 12 step untuk memperbaiki faktor daya (cos phi) beban induktif industri. Konsultasikan kebutuhan lokasi Anda.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-28",
    readTime: "6 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/kapasitor-bank-12-step-dalam.jpg",
    imageAlt: "Bagian dalam panel kapasitor bank 12 step untuk perbaikan faktor daya",
    keyTakeaways: [
      "Panel kapasitor bank mengompensasi daya reaktif akibat beban induktif seperti motor listrik, pompa, kompresor, dan mesin produksi.",
      "Model 6 step mengatur kapasitor dalam 6 tahap otomatis untuk skala beban menengah dengan pola pemakaian lebih stabil.",
      "Model 12 step membagi kompensasi ke dalam 12 tahap yang lebih rapat untuk variasi beban besar dan dinamis di fasilitas industri.",
    ],
    sections: [
      {
        heading: "Mengapa Beban Induktif Memengaruhi Faktor Daya (Cos Phi)?",
        paragraphs: [
          "Fasilitas industri, rumah pompa, dan gedung perkantoran banyak mengoperasikan peralatan bermotor seperti pompa air, kompresor, pendingin, dan mesin produksi. Peralatan berjenis beban induktif ini menarik daya reaktif di samping daya aktif yang menghasilkan kerja.",
          "Ketika daya reaktif terlalu tinggi, nilai faktor daya (cos phi) turun. Panel kapasitor bank membantu memperbaiki faktor daya secara otomatis dengan memasukkan kelompok kapasitor sesuai perubahan beban di jaringan.",
        ],
        links: [
          { href: "/produk/panel-kapasitor-bank-6-step", label: "Panel Kapasitor Bank 6 Step" },
          { href: "/produk/panel-kapasitor-bank-12-step", label: "Panel Kapasitor Bank 12 Step" },
        ],
      },
      {
        heading: "Apa Arti Jumlah Step pada Panel Kapasitor Bank?",
        paragraphs: [
          "Istilah step menunjukkan berapa banyak kelompok kapasitor terpisah yang dikendalikan oleh regulator otomatis (Power Factor Controller). Regulator membaca kondisi cos phi secara berkelanjutan, lalu menyalakan atau mematikan step satu per satu mengikuti naik-turunnya beban.",
          "Pembagian step yang tepat membantu mencegah dua masalah umum: kekurangan kompensasi saat banyak mesin menyala bersamaan, dan kelebihan kompensasi saat beban turun pada jam sepi.",
        ],
      },
      {
        heading: "Tabel Perbandingan Panel Kapasitor Bank 6 Step vs 12 Step",
        paragraphs: [
          "Tabel berikut merangkum perbedaan praktis yang biasanya dipakai sebagai titik awal sebelum survei beban di lapangan.",
        ],
        table: {
          headers: ["Aspek", "Panel Kapasitor Bank 6 Step", "Panel Kapasitor Bank 12 Step"],
          rows: [
            ["Jumlah tahap kontrol", "6 tahap (step) otomatis", "12 tahap (step) otomatis"],
            ["Kehalusan penyesuaian", "Cukup untuk perubahan beban yang tidak terlalu rapat", "Lebih halus saat beban berubah-ubah dalam rentang lebar"],
            ["Pola beban ideal", "Operasional mesin cenderung stabil sepanjang shift", "Banyak motor/mesin yang menyala dan berhenti bergantian"],
            ["Skala fasilitas", "Gedung komersial, bengkel, gudang, atau pabrik skala menengah", "Pabrik besar, kawasan industri, dan fasilitas utilitas berbeban dinamis"],
            ["Ruang panel", "Lebih ringkas", "Memerlukan ruang panel dan pengaturan jalur kabel lebih lega"],
          ],
        },
      },
      {
        heading: "Kapan Memilih 6 Step dan Kapan Memilih 12 Step?",
        paragraphs: [
          "Pemilihan jumlah step sebaiknya mengikuti pola kerja peralatan di lokasi dan rencana pengembangan kapasitas ke depan.",
        ],
        bullets: [
          "Pilih 6 step apabila jumlah peralatan induktif terbatas, pemakaian daya relatif konstan dari pagi hingga sore, dan ruang instalasi panel terbatas.",
          "Pilih 12 step apabila fasilitas menjalankan banyak mesin secara bergantian, mengalami lonjakan beban pada jam tertentu, atau memiliki rencana penambahan jalur produksi.",
          "Evaluasi kondisi panel utama (LVMDP) terlebih dahulu bila rencana pemasangan kapasitor bank dilakukan bersamaan dengan tambah daya listrik.",
        ],
        links: [
          { href: "/produk/panel-lvmdp-sdp", label: "Panel LVMDP & SDP" },
          { href: "/layanan/pasang-baru-tambah-daya", label: "Layanan pasang baru & tambah daya listrik" },
        ],
      },
      {
        heading: "Langkah Penentuan Sebelum Pemasangan",
        paragraphs: [
          "Menebak kapasitas kapasitor bank hanya dari luas bangunan sering berujung pada konfigurasi yang kurang sesuai. Sebelum merakit panel, tim teknis perlu mengecek beberapa data dasar:",
        ],
        bullets: [
          "Kapasitas daya listrik terpasang dan daftar beban motor utama.",
          "Pola operasional harian (shift kerja dan jam beban puncak).",
          "Nilai faktor daya (cos phi) aktual melalui pengukuran di panel distribusi utama.",
          "Kondisi kabel penghubung, pengaman arus, dan ventilasi ruang panel.",
        ],
      },
      {
        heading: "Hal yang Diperiksa Saat Perawatan Panel Kapasitor Bank",
        paragraphs: [
          "Seperti panel distribusi lainnya, kapasitor bank memerlukan pengecekan rutin agar kinerjanya tetap terjaga. Dalam inspeksi berkala, teknisi biasanya memeriksa kondisi fisik tabung kapasitor (apakah menggembung atau panas), kerja kontaktor tiap step, pembacaan regulator, serta kekencangan sambungan busbar.",
          "Untuk kebutuhan survei, pemasangan, atau perawatan panel kapasitor bank di Kendal, Semarang, dan kawasan industri Jawa Tengah, Anda dapat berkonsultasi langsung dengan tim Wreck It Project.",
        ],
        links: [
          { href: "/layanan/inspeksi-perawatan-listrik", label: "Layanan inspeksi & perawatan instalasi listrik" },
          { href: "/artikel/perbedaan-panel-lvmdp-dan-sdp", label: "Perbedaan Panel LVMDP dan SDP" },
        ],
      },
    ],
    relatedServiceIds: ["inspeksi-perawatan-listrik", "pasang-baru-tambah-daya"],
    relatedProductIds: [
      "panel-kapasitor-bank-6-step",
      "panel-kapasitor-bank-12-step",
      "panel-lvmdp-sdp",
    ],
    documentation: [
      {
        src: "/product/kapasitor-bank-6-step-luar.jpg",
        alt: "Tampak luar panel kapasitor bank 6 step",
        caption: "Tampak luar panel kapasitor bank 6 step untuk koreksi faktor daya beban induktif menengah.",
        portrait: false,
      },
      {
        src: "/product/kapasitor-bank-12-step-luar.jpg",
        alt: "Tampak luar panel kapasitor bank 12 step",
        caption: "Tampak luar panel kapasitor bank 12 step untuk variasi beban listrik yang lebih besar.",
        portrait: false,
      },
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
    documentation: [
      {
        src: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
        alt: "Teknisi listrik mengecek tegangan pada breaker panel kWh meter menggunakan clamp meter digital",
        caption: "Pengukuran tegangan dan pengecekan terminal breaker pada panel listrik menggunakan clamp meter digital.",
        portrait: true,
      },
      {
        src: "/dokumentasi/monitoring-panel-kontrol-purifikasi-oli-trafo.jpeg",
        alt: "Teknisi memantau indikator suhu dan inverter pada panel kontrol mesin purifikasi oli trafo",
        caption: "Pemantauan indikator suhu dan parameter panel kontrol saat pengoperasian mesin purifikasi oli trafo.",
        portrait: true,
      },
      {
        src: "/dokumentasi/pengoperasian-panel-mesin-purifikasi-oli-trafo.jpeg",
        alt: "Dua teknisi memeriksa panel kontrol mesin purifikasi oli trafo mobile",
        caption: "Pemeriksaan dan koordinasi tim pada panel kontrol unit purifikasi oli trafo di lapangan.",
        portrait: true,
      },
    ],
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
    image: "/hero/hero-baru.jpeg",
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
    documentation: [
      {
        src: "/dokumentasi/pemasangan-rangka-trafo-tiang-listrik.jpeg",
        alt: "Tim teknisi listrik memasang rangka dudukan trafo pada tiang distribusi dengan bantuan crane dan tangga pengaman",
        caption: "Pemasangan rangka dudukan trafo pada tiang distribusi outdoor dengan bantuan crane dan perlengkapan keselamatan kerja.",
        portrait: true,
      },
      {
        src: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
        alt: "Teknisi listrik melakukan pengujian tegangan terminal panel dengan clamp meter digital",
        caption: "Pengujian tegangan pada terminal breaker di dalam panel listrik menggunakan clamp meter digital.",
        portrait: true,
      },
      {
        src: "/dokumentasi/monitoring-panel-kontrol-purifikasi-oli-trafo.jpeg",
        alt: "Teknisi memantau panel kontrol mesin purifikasi oli trafo",
        caption: "Monitoring parameter panel kontrol mesin purifikasi oli trafo oleh tim lapangan.",
        portrait: true,
      },
    ],
  },
  {
    id: "jasa-instalasi-listrik-semarang",
    title: "Panduan Jasa Instalasi Listrik Semarang untuk Rumah, Kantor, dan Pabrik",
    category: "Instalasi Listrik",
    excerpt:
      "Tahapan perencanaan, pembagian beban, pemilihan panel distribusi, dan persiapan survei saat menggunakan jasa instalasi listrik di Semarang, Kendal, dan Jawa Tengah.",
    seoTitle: "Jasa Instalasi Listrik Semarang: Panduan | Wreck It Project",
    seoDescription:
      "Panduan jasa instalasi listrik Semarang dan Kendal untuk rumah, kantor, dan pabrik: pembagian beban, panel distribusi, dan alur pengerjaan.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/panel-mdp-sdp-1.jpg",
    imageAlt: "Instalasi panel distribusi listrik tegangan rendah untuk proyek Semarang dan Kendal",
    keyTakeaways: [
      "Instalasi listrik yang rapi dimulai dari pemetaan titik beban dan pembagian grup pengaman di panel distribusi.",
      "Kebutuhan rumah tangga, gedung perkantoran, dan pabrik memerlukan perencanaan kapasitas kabel serta panel yang berbeda.",
      "Konsultasi dan survei lokasi membantu memastikan sistem siap dipakai dan aman bila suatu saat dilakukan tambah daya.",
    ],
    sections: [
      {
        heading: "Apa Saja yang Perlu Direncanakan Sebelum Instalasi Dimulai?",
        paragraphs: [
          "Banyak gangguan kelistrikan di bangunan baru maupun renovasi muncul karena jaringan dipasang tanpa perhitungan beban yang matang. Saat menggunakan jasa instalasi listrik Semarang atau Kendal, ada beberapa hal dasar yang sebaiknya dipetakan sejak awal.",
        ],
        bullets: [
          "Daftar peralatan listrik utama dan perkiraan total beban yang akan beroperasi bersamaan.",
          "Pemisahan jalur atau grup antara penerangan, stop kontak umum, AC, pompa air, dan mesin produksi.",
          "Penentuan lokasi panel distribusi agar mudah dijangkau saat inspeksi maupun perbaikan.",
          "Ruang pengembangan di dalam panel apabila ke depan ada kebutuhan tambah daya atau perangkat baru.",
        ],
      },
      {
        heading: "Perbedaan Kebutuhan Instalasi Rumah, Kantor, dan Pabrik",
        paragraphs: [
          "Setiap jenis bangunan memiliki karakteristik beban yang berbeda sehingga pendekatan instalasinya pun menyesuaikan.",
        ],
        bullets: [
          "Rumah tangga: fokus pada kenyamanan titik lampu, stop kontak, keamanan MCB, pompa air 1 phase, dan opsi smart home.",
          "Kantor & fasilitas komersial: membutuhkan pembagian fasa yang seimbang, proteksi jalur komputer/server, serta kesiapan sumber cadangan seperti panel ATS.",
          "Pabrik & gudang: memerlukan panel distribusi utama (LVMDP) dan sub-panel (SDP), dukungan panel kapasitor bank untuk beban induktif, serta sistem grounding dan penangkal petir.",
        ],
      },
      {
        heading: "Alur Pengerjaan Instalasi Listrik Bersama Wreck It Project",
        paragraphs: [
          "Berbasis di Boja, Kabupaten Kendal, Wreck It Project melayani jasa instalasi listrik baru di Semarang, Kendal, Jawa Tengah, hingga kerja sama proyek di Indonesia dengan tahapan yang terstruktur.",
        ],
        bullets: [
          "Konsultasi awal: sampaikan jenis bangunan, lokasi, dan kebutuhan instalasi melalui WhatsApp atau telepon.",
          "Survei dan estimasi: tim memeriksa kondisi lokasi, jalur kabel, serta kebutuhan panel untuk menyusun penawaran kerja.",
          "Pengerjaan: penarikan jalur kabel, pemasangan perangkat, dan perakitan/integrasi panel sesuai ruang lingkup yang disepakati.",
          "Pengujian fungsi dan serah terima: memastikan setiap jalur dan pengaman bekerja sesuai rencana sebelum digunakan.",
        ],
      },
    ],
    relatedServiceIds: [
      "instalasi-listrik-baru",
      "pasang-baru-tambah-daya",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-lvmdp-sdp", "smart-home", "penangkal-petir"],
    documentation: [
      {
        src: "/dokumentasi/pemasangan-rangka-trafo-tiang-listrik.jpeg",
        alt: "Tim teknisi memasang rangka dudukan trafo pada tiang listrik distribusi dengan crane",
        caption: "Pemasangan rangka dudukan trafo pada tiang distribusi outdoor oleh tim teknisi dengan perlengkapan keselamatan kerja.",
        portrait: true,
      },
      {
        src: "/product/panel-mdp-sdp-1.jpg",
        alt: "Panel distribusi tegangan rendah LVMDP dan SDP Wreck It Project",
        caption: "Dokumentasi panel distribusi tegangan rendah untuk pembagian dan pengamanan beban.",
        portrait: false,
      },
    ],
  },
  {
    id: "panduan-panel-ats-semarang",
    title: "Panduan Memilih dan Memasang Panel ATS Semarang untuk Genset",
    category: "Panel Listrik",
    excerpt:
      "Hal penting sebelum memasang panel ATS Semarang dan Kendal: cara menyesuaikan kapasitas genset, fitur interlock, integrasi ke LVMDP/SDP, serta perawatan rutin.",
    seoTitle: "Panel ATS Semarang: Panduan Memilih | Wreck It Project",
    seoDescription:
      "Panduan memilih dan memasang panel ATS Semarang untuk genset rumah, kantor, klinik, dan pabrik. Konsultasi panel ATS di Kendal dan Jawa Tengah.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/product/panel-ats-baru.jpg",
    imageAlt: "Panel ATS otomatis untuk perpindahan daya PLN ke genset di Semarang dan Kendal",
    keyTakeaways: [
      "Panel ATS genset mengalihkan daya secara otomatis antara sumber listrik utama dan cadangan tanpa memindahkan saklar manual.",
      "Sistem interlock wajib ada agar kedua sumber listrik tidak terhubung secara bersamaan.",
      "Kapasitas panel ATS harus diselaraskan dengan daya terpasang, kapasitas genset, dan panel distribusi bangunan.",
    ],
    sections: [
      {
        heading: "Mengapa Banyak Gedung & Pabrik Beralih ke Panel ATS?",
        paragraphs: [
          "Ketika listrik utama padam, pemindahan saklar manual memakan waktu dan berisiko bila tidak dilakukan dengan urutan yang tepat. Dengan panel ATS (Automatic Transfer Switch), perpindahan dari sumber utama ke genset dan kembali ke sumber utama berjalan otomatis melalui rangkaian kontrol.",
          "Kebutuhan panel ATS Semarang dan Kendal umumnya datang dari perkantoran, klinik, gudang, rumah pompa, pabrik, hingga hunian yang mengoperasikan genset cadangan.",
        ],
      },
      {
        heading: "Checklist Teknis Sebelum Memasang Panel ATS Genset",
        paragraphs: [
          "Agar instalasi panel ATS bekerja aman dan selaras dengan sistem distribusi yang sudah ada, pastikan poin-poin berikut sudah diperiksa:",
        ],
        bullets: [
          "Jenis jaringan listrik: apakah bangunan menggunakan sistem 1 phase atau 3 phase.",
          "Beban prioritas: tentukan apakah seluruh beban bangunan atau hanya jalur tertentu yang akan disuplai genset.",
          "Kapasitas arus dan pengaman: disesuaikan dengan daya sumber utama dan kapasitas keluaran genset.",
          "Sistem interlock: mekanisme pengaman agar sumber PLN dan genset tidak pernah aktif bertabrakan pada busbar yang sama.",
          "Akses ruang panel: pastikan penempatan panel aman dari kelembapan dan mudah diperiksa teknisi.",
        ],
      },
      {
        heading: "Integrasi Panel ATS dengan Panel LVMDP dan SDP",
        paragraphs: [
          "Keluaran dari panel ATS umumnya masuk ke panel distribusi utama (LVMDP) lalu diteruskan ke sub-panel (SDP) di tiap lantai atau zona. Penataan jalur yang jelas memudahkan pengujian perpindahan daya maupun penelusuran gangguan.",
          "Tim Wreck It Project melayani konsultasi, pengadaan, pemasangan, hingga pemeriksaan berkala panel ATS di Boja, Kendal, Semarang, dan area Jawa Tengah.",
        ],
      },
    ],
    relatedServiceIds: [
      "instalasi-listrik-baru",
      "perbaikan-instalasi-listrik",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-ats", "panel-lvmdp-sdp"],
    documentation: [
      {
        src: "/product/panel-ats-baru.jpg",
        alt: "Dokumentasi panel ATS otomatis untuk genset",
        caption: "Contoh panel ATS (Automatic Transfer Switch) yang digunakan untuk mengendalikan dua sumber listrik.",
        portrait: false,
      },
      {
        src: "/product/panel2.jpg",
        alt: "Komponen kontrol di dalam panel ATS Wreck It Project",
        caption: "Susunan rangkaian kontrol otomatis di bagian dalam panel ATS.",
        portrait: false,
      },
    ],
  },
  {
    id: "jasa-perbaikan-listrik-semarang",
    title: "Jasa Perbaikan Listrik Semarang: Penyebab Korsleting & Langkah Penanganan",
    category: "Perawatan & Keselamatan",
    excerpt:
      "Kenali penyebab umum gangguan arus dan korsleting listrik pada rumah, kantor, maupun pabrik, serta langkah aman sebelum tim jasa perbaikan listrik Semarang datang.",
    seoTitle: "Jasa Perbaikan Listrik Semarang | Wreck It Project",
    seoDescription:
      "Panduan jasa perbaikan listrik Semarang dan Kendal: penyebab umum korsleting, langkah aman sementara, dan cara teknisi menelusuri gangguan arus.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readTime: "4 menit baca",
    author: "Tim Wreck It Project",
    image: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
    imageAlt: "Teknisi jasa perbaikan listrik Semarang mengecek tegangan panel menggunakan clamp meter",
    keyTakeaways: [
      "Korsleting sering dipicu sambungan kabel longgar, isolasi menua, beban melebihi kapasitas jalur, atau masuknya air/kelembapan.",
      "Jangan memaksa menaikkan MCB yang berulang kali turun sebelum sumber gangguan dipastikan aman.",
      "Pemeriksaan menggunakan alat ukur membantu menemukan titik gangguan dan ketidakseimbangan fasa secara terukur.",
    ],
    sections: [
      {
        heading: "Penyebab Umum Gangguan Listrik di Rumah, Kantor, dan Pabrik",
        paragraphs: [
          "Saat lampu padam sebagian atau pengaman arus sering turun (trip), biasanya ada masalah spesifik pada jalur instalasi maupun komponen panel. Beberapa penyebab yang paling sering ditemui antara lain:",
        ],
        bullets: [
          "Beban berlebih pada satu grup jalur sehingga kapasitas kabel atau MCB tidak lagi mencukupi.",
          "Sambungan terminal di dalam panel, stop kontak, atau kotak sambung yang mulai longgar dan menimbulkan panas.",
          "Isolasi kabel yang getas atau terkelupas akibat usia pemakaian maupun gangguan fisik.",
          "Kelembapan atau rembesan air di area luar ruang, pompa, atau kotak sambungan kabel.",
          "Pada sistem 3 phase, beban yang tidak seimbang antar fasa sehingga memicu gangguan pada jalur tertentu.",
        ],
      },
      {
        heading: "Langkah Aman Sebelum Teknisi Tiba di Lokasi",
        paragraphs: [
          "Apabila Anda mengalami gangguan listrik atau mencurigai adanya korsleting, prioritaskan keselamatan penghuni dan bangunan:",
        ],
        bullets: [
          "Matikan MCB pada grup yang bermasalah atau saklar utama bila tercium bau panas/hangus.",
          "Cabut peralatan listrik yang sedang terhubung di jalur yang terdampak.",
          "Hindari menyentuh stop kontak, kabel terbuka, atau bagian panel yang terasa panas atau basah.",
          "Catat gejala awal (kapan mulai terjadi, alat apa yang menyala, dan bunyi/bau yang muncul) untuk mempercepat proses pengecekan.",
        ],
      },
      {
        heading: "Bagaimana Teknisi Menelusuri & Memperbaiki Gangguan?",
        paragraphs: [
          "Dalam layanan jasa perbaikan listrik Semarang, Kendal, dan Boja, tim Wreck It Project memeriksa kondisi visual terminal, mengukur tegangan serta arus beban menggunakan alat ukur seperti clamp meter digital, menelusuri jalur yang terindikasi bocor atau korsleting, dan memeriksa keseimbangan fasa pada panel distribusi.",
          "Butuh penanganan gangguan arus atau perbaikan korsleting listrik Semarang? Hubungi tim kami melalui WhatsApp atau halaman Kontak untuk menjadwalkan pengecekan lokasi.",
        ],
      },
    ],
    relatedServiceIds: [
      "perbaikan-instalasi-listrik",
      "inspeksi-perawatan-listrik",
    ],
    relatedProductIds: ["panel-ats", "panel-pompa", "panel-lvmdp-sdp"],
    documentation: [
      {
        src: "/dokumentasi/pengecekan-tegangan-panel-listrik-clamp-meter.jpeg",
        alt: "Teknisi mengukur tegangan terminal breaker panel listrik dengan clamp meter digital",
        caption: "Pengukuran tegangan pada terminal breaker di dalam panel menggunakan clamp meter digital untuk menelusuri gangguan.",
        portrait: true,
      },
      {
        src: "/dokumentasi/monitoring-panel-kontrol-purifikasi-oli-trafo.jpeg",
        alt: "Teknisi memantau indikator suhu dan parameter panel kontrol mesin purifikasi oli trafo",
        caption: "Pemantauan parameter operasional pada panel kontrol mesin purifikasi oli trafo saat inspeksi.",
        portrait: true,
      },
    ],
  },
];

export default articlesData;
