import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { ButtonLink } from "@/components/ui/Button";
import { HeroStage } from "./HeroStage";

/**
 * Hero: the showroom in Thalwil, rebuilt in 3D, with one car in it. Two lights for the client's choice:
 * ?hero=b night (default), ?hero=a day. Text stands on the empty wall, controls stand on the floor.
 */
export function Hero() {
  const { total } = getStock();
  const lead = (
    <p className="max-w-[26em] text-lead text-fg">
      Familie Castellana verkauft seit {site.history.since} Sportwagen, von Porsche bis Ferrari.
    </p>
  );
  return (
    <section data-surface="dark" data-hero-surface="dark" data-hero-switch="" aria-labelledby="hero-title" className="relative overflow-clip">
      <HeroStage
        lead={lead}
        copy={
          <div className="hero-copy pointer-events-none absolute inset-x-0 top-0">
            <div className="mx-auto w-full max-w-site px-gutter pt-[calc(var(--spacing-header)+0.25rem)] max-[22rem]:pt-[calc(var(--spacing-header)-0.5rem)] md:pt-[calc(var(--spacing-header)+1.5rem)] lg:pt-[calc(var(--spacing-header)+clamp(1.5rem,8vh,5.5rem))]">
              <h1 id="hero-title" className="display text-[8.3vw] leading-[1.06] tracking-[-0.035em] text-fg md:text-hero">
                Ihr nächster <br />
                Sportwagen <br className="max-md:hidden" />
                steht <br className="md:hidden" />
                schon <br className="max-md:hidden" />
                in Thalwil.
              </h1>
              <div className="hero-lead mt-7 max-w-[34vw] max-lg:hidden 2xl:max-w-[32rem]">{lead}</div>
            </div>
          </div>
        }
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={stockHref()} variant="brand" arrow>
              {total} Fahrzeuge ansehen
            </ButtonLink>
            <ButtonLink href="/kontakt/?anliegen=termin" variant="outline" className="hero-second">
              Showroom-Termin vereinbaren
            </ButtonLink>
          </div>
        }
      />
    </section>
  );
}
