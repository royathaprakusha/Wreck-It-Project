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
      aria-labelledby="products-heading"
      className="border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[52ch]">
              <h2 id="products-heading" className="section-title mb-3">
                Produk Untuk Anda
              </h2>
              <p className="text-muted-foreground">
                Kami berikan produk berkualitas tinggi, Silahkan anda melihat produk-produk kami lainnya.
              </p>
            </div>
            <Button
              variant="outline"
              asChild
              className="min-h-[44px] self-start rounded-lg px-5 md:self-auto"
            >
              <Link href="/projects" className="gap-2">
                Lihat Semua Produk <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>

        {/* Category 1: Panel (1 product per slide, swipeable, segmented bar indicator) */}
        <div className="mb-12 sm:mb-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-3">
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Panel
            </h3>

            {/* Segmented bar + numeric slide indicator */}
            <div className="flex items-center gap-3" aria-label="Indikator slide panel">
              <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                0{activeIndex + 1} / 0{panelProducts.length}
              </span>
              <div className="flex items-center gap-1.5">
                {panelProducts.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => swiperRef.current?.slideTo(idx)}
                    aria-label={`Tampilkan ${item.name}`}
                    className={`h-1.5 rounded-sm transition-all duration-300 ease-premium ${
                      activeIndex === idx
                        ? "w-8 bg-primary"
                        : "w-4 bg-border hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-md overflow-hidden">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              slidesPerView={1}
              spaceBetween={20}
            >
              {panelProducts.map((project) => (
                <SwiperSlide key={project.id}>
                  <ProjectCard project={project} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Category 2 & 3: Smart Home & Penangkal Petir (compact below Panel) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-5 border-b border-border pb-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Smart Home
              </h3>
            </div>
            <div className="max-w-md">
              {smartHomeProducts.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 border-b border-border pb-3">
              <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Penangkal Petir
              </h3>
            </div>
            <div className="max-w-md">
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
