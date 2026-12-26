import { ChevronDown, MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "../lib/seo";

const defaultWaMessage = encodeURIComponent(
  "Halo Wreck It Project, saya ingin berkonsultasi mengenai kebutuhan instalasi atau perbaikan listrik."
);

const ContactPhoneDropdown = ({ variant = "light" }) => {
  const isDark = variant === "dark";
  const primary = siteConfig.contacts[0];
  const othersCount = Math.max(0, siteConfig.contacts.length - 1);

  return (
    <details className="group w-full max-w-sm">
      <summary
        className={`flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 rounded-lg border px-3.5 py-2 text-left text-sm font-medium transition-colors ${
          isDark
            ? "border-secondary-foreground/20 bg-secondary-foreground/5 text-secondary-foreground hover:border-secondary-foreground/40"
            : "border-border bg-card text-foreground hover:border-primary/60"
        }`}
      >
        <span className="min-w-0">
          <span className="block truncate">{primary.phone}</span>
          <span
            className={`block text-xs font-normal ${
              isDark ? "text-secondary-foreground/75" : "text-muted-foreground"
            }`}
          >
            {primary.name}
            {othersCount > 0 ? ` · +${othersCount} kontak lainnya` : ""}
          </span>
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 group-open:rotate-180 ${
            isDark ? "text-secondary-foreground/75" : "text-muted-foreground"
          }`}
        />
      </summary>

      <ul
        className={`mt-2 divide-y overflow-hidden rounded-lg border ${
          isDark
            ? "divide-secondary-foreground/15 border-secondary-foreground/20 bg-secondary-foreground/5"
            : "divide-border border-border bg-card"
        }`}
      >
        {siteConfig.contacts.map((contact) => {
          const waHref = `https://wa.me/${contact.whatsappNumber}?text=${defaultWaMessage}`;

          return (
            <li
              key={contact.phoneRaw}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p
                  className={`truncate text-xs font-semibold uppercase tracking-[0.08em] ${
                    isDark ? "text-secondary-foreground" : "text-foreground"
                  }`}
                >
                  {contact.name}
                </p>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className={`block truncate text-sm transition-colors ${
                    isDark
                      ? "text-secondary-foreground/85 hover:text-white"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {contact.phone}
                </a>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={`tel:${contact.phoneRaw}`}
                  aria-label={`Telepon ${contact.name}`}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                    isDark
                      ? "border-secondary-foreground/20 text-secondary-foreground/85 hover:border-white/50 hover:text-white"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  <PhoneCall size={14} aria-hidden="true" />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${contact.name}`}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors ${
                    isDark
                      ? "border-[#5eead4]/40 text-[#5eead4] hover:border-[#5eead4] hover:bg-[#5eead4]/10"
                      : "border-primary/40 text-primary hover:border-primary hover:bg-primary/10"
                  }`}
                >
                  <MessageCircle size={14} aria-hidden="true" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </details>
  );
};

export default ContactPhoneDropdown;
