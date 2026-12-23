import { cn } from "@/lib/cn";

/**
 * Review marker for open facts ([PRÜFEN]) and missing photos ([BILD FEHLT]), all listed in UEBERGABE.md.
 * Hidden for visitors. Add ?pruefen=1 to any URL to see every marker on the page (head gate sets html[data-review]).
 */
type TodoProps = { kind?: "pruefen" | "bild"; children: React.ReactNode; className?: string };

export function Todo({ kind = "pruefen", children, className }: TodoProps) {
  return (
    <span
      data-todo={kind}
      className={cn("mt-3 inline-block border border-dashed border-line-strong bg-bg px-2 py-1 text-[0.8125rem] leading-snug font-normal text-fg", className)}
    >
      {kind === "bild" ? "[BILD FEHLT: " : "[PRÜFEN: "}
      {children}]
    </span>
  );
}
