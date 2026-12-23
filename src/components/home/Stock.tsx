import Link from "next/link";
import { brands, getLatestVehicles, getStock, leasingNotice, stockHref } from "@/content/vehicles";
import { ExitBar } from "@/components/sections/ExitBar";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { Todo } from "@/components/ui/Todo";
import { numberWordCapital } from "@/lib/words";
import { StockStage } from "./StockStage";

/** Bestand: one car in the light, eight to choose from, then terms, brands and the red way out to the whole stock. */
export function Stock() {
  const { total, asOf, byBrand } = getStock();
  const vehicles = getLatestVehicles(8);
  const hasLeasing = vehicles.some((v) => v.leasingChf != null);
  const dated = vehicles.length > 0 && vehicles.every((v) => v.arrivedAt);

  return (
    <section id="bestand" data-surface="light" aria-labelledby="bestand-title">
      <StockStage
        vehicles={vehicles}
        head={
          <Container className="grid gap-x-6 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 id="bestand-title" className="display text-d1 lg:col-span-8">
              {dated ? "Neu eingetroffen." : `${numberWordCapital(vehicles.length)} von ${total} Autos.`}
            </h2>
            <p className="text-lead text-balance lg:col-span-4">Jedes Bild zeigt genau das Auto, das Sie kaufen: Foto aus dem Inserat, nur der Raum dahinter ist 3D.</p>
          </Container>
        }
      />

      <Container className="grid gap-x-6 gap-y-14 pt-14 pb-20 lg:grid-cols-12 lg:pt-24 lg:pb-28">
        <div className="lg:col-span-7 lg:pr-12">
          <p className="display max-w-none text-d3">Unfallfrei, servicegepflegt, ab MFK und mit Garantie: Das ist bei uns die Regel. Ausnahmen stehen im Inserat.</p>
          <p className="mt-6 text-lead text-muted">Die Garantie läuft ab Werk oder als Paket über 12 Monate. Aufbereitet wird jedes Auto bei uns im Haus.</p>
          <Todo>Am 22.12.2026 waren 4 von 176 Inseraten nicht ab MFK und 23 ohne Garantie: Häkchen vergessen oder echte Ausnahmen?</Todo>
        </div>
        <div id="finanzierung" className="lg:col-span-4 lg:col-start-9">
          <h3 className="text-d4 font-[560]">Leasing, Finanzierung, Eintausch</h3>
          <p className="mt-3">
            Wir rechnen Ihnen die Rate durch, bevor Sie sich entscheiden. Leasing läuft zum Beispiel über Alphera Financial Services, Ihr bisheriges Auto nehmen wir
            in Zahlung.
          </p>
          <TextLink href="/partner/" className="mt-1">
            Partner ansehen
          </TextLink>
          {hasLeasing && <p className="mt-6 text-small text-muted">* {leasingNotice}</p>}
          <p className="mt-3 text-small text-muted">Bestand und Preise: Stand {asOf}.</p>
        </div>
      </Container>

      <nav aria-label="Bestand nach Marke" className="border-t border-line">
        <Container>
          <ul className="brands">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={stockHref(b.slug)} className="brand-link display text-d4">
                  <span className="brand-label">{b.label}</span>
                  <span className="ml-auto font-[420] text-muted tabular lg:ml-3">
                    {byBrand[b.slug]}
                    <span className="sr-only"> Fahrzeuge</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {!dated && <Todo className="mb-6">Zahlen und Eingangsdatum täglich aus dem Bestandsfeed statt von Hand</Todo>}
        </Container>
      </nav>

      <ExitBar href={stockHref()}>Alle {total} Fahrzeuge ansehen</ExitBar>
    </section>
  );
}
