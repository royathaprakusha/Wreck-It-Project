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
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,padding,box-shadow] duration-300 ease-premium ${
        scrolled
          ? "border-border bg-background/95 py-2.5 backdrop-blur-md shadow-sm"
          : "border-transparent bg-background py-3 sm:py-3.5"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between gap-3">
          <Logo />

          <Nav containerStyles="hidden lg:flex items-center gap-x-8" />

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex min-h-[40px] items-center rounded-lg bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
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
