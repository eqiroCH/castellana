"use client";

import { useEffect, useRef } from "react";

/**
 * Switches the light in the red container on, once, when most of it is on the screen and the picture has loaded.
 * Without script or with reduced motion the light is simply on (html[data-live], see gate.ts).
 */
export function YardLight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const yard = ref.current?.parentElement;
    if (!yard || document.documentElement.dataset.live !== "1") return;
    // Step 6 is the open container itself or, on wide screens, the ground right below it.
    const spot = yard.querySelector<HTMLElement>(".yard-step:last-child");
    if (!spot || spot.getBoundingClientRect().top < window.innerHeight) return;
    yard.dataset.light = "aus";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const lit = [...yard.querySelectorAll<HTMLImageElement>(".yard-lit img")].find((img) => img.offsetWidth > 0);
        const on = () => {
          yard.dataset.light = "an";
        };
        if (lit) lit.decode().then(on, on);
        else on();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(spot);
    return () => io.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
