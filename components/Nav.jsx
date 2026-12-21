"use client";

import Link from "next/link";
import { navLinks, useActiveNav } from "../hooks/useActiveNav";

const Nav = ({ containerStyles = "", linkStyles = "" }) => {
  const { isLinkActive, handleLinkClick } = useActiveNav();

  return (
    <nav aria-label="Navigasi utama" className={containerStyles}>
      {navLinks.map((link) => {
        const isCurrentPage = isLinkActive(link.path);

        return (
          <Link
            href={link.path}
            key={link.path}
            onClick={() => handleLinkClick(link.path)}
            aria-current={isCurrentPage ? "page" : undefined}
            className={`group relative inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
              isCurrentPage
                ? "text-primary"
                : "text-foreground/80 hover:text-foreground"
            } ${linkStyles}`}
          >
            <span>{link.name}</span>
            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-[width] duration-300 ease-premium ${
                isCurrentPage ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
