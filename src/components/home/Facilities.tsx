import Pic from "@/components/Pic";
import Icon from "@/components/Icon";
import Words from "@/components/fx/Words";
import { groupFacilities } from "@/data/site";

/** Light band: heading row over a 3 × 2 grid of labelled photo cards. */
export default function Facilities() {
  return (
    <section id="facilities" className="frame fac-grid" aria-labelledby="fac-title">
      <div className="head-row" data-fx="text">
        <Words id="fac-title" className="script h2" text="Made for|slow days" />
        <p className="lead">Pools, gardens, yoga and good food, shared across our three stays.</p>
      </div>
      <ul className="fac-cards" role="list">
        {groupFacilities.map((g) => (
          <li key={g.name} className="tile fac-card zoom" data-enter="stack">
            <Pic k={g.img} alt="" w={30} h={0.34} mh={0.3} />
            <span className="fac-label">
              <span className="fac-icon"><Icon name={g.icon} /></span>
              <span className="fac-name">{g.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
