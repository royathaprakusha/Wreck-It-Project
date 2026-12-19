# Instruksi Redesign Website — Jasa Perbaikan & Instalasi Listrik

> Dokumen ini berisi instruksi teknis, UI/UX, arsitektur halaman, CRO, dan SEO untuk meredesign website jasa elektrikal/mekanikal **tanpa memasukkan data identitas perusahaan**. Semua data aktual perusahaan ditandai dengan `[PLACEHOLDER]` dan **wajib dikonfirmasi oleh pihak perusahaan** sebelum diisi ke produksi.

---

## 1. Aturan Umum & Cara Eksekusi Agent

1. **Jangan mengarang data perusahaan.** Biarkan seluruh nilai `[PLACEHOLDER]` apa adanya (atau simpan di satu file konfigurasi terpusat, misalnya `src/config/site.ts`) sampai pihak perusahaan mengonfirmasi data resminya.
2. **Padukan dengan sistem yang tersedia:**
   - **Visual & Token Desain:** Ikuti `DESIGN.md` di root proyek (jika ada).
   - **Copywriting & Konversi:** Gunakan skill `copywriting` dan `cro` untuk menjaga copy tegas, ringkas, dan fokus pada konversi.
   - **SEO & Struktur Teknis:** Gunakan skill `seo`, `seo-technical`, `seo-schema`, dan `seo-sitemap` untuk memvalidasi metadata, heading, sitemap, dan structured data.
3. **Prioritas Mobile-First.** Pastikan seluruh halaman nyaman dibaca dan dioperasikan pada lebar `375px` maupun desktop `1280px+`.

---

## 2. Perbaikan UI/UX & Responsivitas (Wajib)

### A. Floating Contact Bar (Mobile & Desktop)
- **Masalah sebelumnya:** Pada layar mobile (`375px`), floating contact bar vertikal di sisi kanan menimpa teks paragraf, tab navigasi, dan tombol `+` accordion.
- **Instruksi:**
  - Di **desktop (`>= 1024px`)**: boleh gunakan floating contact bar ramping dengan jarak aman dari konten utama (`z-index` tidak menutupi komponen interaktif).
  - Di **mobile (`< 1024px`)**: **hapus** floating bar vertikal di sisi kanan. Ganti dengan *bottom sticky bar* yang bersih (mis. 2 tombol: **WhatsApp** & **Telepon**) atau tombol aksi mengambang tunggal di pojok kanan bawah dengan `padding-bottom` tambahan pada halaman agar tidak menutupi teks maupun footer.

### B. Hero Section & Keterbacaan CTA
- **Masalah sebelumnya:** Tombol outline transparan di atas foto latar belakang dengan kontras tinggi sulit dibaca di layar mobile.
- **Instruksi:**
  - Tambahkan *gradient scrim / dark overlay* yang cukup kuat di belakang teks dan tombol hero (pastikan kontras teks memenuhi standar WCAG AA).
  - Gunakan 1 tombol **Primary CTA** solid kontras tinggi (mis. *Konsultasi / Hubungi Teknisi*) dan 1 tombol **Secondary CTA** dengan background semi-solid atau border jelas (bukan transparan murni di atas foto ramai).
  - Pastikan `<h1>` jelas, singkat, langsung menjelaskan layanan + area layanan (contoh struktur: `Jasa Instalasi & Perbaikan Listrik Profesional di [KOTA_AREA_LAYANAN]`).

### C. Animasi Scroll & Render Awal
- **Masalah sebelumnya:** Animasi *scroll-reveal* membuat beberapa judul `<h2>` sempat tidak terlihat (`hidden`/kosong) sebelum di-scroll.
- **Instruksi:**
  - Pastikan semua teks dan judul `<h2>` tetap ada di DOM dan mudah terbaca oleh pengguna maupun crawler tanpa bergantung pada animasi yang menahan `opacity: 0` terlalu lama.
  - Gunakan transisi halus yang ringan (`prefers-reduced-motion` dihormati). Jika memakai reveal animation, gunakan `viewport={{ once: true, amount: "some" }}` atau threshold rendah agar elemen tinggi/mobile tidak pernah tersangkut tersembunyi.

### D. Media, Lazy Loading & Kualitas Gambar
- **Masalah sebelumnya:** Beberapa gambar lazy-load (kartu produk & logo klien) sempat tampil kosong saat di-scroll cepat; ada foto produk dengan watermark kamera dan latar kurang rapi.
- **Instruksi:**
  - Beri ukuran eksplisit (`width` & `height` atau `aspect-ratio`) pada semua gambar untuk mencegah CLS (Cumulative Layout Shift).
  - Gunakan `loading="eager"` dan `fetchpriority="high"` untuk gambar hero (LCP), dan pastikan placeholder skeleton/blur rapi untuk gambar di bawah *fold*.
  - Gunakan format modern (**WebP / AVIF**) dengan kompresi yang baik.
  - Sediakan slot/panduan aset agar semua foto proyek bebas watermark kamera dan konsisten pencahayaan/framing-nya.
  - **Wajib isi atribut `alt` deskriptif** pada setiap gambar produk, hero, dan logo klien (contoh format: `alt="Logo [NAMA_KLIEN]"` atau `alt="[JENIS_LAYANAN] - [DESKRIPSI_SINGKAT]"`).

### E. Struktur DOM, Aksesibilitas & Navigasi
- **Masalah sebelumnya:** Terdapat `<main>` bersarang di dalam `<main>`, serta label menu `Produk` mengarah ke route `/projects`.
- **Instruksi:**
  - Pastikan hanya ada **satu** elemen `<main>` di setiap halaman.
  - Rapikan hirarki heading: tepat satu `<h1>` per halaman, diikuti `<h2>` untuk setiap section dan `<h3>` untuk sub-item/kartu.
  - Selaraskan **label navigasi dan URL route** (mis. `Produk` -> `/produk` atau `Proyek` -> `/proyek`; jika URL lama berubah, tambahkan redirect `301`).
  - Pastikan theme toggle (light/dark mode) memiliki kontras warna yang sama-sama lolos WCAG di kedua tema, terutama untuk border, tab aktif, dan teks sekunder.
  - Pastikan semua tombol ikon (menu mobile, theme toggle, close, WhatsApp, share) memiliki `aria-label` yang jelas.

---

## 3. Arsitektur Section Beranda & CRO

Susun beranda dari atas ke bawah dengan alur kepercayaan (*trust-first*) dan konversi:

1. **Header (`<header>`)**
   - Slot logo: `[LOGO_BRAND]` + teks `[NAMA_BRAND]` (pastikan ukuran jelas dan tidak terpotong di mobile).
   - Navigasi ringkas: `Beranda`, `Layanan`, `Produk` (atau `Proyek`), `Kontak`.
   - 1 tombol CTA utama: `Konsultasi` / `Hubungi Kami`.
   - Theme toggle (opsional, jika kontras light/dark sudah teruji).
2. **Hero Section**
   - Headline `<h1>` berbasis layanan utama + `[KOTA_AREA_LAYANAN]`.
   - Subheadline singkat (target segmen: rumah tangga, perkantoran, pabrik/industri, sistem distribusi).
   - Dual CTA (`Jelajahi Layanan` & `Lihat Produk/Proyek`).
   - Trust badges singkat (hanya isi fakta yang sudah dikonfirmasi perusahaan, mis. `[BADGE_KEUNGGULAN_1]`, `[BADGE_KEUNGGULAN_2]`).
3. **Profil Singkat / Tentang Kami**
   - Ringkasan layanan dan area jangkauan (`[AREA_LAYANAN]`).
   - Tab interaktif: `Profil` (menggunakan `[PLACEHOLDER]` dari config terpusat) & `Visi & Misi` (`[VISI]`, `[MISI_LIST]`).
4. **Layanan & Kapabilitas Inti (`#layanan`)**
   - Accordion atau grid kartu layanan utama dengan deskripsi ringkas, cakupan pekerjaan, dan tombol CTA ke konsultasi layanan tersebut.
   - Rapikan kapitalisasi dan konsistensi istilah teknis (KBBI/EYD rapi, hindari campuran huruf kecil pada sapaan resmi atau singkatan baku).
5. **Katalog Produk / Portofolio Proyek**
   - Kategori terstruktur (mis. *Panel*, *Smart Home*, *Penangkal Petir*, atau sesuai daftar final `[KATEGORI_PRODUK]`).
   - Kartu produk seragam: rasio foto konsisten, judul rapi, ringkasan 1–2 baris, tombol `Lihat Detail`.
6. **Alur Kerja / Proses Pengerjaan *(Rekomendasi Tambahan CRO)***
   - 3–4 langkah sederhana: *Konsultasi → Survei & Estimasi → Pengerjaan → Serah Terima & Garansi* (sesuaikan dengan SOP resmi perusahaan).
7. **Daftar Klien (`[CLIENT_LIST]`)**
   - Grid logo responsif dengan kontras merata (mis. grayscale halus yang berwarna saat hover) dan atribut `alt` lengkap.
8. **Testimoni / Studi Kasus *(Rekomendasi Tambahan CRO)***
   - Siapkan struktur komponen dengan placeholder `[TESTIMONI_LIST]` agar mudah diisi setelah data disetujui perusahaan.
9. **FAQ *(Rekomendasi Tambahan SEO & CRO)***
   - Pertanyaan umum yang relevan untuk calon klien (area layanan, cara konsultasi/survei, estimasi biaya, garansi pekerjaan) menggunakan `[FAQ_LIST]`.
10. **CTA Penutup & Form Konsultasi Singkat**
    - Form ringan (Nama, Jenis Layanan, Pesan/Lokasi) yang mengarahkan ke pesan WhatsApp terformat atau endpoint email `[ENDPOINT_FORM]`.
11. **Footer (`<footer>`)**
    - Tagline singkat, kolom Kontak (`[TELEPON_DISPLAY]`, `[EMAIL_RESMI]`, `[LINK_WHATSAPP]`), Lokasi (`[ALAMAT_KANTOR]`, `[KODE_POS]`), navigasi cepat, dan embed `[GOOGLE_MAPS_EMBED_URL]`.

---

## 4. Setup SEO Teknis & On-Page

### A. Metadata & Canonical (Setiap Halaman)
- `<html lang="id">`
- `<title>` unik per halaman (format: `[LAYANAN_UTAMA] [KOTA_AREA_LAYANAN] — [NAMA_BRAND]`).
- `<meta name="description">` unik, informatif, memuat kata kunci utama + ajakan bertindak (140–160 karakter).
- `<link rel="canonical" href="[DOMAIN_RESMI]/[PATH]">`.
- **Open Graph & Twitter Card:**
  - `og:type`, `og:title`, `og:description`, `og:url`, `og:image` (rasio `1200x630`), `og:locale="id_ID"`.
  - `twitter:card="summary_large_image"`.

### B. File Crawlability
- `robots.txt`: izinkan indexing untuk produksi dan cantumkan `Sitemap: [DOMAIN_RESMI]/sitemap.xml`.
- `sitemap.xml`: cantumkan semua halaman publik produksi (beranda, layanan, katalog, detail produk/proyek, kontak) menggunakan URL `[DOMAIN_RESMI]`.

### C. Structured Data (JSON-LD)
Siapkan template `LocalBusiness` (atau `Electrician` jika relevan) di layout/beranda dengan nilai placeholder dari config terpusat:

```json
{
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "[NAMA_BRAND]",
  "url": "[DOMAIN_RESMI]",
  "telephone": "[NOMOR_TELEPON_E164]",
  "email": "[EMAIL_RESMI]",
  "image": "[OG_IMAGE_URL]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[ALAMAT_JALAN]",
    "addressLocality": "[KOTA_AREA_LAYANAN]",
    "addressRegion": "[PROVINSI]",
    "postalCode": "[KODE_POS]",
    "addressCountry": "ID"
  },
  "areaServed": "[AREA_LAYANAN]",
  "openingHours": "[JAM_OPERASIONAL]"
}
```

### D. Konfigurasi Config Terpusat (Disarankan)
Buat satu file konfigurasi (mis. `src/config/site.ts`) yang menyimpan seluruh `[PLACEHOLDER]` di satu tempat agar tidak terjadi ketidaksesuaian antar-halaman saat perusahaan memberikan data final:
- `brandName`, `tagline`, `logoUrl`, `siteUrl`
- `contact`: `phoneDisplay`, `phoneE164`, `whatsappNumber`, `email`
- `location`: `streetAddress`, `district`, `city`, `province`, `postalCode`, `mapsEmbedUrl`
- `services`, `products`, `clients`, `faqs`, `testimonials`

### E. Catatan Deployment Vercel & Google Indexing
- Gunakan **custom domain** (`[DOMAIN_RESMI]`) jika ingin performa SEO jangka panjang lebih kuat dibanding subdomain `*.vercel.app`.
- Pastikan URL **Preview Deployment** tetap memakai header `X-Robots-Tag: noindex` bawaan Vercel agar tidak menimbulkan konten duplikat.
- Gunakan rendering **SSG / SSR** (mis. Next.js App Router / Astro) agar konten HTML langsung terbaca oleh crawler Google.
- Setelah rilis di domain produksi: verifikasi domain di **Google Search Console**, lalu submit `[DOMAIN_RESMI]/sitemap.xml`.

---

## 5. Checklist Verifikasi Sebelum Rilis (Definition of Done)

- [ ] Seluruh `[PLACEHOLDER]` sudah diganti dengan data resmi yang dikonfirmasi perusahaan (tidak ada data dummy tersisa).
- [ ] Tampilan diuji pada desktop (`1280x720`) dan mobile (`375x812`) — tidak ada elemen bertumpuk atau teks terpotong.
- [ ] Floating contact bar / sticky CTA di mobile tidak menutupi tab, accordion, teks, atau tombol footer.
- [ ] Semua judul `<h2>` tampil normal saat di-scroll maupun saat JS/animasi melambat.
- [ ] Tidak ada gambar kosong/blank, watermark kamera, atau `alt=""` pada gambar informatif/logo.
- [ ] Hanya ada 1 elemen `<main>` dan 1 elemen `<h1>` per halaman.
- [ ] `<link rel="canonical">`, Open Graph, `robots.txt`, `sitemap.xml`, dan JSON-LD valid.
- [ ] Label menu sesuai dengan tujuan URL route.
- [ ] Light mode & dark mode (jika dipertahankan) memiliki kontras teks yang nyaman dibaca.
