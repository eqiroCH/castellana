import Link from "next/link";
import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { PhoneIcon } from "@/components/ui/Icons";

/** Sticky bar at the bottom below 1024px: call and stock, both within thumb reach. */
export function ActionBar() {
  const stock = getStock();
  return (
    <nav
      aria-label="Schnellzugriff"
      className="action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-wall text-fg lg:hidden"
    >
      <a href={site.phone.href} className="flex min-h-16 items-center justify-center gap-2 text-[1rem] font-semibold">
        <PhoneIcon className="size-5" />
        Anrufen
      </a>
      <Link href={stockHref()} className="flex min-h-16 items-center justify-center gap-2 bg-fg text-[1rem] font-semibold text-wall">
        Fahrzeuge <span className="tabular font-normal opacity-80">{stock.total}</span>
      </Link>
    </nav>
  );
}
