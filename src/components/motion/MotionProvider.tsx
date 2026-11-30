"use client";

import { useEffect } from "react";

/**
 * Lightweight motion bootstrap mounted once in the root layout:
 * - Marks `html[data-motion="ready"]` so pooled IntersectionObserver reveals take over cleanly.
 * - Keeps 100% native GPU compositor scrolling (120fps on trackpads & touch, zero wheel hijacking).
 * - Ensures same-page `#anchor` links move keyboard focus cleanly to their target.
 */
export function MotionProvider() {
  useEffect(() => {
    document.documentElement.dataset.motion = "ready";

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash.length < 2) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      if (!target.matches("a[href], button, input, select, textarea, [tabindex]")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return null;
}
