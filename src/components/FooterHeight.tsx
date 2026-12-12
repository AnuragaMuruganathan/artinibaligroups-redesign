"use client";

import { useEffect } from "react";

/** Writes the real footer height into --footer-h so the last section + footer fill one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!footer) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${footer.getBoundingClientRect().height}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
