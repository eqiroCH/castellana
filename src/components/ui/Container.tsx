import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type ContainerProps<T extends ElementType> = {
  as?: T;
  /** `wide` = full site width (default), `narrow` = reading width for long copy */
  size?: "wide" | "narrow";
} & ComponentPropsWithoutRef<T>;

/** Horizontal page frame: uniform max-w-[1360px] with clean Swiss editorial gutters. */
export function Container<T extends ElementType = "div">({ as, size = "wide", className, ...props }: ContainerProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={cn("mx-auto w-full px-6 lg:px-12", size === "wide" ? "max-w-[1360px]" : "max-w-3xl", className)}
      {...props}
    />
  );
}
