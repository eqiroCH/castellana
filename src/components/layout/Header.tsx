"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { primaryNavigation, site } from "@/content/site";
import { getStock } from "@/content/vehicles";
import { cn } from "@/lib/cn";
import { subscribeScroll } from "@/lib/scroll";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "./MobileNav";
import { PromoBar } from "./PromoBar";

/** Below this scroll position the header is always shown. */
const REVEAL_ZONE = 120;
/** Scroll distance in one direction before the header hides / reappears. */
const HYSTERESIS = 10;

const isActive = (pathname: string, href: string) => pathname === href.replace(/\/$/, "") || pathname.startsWith(href);

/**
 * Transparent over the first screen, solid wall colour once the page moves, hidden while scrolling down.
 * «Fahrzeuge» is the primary item: a solid block over the full header height with the stock count. On /fahrzeuge/ the count
 * is left out, because the search there shows the live one.
 */
export function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const { total } = getStock();
  const [vehicles, ...rest] = primaryNavigation;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let scrolled: boolean | null = null;
    let hidden = false;
    let anchorY = 0;
    let lastDirection = 0;

    return subscribeScroll(({ y, direction }) => {
      const nextScrolled = y > 24;
      if (nextScrolled !== scrolled) {
        scrolled = nextScrolled;
        el.dataset.scrolled = String(scrolled);
      }
      if (direction !== lastDirection) {
        lastDirection = direction;
        anchorY = y;
      }
      let nextHidden = hidden;
      if (y < REVEAL_ZONE) nextHidden = false;
      else if (direction === 1 && y - anchorY > HYSTERESIS) nextHidden = true;
      else if (direction === -1 && anchorY - y > HYSTERESIS) nextHidden = false;
      if (nextHidden !== hidden) {
        hidden = nextHidden;
        el.dataset.hidden = String(hidden);
      }
    });
  }, []);

  const vehiclesActive = isActive(pathname, vehicles.href);

  return (
    <header ref={ref} className="site-header fixed inset-x-0 top-0 z-50">
      <PromoBar />
      <Container className="flex h-16 items-center lg:h-header">
        <Link href="/" className="-m-2 inline-flex min-h-11 shrink-0 items-center p-2" aria-label="Castellana Automobile AG, zur Startseite">
          <Logo className="h-[17px] w-auto lg:h-5" />
        </Link>

        <nav aria-label="Hauptnavigation" className="ml-auto hidden h-full items-center lg:flex">
          <ul className="flex items-center">
            {rest.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className="nav-item relative inline-flex min-h-11 items-center text-small font-[520]">
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a href={site.phone.href} className="link ml-2 inline-flex min-h-11 items-center px-2 text-small xl:ml-3.5 font-[520] decoration-transparent">
            <span className="sr-only">Anrufen: </span>
            {site.phone.display}
          </a>
          <Link
            href={vehicles.href}
            aria-current={vehiclesActive ? "page" : undefined}
            className={cn(
              "nav-stock ml-4 inline-flex h-full min-w-[10.75rem] items-center justify-center gap-3 px-6 text-[1.0625rem] font-[600] xl:ml-6",
              vehiclesActive && "nav-stock-active",
            )}
          >
            {vehicles.label}
            {!vehiclesActive && <span className="font-[420]">{total}</span>}
          </Link>
        </nav>

        <MobileNav />
      </Container>
    </header>
  );
}
