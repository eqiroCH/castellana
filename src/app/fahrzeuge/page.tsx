import type { Metadata } from "next";
import { getStock } from "@/content/vehicles";
import { pageMetadata } from "@/lib/metadata";
import { ExitBar } from "@/components/sections/ExitBar";
import { AutoScoutWidget } from "@/components/vehicles/AutoScoutWidget";
import { BrandHint } from "@/components/vehicles/BrandHint";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";

const { total } = getStock();

export const metadata: Metadata = pageMetadata({
  title: "Sportwagen kaufen in Thalwil",
  description: `${total} Fahrzeuge im Bestand: Porsche, Ferrari, Lamborghini, Aston Martin, Mercedes-AMG und mehr. Ab MFK, servicegepflegt, mit Werksgarantie oder 12 Monaten Garantie.`,
  path: "/fahrzeuge/",
});

export default function FahrzeugePage() {
  return (
    <>
      <section data-surface="light" aria-labelledby="page-title" className="pt-[calc(var(--spacing-header)+clamp(2rem,4vw,4rem))] pb-section">
        <Container>
          <div className="grid gap-x-6 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h1 id="page-title" className="display text-d1 lg:col-span-7">
              {total} Fahrzeuge.
            </h1>
            <p className="lg:col-span-5">
              Alle unfallfrei, servicegepflegt und ab MFK, mit laufender Werksgarantie oder einem Garantiepaket über 12 Monate.
            </p>
          </div>
          <Todo>«unfallfrei» auch bei Importen? Markenfilter über ?marke= im AutoScout-Widget möglich?</Todo>
          <BrandHint className="mt-8 border-y border-line py-4" />
          <AutoScoutWidget className="mt-8 lg:mt-12" />
        </Container>
      </section>

      <section data-surface="light" aria-labelledby="eintausch-title" className="bg-concrete">
        <Container className="grid gap-x-6 gap-y-5 py-14 lg:grid-cols-12 lg:items-baseline lg:py-20">
          <h2 id="eintausch-title" className="display text-d3 lg:col-span-5">
            Ihr altes Auto nehmen wir in Zahlung
          </h2>
          <p className="max-w-[36em] text-lead lg:col-span-4">Den Rest zahlen Sie bar, leasen oder finanzieren Sie. Wir rechnen Ihnen die Varianten durch.</p>
          <TextLink href="/partner/" className="justify-self-start lg:col-span-3 lg:justify-self-end">
            Leasing und Finanzierung
          </TextLink>
        </Container>
      </section>

      <ExitBar href="/kontakt/?anliegen=import" note="Marke, Modell und Wunschfarbe genügen. Wir suchen in der EU und den USA.">
        Nicht dabei? Suchen lassen
      </ExitBar>
    </>
  );
}
