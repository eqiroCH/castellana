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

type Reason = "blocked" | "preview" | "noscript";
type Status = "loading" | "ready" | Exclude<Reason, "noscript">;

/** Show the fallback if the widget has not reported any content after this time. */
const TIMEOUT_MS = 8000;
/** Fixed header height + breathing room; the widget scrolls to its top minus this offset. */
const HEADER_OFFSET = 96;
const FRAME_TITLE = "Fahrzeugsuche der Castellana Automobile AG (AutoScout24)";

const { configId, language, script, host: allowedHost } = site.autoscoutWidget;
const { origin } = new URL(script);

let scriptPromise: Promise<void> | null = null;

/** Inserts the HCI script once per page life, safe across client-side navigations. */
function loadHciScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = script;
    el.async = true;
    el.addEventListener("load", () => resolve(), { once: true });
    el.addEventListener(
      "error",
      () => {
        el.remove();
        scriptPromise = null; // allow a retry on the next visit
        reject(new Error("AutoScout24 script blocked or unreachable"));
      },
      { once: true },
    );
    document.body.appendChild(el);
  });
  return scriptPromise;
}

type AutoScoutWidgetProps = {
  /** Where the search opens: "search", "search?makeKey=porsche", "detail/21038651". `null` = not known yet. */
  path: string | null;
  /** The visitor has moved on inside the search (another car, another page, back to the list). */
  onMove?: () => void;
  className?: string;
};

/**
 * AutoScout24 host integration (HCI v2). The vendor script *replaces* `.hci-container` with an auto-resizing iframe, so the
 * container is created imperatively inside a host element React never renders children into. Readiness is detected via the
 * iframe's `getScrollHeight` postMessage; without it after 8 s (blocked, offline, bot check) the fallback links to the
 * dealer page. Without JavaScript the <noscript> fallback shows.
 */
export function AutoScoutWidget({ path, onMove, className }: AutoScoutWidgetProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host || path === null) return;
    let active = true;
    let timer = 0;
    const settle = (next: Status) => {
      window.clearTimeout(timer);
      if (active) setStatus(next);
    };

    if (window.location.hostname !== allowedHost) {
      timer = window.setTimeout(() => settle("preview"));
      return () => window.clearTimeout(timer);
    }

    const container = document.createElement("div");
    container.className = "hci-container";
    Object.assign(container.dataset, { configId, language, entryPoint: "search", headerOffset: String(HEADER_OFFSET) });
    host.replaceChildren(container);

    // The generated iframe has no accessible name and always opens the full list. Give it both, a title and the right address.
    const observer = new MutationObserver(() => {
      const frame = host.querySelector("iframe");
      if (!frame || frame.title) return;
      frame.title = FRAME_TITLE;
      if (path !== "search") frame.src = `${origin}/${language}/hci/v2/${configId}/${path}`;
    });
    observer.observe(host, { childList: true });

    timer = window.setTimeout(() => settle("blocked"), TIMEOUT_MS);

    // The widget reports its content height once it has rendered, our «ready» signal. A late report still replaces the fallback.
    let ready = false;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin) return;
      const frame = host.querySelector("iframe");
      if (!frame || event.source !== frame.contentWindow) return;
      const data = event.data as { action?: unknown; scrollHeight?: unknown } | null;
      if (data?.action === "getScrollHeight" && Number(data.scrollHeight) > 0) {
        ready = true;
        settle("ready");
      }
      if (data?.action === "scrollToTop" && ready) onMove?.();
    };
    window.addEventListener("message", onMessage);

    if (window.hci) window.hci.run(); // script already loaded on an earlier visit
    else loadHciScript().catch(() => settle("blocked"));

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
  }, [path, onMove]);

  const fallback = status === "blocked" || status === "preview";
  return (
    // No scroll anchoring: when the frame grows, the browser would hold on to the section below it and jump to the end of the page.
    <div className={cn("relative [overflow-anchor:none]", status === "loading" && "in-[[data-js]]:min-h-[52rem]", className)}>
      {/* The search brings its own padding (16px, 24px from 1024px on) and never fills more than 1056px. Pulled out by that, it starts on our text edge. */}
      <div
        ref={hostRef}
        aria-busy={status === "loading"}
        // Invisible until it reports content: keep it out of the tab order and the a11y tree.
        inert={status !== "ready"}
        className={cn(
          "-mx-4 max-w-[66rem] transition-opacity lg:-ml-6 duration-200 [&>iframe]:block",
          status === "ready" ? "opacity-100" : "opacity-0",
          fallback && "pointer-events-none absolute inset-x-0 top-0 h-0 overflow-hidden",
        )}
      />
      {status === "loading" && <WidgetSkeleton />}
      {fallback && <WidgetFallback reason={status} />}
      <noscript>
        <WidgetFallback reason="noscript" />
      </noscript>
    </div>
  );
}

/** Quiet placeholder in the shape of the search: filter row, then result rows. */
function WidgetSkeleton() {
  return (
    <div className="absolute inset-x-0 top-0 hidden max-w-[63rem] pt-6 in-[[data-js]]:block">
      <p role="status" className="text-muted">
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
              <div className="aspect-[4/3] bg-wall" />
              <div>
                <div className="h-7 w-3/5 bg-wall" />
                <div className="mt-4 h-4 w-4/5 bg-wall" />
                <div className="mt-8 h-9 w-44 bg-wall" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const fallbackText: Record<Reason, { title: string; text: string }> = {
  blocked: {
    title: "Alle Fahrzeuge mit Fotos und Preisen stehen auf AutoScout24.",
    text: "Die Suche lässt sich hier gerade nicht laden, vielleicht wegen eines Werbeblockers oder einer langsamen Verbindung.",
  },
  noscript: {
    title: "Alle Fahrzeuge mit Fotos und Preisen stehen auf AutoScout24.",
    text: "Die Suche direkt auf dieser Seite braucht JavaScript.",
  },
  preview: {
    title: `Die Fahrzeugsuche läuft nur auf ${allowedHost}.`,
    text: `Das hier ist eine Vorschau-Adresse, und AutoScout24 erlaubt die Suche nur auf der echten Domain. Dort erscheint an dieser Stelle der ganze Bestand mit Filtern, Fotos und Preisen.`,
  },
};

/** Shown when the widget cannot load (blocked, slow, offline, wrong host) or JavaScript is off. */
function WidgetFallback({ reason }: { reason: Reason }) {
  const { title, text } = fallbackText[reason];
  return (
    <div data-surface="dark" className="mt-6 grid gap-x-6 gap-y-8 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-16">
      <div className="lg:col-span-7">
        <h2 className="display text-d3">{title}</h2>
        <p className="mt-5 text-muted">{text}</p>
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
