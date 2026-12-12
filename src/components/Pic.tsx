/* eslint-disable @next/next/no-img-element */
import { ratio, type ImgKey } from "@/data/site";

type Props = {
  k: ImgKey;
  alt: string;
  /** desktop tile width, in vw */
  w?: number;
  /** desktop tile height as a share of the viewport height (object-fit: cover needs height × ratio pixels) */
  h?: number;
  /** phone tile height as a share of a typical 844px phone screen */
  mh?: number;
  /** explicit sizes string (overrides w/h) */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Pre-generated WebP variants (800w / 1600w) served straight from /public,
 * so no image-optimisation quota is used. Lazy by default. `sizes` is derived
 * from the tile's width AND height so cover-cropped tiles stay sharp.
 */
export default function Pic({ k, alt, w = 50, h = 0.5, mh = 0.45, sizes, priority, className = "cover" }: Props) {
  const r = ratio(k);
  const s =
    sizes ??
    `(min-width: 1024px) max(${w}vw, ${Math.ceil(h * r * 100)}vh), max(100vw, ${Math.ceil(mh * r * 844)}px)`;
  const W = 1600;
  return (
    <img
      src={`/img/${k}-1600.webp`}
      srcSet={`/img/${k}-800.webp 800w, /img/${k}-1600.webp 1600w`}
      sizes={s}
      width={W}
      height={Math.round(W / r)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      draggable={false}
    />
  );
}
