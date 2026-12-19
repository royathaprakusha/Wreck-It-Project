"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { User, MailIcon, ArrowRightIcon, MessageSquare, ChevronDown } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "../lib/seo";

const serviceOptions = [
  "Pemasangan Instalasi Listrik Baru",
  "Pasang Baru & Tambah Daya Listrik",
  "Perbaikan Instalasi Listrik",
  "Inspeksi & Perawatan Instalasi Listrik",
  "Pengadaan Panel ATS / Pompa / LVMDP",
  "Smart Home / Penangkal Petir",
];

const Form = ({ compact = false }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !message) return;
    setSubmitted(true);

    const lines = [
      `Halo ${siteConfig.name}, saya ${name}.`,
      service ? `Layanan: ${service}` : null,
      email ? `Email: ${email}` : null,
      "",
      message,
    ].filter((line) => line !== null);

    const waUrl = buildWhatsAppUrl(lines.join("\n"));
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
      <div className="relative flex items-center">
        <label className="sr-only" htmlFor={compact ? "cta-name" : "contact-name"}>
          Nama Lengkap
        </label>
        <Input
          type="text"
          id={compact ? "cta-name" : "contact-name"}
          name="name"
          required
          autoComplete="name"
          placeholder="Nama Lengkap"
          className="h-12 rounded-xl pr-12"
        />
        <User
          className="pointer-events-none absolute right-4 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
      </div>

      {compact ? (
        <div className="relative flex items-center">
          <label className="sr-only" htmlFor="cta-service">
            Jenis Layanan
          </label>
          <select
            id="cta-service"
            name="service"
            defaultValue={serviceOptions[0]}
            className="h-12 w-full appearance-none rounded-xl border border-input bg-background pl-8 pr-12 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 text-muted-foreground"
            size={18}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div className="relative flex items-center">
          <label className="sr-only" htmlFor="contact-email">
            Alamat Email
          </label>
          <Input
            type="email"
            id="contact-email"
            name="email"
            required
            autoComplete="email"
            placeholder="Alamat Email"
            className="h-12 rounded-xl pr-12"
          />
          <MailIcon
            className="pointer-events-none absolute right-4 text-muted-foreground"
            size={18}
            aria-hidden="true"
          />
        </div>
      )}

      <div className="relative flex items-center">
        <label className="sr-only" htmlFor={compact ? "cta-message" : "contact-message"}>
          Pesan atau Lokasi
        </label>
        <Textarea
          id={compact ? "cta-message" : "contact-message"}
          name="message"
          required
          placeholder="Tuliskan lokasi dan kebutuhan instalasi atau kendala listrik Anda..."
          className="min-h-[120px] rounded-xl pr-12"
        />
        <MessageSquare
          className="pointer-events-none absolute right-4 top-4 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          className="min-h-[46px] rounded-lg px-6 gap-x-2"
        >
          <span>Kirim via WhatsApp</span>
          <ArrowRightIcon size={17} aria-hidden="true" />
        </Button>

        <a
          href={`mailto:${siteConfig.email}`}
          className="text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
        >
          Atau kirim email ke {siteConfig.email}
        </a>
      </div>

      {submitted && (
        <p role="status" aria-live="polite" className="text-sm text-primary">
          Membuka WhatsApp untuk meneruskan pesan Anda ke tim {siteConfig.name}. Jika tidak terbuka otomatis, gunakan tautan email di samping.
        </p>
      )}
    </form>
  );
};

export default Form;
