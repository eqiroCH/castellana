"use client";

import { useEffect, useRef } from "react";

/**
 * Loads the other seven cars once the first one is there, so the change is instant. Until then they are `display: none`
 * and their lazy pictures stay unloaded. With «Daten sparen» on, each car loads when it is chosen.
 */
export function StageWarmUp() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = ref.current?.parentElement;
    if (!stage || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const first = stage.querySelector<HTMLImageElement>(".lot-car img");
        const warm = () => stage.setAttribute("data-warm", "");
        if (!first || first.complete) warm();
        else first.addEventListener("load", warm, { once: true });
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
