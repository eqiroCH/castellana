"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { PhoneIcon } from "@/components/ui/Icons";

/** Sticky bar at the bottom below 1120px, within thumb reach: call and stock, on the stock page itself call and write. */
export function ActionBar() {
  const { total } = getStock();
  const onStockPage = usePathname().startsWith("/fahrzeuge");
  return (
    <nav aria-label="Schnellzugriff" data-surface="light" className="action-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 lg:hidden">
      <a href={site.phone.href} className="flex items-center justify-center gap-2.5 font-[600]">
        <PhoneIcon className="size-5" />
        Anrufen
      </a>
      <Link href={onStockPage ? "/kontakt/?anliegen=kaufinteresse" : stockHref()} className="flex items-center justify-center gap-2.5 bg-slate-2 font-[600] text-on-slate">
        {onStockPage ? (
          "Anfragen"
        ) : (
          <>
            Fahrzeuge <span className="font-[420]">{total}</span>
          </>
        )}
      </Link>
    </nav>
  );
}
