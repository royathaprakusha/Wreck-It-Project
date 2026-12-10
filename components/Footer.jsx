import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden rounded-t-[1.75rem] bg-secondary pb-10 pt-14 text-secondary-foreground sm:rounded-t-[3.5rem] sm:pb-12 sm:pt-18 lg:rounded-t-[4.5rem]">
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
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/60">
              Kontak
            </h2>
            <ul className="space-y-3 text-sm text-secondary-foreground/80 sm:text-base">
              <li>
                <span className="block text-xs text-secondary-foreground/55">Telepon</span>
                <a
                  className="inline-flex min-h-[36px] items-center transition-colors hover:text-secondary-foreground"
                  href="tel:+6288803905669"
                >
                  +62 888-0390-5669
                </a>
              </li>
              <li>
                <span className="block text-xs text-secondary-foreground/55">Email</span>
                <a
                  className="inline-flex min-h-[36px] items-center break-all transition-colors hover:text-secondary-foreground"
                  href="mailto:info@circleengineering.com"
                >
                  info@circleengineering.com
                </a>
              </li>
              <li>
                <a
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-primary transition-colors hover:text-secondary-foreground"
                  href="https://wa.me/6288803905669"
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
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/60">
              Lokasi Kantor Kami
            </h2>
            <address className="not-italic text-sm leading-relaxed text-secondary-foreground/80 sm:text-base">
              Sendangguwo RT 10/01, Sendangguwo
              <br />
              Tembalang, Kota Semarang
              <br />
              Jawa Tengah, 52304
            </address>
            <ul className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-secondary-foreground/75">
              <li>
                <Link href="/" className="hover:text-secondary-foreground">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-secondary-foreground">
                  Produk
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary-foreground">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/60">
              Peta Lokasi
            </h2>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-secondary-foreground/15">
              <iframe
                className="h-full w-full"
                title="Peta lokasi Wreck It Project"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.978146928554!2d110.4578907!3d-7.0118528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708d8d67d2f851%3A0x8ecb685a7256f336!2sCircle%20Engineering!5e0!3m2!1sen!2sid!4v1714222815512!5m2!1sen!2sid"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <p className="border-t border-secondary-foreground/15 pt-6 text-center text-xs text-secondary-foreground/60">
          Copyright © Wreck It Project. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
