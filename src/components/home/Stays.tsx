import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Pic from "@/components/Pic";
import Words from "@/components/fx/Words";
import { properties } from "@/data/site";

/** Dark band: small centred title, then one rounded card per stay with a glass caption. */
export default function Stays() {
  return (
    <section id="stays" className="frame stays-grid" aria-labelledby="stays-title">
      <div className="head-center" data-fx="text">
        <Words id="stays-title" className="script h2" text="Choose|your stay" />
      </div>
      <div className="stay-row">
        {properties.map((p) => (
          <Link key={p.slug} href="/#rooms" data-stay={p.slug} className="tile stay-card zoom" data-enter="rise" aria-label={`${p.name}, ${p.area}: see rooms`}>
            <Pic k={p.cover} alt="" w={30} h={0.62} mh={0.45} />
            <span className="stay-cap">
              <span className="stay-text">
                <span className="stay-name">{p.name}</span>
                <span className="stay-area">{p.area}</span>
              </span>
              <span className="stay-go" aria-hidden>
                <ArrowUpRight />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
