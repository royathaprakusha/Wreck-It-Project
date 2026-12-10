import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[76svh] items-center overflow-hidden bg-[#0f1a17] pb-20 pt-14 text-white sm:min-h-[80svh] sm:pb-28 sm:pt-20"
    >
      {/* Full-bleed background photography */}
      <Image
        src="/hero/hero.jpg"
        alt="Tim teknisi instalasi listrik Wreck It Project"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* High-contrast dark gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0f1a17]/80 via-[#0f1a17]/68 to-[#0f1a17]/88"
      />

      <div className="container relative z-10">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 id="hero-heading" className="h1 text-white">
            Kami siap menyelesaikan permasalahan anda
          </h1>

          <p className="mx-auto mt-5 max-w-[52ch] text-base leading-relaxed text-white/80 sm:text-lg">
            Pilih teknisi yang tepat untuk menyelesaikan permasalahan elektrikal anda — rumah tangga, pabrik, perkantoran, dan sistem distribusi.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="min-h-[46px] rounded-lg bg-primary px-6 text-primary-foreground hover:bg-primary/90"
            >
              <Link href="#layanan" className="gap-2">
                <span>Jelajahi layanan</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="min-h-[46px] rounded-lg border-white/30 bg-white/10 px-6 text-white hover:bg-white hover:text-[#0f1a17]"
            >
              <Link href="/projects" className="gap-2">
                <span>Lihat produk</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Seamless SVG Wave Transition (overlaps -2px to eliminate any mobile subpixel gap) */}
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
