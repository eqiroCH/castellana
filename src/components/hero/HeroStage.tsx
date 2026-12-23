"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { renders, type RenderName } from "@/content/renders";
import { Render, renderSet } from "@/components/ui/Render";
import { TALL, WIDE, WIDE_SIZES } from "@/lib/views";
import { filmScript } from "./gate";
import { PaintPicker, type PaintStock } from "./PaintPicker";
import { DEFAULT_PAINT, paintName, paints, type PaintId } from "./paints";

type Light = "nacht" | "tag";

const never = () => () => {};
const readLight = (): Light => (document.documentElement.dataset.hero === "a" ? "tag" : "nacht");

const pictureName = (view: "desk" | "mob", paint: PaintId, light: Light) => `${view}-${paint}-${light}` as RenderName;
const available = (paint: PaintId, light: Light) => pictureName("desk", paint, light) in renders;

function Picture({ paint, light, priority, onLoad }: { paint: PaintId; light: Light; priority?: boolean; onLoad?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!onLoad) return;
    const img = ref.current?.querySelector("img");
    if (!img) return;
    let live = true;
    const ready = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => live && onLoad());
    if (img.complete && img.naturalWidth) ready();
    else img.addEventListener("load", ready, { once: true });
    return () => {
      live = false;
      img.removeEventListener("load", ready);
    };
  }, [onLoad]);
  return (
    <div ref={ref} className="absolute inset-0">
      <Render name={pictureName("desk", paint, light)} mobile={pictureName("mob", paint, light)} mobileMedia={TALL} alt="" sizes={WIDE_SIZES} priority={priority} />
    </div>
  );
}

/** A picture that fades in over the previous one as soon as it is decoded. */
function Layer({ paint, light, onShown }: { paint: PaintId; light: Light; onShown?: () => void }) {
  const [shown, setShown] = useState(false);
  const show = useCallback(() => setShown(true), []);
  useEffect(() => {
    if (!shown || !onShown) return;
    const id = window.setTimeout(onShown, 450);
    return () => window.clearTimeout(id);
  }, [shown, onShown]);
  return (
    <div className="stage-layer" style={{ opacity: shown ? 1 : 0 }}>
      <Picture paint={paint} light={light} onLoad={show} />
    </div>
  );
}

/**
 * The showroom with the car: film on the first visit, then pictures. Night is part of the static HTML (LCP);
 * the day light (?hero=a) and other paints are layered on top and cross-fade in 400 ms.
 */
export function HeroStage({ copy, actions, lead, stock }: { copy: ReactNode; actions: ReactNode; lead: ReactNode; stock: PaintStock }) {
  const light = useSyncExternalStore(never, readLight, () => "nacht" as Light);
  const [paint, setPaint] = useState<PaintId>(DEFAULT_PAINT);
  const [stack, setStack] = useState<{ paint: PaintId; id: number }[]>([]);
  const counter = useRef(0);
  const warmed = useRef(false);

  const choose = (next: PaintId) => {
    if (next === paint || !available(next, light)) return;
    setPaint(next);
    counter.current += 1;
    const id = counter.current;
    setStack((s) => [...s.slice(-2), { paint: next, id }]);
  };
  const settle = useCallback((id: number) => setStack((s) => s.filter((l) => l.id >= id)), []);

  /** Fetch the other paints as soon as someone reaches for the swatches. */
  const warm = () => {
    if (warmed.current) return;
    warmed.current = true;
    const view = window.matchMedia(WIDE).matches ? "desk" : "mob";
    for (const p of paints) {
      if (p.id === paint || !available(p.id, light)) continue;
      const img = new Image();
      img.sizes = view === "desk" ? WIDE_SIZES : "100vw";
      img.srcset = renderSet(pictureName(view, p.id, light), "avif");
    }
  };

  return (
    <>
      <div className="stage">
        <video id="hero-film" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: filmScript }} />
        <div className="stage-layer stage-still">
          <Picture paint={DEFAULT_PAINT} light="nacht" priority />
          {light === "tag" && <Layer key="tag" paint={DEFAULT_PAINT} light="tag" />}
          {stack.map((l) => (
            <Layer key={l.id} paint={l.paint} light={light} onShown={() => settle(l.id)} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          3D-Visualisierung: Porsche 911 GT3 RS in {paintName(paint)} im Showroom von Castellana in Thalwil
        </p>
      </div>
      {copy}
      <div className="hero-floor inset-x-0 bottom-0">
        <div className="mx-auto flex w-full max-w-site flex-col gap-6 px-gutter pt-8 pb-10 tall:pt-0 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:pt-0 lg:pb-9">
          <PaintPicker value={paint} onChange={choose} onIntent={warm} stock={stock} className="hero-paints tall:-mt-14 tall:flex-col tall:items-start wide:max-lg:flex-row-reverse wide:max-lg:justify-end lg:order-2" />
          <div className="lg:hidden">{lead}</div>
          {actions}
        </div>
      </div>
    </>
  );
}
