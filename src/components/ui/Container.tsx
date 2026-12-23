import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = { as?: ElementType; className?: string; children: ReactNode };

/** The one page container: max. 1600px including gutters. */
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full max-w-site px-gutter", className)}>{children}</Tag>;
}
