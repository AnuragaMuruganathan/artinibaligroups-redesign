import { Quote } from "lucide-react";
import Pic from "@/components/Pic";
import type { ImgKey } from "@/data/site";

type Props = {
  /** three lines: top, middle (italic, gold), bottom */
  words: [string, string, string];
  /** nine photos, three per column */
  imgs: ImgKey[];
};

/**
 * Dark interlude: the words stack on the left and rise into view line by line,
 * while three photo columns on the right glide endlessly in opposite directions
 * inside their own clipped panel, so photos never cross the type. Decorative only.
 */
export default function ColumnScene({ words, imgs }: Props) {
  const cols = [imgs.slice(0, 3), imgs.slice(3, 6), imgs.slice(6, 9)];
  return (
    <section className="frame col-scene" aria-hidden>
      <p className="cs-words script">
        <Quote className="cs-quote" aria-hidden />
        {words.map((w, i) => (
          <span key={w} className={`cs-line l${i + 1}`}>
            <span className="cs-in">{i === 1 ? <em>{w}</em> : w}</span>
          </span>
        ))}
      </p>
      <div className="cs-cols">
        {cols.map((col, ci) => (
          <div key={ci} className={`cs-col c${ci + 1}`} data-drift={[-1, 1, -0.6][ci]}>
            <div className="cs-track">
              {[...col, ...col].map((k, i) => (
                <span key={`${k}-${i}`} className="cs-ph">
                  <Pic k={k} alt="" sizes="(min-width: 1024px) 30vw, 60vw" />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
