import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icons";

/**
 * brand   the one red button per view (main CTA), the only one that may carry an arrow
 * solid   inverted ink, tone-aware
 * outline 1px frame, tone-aware
 */
type Variant = "brand" | "solid" | "outline";

type CommonProps = {
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function buttonClasses({ variant = "solid", size = "md", className }: Pick<CommonProps, "variant" | "size" | "className"> = {}) {
  return cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
}

function Content({ arrow, children }: Pick<CommonProps, "arrow" | "children">) {
  return (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="btn-arrow size-4 shrink-0" />}
    </>
  );
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<"a">, "children" | "className"> & { href: string };

/** Link styled as a button. Internal paths use next/link, http(s) links open in a new tab, #anchors, tel: and mailto: stay plain. */
export function ButtonLink({ href, variant, size, arrow, children, className, ...props }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className });
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        <Content arrow={arrow}>{children}</Content>
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      <Content arrow={arrow}>{children}</Content>
      {external && <span className="sr-only"> (öffnet in neuem Fenster)</span>}
    </a>
  );
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

/** Native <button> with the same look (forms, dialogs). */
export function Button({ variant, size, arrow, children, className, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}
