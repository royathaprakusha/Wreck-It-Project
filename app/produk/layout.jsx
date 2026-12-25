import { siteConfig } from "../../lib/seo";

const produkTitle = `Katalog Produk Panel, Smart Home & Penangkal Petir | ${siteConfig.name}`;
const produkDescription =
  "Lihat katalog produk Wreck It Project: Panel ATS, Panel Pompa, Kapasitor Bank, Panel LVMDP & SDP, Smart Home, dan Penangkal Petir untuk Kendal dan Semarang.";
const produkImage = "/product/panel2.jpg";

export const metadata = {
  title: "Katalog Produk Panel, Smart Home & Penangkal Petir",
  description: produkDescription,
  alternates: {
    canonical: "/produk",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: produkTitle,
    description: produkDescription,
    url: "/produk",
    images: [
      {
        url: produkImage,
        width: 1200,
        height: 630,
        alt: "Katalog panel dan produk elektrikal Wreck It Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: produkTitle,
    description: produkDescription,
    images: [produkImage],
  },
};

export default function ProdukLayout({ children }) {
  return children;
}
