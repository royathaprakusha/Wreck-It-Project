"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

const ArtikelList = ({ articles }) => {
  const categories = [
    "Semua",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter kategori artikel"
        className="mb-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {filtered.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-primary/50"
          >
            <Link
              href={`/artikel/${article.id}`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-muted/45"
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="font-semibold uppercase tracking-[0.12em] text-primary">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="mb-3 text-lg font-semibold leading-snug text-foreground sm:text-xl">
                <Link
                  href={`/artikel/${article.id}`}
                  className="transition-colors hover:text-primary"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>

              <Link
                href={`/artikel/${article.id}`}
                className="inline-flex min-h-[40px] items-center gap-2 border-t border-border pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-primary"
              >
                <span>Baca panduan</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ArtikelList;
