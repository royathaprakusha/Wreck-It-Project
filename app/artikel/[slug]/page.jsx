import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  User,
} from "lucide-react";
import articlesData from "../../../lib/articles";
import servicesData from "../../../lib/services";
import projectData from "../../../lib/data";
import ProjectCard from "../../../components/ProjectCard";
import DocumentationGallery from "../../../components/DocumentationGallery";
import {
  siteConfig,
  getArticleJsonLd,
  getBreadcrumbJsonLd,
  buildWhatsAppUrl,
} from "../../../lib/seo";

function truncateDescription(text, maxLength = 155) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[.,;:\s]+$/, "");
}

function formatDateId(dateString) {
  return new Date(`${dateString}T00:00:00+07:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.id,
  }));
}

export function generateMetadata({ params }) {
  const article = articlesData.find((item) => item.id === params.slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan",
    };
  }

  const fullTitle = article.seoTitle || `${article.title} | ${siteConfig.name}`;
  const description = truncateDescription(
    article.seoDescription || article.excerpt,
    155
  );

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    alternates: {
      canonical: `/artikel/${article.id}`,
    },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: `/artikel/${article.id}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [article.image],
    },
  };
}

const ArticleDetailPage = ({ params }) => {
  const article = articlesData.find((item) => item.id === params.slug);

  if (!article) {
    notFound();
  }

  const relatedServices = servicesData.filter((service) =>
    article.relatedServiceIds?.includes(service.id)
  );
  const relatedProducts = projectData.filter((product) =>
    article.relatedProductIds?.includes(product.id)
  );
  const otherArticles = articlesData
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  const articleJsonLd = getArticleJsonLd(article);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Artikel", path: "/artikel" },
    { name: article.title, path: `/artikel/${article.id}` },
  ]);

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya membaca artikel "${article.title}" dan ingin berkonsultasi lebih lanjut.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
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
          <Link href="/artikel" className="transition-colors hover:text-primary">
            Artikel
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-foreground" aria-current="page">
            {article.category}
          </span>
        </nav>

        <Link
          href="/artikel"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Kembali ke daftar artikel
        </Link>

        <article className="mx-auto max-w-[78ch]">
          <header className="mb-8 sm:mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {article.category}
            </p>
            <h1 className="h2 mb-5 text-balance">{article.title}</h1>
            <p className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-3.5 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <User size={14} aria-hidden="true" className="text-primary" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" className="text-primary" />
                <time dateTime={article.publishedAt}>
                  {formatDateId(article.publishedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" className="text-primary" />
                {article.readTime}
              </span>
            </div>
          </header>

          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted/45">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 780px, 100vw"
              className="object-cover"
            />
          </div>

          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="mb-10 rounded-xl border border-border bg-tertiary/35 p-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                Ringkasan Utama
              </h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-foreground sm:text-base">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="mb-3.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 text-base leading-relaxed text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && section.table.headers?.length > 0 && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-card">
                    <table className="w-full border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-border bg-tertiary/45">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-3 font-semibold text-foreground"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cellIdx === 0
                                    ? "font-medium text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.links && section.links.length > 0 && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Baca juga:{" "}
                    {section.links.map((item, idx) => (
                      <span key={item.href}>
                        <Link
                          href={item.href}
                          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                        {idx < section.links.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </p>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-2 text-xl font-semibold text-foreground">
              Butuh Bantuan di Lokasi Anda?
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tim {siteConfig.name} melayani konsultasi, survei, instalasi, perbaikan, dan pengadaan panel di Kendal, Semarang, Jawa Tengah, hingga kerja sama proyek di Indonesia.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                href="/kontak"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-border bg-background px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Kirim Pesan
              </Link>
            </div>
          </div>
        </article>

        {article.documentation && article.documentation.length > 0 && (
          <DocumentationGallery
            items={article.documentation}
            heading="Dokumentasi Pengerjaan"
          />
        )}

        {relatedServices.length > 0 && (
          <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Layanan Terkait
              </h2>
              <Link
                href="/layanan"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Lihat semua layanan
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/layanan/${service.id}`}
                    className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
                  >
                    <div>
                      <span className="font-semibold text-foreground">
                        {service.title}
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {service.specs}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      Lihat detail <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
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
              {relatedProducts.map((product) => (
                <ProjectCard key={product.id} project={product} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Artikel Lainnya
            </h2>
            <Link
              href="/artikel"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Semua artikel
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherArticles.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/artikel/${item.id}`}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {item.category}
                    </p>
                    <span className="font-semibold leading-snug text-foreground">
                      {item.title}
                    </span>
                  </div>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    Baca artikel →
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

export default ArticleDetailPage;
