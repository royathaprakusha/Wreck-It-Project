"use client";

import { useState } from "react";
import { PhoneCall, Mail, Share2, Check } from "lucide-react";

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

const FloatingSocialBar = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Wreck It Project — Jasa Instalasi & Perbaikan Listrik",
      text: "Solusi mekanikal & elektrikal terpercaya di Semarang dan Jawa Tengah.",
      url: typeof window !== "undefined" ? window.location.href : "",
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  const items = [
    {
      label: "WhatsApp",
      sub: "+62 888-0390-5669",
      href: "https://wa.me/6288803905669",
      external: true,
      icon: WhatsAppIcon,
      accent: "bg-emerald-600 text-white hover:bg-emerald-700",
    },
    {
      label: "Telepon",
      sub: "088803905669",
      href: "tel:+6288803905669",
      external: false,
      icon: PhoneCall,
      accent: "bg-primary text-primary-foreground hover:opacity-95",
    },
    {
      label: "Email",
      sub: "info@circleengineering.com",
      href: "mailto:info@circleengineering.com",
      external: false,
      icon: Mail,
      accent: "bg-secondary text-secondary-foreground hover:opacity-95",
    },
  ];

  return (
    <aside
      aria-label="Floating social & contact bar"
      className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-end gap-1.5"
    >
      {items.map(({ label, sub, href, external, icon: Icon, accent }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          aria-label={`${label}: ${sub}`}
          className={`group flex h-10 items-center overflow-hidden rounded-l-lg shadow-sm transition-all duration-500 ease-premium sm:h-11 ${accent}`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center sm:h-11 sm:w-11">
            <Icon size={18} aria-hidden="true" />
          </span>
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-left transition-all duration-500 ease-premium md:block md:group-hover:max-w-[200px] md:group-hover:pr-4">
            <span className="block text-xs font-bold leading-tight">{label}</span>
            <span className="block text-[10px] opacity-85">{sub}</span>
          </span>
        </a>
      ))}

      <button
        type="button"
        onClick={handleShare}
        aria-label={copied ? "Link tersalin" : "Bagikan halaman ini"}
        className="group flex h-10 items-center overflow-hidden rounded-l-lg border border-r-0 border-border bg-card text-foreground shadow-sm transition-all duration-500 ease-premium hover:border-primary hover:text-primary sm:h-11"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center sm:h-11 sm:w-11">
          {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
        </span>
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-left text-xs font-semibold transition-all duration-500 ease-premium md:block md:group-hover:max-w-[140px] md:group-hover:pr-4">
          {copied ? "Link Tersalin" : "Bagikan"}
        </span>
      </button>
    </aside>
  );
};

export default FloatingSocialBar;
