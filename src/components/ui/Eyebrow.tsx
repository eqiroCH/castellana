import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  /** Small 5px Vermilion square before the label — the Castellana mark in miniature. */
  mark?: boolean;
  as?: "p" | "span" | "div";
};

/** Uppercase, widely tracked Swiss kicker label (without decorative `01 —` indices). */
export function Eyebrow({ children, className, mark = true, as: Tag = "p" }: EyebrowProps) {
  return (
    <Tag className={cn("flex items-center gap-2.5 text-eyebrow font-semibold uppercase text-muted", className)}>
      {mark && <span aria-hidden="true" className="size-[5px] shrink-0 bg-brand" />}
      <span>{children}</span>
    </Tag>
  );
}
