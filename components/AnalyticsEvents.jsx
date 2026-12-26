"use client";

import { useEffect } from "react";

const AnalyticsEvents = () => {
  useEffect(() => {
    const handleClick = (event) => {
      if (typeof window.gtag !== "function") return;
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const pagePath = window.location.pathname;

      if (href.startsWith("https://wa.me/")) {
        window.gtag("event", "whatsapp_click", {
          link_url: href,
          link_text: (anchor.textContent || "").trim().slice(0, 80),
          page_path: pagePath,
        });
      } else if (href.startsWith("tel:")) {
        window.gtag("event", "phone_click", {
          link_url: href,
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
};

export default AnalyticsEvents;
