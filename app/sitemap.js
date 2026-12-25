import projectData from "../lib/data";
import servicesData from "../lib/services";
import articlesData from "../lib/articles";
import { siteConfig } from "../lib/seo";

export default function sitemap() {
  const lastModified = new Date("2026-12-25");

  const staticRoutes = [
    { url: siteConfig.url, lastModified },
    { url: `${siteConfig.url}/layanan`, lastModified },
    { url: `${siteConfig.url}/produk`, lastModified },
    { url: `${siteConfig.url}/artikel`, lastModified },
    { url: `${siteConfig.url}/kontak`, lastModified },
  ];

  const serviceRoutes = servicesData.map((service) => ({
    url: `${siteConfig.url}/layanan/${service.id}`,
    lastModified,
  }));

  const productRoutes = projectData.map((product) => ({
    url: `${siteConfig.url}/produk/${product.id}`,
    lastModified,
  }));

  const articleRoutes = articlesData.map((article) => ({
    url: `${siteConfig.url}/artikel/${article.id}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...articleRoutes];
}
