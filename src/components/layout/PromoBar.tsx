import Link from "next/link";
import { site } from "@/content/site";

/** Optional campaign bar above the header, toggled via `site.promo.enabled`. */
export function PromoBar() {
  const { promo } = site;
  if (!promo.enabled) return null;
  return (
    <div className="bg-brand text-on-brand">
      <p className="mx-auto flex min-h-10 max-w-site items-center justify-center gap-3 px-gutter text-center text-small">
        <span>{promo.text}</span>
        <Link href={promo.href} className="inline-flex min-h-10 items-center underline underline-offset-4">
          {promo.linkLabel}
        </Link>
      </p>
    </div>
  );
}
