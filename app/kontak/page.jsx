import Form from "../../components/Form";
import { MailIcon, HomeIcon, PhoneCall, Clock } from "lucide-react";
import { siteConfig, getContactPageJsonLd } from "../../lib/seo";

const kontakTitle = `Kontak & Konsultasi Proyek Listrik | ${siteConfig.name}`;
const kontakDescription =
  "Hubungi Wreck It Project di Boja, Kendal untuk konsultasi instalasi listrik, tambah daya, perbaikan, dan panel di Kendal serta Semarang.";

export const metadata = {
  title: "Kontak & Konsultasi Proyek Listrik",
  description: kontakDescription,
  alternates: {
    canonical: "/kontak",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: kontakTitle,
    description: kontakDescription,
    url: "/kontak",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Tim teknisi Wreck It Project melayani Kendal dan Semarang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: kontakTitle,
    description: kontakDescription,
    images: [siteConfig.ogImage],
  },
};

const contactItems = [
  {
    icon: MailIcon,
    label: "Email",
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: HomeIcon,
    label: "Alamat",
    text: `${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}`,
  },
  {
    icon: PhoneCall,
    label: "Telepon / WhatsApp",
    text: siteConfig.phone,
    href: `tel:${siteConfig.phoneRaw}`,
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    text: siteConfig.openingHoursDisplay,
  },
];

const KontakPage = () => {
  const contactPageJsonLd = getContactPageJsonLd();

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageJsonLd),
        }}
      />
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="h1 mb-5 max-w-[13ch]">Mari Bekerja Sama</h1>
            <p className="subtitle mb-8 max-w-[44ch]">
              Konsultasikan kebutuhan instalasi listrik baru, tambah daya, perbaikan, atau pengadaan panel industri Anda bersama tim teknisi {siteConfig.name}.
            </p>
            <ul className="divide-y divide-border border-y border-border">
              {contactItems.map(({ icon: Icon, label, text, href }) => (
                <li className="flex items-start gap-4 py-4" key={label}>
                  <Icon size={19} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="break-words font-medium transition-colors hover:text-primary"
                      >
                        {text}
                      </a>
                    ) : (
                      <p className="font-medium">{text}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 sm:p-8 lg:p-10">
            <h2 className="mb-6 text-2xl font-semibold">Kirim Pesan</h2>
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
};

export default KontakPage;
