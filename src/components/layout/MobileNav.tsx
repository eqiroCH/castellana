"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { addressLine, legalNavigation, primaryNavigation, site } from "@/content/site";
import { getStock } from "@/content/vehicles";
import { cn } from "@/lib/cn";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";

/**
 * Full-screen menu below 1024px on the native modal <dialog>: focus is trapped, Esc closes,
 * focus returns to the toggle.
 */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const stock = getStock();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setOpen(false);
      toggleRef.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    close();
  }, [pathname, close]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Menü öffnen"
        className="-mr-2.5 ml-auto inline-flex size-11 items-center justify-center text-fg sm:ml-0 lg:hidden"
      >
        <MenuIcon className="size-6" />
      </button>

      <dialog ref={dialogRef} id="mobile-menu" aria-label="Menü" className="menu-dialog lg:hidden">
        <div className="flex min-h-full flex-col">
          <Container className="flex h-header shrink-0 items-center justify-between border-b border-line">
            <Link href="/" onClick={close} className="-m-2 inline-flex min-h-11 items-center p-2 text-fg" aria-label="Castellana Automobile AG, zur Startseite">
              <Logo className="h-[17px] w-auto" />
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Menü schliessen"
              className="-mr-2.5 inline-flex size-11 items-center justify-center text-fg"
              autoFocus
            >
              <CloseIcon className="size-6" />
            </button>
          </Container>

          <Container className="flex flex-1 flex-col justify-between gap-10 py-6">
            <nav aria-label="Hauptnavigation mobil">
              <ul>
                {primaryNavigation.map((item, index) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 items-center justify-between gap-4 font-display text-[1.625rem] leading-tight",
                          active ? "text-fg underline decoration-brand decoration-2 underline-offset-[6px]" : "text-fg",
                        )}
                      >
                        {item.label}
                        {index === 0 && <span className="text-small font-semibold text-muted tabular [font-stretch:100%]">{stock.total}</span>}
                      </Link>
                    </li>
                  );
                })}
                <li className="border-b border-line">
                  <Link href="/partner/" onClick={close} className="flex min-h-12 items-center text-body text-muted">
                    Partner und Finanzierung
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-2 text-small">
              <a href={site.phone.href} className="block font-display text-[1.5rem] text-fg tabular">
                {site.phone.display}
              </a>
              <a href={site.email.href} className="inline-flex min-h-11 items-center text-fg underline underline-offset-4">
                {site.email.display}
              </a>
              <p className="text-muted">{addressLine}</p>
              <ul className="flex gap-5 pt-2 text-muted">
                {legalNavigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      </dialog>
    </>
  );
}
