import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SheetRow = { label: ReactNode; value: ReactNode; note?: ReactNode };

/** Data sheet: label on the left, value in the display cut on the right, one line per fact. */
export function Sheet({ rows, className }: { rows: ReadonlyArray<SheetRow>; className?: string }) {
  return (
    <dl className={cn("border-t border-fg", className)}>
      {rows.map((row, i) => (
        <div key={i} className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-baseline lg:py-6">
          <dt>{row.label}</dt>
          <dd>
            <span className="display block text-d3">{row.value}</span>
            {row.note && <span className="mt-1 block text-small text-muted">{row.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
