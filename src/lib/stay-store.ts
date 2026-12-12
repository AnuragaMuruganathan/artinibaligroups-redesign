"use client";

import { useSyncExternalStore } from "react";
import { properties } from "@/data/site";

/**
 * Which stay is shown in the Rooms section. Any link with data-stay="<slug>"
 * (stay cards, the header's stay menu) selects that stay before scrolling to #rooms.
 */
let active = properties[0].slug;
const subs = new Set<() => void>();

export const setStay = (slug: string) => {
  if (slug === active || !properties.some((p) => p.slug === slug)) return;
  active = slug;
  subs.forEach((f) => f());
};

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};

export const useStay = () => useSyncExternalStore(subscribe, () => active, () => properties[0].slug);

if (typeof document !== "undefined") {
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.("[data-stay]");
      const slug = el?.getAttribute("data-stay");
      if (slug) setStay(slug);
    },
    true,
  );
}
