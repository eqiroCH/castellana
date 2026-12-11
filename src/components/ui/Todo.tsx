import { cn } from "@/lib/cn";

/**
 * Visible review marker for open facts ([PRÜFEN]) and missing photos ([BILD FEHLT]).
 * Every marker is listed in DESIGN.md under «Übergabe». Set NEXT_PUBLIC_HIDE_TODOS=1 to hide all
 * markers for a go-live build; the content around them must then make sense on its own.
 */
export const showTodos = process.env.NEXT_PUBLIC_HIDE_TODOS !== "1";

type TodoProps = { kind?: "pruefen" | "bild"; children: React.ReactNode; className?: string };

export function Todo({ kind = "pruefen", children, className }: TodoProps) {
  if (!showTodos) return null;
  return (
    <span
      data-todo={kind}
      className={cn(
        "inline-block border border-dashed border-line-strong bg-wall px-2 py-1 text-[0.8125rem] leading-snug text-fg",
        className,
      )}
    >
      {kind === "bild" ? "[BILD FEHLT: " : "[PRÜFEN: "}
      {children}]
    </span>
  );
}
