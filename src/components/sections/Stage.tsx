import type { ReactNode } from "react";
import type { RenderName } from "@/content/renders";
import { Container } from "@/components/ui/Container";
import { Render } from "@/components/ui/Render";
import { TALL, WIDE_SIZES } from "@/lib/views";

type StageProps = { desk: RenderName; mob: RenderName; alt: string; title: ReactNode; lead: ReactNode; actions: ReactNode; surface?: "dark" | "light" };

/**
 * The stage of the home page without a car: same room, same camera, free spot under the lamp.
 * /kommission shows it at night, the 404 page by day.
 */
export function Stage({ desk, mob, alt, title, lead, actions, surface = "dark" }: StageProps) {
  return (
    <section data-surface="dark" data-hero-surface={surface === "dark" ? "dark" : undefined} aria-labelledby="page-title" className="relative overflow-clip">
      <div className="stage">
        <div className="stage-layer">
          <Render name={desk} mobile={mob} mobileMedia={TALL} alt={alt} sizes={WIDE_SIZES} priority />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0">
        <Container className="stage-copy">
          <div className={surface === "light" ? "text-slate" : "text-fg"}>
            <h1 id="page-title" className="display stage-title">
              {title}
            </h1>
            <p className="mt-7 max-w-[34vw] text-lead max-lg:hidden 2xl:max-w-[32rem]">{lead}</p>
          </div>
        </Container>
      </div>
      <div className="hero-floor inset-x-0 bottom-0">
        <Container className="flex flex-col gap-6 pt-8 pb-10 tall:pt-0 lg:pt-0 lg:pb-9">
          <p className="max-w-[26em] text-lead lg:hidden">{lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">{actions}</div>
        </Container>
      </div>
    </section>
  );
}
