"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { siteConfig, getFaqJsonLd } from "../lib/seo";
import { Reveal } from "./Reveal";

const Faq = () => {
  const [openId, setOpenId] = useState(siteConfig.faqs[0]?.id ?? null);
  const faqJsonLd = getFaqJsonLd();

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />
      <div className="container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <h2 id="faq-heading" className="h2 text-foreground">
              Pertanyaan Umum
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
              Informasi singkat mengenai area layanan, jadwal survei, jenis proyek, dan garansi pengerjaan.
            </p>
          </Reveal>

          <div className="divide-y divide-border border-y border-border">
            {siteConfig.faqs.map(({ id, question, answer }) => {
              const isOpen = openId === id;
              const panelId = `faq-panel-${id}`;
              const buttonId = `faq-btn-${id}`;

              return (
                <div key={id} className="py-5 sm:py-6">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(id)}
                    className="group flex w-full items-center justify-between gap-4 py-1 text-left"
                  >
                    <span
                      className={`text-base font-semibold leading-snug transition-colors duration-200 sm:text-lg ${
                        isOpen
                          ? "text-foreground"
                          : "text-foreground/85 group-hover:text-primary"
                      }`}
                    >
                      {question}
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
                      <p className="pt-3 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {answer}
                      </p>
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

export default Faq;
