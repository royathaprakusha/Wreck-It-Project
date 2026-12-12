import Form from "../../components/Form";
import { MailIcon, HomeIcon, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Kontak & Konsultasi Proyek Listrik",
  description:
    "Hubungi Wreck It Project di Semarang untuk konsultasi instalasi listrik baru, tambah daya, perbaikan korsleting, atau pengadaan panel ATS dan LVMDP.",
  alternates: {
    canonical: "/contact",
  },
};

const contactItems = [
  {
    icon: MailIcon,
    label: "Email",
    text: "info@circleengineering.com",
    href: "mailto:info@circleengineering.com",
  },
  {
    icon: HomeIcon,
    label: "Alamat",
    text: "Sendangguwo RT 10/01, Kec. Tembalang, Kota Semarang, Jawa Tengah 52304",
  },
  {
    icon: PhoneCall,
    label: "Telepon / WhatsApp",
    text: "+62 888-0390-5669",
    href: "tel:+6288803905669",
  },
];

const Contact = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="h1 mb-5 max-w-[13ch]">Mari Bekerja Sama</h1>
            <p className="subtitle mb-8 max-w-[44ch]">
              Konsultasikan kebutuhan instalasi listrik baru, tambah daya, perbaikan, atau pengadaan panel industri Anda bersama tim teknisi Wreck It Project.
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
            <h2 className="mb-6 text-2xl font-semibold">Kirim pesan</h2>
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
