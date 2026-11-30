import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const sizes = {
  "2xl": "text-display-2xl",
  xl: "text-display-xl",
  lg: "text-display-lg",
  md: "text-display-md",
  sm: "text-display-sm",
} as const;

type HeadingProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: keyof typeof sizes;
  children: ReactNode;
  className?: string;
  id?: string;
};

/**
 * Upright Swiss Editorial display heading in Instrument Serif (#141413 on Light, #F3EFE6 on Dark).
 */
export function Heading({ as: Tag = "h2", size = "lg", children, className, id }: HeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-display font-normal not-italic text-fg [&_em]:not-italic",
        sizes[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
