"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const navLinks = [
  { path: "/", name: "Beranda" },
  { path: "/#layanan", name: "Layanan" },
  { path: "/produk", name: "Produk" },
  { path: "/artikel", name: "Artikel" },
  { path: "/kontak", name: "Kontak" },
];

const HOME_SECTIONS = [
  { id: "layanan", key: "/#layanan" },
  { id: "produk", key: "/produk" },
  { id: "konsultasi", key: "/kontak" },
];

export function useActiveNav() {
  const path = usePathname();
  const [activeHomeKey, setActiveHomeKey] = useState("/");

  useEffect(() => {
    if (path !== "/") {
      setActiveHomeKey("/");
      return;
    }

    const updateActiveOnScroll = () => {
      const triggerY = window.innerHeight * 0.35;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveHomeKey("/kontak");
        return;
      }

      let current = "/";
      for (const section of HOME_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = section.key;
        }
      }

      setActiveHomeKey(current);
    };

    const syncFromHash = () => {
      if (window.location.hash === "#layanan") {
        setActiveHomeKey("/#layanan");
        return;
      }
      updateActiveOnScroll();
    };

    syncFromHash();

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [path]);

  const isLinkActive = (linkPath) => {
    if (path === "/") {
      return activeHomeKey === linkPath;
    }
    if (linkPath === "/" || linkPath.startsWith("/#")) {
      return false;
    }
    return path === linkPath || path.startsWith(`${linkPath}/`);
  };

  const handleLinkClick = (linkPath) => {
    if (path === "/" && (linkPath === "/" || linkPath === "/#layanan")) {
      setActiveHomeKey(linkPath);
    }
  };

  return { isLinkActive, handleLinkClick };
}
