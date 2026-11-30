"use client";

import { useEffect, useRef } from "react";
import "./intro.css";

type CarSceneHandle = { dispose: () => void };

/**
 * Subtle 3D Porsche 911 GT3 RS showroom stage:
 * Rolls calmly into its 3/4 pose simultaneously as the header and hero copy fade in —
 * no header gating, no skip button needed, no headlight flash.
 */
export function CarStage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const root = document.documentElement;
    const forceIntro = /[?&]intro=1\b/.test(window.location.search);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches && !forceIntro;
    const play = !reduced && (root.dataset.intro === "ready" || forceIntro || window.location.pathname === "/");

    const canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full";
    container.appendChild(canvas);

    let disposed = false;
    let handle: CarSceneHandle | null = null;

    import("./car-scene")
      .then(({ mountCarScene }) => {
        if (disposed) return;
        handle = mountCarScene(canvas, container, {
          play,
          forceMotion: forceIntro,
        });
      })
      .catch(() => {});

    return () => {
      disposed = true;
      handle?.dispose();
      handle = null;
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 bg-transparent [contain:strict]"
    />
  );
}
