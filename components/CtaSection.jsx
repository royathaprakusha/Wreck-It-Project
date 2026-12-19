import Link from "next/link";
import Form from "./Form";
import { siteConfig, buildWhatsAppUrl } from "../lib/seo";

const CtaSection = () => {
  const waHref = buildWhatsAppUrl(
    "Halo Wreck It Project, saya ingin menjadwalkan konsultasi atau survei lokasi."
  );

  return (
    <section
      id="konsultasi"
      aria-labelledby="cta-heading"
      className="border-t border-border bg-tertiary/35 py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h2 id="cta-heading" className="h2 max-w-[16ch] text-foreground">
              Konsultasikan Kebutuhan Listrik Anda
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Ceritakan lokasi dan jenis pekerjaan yang dibutuhkan. Tim Wreck It Project siap menindaklanjuti melalui WhatsApp atau telepon.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center font-semibold text-primary underline underline-offset-4 transition-colors hover:text-foreground"
              >
                WhatsApp: {siteConfig.phone}
              </a>
              <Link
                href="/kontak"
                className="inline-flex min-h-[44px] items-center font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Lihat alamat &amp; peta
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <Form compact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
