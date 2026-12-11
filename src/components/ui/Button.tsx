import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight, ArrowUpRight } from "./Icons";

type Variant = "brand" | "primary" | "outline" | "ghost" | "link";
type Size = "md" | "sm";

const base =
  "group/button inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-sans font-semibold transition-[background-color,border-color,color] duration-200 ease-out-quart focus-visible:outline-2 focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // The one red button per view (main CTA). Wall text on brand red: 4.63:1.
  brand: "bg-brand text-wall hover:bg-brand-hover focus-visible:outline-fg",
  // Automatically inverts via --btn-primary-* / --btn-secondary-* on [data-surface="dark"]
  primary:
    "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] focus-visible:outline-fg",
  outline:
    "border border-[var(--btn-secondary-border)] bg-transparent text-[var(--btn-secondary-fg)] hover:border-[var(--btn-secondary-hover-bg)] hover:bg-[var(--btn-secondary-hover-bg)] hover:text-[var(--btn-secondary-hover-fg)]",
  ghost: "text-fg hover:bg-fg/[0.07]",
  link: "min-h-11 px-0 text-fg underline decoration-line-strong decoration-1 underline-offset-[5px] hover:decoration-fg",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 text-[1rem]",
  sm: "min-h-11 px-4 text-small",
};

export function buttonClasses({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], variant !== "link" && sizes[size], variant === "link" && "text-[1rem]", className);
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** `arrow` only on the main CTA. Default: none (external links get a screen-reader hint instead). */
  icon?: "arrow" | "external" | "none";
  children: ReactNode;
  className?: string;
};

function ButtonIcon({ icon }: { icon: "arrow" | "external" | "none" }) {
  if (icon === "none") return null;
  const Icon = icon === "external" ? ArrowUpRight : ArrowRight;
  return (
    <Icon
      className={cn(
        "size-4 shrink-0 transition-transform duration-300 ease-out-quart",
        icon === "arrow" ? "group-hover/button:translate-x-0.5" : "",
      )}
    />
  );
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<"a">, "children" | "className"> & { href: string };

/**
 * Link styled as a button. Internal paths use next/link; http(s) links open in a new tab;
 * tel:/mailto: stay plain anchors.
 */
export function ButtonLink({ href, variant = "primary", size = "md", icon, children, className, ...props }: ButtonLinkProps) {
  const isExternal = /^https?:\/\//.test(href);
  const isInternal = href.startsWith("/") || href.startsWith("#");
  const resolvedIcon = icon ?? "none";
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      <span>{children}</span>
      <ButtonIcon icon={resolvedIcon} />
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {content}
      {isExternal && <span className="sr-only"> (öffnet in neuem Fenster)</span>}
    </a>
  );
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

/** Native <button> with the same styles (forms, dialogs). */
export function Button({ variant = "primary", size = "md", icon = "none", children, className, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      <span>{children}</span>
      <ButtonIcon icon={icon} />
    </button>
  );
}
