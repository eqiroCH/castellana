import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /** Colour scheme. All tone-aware utilities (text-fg, border-line…) follow it. */
  tone?: "dark" | "light";
  /** Vertical rhythm. `none` when the section manages its own padding. */
  spacing?: "default" | "compact" | "none";
};

/** Page section with explicit surface scope (data-surface="dark|light") and uniform vertical rhythm. */
export function Section({ tone = "light", spacing = "default", className, ...props }: SectionProps) {
  return (
    <section
      data-surface={tone}
      className={cn(
        tone === "dark" ? "tone-dark" : "tone-light",
        "relative",
        spacing === "default" && "py-24 lg:py-32",
        spacing === "compact" && "py-16 lg:py-24",
        className,
      )}
      {...props}
    />
  );
}
