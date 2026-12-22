"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

/** Global installed by hci.current.js: `run()` re-scans the page for `.hci-container`. */
declare global {
  interface Window {
    hci?: { run: () => void };
  }
}

type Status = "loading" | "ready" | "fallback";

/** Show the fallback if the widget has not reported any content after this time. */
const TIMEOUT_MS = 8000;
/** Fixed header height + breathing room; the widget scrolls to its top minus this offset. */
const HEADER_OFFSET = 96;
const FRAME_TITLE = "Fahrzeugbestand der Castellana Automobile AG (AutoScout24)";

let scriptPromise: Promise<void> | null = null;

/** Inserts the HCI script once per page life, safe across client-side navigations. */
function loadHciScript(src: string): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener(
      "error",
      () => {
        script.remove();
        scriptPromise = null; // allow a retry on the next visit
        reject(new Error("AutoScout24 script blocked or unreachable"));
      },
      { once: true },
    );
    document.body.appendChild(script);
  });
  return scriptPromise;
}

/**
 * AutoScout24 host integration (HCI v2). The vendor script *replaces* `.hci-container`
 * with an auto-resizing iframe, so the container is created imperatively inside a host
 * element React never renders children into. Readiness is detected via the iframe's
 * `getScrollHeight` postMessage; without it after 8 s (blocked, offline, bot check) the
 * fallback links to the dealer page. Without JavaScript the <noscript> fallback shows.
 */
export function AutoScoutWidget({ className }: { className?: string }) {
  const { configId, language, entryPoint, script } = site.autoscoutWidget;
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let active = true;
    const widgetOrigin = new URL(script).origin;

    const container = document.createElement("div");
    container.className = "hci-container";
    container.dataset.configId = configId;
    container.dataset.language = language;
    container.dataset.entryPoint = entryPoint;
    container.dataset.headerOffset = String(HEADER_OFFSET);
    host.replaceChildren(container);

    // The generated iframe has no accessible name, add one as soon as it appears.
    const observer = new MutationObserver(() => {
      const frame = host.querySelector("iframe");
      if (frame && !frame.title) frame.title = FRAME_TITLE;
    });
    observer.observe(host, { childList: true });

    const timer = window.setTimeout(() => {
      if (active) setStatus((s) => (s === "loading" ? "fallback" : s));
    }, TIMEOUT_MS);

    // The widget reports its content height once it has rendered, our «ready» signal.
    // A late report still switches from fallback to the widget.
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== widgetOrigin) return;
      const frame = host.querySelector("iframe");
      if (!frame || event.source !== frame.contentWindow) return;
      const data: unknown = event.data;
      if (
        typeof data === "object" &&
        data !== null &&
        "action" in data &&
        data.action === "getScrollHeight" &&
        "scrollHeight" in data &&
        Number(data.scrollHeight) > 0
      ) {
        window.clearTimeout(timer);
        setStatus("ready");
      }
    };
    window.addEventListener("message", onMessage);

    if (window.hci) {
      window.hci.run(); // script already loaded on an earlier visit
    } else {
      loadHciScript(script).catch(() => {
        window.clearTimeout(timer);
        if (active) setStatus("fallback");
      });
    }

    return () => {
      active = false;
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("message", onMessage);
      // Leaving while the widget is in its full-screen mode would keep the page locked.
      if (host.querySelector<HTMLIFrameElement>("iframe")?.style.position === "fixed") {
        document.body.style.removeProperty("overflow");
      }
      host.replaceChildren();
    };
  }, [configId, language, entryPoint, script]);

  return (
    <div className={cn("relative", status === "loading" && "in-[[data-js]]:min-h-[52rem]", className)}>
      <div
        ref={hostRef}
        aria-busy={status === "loading"}
        // Invisible until it reports content: keep it out of the tab order and the a11y tree.
        inert={status !== "ready"}
        className={cn(
          "transition-opacity duration-200 [&>iframe]:block",
          status === "ready" ? "opacity-100" : "opacity-0",
          status === "fallback" && "pointer-events-none absolute inset-x-0 top-0 h-0 overflow-hidden",
        )}
      />
      {status === "loading" && <WidgetSkeleton />}
      {status === "fallback" && <WidgetFallback reason="blocked" />}
      <noscript>
        <WidgetFallback reason="noscript" />
      </noscript>
    </div>
  );
}

/** Quiet placeholder in the shape of the search: filter row, then result rows. */
function WidgetSkeleton() {
  return (
    <div className="absolute inset-x-0 top-0 hidden in-[[data-js]]:block">
      <p role="status" className="border-t border-fg pt-5 text-muted">
        Die Suche von AutoScout24 wird geladen …
      </p>
      <div aria-hidden="true">
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-14 border border-line" />
          ))}
        </div>
        <ul className="mt-8 border-t border-line">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className="grid gap-6 border-b border-line py-8 sm:grid-cols-[15rem_minmax(0,1fr)]">
              <div className="aspect-[3/2] bg-concrete" />
              <div>
                <div className="h-7 w-3/5 bg-concrete" />
                <div className="mt-4 h-4 w-4/5 bg-concrete" />
                <div className="mt-8 h-9 w-44 bg-concrete" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Shown when the widget cannot load (blocked, slow, offline) or JavaScript is off. */
function WidgetFallback({ reason }: { reason: "blocked" | "noscript" }) {
  return (
    <div data-surface="dark" className="grid gap-x-6 gap-y-8 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-16">
      <div className="lg:col-span-7">
        <h2 className="display text-d3">Alle Fahrzeuge mit Fotos und Preisen stehen auf AutoScout24.</h2>
        <p className="mt-5 max-w-[36em] text-muted">
          {reason === "noscript"
            ? "Die Suche direkt auf dieser Seite braucht JavaScript."
            : "Die Suche lässt sich hier gerade nicht laden, vielleicht wegen eines Werbeblockers oder einer langsamen Verbindung."}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 lg:col-span-5 lg:justify-end">
        <ButtonLink href={site.links.autoscout} variant="solid">
          Bestand auf AutoScout24
        </ButtonLink>
        <TextLink href={site.phone.href}>{site.phone.display}</TextLink>
      </div>
    </div>
  );
}
