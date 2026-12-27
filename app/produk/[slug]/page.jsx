import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import projectData from "../../../lib/data";
import servicesData from "../../../lib/services";
import articlesData from "../../../lib/articles";
import ProjectCard from "../../../components/ProjectCard";
import {
  getBreadcrumbJsonLd,
  getProductJsonLd,
  getFaqJsonLd,
  buildWhatsAppUrl,
  siteConfig,
} from "../../../lib/seo";

function truncateDescription(text, maxLength = 155) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
  return cut.replace(/[.,;:\s]+$/, "");
}

export function generateStaticParams() {
  return projectData.map((product) => ({
    slug: product.id,
  }));
}

export function generateMetadata({ params }) {
  const product = projectData.find((item) => item.id === params.slug);

  if (!product) {
    return {
      title: "Produk Tidak Ditemukan",
    };
  }

  const fullTitle = product.seoTitle || `${product.name} | ${siteConfig.name}`;
  const description = truncateDescription(
    product.seoDescription || product.description,
    155
  );

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    alternates: {
      canonical: `/produk/${product.id}`,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: `/produk/${product.id}`,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 630,
          alt: `${product.name} — ${product.category}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [product.image],
    },
  };
}

const ProductDetail = ({ params }) => {
  const product = projectData.find((item) => item.id === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = product.relatedProductIds?.length
    ? product.relatedProductIds
        .map((id) => projectData.find((item) => item.id === id))
        .filter(Boolean)
    : projectData.filter((item) => item.id !== product.id).slice(0, 3);
  const relatedServices = servicesData.filter((service) =>
    product.relatedServiceIds?.includes(service.id)
  );
  const relatedArticles = articlesData.filter((article) =>
    product.relatedArticleIds?.includes(article.id)
  );

  // Google Product snippets wajib memiliki offers, review, atau aggregateRating.
  // Jangan memancarkan schema Product tanpa harga/ulasan nyata agar tidak memicu error GSC.
  const hasProductSnippetData = Boolean(
    product.offers || product.review || product.aggregateRating
  );
  const productJsonLd = hasProductSnippetData ? getProductJsonLd(product) : null;
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Produk", path: "/produk" },
    { name: product.name, path: `/produk/${product.id}` },
  ]);
  const faqJsonLd =
    product.productFaqs && product.productFaqs.length > 0
      ? getFaqJsonLd(product.productFaqs)
      : null;

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai produk ${product.name}.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-20">
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productJsonLd),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd),
          }}
        />
      )}
      <div className="container">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Beranda
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link href="/produk" className="transition-colors hover:text-primary">
            Produk
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-foreground" aria-current="page">
            {product.name}
          </span>
        </nav>

        <Link
          href="/produk"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Kembali ke produk
        </Link>

        <article className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/45 lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={product.image}
              alt={`${product.name} — ${product.category}`}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-contain p-6 sm:p-10"
              priority
            />
          </div>

          <div className="flex flex-col justify-center border-t border-border pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {product.category}
            </p>
            <h1 className="h2 mb-6">{product.name}</h1>
            <p className="max-w-[65ch] leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <span>Konsultasi Produk</span>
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
        </article>

        {product.technicalHighlights && product.technicalHighlights.length > 0 && (
          <div className="mt-12 border-t border-border pt-10">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Ringkasan Teknis
            </h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {product.technicalHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <dt className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed text-foreground sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {(product.functionPoints?.length > 0 || product.applications?.length > 0) && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {product.functionPoints?.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-lg font-semibold text-foreground sm:text-xl">
                  Fungsi Utama
                </h2>
                <ul className="space-y-3">
                  {product.functionPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      <Check
                        size={17}
                        className="mt-1 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.applications?.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-lg font-semibold text-foreground sm:text-xl">
                  Aplikasi Penggunaan
                </h2>
                <ul className="space-y-3">
                  {product.applications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {product.gallery && product.gallery.length > 1 && (
          <div className="mt-12 border-t border-border pt-10">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Dokumentasi Foto
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.gallery.map((src, idx) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/45"
                >
                  <Image
                    src={src}
                    alt={`${product.name} — foto dokumentasi ${idx + 1}`}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-contain p-4"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {product.productFaqs && product.productFaqs.length > 0 && (
          <div className="mt-12 border-t border-border pt-10">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Pertanyaan Seputar {product.name}
            </h2>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {product.productFaqs.map((faq) => (
                <details key={faq.id} className="group p-5 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground transition-colors hover:text-primary">
                    <span>{faq.question}</span>
                    <Plus
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 max-w-[70ch] pr-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}

        {relatedServices.length > 0 && (
          <div className="mt-12 border-t border-border pt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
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
                    <span className="font-semibold text-foreground">
                      {service.title}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      Lihat detail <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {relatedArticles.length > 0 && (
          <div className="mt-12 border-t border-border pt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                Panduan Terkait
              </h2>
              <Link
                href="/artikel"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Semua artikel
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedArticles.map((article) => (
                <li key={article.id}>
                  <Link
                    href={`/artikel/${article.id}`}
                    className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
                  >
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                        {article.category}
                      </p>
                      <span className="font-semibold leading-snug text-foreground">
                        {article.title}
                      </span>
                    </div>
                    <span className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      Baca panduan →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Produk Lainnya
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
      </div>
    </section>
  );
};

export default ProductDetail;
