import Link from "next/link";
import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { PhoneIcon } from "@/components/ui/Icons";

/** Sticky bar at the bottom below 1120px: call and stock, both within thumb reach. */
export function ActionBar() {
  const { total } = getStock();
  return (
    <nav aria-label="Schnellzugriff" data-surface="light" className="action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 lg:hidden">
      <a href={site.phone.href} className="flex min-h-16 items-center justify-center gap-2.5 font-[600]">
        <PhoneIcon className="size-5" />
        Anrufen
      </a>
      <Link href={stockHref()} className="flex min-h-16 items-center justify-center gap-2.5 bg-slate-2 font-[600] text-on-slate">
        Fahrzeuge <span className="font-[420]">{total}</span>
      </Link>
    </nav>
  );
}
