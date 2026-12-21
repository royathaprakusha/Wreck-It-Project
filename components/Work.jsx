"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Button } from "./ui/button";
import ProjectCard from "./ProjectCard";
import projectData from "../lib/data";
import { Reveal } from "./Reveal";

const panelProducts = projectData.filter((p) => p.category === "panel");
const smartHomeProducts = projectData.filter((p) => p.category === "smart home");
const lightningProducts = projectData.filter((p) => p.category === "penangkal petir");

const Work = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="produk"
      aria-labelledby="products-heading"
      className="border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[54ch]">
              <h2 id="products-heading" className="section-title mb-3">
                Panel &amp; Perangkat Proteksi Listrik
              </h2>
              <p className="text-muted-foreground">
                Pilihan panel distribusi, kontrol pompa, smart home, dan penangkal petir elektrostatis untuk kebutuhan hunian maupun industri.
              </p>
            </div>
            <Button
              variant="outline"
              asChild
              className="min-h-[44px] self-start rounded-lg px-5 md:self-auto"
            >
              <Link href="/produk" className="gap-2">
                Lihat Semua Produk <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>

        {/* 3 balanced category columns so controls sit directly on the Panel item */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {/* Category 1: Panel (slider + controls directly on this item) */}
          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Panel
              </h3>
              <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                0{activeIndex + 1} / 0{panelProducts.length}
              </span>
            </div>

            <div className="overflow-hidden">
              <Swiper
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                slidesPerView={1}
                spaceBetween={16}
              >
                {panelProducts.map((project) => (
                  <SwiperSlide key={project.id}>
                    <ProjectCard project={project} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Slide indicator directly below the Panel card (44px touch target) */}
            <div
              className="mt-2 flex items-center gap-1"
              aria-label="Navigasi slide panel"
            >
              {panelProducts.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => swiperRef.current?.slideTo(idx)}
                  aria-label={`Tampilkan ${item.name}`}
                  aria-current={activeIndex === idx ? "true" : undefined}
                  className="inline-flex min-h-[44px] items-center px-1"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-sm transition-[width,background-color] duration-300 ease-premium ${
                      activeIndex === idx
                        ? "w-8 bg-primary"
                        : "w-4 bg-border hover:bg-muted-foreground/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Category 2: Smart Home */}
          <div className="min-w-0">
            <div className="mb-5 border-b border-border pb-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Smart Home
              </h3>
            </div>
            <div className="space-y-6">
              {smartHomeProducts.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Category 3: Penangkal Petir */}
          <div className="min-w-0">
            <div className="mb-5 border-b border-border pb-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Penangkal Petir
              </h3>
            </div>
            <div className="space-y-6">
              {lightningProducts.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
