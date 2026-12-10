"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  { path: "/", name: "beranda" },
  { path: "/projects", name: "produk" },
  { path: "/contact", name: "kontak" },
];

const Nav = ({ containerStyles = "", linkStyles = "" }) => {
  const path = usePathname();

  return (
    <nav aria-label="Navigasi utama" className={containerStyles}>
      {links.map((link) => {
        const isCurrentPage =
          link.path === path ||
          (link.path !== "/" && path.startsWith(`${link.path}/`));

        return (
          <Link
            href={link.path}
            key={link.path}
            aria-current={isCurrentPage ? "page" : undefined}
            className={`group relative py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ease-premium ${
              isCurrentPage
                ? "text-primary"
                : "text-foreground/75 hover:text-foreground"
            } ${linkStyles}`}
          >
            <span>{link.name}</span>
            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-0 h-[1.5px] bg-primary transition-all duration-500 ease-premium ${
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
