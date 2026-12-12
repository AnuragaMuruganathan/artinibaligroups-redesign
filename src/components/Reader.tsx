"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import Pic from "@/components/Pic";
import BookMenu from "@/components/BookMenu";
import { isoDate, type Article } from "@/data/site";

const noop = () => () => {};
const ease = [0.22, 1, 0.36, 1] as const;

/** In-page article reader (the site is one page): a scrollable sheet over a dimmed backdrop. */
export default function Reader({ article, onClose }: { article: Article | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const open = article !== null;

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {article && (
        <motion.div
          className="reader"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.article
            className="reader-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24, transition: { duration: 0.2 } }}
            transition={{ duration: 0.5, ease }}
          >
            <button ref={closeRef} type="button" className="reader-close" onClick={onClose} aria-label="Close story">
              <X aria-hidden />
            </button>
            <div className="reader-img">
              <Pic k={article.img} alt="" sizes="(min-width: 960px) 900px, 100vw" />
            </div>
            <div className="reader-body">
              <p className="reader-date">
                <time dateTime={isoDate(article.date)}>{article.date}</time>
              </p>
              <h2 id="reader-title" className="script h2 reader-title">{article.title}</h2>
              <p className="lead reader-lead">{article.excerpt}</p>
              <div className="reader-points">
                {article.points.map((pt) => (
                  <section key={pt.h}>
                    <h3>{pt.h}</h3>
                    <p>{pt.p}</p>
                  </section>
                ))}
              </div>
              <div className="reader-foot">
                <p>Stay with us in Ubud.</p>
                <BookMenu align="left" up />
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
