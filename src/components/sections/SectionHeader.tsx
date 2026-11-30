import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Right-aligned slot on desktop (e.g. a ButtonLink) */
  action?: ReactNode;
  id?: string;
  className?: string;
  size?: "lg" | "md";
  rule?: boolean;
};

/** Clean upright Swiss editorial section opener — no `0X —` eyebrow clutter, no half-italic cliché. */
export function SectionHeader({
  title,
  lead,
  action,
  id,
  className,
  size = "lg",
  rule = false,
}: SectionHeaderProps) {
  return (
    <div className={cn("relative isolate", className)}>
      {rule && <div aria-hidden="true" className="mb-10 h-px bg-line md:mb-12" />}
      <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-x-8">
        <Reveal className={cn(action ? "md:col-span-8" : "md:col-span-10", "max-w-3xl")}>
          <Heading id={id} size={size}>
            {title}
          </Heading>
          {lead && <div className="mt-4 max-w-2xl text-lead text-muted md:mt-5">{lead}</div>}
        </Reveal>
        {action && (
          <div className="flex md:col-span-4 md:justify-end">
            <Reveal delay={80} className="shrink-0">
              {action}
            </Reveal>
          </div>
        )}
      </div>
    </div>
  );
}
