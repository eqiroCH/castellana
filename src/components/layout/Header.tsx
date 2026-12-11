"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { primaryNavigation, site } from "@/content/site";
import { getStock } from "@/content/vehicles";
import { cn } from "@/lib/cn";
import { subscribeScroll } from "@/components/motion/scroll";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { MobileNav } from "./MobileNav";
import { PromoBar } from "./PromoBar";

/** Below this scroll position the header is always shown. */
const REVEAL_ZONE = 120;
/** Scroll distance in one direction before the header hides / reappears. */
const HYSTERESIS = 10;

function isActive(pathname: string, href: string) {
  return pathname === href.replace(/\/$/, "") || pathname.startsWith(href);
}

/**
 * Fixed header on concrete. «Fahrzeuge» is the primary item (filled, with the live stock count),
 * the phone number is always visible as a tel: link from md up. Hides while scrolling down.
 */
export function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const stock = getStock();
  const [vehicles, ...rest] = primaryNavigation;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let scrolled: boolean | null = null;
    let hidden = false;
    let anchorY = 0;
    let lastDirection = 0;

    return subscribeScroll(({ y, direction }) => {
      const nextScrolled = y > 8;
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
    <header ref={ref} className="site-header fixed inset-x-0 top-0 z-50 text-fg">
      <PromoBar />
      <div className="bg-concrete/95">
        <Container className="flex h-header items-center gap-6">
          <Link href="/" className="-m-2 inline-flex min-h-11 shrink-0 items-center p-2 text-fg" aria-label="Castellana Automobile AG, zur Startseite">
            <Logo className="h-[17px] w-auto sm:h-[19px]" />
          </Link>

          <nav aria-label="Hauptnavigation" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              <li className="mr-3">
                <Link
                  href={vehicles.href}
                  aria-current={vehiclesActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 px-4 text-small font-semibold transition-colors duration-200",
                    vehiclesActive ? "bg-brand text-wall" : "bg-fg text-wall hover:bg-[#48423e]",
                  )}
                >
                  {vehicles.label}
                  <span className="tabular font-normal opacity-80">{stock.total}</span>
                </Link>
              </li>
              {rest.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center px-3 text-small font-medium underline-offset-[6px] transition-colors duration-200 hover:text-fg",
                        active ? "text-fg underline decoration-brand decoration-2" : "text-muted",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a
            href={site.phone.href}
            className="ml-auto inline-flex min-h-11 items-center text-small font-semibold text-fg tabular underline-offset-4 hover:underline max-sm:hidden lg:ml-4"
          >
            <span className="sr-only">Anrufen: </span>
            {site.phone.display}
          </a>
          <MobileNav />
        </Container>
      </div>
    </header>
  );
}
