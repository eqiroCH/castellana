"use client";

import { useSyncExternalStore } from "react";
import { brands } from "@/content/vehicles";

const never = () => () => {};
const read = () => new URLSearchParams(window.location.search).get("marke");

/**
 * The brand links of the home page land here with ?marke=porsche. The AutoScout24 widget has no documented way to
 * preset a brand, so we say where to pick it instead of pretending the list is filtered.
 */
export function BrandHint({ className }: { className?: string }) {
  const slug = useSyncExternalStore(never, read, () => null);
  const brand = brands.find((b) => b.slug === slug);
  if (!brand) return null;
  return (
    <p role="status" className={className}>
      <span aria-hidden="true" className="mr-3 inline-block size-2.5 bg-brand" />
      Nur {brand.label}? Wählen Sie in der Suche unten bei der Marke «{brand.label}».
    </p>
  );
}
