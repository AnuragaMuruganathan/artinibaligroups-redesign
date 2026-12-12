"use client";

import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import Reader from "@/components/Reader";
import { articles } from "@/data/site";

/** Light band: three article cards; each opens the full story in an in-page reader. */
export default function Journal() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section id="journal" className="frame light journal-grid" aria-labelledby="journal-title">
      <div className="head-row" data-fx="text">
        <Words id="journal-title" className="script h2" text="Stories|from Ubud" />
        <p className="lead">Ideas for slow days in and around Ubud.</p>
      </div>
      <ul className="j-row" role="list">
        {articles.slice(0, 3).map((a, i) => (
          <li key={a.slug} data-enter="slide">
            <button type="button" className="j-card" onClick={() => setOpen(i)} aria-haspopup="dialog">
              <span className="tile j-photo zoom">
                <Pic k={a.img} alt="" w={30} h={0.5} mh={0.3} />
              </span>
              <span className="j-title">{a.title}</span>
              <span className="j-more">
                Read the story <ArrowRight aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Reader article={open === null ? null : articles[open]} onClose={close} />
    </section>
  );
}
