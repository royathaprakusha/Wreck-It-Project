import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Check,
  Wrench,
  Settings,
  ClipboardPlus,
  Lightbulb,
} from "lucide-react";
import servicesData from "../../../lib/services";
import projectData from "../../../lib/data";
import ProjectCard from "../../../components/ProjectCard";
import DocumentationGallery from "../../../components/DocumentationGallery";
import {
  siteConfig,
  getServiceJsonLd,
  getBreadcrumbJsonLd,
  buildWhatsAppUrl,
} from "../../../lib/seo";

const iconMap = {
  ClipboardPlus,
  Lightbulb,
  Settings,
  Wrench,
};

function truncateDescription(text, maxLength = 155) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[.,;:\s]+$/, "");
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.id,
  }));
}

export function generateMetadata({ params }) {
  const service = servicesData.find((item) => item.id === params.slug);

  if (!service) {
    return {
      title: "Layanan Tidak Ditemukan",
    };
  }

  const fullTitle = service.seoTitle || `${service.title} | ${siteConfig.name}`;
  const description = truncateDescription(
    service.seoDescription || service.description,
    155
  );

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    alternates: {
      canonical: `/layanan/${service.id}`,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: `/layanan/${service.id}`,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${service.title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}

const ServiceDetailPage = ({ params }) => {
  const service = servicesData.find((item) => item.id === params.slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.iconName] || Wrench;
  const relatedProducts = projectData.filter((p) =>
    service.relatedProductIds.includes(p.id)
  );
  const otherServices = servicesData.filter((item) => item.id !== service.id);

  const serviceJsonLd = getServiceJsonLd(service);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Layanan", path: "/layanan" },
    { name: service.title, path: `/layanan/${service.id}` },
  ]);

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai layanan ${service.title}.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd),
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
          <Link href="/layanan" className="transition-colors hover:text-primary">
            Layanan
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-foreground" aria-current="page">
            {service.title}
          </span>
        </nav>

        <Link
          href="/layanan"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Kembali ke daftar layanan
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <Icon
              size={28}
              strokeWidth={1.7}
              className="mb-4 text-primary"
              aria-hidden="true"
            />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {service.specs}
            </p>
            <h1 className="h2 mb-5 max-w-[20ch]">{service.title}</h1>
            <p className="max-w-[64ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                href="/kontak"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-border bg-card px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Kirim Pesan
              </Link>
            </div>
          </div>

          <div className="space-y-8 rounded-xl border border-border bg-card p-6 sm:p-8">
            <div>
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                Ruang Lingkup Pekerjaan
              </h2>
              <ul className="space-y-3">
                {service.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    <Check
                      size={17}
                      className="mt-1 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                Jenis Bangunan &amp; Sektor
              </h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground sm:text-base">
                {service.segments.map((segment) => (
                  <li key={segment} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{segment}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {service.documentation && service.documentation.length > 0 && (
          <DocumentationGallery
            items={service.documentation}
            heading="Dokumentasi Pengerjaan"
          />
        )}

        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Produk Terkait
              </h2>
              <Link
                href="/produk"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Lihat semua produk
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Layanan Lainnya
          </h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherServices.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/layanan/${item.id}`}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <span className="font-semibold text-foreground">
                    {item.title}
                  </span>
                  <span className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    Lihat detail →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailPage;
