"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus, Wrench, Settings, ClipboardPlus, Lightbulb } from "lucide-react";
import { Reveal } from "./Reveal";
import { buildWhatsAppUrl, siteConfig } from "../lib/seo";

const servicesData = [
  {
    id: "instalasi-baru",
    icon: ClipboardPlus,
    title: "Pemasangan Instalasi Listrik Baru",
    description:
      "Jasa instalasi listrik Semarang dan Kendal untuk bangunan rumah tangga, perkantoran, maupun area industri dengan perencanaan beban yang presisi.",
    specs: "Panel & Distribusi · Rumah & Industri · Standar SNI",
  },
  {
    id: "pasang-tambah-daya",
    icon: Lightbulb,
    title: "Pengurusan Pasang Baru & Tambah Daya Listrik",
    description:
      "Pendampingan menyeluruh mulai dari pengajuan administrasi hingga penyesuaian panel untuk kebutuhan pasang listrik baru Kendal maupun tambah daya listrik Semarang.",
    specs: "Kapasitas Daya · LVMDP & SDP · Transmisi",
  },
  {
    id: "perbaikan-instalasi",
    icon: Settings,
    title: "Perbaikan Instalasi Listrik",
    description:
      "Jasa perbaikan listrik Semarang dan Kendal, termasuk penelusuran gangguan arus, perbaikan korsleting listrik Semarang, serta ketidakseimbangan fasa untuk memulihkan keandalan operasional.",
    specs: "Troubleshooting · Proteksi Arus · Respons Cepat",
  },
  {
    id: "inspeksi-perawatan",
    icon: Wrench,
    title: "Inspeksi & Perawatan Instalasi Listrik",
    description:
      "Layanan perawatan instalasi listrik pabrik, perkantoran, audit berkala panel ATS dan pompa, serta pengecekan sistem grounding penangkal petir.",
    specs: "Preventive Audit · Panel ATS · Grounding System",
  },
];

const Services = () => {
  const [openId, setOpenId] = useState("instalasi-baru");

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="layanan"
      aria-labelledby="services-heading"
      className="border-t border-border bg-tertiary/35 py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Left Sticky Header */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="services-heading" className="h2 text-foreground">
              Layanan Instalasi, Perbaikan, dan Perawatan Listrik
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Dari jaringan rumah tangga hingga sistem distribusi pabrik dan perkantoran di Semarang serta Jawa Tengah.
            </p>
            <Link
              href="/kontak"
              className="group mt-6 inline-flex min-h-[44px] items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary transition-colors duration-300 ease-premium hover:text-foreground"
            >
              <span>Jadwalkan Konsultasi Proyek</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-500 ease-premium group-hover:translate-x-1.5"
              />
            </Link>
          </Reveal>

          {/* Right Interactive Vertical Accordion */}
          <div className="divide-y divide-border border-y border-border">
            {servicesData.map(({ id, icon: Icon, title, description, specs }) => {
              const isOpen = openId === id;
              const panelId = `service-panel-${id}`;
              const buttonId = `service-btn-${id}`;

              return (
                <div key={id} className="py-5 sm:py-6">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(id)}
                    className="group flex w-full items-center justify-between gap-4 py-1 text-left"
                  >
                    <span className="flex items-center gap-3.5 sm:gap-4">
                      <Icon
                        size={21}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className={`shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? "text-primary"
                            : "text-muted-foreground group-hover:text-primary"
                        }`}
                      />
                      <span
                        className={`text-lg font-semibold leading-snug transition-colors duration-300 ease-premium sm:text-2xl ${
                          isOpen
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {title}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground group-hover:border-primary group-hover:text-primary"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-premium ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pl-9 pt-3 sm:pl-10 sm:pr-10">
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {description}
                        </p>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                          {specs}
                        </p>
                        <div className="mt-4">
                          <a
                            href={buildWhatsAppUrl(
                              `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai layanan ${title}.`
                            )}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isOpen ? 0 : -1}
                            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-foreground underline underline-offset-4 transition-colors hover:text-primary"
                          >
                            <span>Konsultasi layanan ini</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
