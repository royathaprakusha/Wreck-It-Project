"use client";

import { Building2, MailIcon, HomeIcon, PhoneCall } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Reveal } from "./Reveal";
import ContactPhoneDropdown from "./ContactPhoneDropdown";
import { siteConfig } from "../lib/seo";

const companyInfo = [
  { icon: Building2, label: "Nama", text: siteConfig.name },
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
    isPhoneList: true,
  },
];

const mission = [
  "Memiliki SDM yang kompeten, berintegritas, dan bertanggung jawab tinggi",
  "Menyediakan produk berkualitas yang disertai garansi",
  "Memberikan layanan purna jual yang prima, tepat, dan cepat",
];

const About = () => {
  return (
    <section
      id="tentang"
      aria-labelledby="about-heading"
      className="py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <h2 id="about-heading" className="h2 mb-5 max-w-[18ch]">
              Mitra Mekanikal dan Elektrikal Sejak 2020
            </h2>
            <p className="max-w-[62ch] text-muted-foreground">
              Wreck It Project adalah kontraktor mekanikal elektrikal dan kontraktor listrik di Semarang serta Kendal yang menangani jasa instalasi mekanikal, transmisi, distribusi, lingkungan, hingga fasilitas swasta di Jawa Tengah dan Indonesia. Berdiri pada 4 Juli 2020 di Boja, kami juga melayani kebutuhan tukang listrik Boja dan sekitarnya.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <Tabs defaultValue="company" className="min-w-0">
              <TabsList className="grid h-auto w-full grid-cols-2 rounded-lg border border-border bg-card p-1 sm:max-w-[360px]">
                <TabsTrigger
                  value="company"
                  className="min-h-[40px] rounded-md text-xs font-semibold uppercase tracking-[0.12em] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Profil
                </TabsTrigger>
                <TabsTrigger
                  value="values"
                  className="min-h-[40px] rounded-md text-xs font-semibold uppercase tracking-[0.12em] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  Visi &amp; Misi
                </TabsTrigger>
              </TabsList>

              <TabsContent value="company" className="mt-5">
                <ul className="divide-y divide-border border-y border-border">
                  {companyInfo.map(({ icon: Icon, label, text, href, isPhoneList }) => (
                    <li className="flex items-start gap-4 py-4" key={label}>
                      <Icon
                        size={19}
                        className="mt-1 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          {label}
                        </p>
                        {isPhoneList ? (
                          <ContactPhoneDropdown variant="light" />
                        ) : href ? (
                          <a
                            className="break-words font-medium transition-colors hover:text-primary"
                            href={href}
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
              </TabsContent>

              <TabsContent value="values" className="mt-5">
                <div className="border-b border-border pb-6">
                  <h3 className="mb-3 text-lg font-semibold">Visi</h3>
                  <p className="max-w-[48ch] text-muted-foreground">
                    Menjadi Perusahaan terpercaya dalam bidang pengadaan maupun perawatan sipil &amp; elektrikal
                  </p>
                </div>
                <div className="pt-6">
                  <h3 className="mb-4 text-lg font-semibold">Misi</h3>
                  <ul className="space-y-3">
                    {mission.map((item) => (
                      <li
                        className="flex gap-3 text-muted-foreground"
                        key={item}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
