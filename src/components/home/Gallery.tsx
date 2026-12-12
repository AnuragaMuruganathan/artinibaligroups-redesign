"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Expand } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import Lightbox from "@/components/Lightbox";
import { properties, type ImgKey } from "@/data/site";

const all = properties.flatMap((p) => p.gallery.map((k) => ({ k, stay: p.slug, alt: `${p.name} photo` })));
const unique = all.filter((x, i) => all.findIndex((y) => y.k === x.k) === i) as { k: ImgKey; stay: string; alt: string }[];
const SHOWN = 9;

/** Light band: stay filter tabs over a one-screen photo mosaic; the last tile opens the rest in the viewer. */
export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [idx, setIdx] = useState<number | null>(null);
  const items = useMemo(() => (filter === "all" ? unique : unique.filter((x) => x.stay === filter)), [filter]);
  const shown = items.slice(0, SHOWN);
  const rest = items.length - shown.length;
  const close = useCallback(() => setIdx(null), []);
  const tabs = [{ slug: "all", name: "All stays" }, ...properties.map((p) => ({ slug: p.slug, name: p.name }))];

  return (
    <section id="gallery" className="frame light gallery-grid" aria-labelledby="gallery-title">
      <div className="head-row" data-fx="text">
        <Words id="gallery-title" className="script h2" text="Take a look|around" />
        <div className="tabs" role="group" aria-label="Filter photos by stay">
          {tabs.map((t) => (
            <button key={t.slug} type="button" className="tab" aria-pressed={filter === t.slug} onClick={() => setFilter(t.slug)}>
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div className="gal-mosaic">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((it, i) => {
            const more = i === shown.length - 1 && rest > 0;
            return (
              <motion.div
                key={it.k}
                className={`gal-cell${i === 0 ? " big" : ""}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
              <button
                type="button"
                className="tile zoom gal-item"
                data-enter="scatter"
                onClick={() => setIdx(i)}
                aria-label={more ? `Open all ${items.length} photos` : `Open ${it.alt}`}
              >
                <Pic k={it.k} alt="" sizes={i === 0 ? "(min-width: 1024px) max(34vw, 110vh), 100vw" : "(min-width: 1024px) max(17vw, 56vh), 50vw"} />
                {more ? (
                  <span className="gal-more" aria-hidden>+{rest}</span>
                ) : (
                  <span className="sg-hint" aria-hidden><Expand width={18} height={18} /></span>
                )}
              </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <Lightbox items={items} index={idx} onClose={close} onIndex={setIdx} />
    </section>
  );
}
