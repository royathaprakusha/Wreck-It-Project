import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import projectData from "../../../lib/data";

const ProductDetail = ({ params }) => {
  const product = projectData.find((item) => item.id === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="py-10 sm:py-14 lg:py-20">
      <div className="container">
        <Link
          href="/projects"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Kembali ke produk
        </Link>

        <article className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/45 lg:aspect-auto lg:min-h-[500px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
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
            <p className="max-w-[65ch] text-muted-foreground">
              {product.description}
            </p>
            <div className="mt-8">
              <a
                href="https://wa.me/6288803905669"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Konsultasi Produk</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default ProductDetail;
