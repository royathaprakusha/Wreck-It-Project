import { Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingSocialBar from "../components/FloatingSocialBar";
import {
  siteConfig,
  getLocalBusinessJsonLd,
  getWebSiteJsonLd,
} from "../lib/seo";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Wreck It Project",
  },
  description: siteConfig.description,
  keywords: [
    "jasa instalasi listrik semarang",
    "jasa perbaikan listrik semarang",
    "kontraktor listrik semarang",
    "panel ats semarang",
    "panel lvmdp sdp",
    "panel pompa",
    "penangkal petir elektrostatis semarang",
    "instalasi smart home semarang",
    "tambah daya listrik semarang",
    "wreck it project",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Tim teknisi instalasi listrik Wreck It Project Semarang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/wreck-it-logo.png",
    shortcut: "/wreck-it-logo.png",
    apple: "/wreck-it-logo.png",
  },
  verification: {
    google: "JJnPlHsHdheBoVTvxJTeBU25MPQPys9ZcSY-9_Lzt98",
  },
};

export default function RootLayout({ children }) {
  const localBusinessJsonLd = getLocalBusinessJsonLd();
  const webSiteJsonLd = getWebSiteJsonLd();

  return (
    <html lang="id" suppressHydrationWarning>
      <body className={outfit.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <Header />
          <FloatingSocialBar />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
