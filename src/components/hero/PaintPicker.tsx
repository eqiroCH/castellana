"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { paints, type PaintId } from "./paints";

type PaintPickerProps = { value: PaintId; onChange: (id: PaintId) => void; onIntent: () => void; className?: string };

/** Paint swatches as a radio group: arrow keys move and select, Tab leaves the group. 44px targets. */
export function PaintPicker({ value, onChange, onIntent, className }: PaintPickerProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    const jump = event.key === "Home" ? 0 : event.key === "End" ? paints.length - 1 : null;
    if (!step && jump === null) return;
    event.preventDefault();
    const next = jump ?? (index + step + paints.length) % paints.length;
    onChange(paints[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className={cn("flex items-center gap-x-5 gap-y-1", className)} onPointerEnter={onIntent} onFocus={onIntent}>
      {/* All names share one cell, so the label is always as wide as the longest and no swatch moves under the finger. */}
      <p id="paint-label" className="grid shrink-0 text-small whitespace-nowrap text-fg">
        {paints.map((paint) => (
          <span key={paint.id} className={cn("[grid-area:1/1]", paint.id !== value && "invisible")}>
            <span className="lg:max-xl:sr-only">Lack: </span>
            <span className="font-[560]">{paint.name}</span>
          </span>
        ))}
      </p>
      <div role="radiogroup" aria-labelledby="paint-label" className="-mx-1.5 flex">
        {paints.map((paint, index) => {
          const checked = paint.id === value;
          return (
            <button
              key={paint.id}
              ref={(el) => {
                refs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={paint.name}
              title={paint.name}
              tabIndex={checked ? 0 : -1}
              onClick={() => onChange(paint.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className="group grid size-11 cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-fg"
            >
              <span
                className={cn("block size-7 border", checked ? "border-fg outline-2 outline-offset-3 outline-fg" : "border-on-slate/55 group-hover:border-fg")}
                style={{ backgroundColor: paint.swatch }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
