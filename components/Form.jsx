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

  const nameId = compact ? "cta-name" : "contact-name";
  const messageId = compact ? "cta-message" : "contact-message";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor={nameId}
          className="block text-sm font-medium text-foreground"
        >
          Nama Lengkap
        </label>
        <div className="relative flex items-center">
          <Input
            type="text"
            id={nameId}
            name="name"
            required
            autoComplete="name"
            placeholder="Contoh: Budi Santoso"
            className="h-12 rounded-xl pr-12"
          />
          <User
            className="pointer-events-none absolute right-4 text-muted-foreground"
            size={18}
            aria-hidden="true"
          />
        </div>
      </div>

      {compact ? (
        <div className="space-y-1.5">
          <label
            htmlFor="cta-service"
            className="block text-sm font-medium text-foreground"
          >
            Jenis Layanan
          </label>
          <div className="relative flex items-center">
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
        </div>
      ) : (
        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-foreground"
          >
            Alamat Email
          </label>
          <div className="relative flex items-center">
            <Input
              type="email"
              id="contact-email"
              name="email"
              required
              autoComplete="email"
              placeholder="nama@perusahaan.com"
              className="h-12 rounded-xl pr-12"
            />
            <MailIcon
              className="pointer-events-none absolute right-4 text-muted-foreground"
              size={18}
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor={messageId}
          className="block text-sm font-medium text-foreground"
        >
          Lokasi &amp; Kebutuhan
        </label>
        <div className="relative flex items-center">
          <Textarea
            id={messageId}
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
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          className="min-h-[46px] rounded-lg px-6 gap-x-2 active:scale-[0.98]"
        >
          <span>Kirim via WhatsApp</span>
          <ArrowRightIcon size={17} aria-hidden="true" />
        </Button>

        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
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
