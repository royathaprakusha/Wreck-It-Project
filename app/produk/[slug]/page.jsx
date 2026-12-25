import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import projectData from "../../../lib/data";
import ProjectCard from "../../../components/ProjectCard";
import {
  getBreadcrumbJsonLd,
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

  const relatedProducts = projectData
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Produk", path: "/produk" },
    { name: product.name, path: `/produk/${product.id}` },
  ]);

  const waHref = buildWhatsAppUrl(
    `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai produk ${product.name}.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-20">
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
                    loading="eager"
                    decoding="async"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-contain p-4"
                  />
                </div>
              ))}
            </div>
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
