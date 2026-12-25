import Link from "next/link";
import { ArrowRight, ChevronRight, Wrench, Settings, ClipboardPlus, Lightbulb } from "lucide-react";
import servicesData from "../../lib/services";
import {
  siteConfig,
  getBreadcrumbJsonLd,
  getServicesCollectionJsonLd,
  buildWhatsAppUrl,
} from "../../lib/seo";

const iconMap = {
  ClipboardPlus,
  Lightbulb,
  Settings,
  Wrench,
};

const layananTitle = `Layanan Mekanikal & Elektrikal | ${siteConfig.name}`;
const layananDescription =
  "Layanan kontraktor mekanikal elektrikal dan jasa instalasi mekanikal & listrik di Kendal, Semarang, Jawa Tengah, serta proyek di Indonesia.";

export const metadata = {
  title: {
    absolute: layananTitle,
  },
  description: layananDescription,
  alternates: {
    canonical: "/layanan",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: layananTitle,
    description: layananDescription,
    url: "/layanan",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Layanan mekanikal dan elektrikal Wreck It Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: layananTitle,
    description: layananDescription,
    images: [siteConfig.ogImage],
  },
};

const LayananPage = () => {
  const collectionJsonLd = getServicesCollectionJsonLd(servicesData);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Layanan", path: "/layanan" },
  ]);

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai layanan mekanikal dan elektrikal.`
  );

  return (
    <section
      aria-labelledby="services-page-heading"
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
            Layanan
          </span>
        </nav>

        <div className="mb-10 max-w-[60ch] sm:mb-12">
          <h1 id="services-page-heading" className="section-title mb-4">
            Layanan Mekanikal &amp; Elektrikal
          </h1>
          <p className="text-muted-foreground">
            Sebagai kontraktor mekanikal elektrikal berbasis di Boja, Kabupaten Kendal, {siteConfig.name} menyediakan jasa instalasi mekanikal dan elektrikal, tambah daya, perbaikan gangguan arus, serta perawatan instalasi di Kendal, Semarang, Jawa Tengah, dan Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.iconName] || Wrench;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/50 sm:p-8"
              >
                <div>
                  <Icon
                    size={24}
                    strokeWidth={1.7}
                    className="mb-5 text-primary"
                    aria-hidden="true"
                  />
                  <h2 className="mb-3 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {service.title}
                  </h2>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {service.description}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {service.specs}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-5">
                  <Link
                    href={`/layanan/${service.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary"
                  >
                    <span>Lihat detail layanan</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 rounded-xl border border-border bg-tertiary/35 p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-[56ch]">
            <h2 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl">
              Butuh Konsultasi Pekerjaan di Lokasi Anda?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Sampaikan jenis bangunan, lokasi, dan kendala atau kebutuhan instalasi Anda. {siteConfig.openingHoursDisplay}.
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
              href="/produk"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-border bg-card px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Lihat Katalog Produk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LayananPage;
