"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ImgKey } from "@/data/site";

const noop = () => () => {};

/** Full-screen viewer: arrows, swipe and keyboard. No counters, no autoplay. */
export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: { k: ImgKey; alt: string }[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const open = index !== null;
  const n = items.length;
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, n, onClose, onIndex]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 50) onIndex((((index ?? 0) + (dx < 0 ? 1 : -1)) % n + n) % n);
            startX.current = null;
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={items[index!].k}
              src={`/img/${items[index!].k}-1600.webp`}
              alt={items[index!].alt}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              draggable={false}
            />
          </AnimatePresence>
          <button ref={closeRef} type="button" className="lb-btn" style={{ top: 16, right: 16 }} onClick={onClose} aria-label="Close">
            <X aria-hidden />
          </button>
          <button type="button" className="lb-btn" style={{ left: 16, top: "50%", marginTop: -24 }} onClick={() => onIndex((index! - 1 + n) % n)} aria-label="Previous photo">
            <ChevronLeft aria-hidden />
          </button>
          <button type="button" className="lb-btn" style={{ right: 16, top: "50%", marginTop: -24 }} onClick={() => onIndex((index! + 1) % n)} aria-label="Next photo">
            <ChevronRight aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
