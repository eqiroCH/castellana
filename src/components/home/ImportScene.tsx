"use client";

import { useEffect, useRef } from "react";
import { importSteps } from "@/content/home";
import { subscribeScroll } from "@/lib/scroll";
import { renders, type RenderName } from "@/content/renders";
import { Render } from "@/components/ui/Render";

const last = importSteps.length - 1;
const stages = importSteps.map((_, i) => `import-${i + 1}`).filter((name): name is RenderName => name in renders);

/**
 * Six steps, six lamps. The scene pins while the page scrolls and every step switches on the lamp above its part of
 * the car. Only opacity (lamps) and one transform (phone: the view moves along the car) change.
 * Without script or with reduced motion everything is lit and nothing pins (html[data-live], see globals.css).
 */
export function ImportScene() {
  const ref = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene || document.documentElement.dataset.live !== "1") return;
    const wide = window.matchMedia("(min-width: 70rem)");
    let step = last;
    const set = (next: number) => {
      if (next === step) return;
      step = next;
      scene.dataset.step = String(next);
    };
    return subscribeScroll(() => {
      const rect = scene.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh * 1.5 || rect.bottom < -vh * 0.5) return;
      let p: number;
      // The first lamp is already on when the car comes into view.
      const start = rect.top > vh * 0.8 ? -1 : 0;
      if (wide.matches) {
        // The last one switches on a little before the scene lets go.
        p = -rect.top / Math.max(1, rect.height - vh);
        set(Math.min(last, Math.max(start, Math.floor(p * (last + 1.35)))));
      } else {
        const items = list.current?.children;
        if (!items) return;
        let current = start;
        for (let i = 0; i < items.length; i++) if (items[i].getBoundingClientRect().top < vh * 0.72) current = i;
        set(current);
        const first = items[0].getBoundingClientRect().top;
        const end = items[items.length - 1].getBoundingClientRect().top;
        p = (vh * 0.62 - first) / Math.max(1, end - first);
        scene.style.setProperty("--pan", Math.min(1, Math.max(0, p)).toFixed(4));
      }
    });
  }, []);

  return (
    <div ref={ref} className="import-scene" data-step={last}>
      <div className="import-pin">
        <div className="import-picture" role="img" aria-label="3D-Visualisierung: Porsche 911 GT3 RS in Grün von der Seite, unter sechs Lampen im Showroom">
          <div className="lamps">
            {stages.map((name) => (
              <div key={name} className="lamp">
                <Render name={name} alt="" sizes="(min-width: 1120px) 100vw, max(100vw, 115vh)" />
              </div>
            ))}
          </div>
        </div>
        <ol ref={list} className="import-steps mx-auto w-full max-w-site px-gutter">
          {importSteps.map((step, i) => (
            <li key={step.title} className="import-step">
              <span aria-hidden="true" className="import-mark" />
              <h3 className="display text-d4 max-lg:text-d3">
                {i + 1} {step.title}
              </h3>
              <p className="mt-2 text-small max-lg:mt-3 max-lg:text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
