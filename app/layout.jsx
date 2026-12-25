import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingSocialBar from "../components/FloatingSocialBar";
import {
  siteConfig,
  isPreviewDeployment,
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
    index: !isPreviewDeployment,
    follow: !isPreviewDeployment,
    googleBot: {
      index: !isPreviewDeployment,
      follow: !isPreviewDeployment,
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
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="id" suppressHydrationWarning>
      <body className={outfit.className}>
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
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
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
          >
            Lewati ke konten utama
          </a>
          <Header />
          <FloatingSocialBar />
          <main id="main-content" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
