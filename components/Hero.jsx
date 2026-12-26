import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { siteConfig, buildWhatsAppUrl } from "../lib/seo";

const Hero = () => {
  const waHref = buildWhatsAppUrl(
    "Halo Wreck It Project, saya ingin berkonsultasi mengenai instalasi atau perbaikan listrik."
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[70svh] items-center overflow-hidden bg-[#0c1614] pb-20 pt-14 text-white sm:min-h-[78svh] sm:pb-28 sm:pt-20"
    >
      {/* Full-bleed background photography */}
      <Image
        src="/hero/hero-baru.jpeg"
        alt="Tim teknisi instalasi listrik Wreck It Project di lokasi proyek"
        fill
        priority
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* High-contrast dark gradient scrim for WCAG AA legibility over photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0c1614]/88 via-[#0c1614]/76 to-[#0c1614]/92"
      />

      <div className="container relative z-10">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 id="hero-heading" className="h1 text-white">
            Jasa Instalasi &amp; Perbaikan Listrik di Semarang
          </h1>

          <p className="mx-auto mt-5 max-w-[56ch] text-base leading-relaxed text-white/90 sm:text-lg">
            Wreck It Project berbasis di Boja, Kendal — melayani jasa mekanikal dan elektrikal, instalasi listrik baru, tambah daya, perbaikan gangguan arus, serta panel ATS dan LVMDP untuk rumah, kantor, dan pabrik di Semarang, Jawa Tengah, hingga Indonesia.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              className="min-h-[48px] rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="gap-2"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </Button>

            <Button
              variant="outline"
              asChild
              className="min-h-[48px] rounded-lg border-white/75 bg-[#0c1614]/70 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-[#0c1614] focus-visible:ring-white focus-visible:ring-offset-[#0c1614] active:scale-[0.98]"
            >
              <Link href="/produk">
                <span>Lihat Katalog Produk</span>
              </Link>
            </Button>
          </div>

          <p className="mt-5 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
            Berdiri sejak 4 Juli 2020 · Boja, Kendal ·{" "}
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="underline decoration-white/50 underline-offset-4 transition-colors hover:text-white"
            >
              {siteConfig.phone}
            </a>
          </p>
        </div>
      </div>

      {/* Seamless SVG Wave Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] left-0 right-0 z-10 w-full leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-10 w-full fill-background sm:h-16 md:h-20"
        >
          <path d="M0,96 L0,64 Q720,-24 1440,64 L1440,96 Z" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
