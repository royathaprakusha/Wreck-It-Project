"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlignJustify, ArrowUpRight } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "./ui/sheet";
import Logo from "./Logo";
import { Button } from "./ui/button";

const links = [
  { path: "/", name: "Beranda" },
  { path: "/projects", name: "Produk" },
  { path: "/contact", name: "Kontak" },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Buka menu navigasi"
          className="h-10 w-10 rounded-full border-border"
        >
          <AlignJustify size={18} aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col justify-between border-l border-border bg-background p-6">
        <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
        <div className="flex flex-col gap-y-10 pt-2">
          <Logo />
          <nav aria-label="Navigasi mobile" className="flex flex-col divide-y divide-border">
            {links.map((link) => {
              const isCurrent =
                link.path === path ||
                (link.path !== "/" && path.startsWith(`${link.path}/`));

              return (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`py-4 text-xl font-semibold transition-colors ${
                    isCurrent ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-border pt-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Layanan Aktif</span>
          </div>
          <a
            href="https://wa.me/6288803905669"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-between rounded-full bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>WhatsApp Teknisi</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
