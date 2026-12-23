import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextLinkProps = { href: string; children: ReactNode; className?: string; onClick?: () => void };

/** Stand-alone text link (44px touch height). External links open in a new tab and say so to screen readers. */
export function TextLink({ href, children, className, onClick }: TextLinkProps) {
  const classes = cn("link inline-flex min-h-11 items-center font-[560]", className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} className={classes} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {external && <span className="sr-only"> (öffnet in neuem Fenster)</span>}
    </a>
  );
}
