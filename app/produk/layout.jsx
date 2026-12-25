import { siteConfig } from "../../lib/seo";

const produkTitle = `Panel Listrik Semarang & Katalog | ${siteConfig.name}`;
const produkDescription =
  "Katalog panel listrik Semarang dan Kendal: Panel ATS, Panel Pompa, Kapasitor Bank, LVMDP & SDP, Smart Home, dan Penangkal Petir.";
const produkImage = "/product/panel2.jpg";

export const metadata = {
  title: {
    absolute: produkTitle,
  },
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
        alt: "Katalog panel listrik Semarang Wreck It Project",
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
