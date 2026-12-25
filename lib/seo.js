import { siteConfig } from "../src/config/site";

export { siteConfig };

export const isPreviewDeployment =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

export function buildWhatsAppUrl(message) {
  if (!message) return siteConfig.whatsappUrl;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getLocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Electrician",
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
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.mapsUrl,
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

  // Honesty Gate: jangan masukkan nilai placeholder ke JSON-LD produksi.
  if (
    siteConfig.openingHours &&
    !siteConfig.openingHours.trim().startsWith("[")
  ) {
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
    url: `${siteConfig.url}/produk/${product.id}`,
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

export function getContactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/kontak#webpage`,
    url: `${siteConfig.url}/kontak`,
    name: `Kontak ${siteConfig.name}`,
    inLanguage: "id-ID",
    mainEntity: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function getCollectionPageJsonLd(products) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/produk#webpage`,
    url: `${siteConfig.url}/produk`,
    name: `Katalog Produk ${siteConfig.name}`,
    inLanguage: "id-ID",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}/produk/${product.id}`,
        name: product.name,
      })),
    },
  };
}

export function getServiceJsonLd(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription || service.description,
    url: `${siteConfig.url}/layanan/${service.id}`,
    serviceType: service.title,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: siteConfig.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };
}

export function getServicesCollectionJsonLd(services) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/layanan#webpage`,
    url: `${siteConfig.url}/layanan`,
    name: `Layanan Mekanikal & Elektrikal ${siteConfig.name}`,
    inLanguage: "id-ID",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: services.length,
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}/layanan/${service.id}`,
        name: service.title,
      })),
    },
  };
}

export function getArticleJsonLd(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    image: `${siteConfig.url}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: "id-ID",
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: article.author || siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/artikel/${article.id}`,
    },
  };
}

export function getArticlesCollectionJsonLd(articles) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/artikel#webpage`,
    url: `${siteConfig.url}/artikel`,
    name: `Artikel Mekanikal & Elektrikal ${siteConfig.name}`,
    inLanguage: "id-ID",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}/artikel/${article.id}`,
        name: article.title,
      })),
    },
  };
}
