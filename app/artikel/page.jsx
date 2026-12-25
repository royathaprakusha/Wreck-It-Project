import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import articlesData from "../../lib/articles";
import ArtikelList from "../../components/ArtikelList";
import {
  siteConfig,
  getBreadcrumbJsonLd,
  getArticlesCollectionJsonLd,
  buildWhatsAppUrl,
} from "../../lib/seo";

const artikelTitle = `Artikel Mekanikal & Elektrikal | ${siteConfig.name}`;
const artikelDescription =
  "Panduan teknis seputar panel ATS, LVMDP & SDP, kapasitor bank, perawatan instalasi listrik pabrik, dan tips memilih kontraktor mekanikal elektrikal.";

export const metadata = {
  title: {
    absolute: artikelTitle,
  },
  description: artikelDescription,
  alternates: {
    canonical: "/artikel",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: artikelTitle,
    description: artikelDescription,
    url: "/artikel",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Artikel mekanikal dan elektrikal Wreck It Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: artikelTitle,
    description: artikelDescription,
    images: [siteConfig.ogImage],
  },
};

const ArtikelPage = () => {
  const collectionJsonLd = getArticlesCollectionJsonLd(articlesData);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Artikel", path: "/artikel" },
  ]);

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya membaca artikel di website dan ingin berkonsultasi mengenai kebutuhan listrik atau panel.`
  );

  return (
    <section
      aria-labelledby="articles-page-heading"
      className="min-h-screen py-12 sm:py-16 lg:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      <div className="container">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Beranda
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-foreground" aria-current="page">
            Artikel
          </span>
        </nav>

        <div className="mb-10 max-w-[62ch] sm:mb-12">
          <h1 id="articles-page-heading" className="section-title mb-4">
            Artikel &amp; Panduan Teknis
          </h1>
          <p className="text-muted-foreground">
            Kumpulan panduan praktis seputar mekanikal, elektrikal, pemilihan panel listrik, efisiensi daya, serta inspeksi instalasi untuk rumah tangga, perkantoran, dan pabrik di Kendal, Semarang, Jawa Tengah, hingga Indonesia.
          </p>
        </div>

        <ArtikelList articles={articlesData} />

        <div className="mt-14 rounded-xl border border-border bg-tertiary/35 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-[56ch]">
            <h2 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl">
              Punya Pertanyaan Teknis untuk Bangunan Anda?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Konsultasikan kebutuhan instalasi listrik, tambah daya, perbaikan, atau pengadaan panel bersama tim {siteConfig.name}. {siteConfig.openingHoursDisplay}.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Konsultasi via WhatsApp</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="/layanan"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-border bg-card px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtikelPage;
