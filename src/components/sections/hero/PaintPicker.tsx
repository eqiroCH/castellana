"use client";

import { useRef, type KeyboardEvent } from "react";
import { paints, paintById, type PaintId } from "@/components/intro/paints";
import { cn } from "@/lib/cn";

type PaintPickerProps = {
  value: PaintId;
  onChange: (id: PaintId) => void;
  className?: string;
};

/**
 * Paint swatches as a radio group: arrow keys move and select, Tab leaves the group.
 * Squares (the logo square) with a visible name; 44px on touch, 36px from lg up.
 */
export function PaintPicker({ value, onChange, className }: PaintPickerProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = paintById(value);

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
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-3", className)}>
      <div role="radiogroup" aria-labelledby="paint-label" className="flex gap-2">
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
              tabIndex={checked ? 0 : -1}
              onClick={() => onChange(paint.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative size-11 shrink-0 border transition-transform duration-150 ease-out-quart focus-visible:outline-2 focus-visible:outline-offset-3 lg:size-9",
                checked ? "border-fg outline-2 outline-offset-3 outline-fg" : "border-line-strong hover:-translate-y-px",
              )}
              style={{ backgroundColor: paint.swatch }}
            />
          );
        })}
      </div>
      <p id="paint-label" className="text-small text-muted">
        Lackfarbe: <span className="font-semibold text-fg">{current.name}</span>
      </p>
    </div>
  );
}
