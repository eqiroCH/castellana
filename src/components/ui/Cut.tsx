/** Photos of the business without their background (scripts/bestand/flat.py, then `npm run autos`), in their native size. */
const cuts = {
  mclaren: { width: 943, height: 531, widths: [480, 943] },
  team: { width: 1137, height: 351, widths: [640, 1137] },
} as const;

type CutProps = { name: keyof typeof cuts; alt: string; sizes: string; className?: string };

export function Cut({ name, alt, sizes, className }: CutProps) {
  const { width, height, widths } = cuts[name];
  const set = (ext: "avif" | "webp") => widths.map((w) => `/images/autos/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/images/autos/${name}-${width}.webp`} srcSet={set("webp")} sizes={sizes} width={width} height={height} alt={alt} loading="lazy" decoding="async" className={className} />
    </picture>
  );
}
