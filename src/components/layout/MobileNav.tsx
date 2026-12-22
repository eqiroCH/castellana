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

/** Full-screen menu below 1024px on the native modal <dialog>: focus is trapped, Esc closes, focus returns to the toggle. */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { total } = getStock();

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
        className="-mr-2.5 ml-auto inline-flex size-11 items-center justify-center lg:hidden"
      >
        <MenuIcon className="size-7" />
      </button>

      <dialog ref={dialogRef} id="mobile-menu" aria-label="Menü" data-surface="dark" className="menu-dialog lg:hidden">
        <div className="flex min-h-full flex-col">
          <Container className="flex h-16 shrink-0 items-center justify-between">
            <Link href="/" onClick={close} className="-m-2 inline-flex min-h-11 items-center p-2" aria-label="Castellana Automobile AG, zur Startseite">
              <Logo className="h-[17px] w-auto" />
            </Link>
            <button type="button" onClick={close} aria-label="Menü schliessen" className="-mr-2.5 inline-flex size-11 items-center justify-center" autoFocus>
              <CloseIcon className="size-7" />
            </button>
          </Container>

          <Container className="flex flex-1 flex-col justify-between gap-10 pt-6 pb-8">
            <nav aria-label="Hauptnavigation mobil">
              <ul>
                {primaryNavigation.map((item, index) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <li key={item.href} className="border-b border-line">
                      <Link href={item.href} onClick={close} aria-current={active ? "page" : undefined} className="display flex min-h-16 items-center gap-4 text-d3">
                        <span aria-hidden="true" className={cn("size-3 shrink-0", active ? "bg-brand" : "hidden")} />
                        {item.label}
                        {index === 0 && <span className="ml-auto text-lead font-[420] text-muted [font-stretch:100%]">{total}</span>}
                      </Link>
                    </li>
                  );
                })}
                <li className="border-b border-line">
                  <Link href="/partner/" onClick={close} className="flex min-h-14 items-center text-lead text-muted">
                    Partner und Finanzierung
                  </Link>
                </li>
              </ul>
            </nav>

            <div>
              <a href={site.phone.href} className="display block text-d3">
                {site.phone.display}
              </a>
              <a href={site.email.href} className="link inline-flex min-h-11 items-center">
                {site.email.display}
              </a>
              <p className="text-small text-muted">{addressLine}</p>
              <ul className="mt-3 flex gap-6 text-small text-muted">
                {legalNavigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="link inline-flex min-h-11 items-center">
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
