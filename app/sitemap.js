import projectData from "../lib/data";
import { siteConfig } from "../lib/seo";

export default function sitemap() {
  const lastModified = new Date("2026-12-12");

  const staticRoutes = [
    { url: siteConfig.url, lastModified },
    { url: `${siteConfig.url}/produk`, lastModified },
    { url: `${siteConfig.url}/kontak`, lastModified },
  ];

  const productRoutes = projectData.map((product) => ({
    url: `${siteConfig.url}/produk/${product.id}`,
    lastModified,
  }));

  return [...staticRoutes, ...productRoutes];
}
