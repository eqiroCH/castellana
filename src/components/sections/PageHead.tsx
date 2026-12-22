import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

type PageHeadProps = {
  title: ReactNode;
  lead?: ReactNode;
  /** Actions or facts below the lead. */
  children?: ReactNode;
  /** Columns the headline may use on desktop (the rest belongs to the lead). */
  wide?: boolean;
  className?: string;
};

/** Head of a light page: the headline on the white wall, the lead at its foot on the right. */
export function PageHead({ title, lead, children, wide = false, className }: PageHeadProps) {
  return (
    <section data-surface="light" aria-labelledby="page-title" className={cn("pt-[calc(var(--spacing-header)+clamp(3rem,7.5vw,7.5rem))] pb-12 lg:pb-16", className)}>
      <Container className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-end">
        <h1 id="page-title" className={cn("display text-d1", wide ? "lg:col-span-11" : "lg:col-span-7")}>
          {title}
        </h1>
        {(lead || children) && (
          <div className={wide ? "lg:col-span-7" : "lg:col-span-4 lg:col-start-9"}>
            {lead && <p className="text-lead">{lead}</p>}
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
