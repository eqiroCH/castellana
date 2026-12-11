"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { CarScene, Framing } from "./car-scene";
import { DEFAULT_PAINT, type PaintId } from "./paints";

/** Rendered stills of the car at rest (scripts/render-car-posters.mjs). Same framing as the 3D scene. */
export const carPosters = {
  split: { src: "/images/hero/car-split.webp", width: 1600, height: 900 },
  stage: { src: "/images/hero/car-stage.webp", width: 2600, height: 1000 },
  mobile: { src: "/images/hero/car-mobile.webp", width: 1200, height: 750 },
} as const;

/** Below this width every hero variant stacks and uses the mobile framing (4:3 box). */
const STACK_QUERY = "(max-width: 1023px)";

type CarStageProps = {
  /** Desktop framing of this hero variant. */
  framing: Exclude<Framing, "mobile">;
  paint: PaintId;
  className?: string;
};

/**
 * The car's own box. It never overlaps text: the parent gives it a fixed aspect ratio
 * (16:10 stacked, 16:9 split, 12:5 stage) that matches the poster and the 3D framing pixel for pixel.
 *
 * - Poster (<picture>) is the LCP image and the fallback without JS / WebGL.
 * - 3D mounts on capable devices; once the first frame is drawn the poster fades out (no shift).
 * - html[data-intro="play"] hides the poster so the car can drive in; if loading takes too long the
 *   scene reports back and the poster shows again.
 * - html[data-car="weak"]: 3D only loads after the visitor picks a different paint.
 */
export function CarStage({ framing, paint, className }: CarStageProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CarScene | null>(null);
  const [ready, setReady] = useState(false);
  const [wanted, setWanted] = useState<boolean | null>(null);

  // Decide once on the client whether 3D should load right away.
  useEffect(() => {
    const weak = document.documentElement.dataset.car === "weak";
    const poster = /[?&]poster=1\b/.test(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads pre-paint flags set by the head gate
    setWanted(poster || !weak);
  }, []);

  // Weak devices: the first paint change is the explicit wish for 3D.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- user intent, not derived state
    if (wanted === false && paint !== DEFAULT_PAINT && window.WebGLRenderingContext) setWanted(true);
  }, [paint, wanted]);

  useEffect(() => {
    const box = boxRef.current;
    // Hidden hero variant (display: none) or no wish for 3D yet → keep the poster only.
    if (!box || !wanted || box.getClientRects().length === 0) return;

    const html = document.documentElement;
    const posterMode = /[?&]poster=1\b/.test(window.location.search);
    const play = !posterMode && html.dataset.intro === "play";
    const stacked = matchMedia(STACK_QUERY);
    const currentFraming = (): Framing => (stacked.matches ? "mobile" : framing);

    const canvas = document.createElement("canvas");
    canvas.className = "car-canvas absolute inset-0 block h-full w-full";
    box.appendChild(canvas);

    let disposed = false;
    const onStack = () => sceneRef.current?.setFraming(currentFraming());
    stacked.addEventListener("change", onStack);

    import("./car-scene")
      .then(({ mountCarScene }) => {
        if (disposed) return;
        sceneRef.current = mountCarScene(canvas, box, {
          play,
          framing: currentFraming(),
          paint,
          poster: posterMode,
          onReady: () => {
            setReady(true);
            if (play) html.dataset.intro = "running";
          },
          onSkipIntro: () => {
            html.dataset.intro = "skipped";
          },
        });
      })
      .catch(() => {
        html.dataset.intro = "skipped";
      });

    return () => {
      disposed = true;
      stacked.removeEventListener("change", onStack);
      sceneRef.current?.dispose();
      sceneRef.current = null;
      canvas.remove();
    };
    // Paint changes are pushed imperatively below; remounting the scene for them would reload the model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted, framing]);

  useEffect(() => {
    sceneRef.current?.setPaint(paint);
  }, [paint]);

  const desktop = carPosters[framing];
  return (
    <div ref={boxRef} data-car-ready={ready ? "" : undefined} className={cn("car-stage relative", className)}>
      <picture>
        <source media={STACK_QUERY} srcSet={carPosters.mobile.src} width={carPosters.mobile.width} height={carPosters.mobile.height} />
        <img
          src={desktop.src}
          width={desktop.width}
          height={desktop.height}
          alt="Porsche 911 GT3 RS mit CASTELLANA-Dekor im Showroom"
          fetchPriority="high"
          decoding="async"
          className="car-poster absolute inset-0 h-full w-full object-contain"
        />
      </picture>
    </div>
  );
}
