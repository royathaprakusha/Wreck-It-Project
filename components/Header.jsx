"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import ThemeToggler from "./ThemeToggler";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-500 ease-premium ${
        scrolled
          ? "border-border bg-background/90 py-2.5 backdrop-blur-md shadow-sm"
          : "border-transparent bg-background/95 py-3 sm:py-3.5"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between gap-3">
          <Logo />

          <Nav containerStyles="hidden lg:flex items-center gap-x-9" />

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              aria-label="Layanan aktif — hubungi Wreck It Project"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 ease-premium hover:border-primary hover:text-primary"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Konsultasi</span>
            </Link>

            <ThemeToggler />

            <div className="lg:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
