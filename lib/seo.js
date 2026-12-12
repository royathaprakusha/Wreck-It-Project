export const siteConfig = {
  name: "Wreck It Project",
  legalName: "Wreck It Project",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://wreckitproject.com",
  title: "Wreck It Project — Jasa Instalasi, Perbaikan & Panel Listrik Semarang",
  description:
    "Jasa instalasi listrik baru, tambah daya, perbaikan korsleting, inspeksi panel ATS/LVMDP, smart home, dan penangkal petir di Semarang dan Jawa Tengah sejak 2020.",
  locale: "id_ID",
  phone: "+62 888-0390-5669",
  phoneRaw: "+6288803905669",
  whatsappNumber: "6288803905669",
  whatsappUrl: "https://wa.me/6288803905669",
  email: "info@circleengineering.com",
  foundingDate: "2020-07-04",
  openingHours: "[JAM_OPERASIONAL]",
  address: {
    streetAddress: "Sendangguwo RT 10/01, Kec. Tembalang",
    addressLocality: "Kota Semarang",
    addressRegion: "Jawa Tengah",
    postalCode: "52304",
    addressCountry: "ID",
  },
  areaServed: ["Semarang", "Jawa Tengah", "Indonesia"],
  ogImage: "/hero/hero.jpg",
  logo: "/wreck-it-logo.png",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.978146928554!2d110.4578907!3d-7.0118528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708d8d67d2f851%3A0x8ecb685a7256f336!2sCircle%20Engineering!5e0!3m2!1sen!2sid!4v1714222815512!5m2!1sen!2sid",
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
        "Kantor kami berada di Tembalang, Kota Semarang. Kami melayani pekerjaan di Semarang, Jawa Tengah, serta kerja sama proyek perusahaan dan instansi di Indonesia.",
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
      id: "garansi",
      question: "Bagaimana ketentuan garansi produk dan pengerjaan?",
      answer:
        "Sesuai misi perusahaan, produk yang kami sediakan disertai garansi dan layanan purna jual. Rincian durasi serta cakupan garansi dikonfirmasi pada dokumen penawaran ([DETAIL_GARANSI]).",
    },
  ],
  // Isi setelah perusahaan mengonfirmasi kutipan testimoni resmi.
  testimonials: [],
};

export function buildWhatsAppUrl(message) {
  if (!message) return siteConfig.whatsappUrl;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getLocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ElectricalContractor",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    description: siteConfig.description,
    foundingDate: siteConfig.foundingDate,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    areaServed: siteConfig.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneRaw,
      email: siteConfig.email,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    },
  };

  if (siteConfig.openingHours && !siteConfig.openingHours.startsWith("[")) {
    schema.openingHours = siteConfig.openingHours;
  }

  return schema;
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "id-ID",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getProductJsonLd(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.trim(),
    category: product.category,
    image: `${siteConfig.url}${product.image}`,
    url: `${siteConfig.url}/projects/${product.id}`,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
  };
}

export function getBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs = siteConfig.faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
