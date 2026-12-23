import { site } from "@/content/site";
import { colourHref, colours, getStock, stockHref } from "@/content/vehicles";
import { ButtonLink } from "@/components/ui/Button";
import { HeroStage } from "./HeroStage";
import type { PaintStock } from "./PaintPicker";
import { paints } from "./paints";

/** «6 im Bestand» next to the paint name: only for paints that are in stock. */
const paintStock: PaintStock = Object.fromEntries(
  paints.flatMap(({ id, colour }) => {
    const group = colours.find((c) => c.slug === colour);
    return group && group.count > 0 ? [[id, { count: group.count, label: group.adjective, href: colourHref(group.slug) }]] : [];
  }),
);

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
        stock={paintStock}
        lead={lead}
        copy={
          <div className="hero-copy pointer-events-none absolute inset-x-0 top-0">
            <div className="mx-auto w-full max-w-site px-gutter stage-copy">
              <h1 id="hero-title" className="display stage-title text-fg">
                Ihr nächster <br />
                Sportwagen <br className="tall:hidden" />
                steht <br className="wide:hidden" />
                schon <br className="tall:hidden" />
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
