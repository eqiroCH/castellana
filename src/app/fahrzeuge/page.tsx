import type { Metadata } from "next";
import { getStock } from "@/content/vehicles";
import { pageMetadata } from "@/lib/metadata";
import { ExitBar } from "@/components/sections/ExitBar";
import { StockSearch } from "@/components/vehicles/StockSearch";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = pageMetadata({
  title: "Sportwagen kaufen in Thalwil",
  description: `${getStock().total} Fahrzeuge im Bestand: Porsche, Ferrari, Lamborghini, Aston Martin, Mercedes-AMG und mehr. Mit Fotos, Preisen und Leasingraten, direkt vom Händler am Zürichsee.`,
  path: "/fahrzeuge/",
});

/* No stock figure in the text: the search below shows the live one. */
export default function FahrzeugePage() {
  return (
    <>
      <StockSearch />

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
