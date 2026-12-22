import type { ReactNode } from "react";
import type { RenderName } from "@/content/renders";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";

type StageProps = { desk: RenderName; mob: RenderName; alt: string; title: ReactNode; lead: ReactNode; actions: ReactNode; surface?: "dark" | "light" };

/**
 * The stage of the home page without a car: same room, same camera, free spot under the lamp.
 * /kommission shows it at night, the 404 page by day.
 */
export function Stage({ desk, mob, alt, title, lead, actions, surface = "dark" }: StageProps) {
  return (
    <section data-surface="dark" data-hero-surface={surface === "dark" ? "dark" : undefined} aria-labelledby="page-title" className="relative overflow-clip">
      <div className="stage w-full aspect-[1170/1620] md:aspect-[16/9] md:max-h-[calc(100svh-3.5rem)] md:min-h-80 lg:max-h-none lg:aspect-auto lg:h-[min(100svh,56vw)] lg:min-h-[35rem]">
        <div className="stage-layer">
          <Render name={desk} mobile={mob} alt={alt} sizes="(min-width: 768px) max(100vw, 200vh), 100vw" priority />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0">
        <Container className="pt-[calc(var(--spacing-header)+0.25rem)] max-[22rem]:pt-[calc(var(--spacing-header)-0.5rem)] md:pt-[calc(var(--spacing-header)+1.5rem)] lg:pt-[calc(var(--spacing-header)+clamp(1.5rem,8vh,5.5rem))]">
          <div className={surface === "light" ? "text-slate" : "text-fg"}>
            <h1 id="page-title" className="display text-[8.3vw] leading-[1.06] tracking-[-0.035em] md:text-hero">
              {title}
            </h1>
            <p className="mt-7 max-w-[34vw] text-lead max-lg:hidden 2xl:max-w-[32rem]">{lead}</p>
          </div>
        </Container>
      </div>
      <div className="hero-floor inset-x-0 bottom-0">
        <Container className="flex flex-col gap-6 pb-10 md:pt-8 lg:pt-0 lg:pb-9">
          <p className="max-w-[26em] text-lead lg:hidden">{lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">{actions}</div>
        </Container>
      </div>
    </section>
  );
}
