"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  { path: "/", name: "Beranda" },
  { path: "/#layanan", name: "Layanan" },
  { path: "/projects", name: "Produk" },
  { path: "/contact", name: "Kontak" },
];

const Nav = ({ containerStyles = "", linkStyles = "" }) => {
  const path = usePathname();

  return (
    <nav aria-label="Navigasi utama" className={containerStyles}>
      {links.map((link) => {
        const isCurrentPage =
          link.path === path ||
          (link.path !== "/" &&
            !link.path.startsWith("/#") &&
            path.startsWith(`${link.path}/`));

        return (
          <Link
            href={link.path}
            key={link.path}
            aria-current={isCurrentPage ? "page" : undefined}
            className={`group relative py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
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
