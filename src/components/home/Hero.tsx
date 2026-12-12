"use client";

import Link from "next/link";
import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import BookMenu from "@/components/BookMenu";
import { properties } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["Discover the essence", "of traditional comfort"].map((l) => l.split(" "));
const offsets = lines.map((_, li) => lines.slice(0, li).reduce((n, l) => n + l.length, 0));

/**
 * Full-bleed photo with the headline split across the screen and a frosted "find your stay" bar.
 * Scrolling away shrinks the photo into a rounded card (it never leaves the hero).
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useTransform(scrollYProgress, [0, 0.85], [0, reduce ? 0 : 1], { clamp: true });
  const clipPath = useTransform(p, (v) => `inset(${v * 7}% ${v * 5}% ${v * 7}% ${v * 5}% round ${v * 32}px)`);
  const lift = useTransform(p, [0, 1], [0, -70]);
  const fade = useTransform(p, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="home" className="frame hero-home" aria-labelledby="hero-title">
      <motion.div className="hero-media" style={{ clipPath }} aria-hidden>
        <motion.div
          className="hero-media-in"
          initial={reduce ? false : { scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Pic k="hero-1" alt="" w={100} h={1} mh={1} priority />
        </motion.div>
      </motion.div>

      <motion.h1 id="hero-title" className="script hero-title" style={{ y: lift, opacity: fade }}>
        {lines.map((words, li) => (
          <span key={li} className={li ? "hl hl-2 accent" : "hl hl-1"}>
            {words.map((w, wi) => (
              <Fragment key={wi}>
                <span className="wm">
                  <motion.span
                    className="w"
                    initial={reduce ? false : { y: "112%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, ease, delay: 0.25 + (offsets[li] + wi) * 0.07 }}
                  >
                    {li === 1 && wi === 1 ? <em>{w}</em> : w}
                  </motion.span>
                </span>
                {wi < words.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </span>
        ))}
      </motion.h1>

      <motion.div
        className="hero-panel glass"
        style={{ opacity: fade }}
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 1 }}
      >
        <p className="hero-lead">Family-owned boutique stays in the heart of Ubud. Find yours:</p>
        <div className="hero-pick">
          {properties.map((x) => (
            <Link key={x.slug} href="/#rooms" data-stay={x.slug} className="hero-stay">
              {x.name} <ArrowRight aria-hidden />
            </Link>
          ))}
        </div>
        <BookMenu className="btn btn-gold hero-book" label="Book your stay" up />
      </motion.div>
    </section>
  );
}
