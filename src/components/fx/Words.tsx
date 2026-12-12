import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  /** "First line|second line": every part after a "|" starts a new line in the accent colour. */
  text: string;
  className?: string;
  id?: string;
  style?: CSSProperties;
  /** rise: words slide up out of a mask once on entry. lit: words brighten as the visitor scrolls through. */
  fx?: "rise" | "lit";
  children?: ReactNode;
};

const words = (t: string) =>
  t.trim().split(" ").map((w, i, a) => (
    <Fragment key={i}>
      <span className="wm"><span className="w">{w}</span></span>
      {i < a.length - 1 ? " " : ""}
    </Fragment>
  ));

/** Splits text into word spans for the headline effects (ScrollFx drives them). */
export default function Words({ as: Tag = "h2", text, className, id, style, fx = "rise", children }: Props) {
  const parts = text.split("|");
  return (
    <Tag id={id} className={className} style={style} data-fx={fx}>
      {parts.map((p, i) =>
        i === 0 ? (
          <Fragment key={i}>{words(p)}</Fragment>
        ) : (
          <span key={i} className="accent">{words(p)}</span>
        ),
      )}
      {children}
    </Tag>
  );
}
