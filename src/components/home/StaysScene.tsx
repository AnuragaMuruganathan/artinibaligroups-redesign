import Pic from "@/components/Pic";
import type { ImgKey } from "@/data/site";

type Props = {
  /** headline in three parts: left, middle (italic, gold), right */
  words: [string, string, string];
  /** one photo set per stay (three photos each), shown as a slow cross-fade inside an arch */
  stays: ImgKey[][];
};

/**
 * Cream interlude: one headline line, and below it three arches (one per stay).
 * As the section scrolls in, the arches fan out from a single stack into a row,
 * while each arch quietly cross-fades through its own stay's photos. Decorative only.
 */
export default function StaysScene({ words, stays }: Props) {
  return (
    <section className="frame cream stays-scene" aria-hidden>
      <p className="ss-words script">
        <span className="ss-w" data-from="-1">{words[0]}</span>{" "}
        <em className="ss-w ss-mid" data-from="0">{words[1]}</em>{" "}
        <span className="ss-w" data-from="1">{words[2]}</span>
      </p>
      <div className="ss-row">
        {stays.slice(0, 3).map((set, a) => (
          <div key={a} className={`ss-arch a${a + 1}`} data-arch={a - 1}>
            {set.slice(0, 3).map((k, i) => (
              <span key={k} className={`ss-ph p${i + 1}`}>
                <Pic k={k} alt="" sizes="(min-width: 1024px) 70vw, 160vw" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
