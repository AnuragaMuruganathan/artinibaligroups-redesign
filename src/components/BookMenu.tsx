"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { properties } from "@/data/site";

const noop = () => () => {};

type Pos = { top?: number; bottom?: number; left?: number; right?: number };

/** "Book now" button that opens the three real booking engines (panel is portalled so tiles never clip it). */
export default function BookMenu({
  className = "btn btn-gold",
  label = "Book now",
  align = "right",
  up = false,
}: {
  className?: string;
  label?: string;
  align?: "left" | "right";
  up?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<Pos>({});
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  const place = () => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const p: Pos = {};
    if (up) p.bottom = vh - r.top + 10;
    else p.top = r.bottom + 10;
    if (align === "right") p.right = Math.max(8, vw - r.right);
    else p.left = Math.min(Math.max(8, r.left), Math.max(8, vw - 346));
    setPos(p);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!btn.current?.contains(t) && !panel.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onScroll = () => setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          place();
          setOpen((o) => !o);
          // keyboard open: the panel lives at the end of <body>, so move focus into it
          if (!open && e.detail === 0) requestAnimationFrame(() => panel.current?.querySelector("a")?.focus());
        }}
      >
        <CalendarCheck aria-hidden />
        {label}
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={panel}
                id={id}
                className="dropdown"
                role="group"
                aria-label="Choose a stay to book"
                onBlur={(e) => {
                  const next = e.relatedTarget as Node | null;
                  if (next && !panel.current?.contains(next) && !btn.current?.contains(next)) setOpen(false);
                }}
                style={{ position: "fixed", ...pos }}
                initial={{ opacity: 0, y: up ? 8 : -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: up ? 6 : -6, scale: 0.98, transition: { duration: 0.15 } }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {properties.map((p) => (
                  <a key={p.slug} href={p.book} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/img/${p.thumb}-800.webp`} alt="" loading="lazy" width={64} height={48} />
                    <span style={{ flex: 1 }}>
                      {p.name}
                      <small>Check availability</small>
                      <span className="sr-only"> (opens in new tab)</span>
                    </span>
                    <ArrowUpRight aria-hidden width={18} height={18} />
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
