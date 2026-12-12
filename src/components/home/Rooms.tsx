"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BedDouble, Check, Eye, MapPin, Maximize2, MessageCircle } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import { properties, wa } from "@/data/site";
import { setStay, useStay } from "@/lib/stay-store";

const ease = [0.22, 1, 0.36, 1] as const;

/** Light band: one tab per stay; the chosen stay's highlights and its room cards. */
export default function Rooms() {
  const slug = useStay();
  const p = properties.find((x) => x.slug === slug) ?? properties[0];

  return (
    <section id="rooms" className="frame light rooms-grid" aria-labelledby="rooms-title">
      <div className="head-row" data-fx="text">
        <Words id="rooms-title" className="script h2" text="Your perfect|stay awaits" />
        <div className="tabs" role="group" aria-label="Choose a stay">
          {properties.map((x) => (
            <button key={x.slug} type="button" className="tab" aria-pressed={x.slug === slug} onClick={() => setStay(x.slug)}>
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="rooms-stage" data-enter="slide">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.slug}
          className="rooms-body"
          style={{ ["--rooms" as string]: p.rooms.length }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
          transition={{ duration: 0.55, ease }}
        >
          <div className="copy room-intro">
            <h3 className="script h3 room-stay">{p.name}</h3>
            <p className="lead">{p.short}</p>
            <ul className="ticks one">
              {p.highlights.map((h) => (
                <li key={h}><Check aria-hidden />{h}</li>
              ))}
            </ul>
            <p className="small contact-line"><MapPin aria-hidden width={16} height={16} /> {p.address}</p>
            <div className="btn-row">
              <a href={p.book} target="_blank" rel="noopener noreferrer" className="btn btn-gold" aria-label={`Book ${p.name} (opens in new tab)`}>
                Book now <ArrowUpRight aria-hidden />
              </a>
              <a href={wa(p.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-line" aria-label={`WhatsApp ${p.name} (opens in new tab)`}>
                <MessageCircle aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
          {p.rooms.map((r) => (
            <article key={r.name} className="tile room-card">
              <div className="room-photo zoom">
                <Pic k={r.img} alt={r.name} w={24} h={0.6} mh={0.3} />
              </div>
              <div className="room-body">
                <h4 className="room-name">{r.name}</h4>
                <div className="specs">
                  <span><BedDouble aria-hidden />{r.bed}</span>
                  <span><Maximize2 aria-hidden />{r.size}</span>
                  <span><Eye aria-hidden />{r.view}</span>
                </div>
                <a href={p.book} target="_blank" rel="noopener noreferrer" className="link-arrow" aria-label={`Book ${r.name} at ${p.name} (opens in new tab)`}>
                  Book this room <ArrowUpRight aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
      </div>
    </section>
  );
}
