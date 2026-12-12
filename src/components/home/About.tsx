import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";

const facts = [
  { n: 3, v: "boutique stays in Ubud" },
  { n: 1, v: "Balinese family behind them" },
];

/** Full-bleed photo: counting facts on the left, a frosted story card on the right whose words light up on scroll. */
export default function About() {
  return (
    <section id="about" className="frame about-scene" aria-labelledby="about-title">
      <div className="scene-bg" aria-hidden>
        <div className="scene-bg-in" data-fx="drift">
          <Pic k="a2-g10" alt="" w={100} h={1} mh={1} />
        </div>
      </div>
      <ul className="about-facts" role="list">
        {facts.map((f) => (
          <li key={f.v} className="about-fact" data-enter="rise">
            <strong data-count={f.n}>{f.n}</strong>
            <span>{f.v}</span>
          </li>
        ))}
        <li className="about-fact" data-enter="rise">
          <strong>Ubud</strong>
          <span>close to the centre, among rice fields</span>
        </li>
      </ul>
      <div className="glass about-card" data-enter="slide">
        <Words id="about-title" className="script h2" text="Founded from|a legacy of love" />
        <Words
          as="p"
          fx="lit"
          className="statement"
          text="One traditional bungalow grew into three serene stays, still run by the same Balinese family who welcomes you today."
        />
        <div className="btn-row">
          <Link href="/#stays" className="btn btn-gold">
            Explore our stays <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
