import Stars from "@/components/Stars";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import { allReviews } from "@/data/site";

type R = (typeof allReviews)[number];

function Row({ items, reverse, dur }: { items: R[]; reverse?: boolean; dur: string }) {
  const loop = [...items, ...items];
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`} style={{ ["--dur" as string]: dur }}>
      <ul className="marquee-track" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {loop.map((r, i) => (
          <li key={i} aria-hidden={i >= items.length} style={{ display: "flex" }}>
            <blockquote className="review-card" style={{ margin: 0 }}>
              <Stars />
              <p>{r.text}</p>
              <footer>
                <strong>{r.name}</strong>
                <span>{r.stay}</span>
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="frame reviews-grid" aria-labelledby="reviews-title">
      <div className="scene-bg" aria-hidden>
        <div className="scene-bg-in" data-fx="drift">
          <Pic k="hero-2" alt="" w={100} h={1} mh={1} />
        </div>
      </div>
      <div className="head-center" data-fx="text">
        <Words id="reviews-title" className="script h2" text="What guests|remember" />
      </div>
      <div className="reviews-stage" data-enter="slide">
        <Row items={allReviews.filter((r) => r.text.length < 190)} dur="110s" />
      </div>
    </section>
  );
}
