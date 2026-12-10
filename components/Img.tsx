/* eslint-disable @next/next/no-img-element -- images are pre-optimised WebP with a hand-written srcset (images.unoptimized) */
import manifest from "@/lib/images.json";

export type ImgName = keyof typeof manifest;

type Props = {
  name: ImgName;
  alt: string;
  /** Small thumbnail: the 800px file is enough at every size. */
  tile?: boolean;
  /** Narrow, tall cell (up to ~640px wide) holding a landscape photo: the 800px file, cropped to cover. */
  portrait?: boolean;
  /** Full-bleed photo in a tall phone-sized box: needs the large file on phones too. */
  tall?: boolean;
  priority?: boolean;
  className?: string;
  position?: string;
};

/** Responsive image: <name>-sm.webp (800w) + <name>.webp (full width). Lazy unless priority. */
// Cover-cropped boxes are often taller than the photo's ratio, so the file must be wider than the box.
const COVER_SIZES = "(max-width: 1023px) 160vw, 1400px";
const TILE_SIZES = "(max-width: 1023px) 60vw, 480px";
const PORTRAIT_SIZES = "(max-width: 1023px) 160vw, 640px";
const TALL_SIZES = "(max-width: 1023px) 300vw, 100vw";

export default function Img({ name, alt, tile, portrait, tall, priority, className, position }: Props) {
  const sizes = tile ? TILE_SIZES : portrait ? PORTRAIT_SIZES : tall ? TALL_SIZES : COVER_SIZES;
  const [w, h] = manifest[name];
  const small = Math.min(800, w);
  return (
    <img
      src={`/img/${name}.webp`}
      srcSet={w > 800 ? `/img/${name}-sm.webp ${small}w, /img/${name}.webp ${w}w` : undefined}
      sizes={w > 800 ? sizes : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className ? `img ${className}` : "img"}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
