"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Reveal } from "./Reveal";

const clients = [
  { image: "/clients/erp-rm.png", name: "PT. ERPI" },
  { image: "/clients/global-perkasa.jpeg", name: "CV. GLOBAL PERKASA" },
  { image: "/clients/haistar-rm.png", name: "PT. HAISTAR" },
  { image: "/clients/juki.png", name: "PT. JUKI SINGAPORE INDONESIA" },
  { image: "/clients/ojk.png", name: "OTORITAS JASA KEUANGAN" },
  { image: "/clients/stefanie.png", name: "KLINIK STEFANIE" },
  { image: "/clients/kristal-indo-sentosa.jpg", name: "CV. KRISTAL INDO SENTOSA" },
  { image: "/clients/ych.png", name: "PT. YCH" },
  { image: "/clients/star-ice.jpeg", name: "PT. STAR ICE" },
  { image: "/clients/bitratex.png", name: "PT. BITRATEX INDUSTRIE" },
  { image: "/clients/bank-mandiri.png", name: "BANK MANDIRI" },
  { image: "/clients/taman-bintang.png", name: "TAMAN BINTANG - PSIKOLOGI DAN TERAPI ANAK" },
  { image: "/clients/smm.png", name: "SSM (Sekolah Murid Merdeka)" },
  { image: "/clients/esb.png", name: "PT. ESENSI SOLUSI BUANA (ESB)" },
  { image: "/clients/sindoro.png", name: "PT. SINDORO" },
  { image: "/clients/cafe-cons.png", name: "CAFE CONS" },
];

const ITEMS_PER_SLIDE = 8; // 2x4 grid on desktop, 4x2 on mobile
const clientSlides = [];
for (let i = 0; i < clients.length; i += ITEMS_PER_SLIDE) {
  clientSlides.push(clients.slice(i, i + ITEMS_PER_SLIDE));
}

const Reviews = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="clients-heading"
      className="border-t border-border py-16 sm:py-20"
    >
      <div className="container">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div className="max-w-[54ch]">
              <h2 id="clients-heading" className="section-title mb-3">
                Dipercaya Perusahaan dan Instansi
              </h2>
              <p className="text-muted-foreground">
                Sebagian mitra sektor industri, keuangan, pendidikan, kuliner, dan layanan kesehatan yang telah bekerja sama dengan kami.
              </p>
            </div>
            <span className="text-xs font-semibold tabular-nums text-muted-foreground">
              0{activeIndex + 1} / 0{clientSlides.length}
            </span>
          </div>
        </Reveal>

        <div className="overflow-hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            slidesPerView={1}
            spaceBetween={24}
          >
            {clientSlides.map((slideClients, slideIdx) => (
              <SwiperSlide key={slideIdx}>
                <ul className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 lg:grid-cols-4">
                  {slideClients.map(({ image, name }) => (
                    <li
                      className="group flex min-h-[156px] flex-col items-center justify-center gap-3.5 border-b border-r border-border bg-card/50 px-4 py-5 text-center transition-colors duration-300 hover:bg-card sm:min-h-[164px]"
                      key={name}
                    >
                      <div className="flex h-[72px] w-full max-w-[176px] items-center justify-center overflow-hidden rounded-lg bg-white px-3.5 py-2.5 ring-1 ring-inset ring-black/5 dark:bg-white/95">
                        <Image
                          src={image}
                          width={180}
                          height={96}
                          loading="eager"
                          decoding="async"
                          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 26vw, 40vw"
                          alt={`Logo ${name}`}
                          className="h-auto max-h-full w-auto max-w-full object-contain opacity-85 grayscale transition-[filter,opacity,transform] duration-300 ease-premium group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                        />
                      </div>
                      <span className="line-clamp-2 min-h-[2rem] text-[0.7rem] font-semibold leading-snug text-muted-foreground sm:text-xs">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Slide indicator directly below the client logo grid (44px touch target) */}
        <div
          className="mt-3 flex items-center justify-center gap-1"
          aria-label="Navigasi slide klien"
        >
          {clientSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => swiperRef.current?.slideTo(idx)}
              aria-label={`Tampilkan daftar klien halaman ${idx + 1}`}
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
    </section>
  );
};

export default Reviews;
