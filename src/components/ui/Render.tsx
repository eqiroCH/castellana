import type { CSSProperties } from "react";
import { renders, type RenderName } from "@/content/renders";

const dir = "/images/studio";

export const renderSet = (name: RenderName, ext: "avif" | "webp") =>
  renders[name].widths.map((w) => `${dir}/${name}-${w}.${ext} ${w}w`).join(", ");

type RenderProps = {
  name: RenderName;
  /** Portrait or tighter picture for screens below `mobileMax`. */
  mobile?: RenderName;
  mobileMax?: number;
  alt: string;
  sizes: string;
  mobileSizes?: string;
  priority?: boolean;
  className?: string;
  pictureClassName?: string;
  style?: CSSProperties;
};

/** Picture from the 3D showroom (AVIF with WebP fallback, art-directed for phones). */
export function Render({ name, mobile, mobileMax = 767, alt, sizes, mobileSizes = "100vw", priority = false, className, pictureClassName, style }: RenderProps) {
  const r = renders[name];
  const media = `(max-width: ${mobileMax}px)`;
  return (
    <picture className={pictureClassName}>
      {mobile && <source media={media} type="image/avif" srcSet={renderSet(mobile, "avif")} sizes={mobileSizes} />}
      {mobile && <source media={media} type="image/webp" srcSet={renderSet(mobile, "webp")} sizes={mobileSizes} />}
      <source type="image/avif" srcSet={renderSet(name, "avif")} sizes={sizes} />
      <img
        src={`${dir}/${name}-${r.widths[Math.min(1, r.widths.length - 1)]}.webp`}
        srcSet={renderSet(name, "webp")}
        sizes={sizes}
        width={r.width}
        height={r.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={className}
        style={style}
      />
    </picture>
  );
}
