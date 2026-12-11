import { site } from "@/content/site";
import { getStock, stockHref } from "@/content/vehicles";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CarConfigurator } from "./hero/CarConfigurator";

/*
 * Two hero variants for the client's choice, switchable with ?hero=a (default) / ?hero=b.
 * The head gate (components/intro/gate.ts) sets html[data-hero] before first paint; CSS hides the other
 * variant and its CarStage does not mount 3D. Delete the losing variant once decided.
 */

function Actions({ total }: { total: number }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <ButtonLink href={stockHref()} variant="brand" icon="arrow" className="max-sm:w-full">
        <span className="tabular">{total}</span> Fahrzeuge ansehen
      </ButtonLink>
      <ButtonLink href="/kontakt/?anliegen=termin" variant="outline" className="max-sm:w-full">
        Showroom-Termin vereinbaren
      </ButtonLink>
    </div>
  );
}

function RatingLine() {
  return (
    <p className="text-small text-muted">
      <a href={site.links.googleMaps} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-fg">
        {site.rating.value} von 5 Sternen bei {site.rating.count} Google-Bewertungen
        <span className="sr-only"> (öffnet in neuem Fenster)</span>
      </a>
    </p>
  );
}

/** Variant A, calm: split 5/7, copy left, car in its own 16:10 box right. */
function HeroA() {
  const { total } = getStock();
  return (
    <section data-hero-variant="a" data-surface="light" aria-labelledby="hero-a-title" className="tone-light overflow-clip pb-12 pt-[calc(var(--spacing-header)+2rem)] lg:pb-20 lg:pt-[calc(var(--spacing-header)+4rem)]">
      <Container className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-8">
        <div className="relative z-[1] lg:col-span-5 lg:row-start-1 lg:self-end">
          <h1 id="hero-a-title" className="font-display text-[clamp(2.25rem,3.75vw,3.5rem)] leading-[1.04] text-fg [font-stretch:115%]">
            <span className="block">Von Porsche bis Ferrari.</span>
            <span className="block">
              <span className="tabular">{total}</span> Fahrzeuge in Thalwil.
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lead text-muted">
            Ausgesucht und geprüft von Familie Castellana, im Autohandel seit {site.history.since}.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <CarConfigurator framing="split" stageClassName="aspect-[16/10] lg:aspect-[16/9]" pickerClassName="relative z-[1] mt-3 lg:mt-4" />
        </div>

        <div className="relative z-[1] space-y-5 lg:col-span-5 lg:row-start-2 lg:self-start">
          <Actions total={total} />
          <RatingLine />
        </div>
      </Container>
    </section>
  );
}

/** Variant B, bold: wide headline over the full container, car across a 13:5 stage, swatches and CTAs below. */
function HeroB() {
  const { total } = getStock();
  return (
    <section data-hero-variant="b" data-surface="light" aria-labelledby="hero-b-title" className="tone-light overflow-clip pb-12 pt-[calc(var(--spacing-header)+2rem)] lg:pb-14 lg:pt-[calc(var(--spacing-header)+2.5rem)]">
      <Container className="grid gap-y-5 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-4">
        <div className="relative z-[1] lg:col-span-12">
          <h1 id="hero-b-title" className="max-w-[22ch] font-display text-[clamp(2.25rem,4.7vw,4.25rem)] leading-[1.02] text-fg [font-stretch:125%]">
            Ihr nächster Sportwagen steht schon in Thalwil.
          </h1>
          <p className="mt-4 max-w-[46rem] text-lead text-muted">
            <span className="tabular">{total}</span> Fahrzeuge von Porsche bis Ferrari, ausgesucht von Familie Castellana seit {site.history.since}.
          </p>
        </div>
        {/* The configurator renders stage + picker as siblings, so both land directly in this grid. */}
        <CarConfigurator framing="stage" stageClassName="aspect-[16/10] lg:col-span-12 lg:aspect-[13/5]" pickerClassName="relative z-[1] lg:col-span-6 lg:self-center" />
        <div className="relative z-[1] space-y-4 lg:col-span-6 lg:col-start-7 lg:flex lg:flex-col lg:items-end">
          <Actions total={total} />
          <RatingLine />
        </div>
      </Container>
    </section>
  );
}

export function Hero() {
  return (
    <>
      <HeroA />
      <HeroB />
    </>
  );
}
