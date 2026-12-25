import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../lib/seo";

const Footer = () => {
  const waHref = buildWhatsAppUrl(
    "Halo Wreck It Project, saya ingin berkonsultasi mengenai kebutuhan instalasi atau perbaikan listrik."
  );

  return (
    <footer className="relative overflow-hidden rounded-t-[1.75rem] bg-secondary pb-28 pt-14 text-secondary-foreground sm:rounded-t-[3.5rem] sm:pt-18 lg:rounded-t-[4.5rem] lg:pb-12">
      {/* Subtle reduced top-center ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, hsla(175, 72%, 38%, 0.06), transparent 72%)",
        }}
      />

      <div className="container relative z-10">
        {/* Closing Statement */}
        <div className="border-b border-secondary-foreground/15 pb-9 sm:pb-11">
          <p className="h2 max-w-[20ch] text-secondary-foreground">
            Presisi elektrikal untuk keandalan jangka panjang.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[0.9fr_1fr_1.1fr] lg:gap-12 lg:py-14">
          <div className="min-w-0">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/75">
              Kontak
            </h2>
            <ul className="space-y-3 text-sm text-secondary-foreground/90 sm:text-base">
              <li>
                <span className="block text-xs text-secondary-foreground/75">Telepon</span>
                <a
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-white"
                  href={`tel:${siteConfig.phoneRaw}`}
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs text-secondary-foreground/75">Email</span>
                <a
                  className="inline-flex min-h-[44px] items-center break-all transition-colors hover:text-white"
                  href={`mailto:${siteConfig.email}`}
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#5eead4] underline decoration-[#5eead4]/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Chat WhatsApp</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/75">
              Lokasi Kantor Kami
            </h2>
            <address className="not-italic text-sm leading-relaxed text-secondary-foreground/90 sm:text-base">
              {siteConfig.address.streetAddress}
              <br />
              {siteConfig.address.addressLocality}
              <br />
              {siteConfig.address.addressRegion}, {siteConfig.address.postalCode}
            </address>
            <p className="mt-4 text-sm text-secondary-foreground/85">
              <span className="block text-xs text-secondary-foreground/75">Jam Operasional</span>
              {siteConfig.openingHoursDisplay}
            </p>
            <ul className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-secondary-foreground/85">
              <li>
                <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/produk" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Produk
                </Link>
              </li>
              <li>
                <Link href="/artikel" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Artikel
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="inline-flex min-h-[44px] items-center hover:text-white">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/75">
              Peta Lokasi
            </h2>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-secondary-foreground/20">
              <iframe
                className="h-full w-full"
                title="Peta lokasi Wreck It Project"
                src={siteConfig.mapsEmbedUrl}
                allowFullScreen
                loading="lazy"
              />
            </div>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#5eead4] underline decoration-[#5eead4]/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              <span>Buka di Google Maps</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="border-t border-secondary-foreground/15 pt-6 text-center text-xs text-secondary-foreground/75">
          Copyright © {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
