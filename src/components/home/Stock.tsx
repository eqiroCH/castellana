import Link from "next/link";
import { brands, getLatestVehicles, getStock, leasingNotice, stockHref, vehicleHref, type Vehicle } from "@/content/vehicles";
import { ExitBar } from "@/components/sections/ExitBar";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Todo } from "@/components/ui/Todo";
import { formatChf, formatKm, formatNumber } from "@/lib/format";
import { numberWordCapital } from "@/lib/words";

/*
 * Bestand: a series, not a card kit. Castellana photographs every car on the same spot, in the room of the hero, so the photos
 * stand next to each other without a gap like bays of one building. Data and photos come from src/content/vehicles.ts.
 */

function Bay({ vehicle }: { vehicle: Vehicle }) {
  const { id, make, model, firstRegistration, mileageKm, powerPs, priceChf, leasingChf, arrivedAt, photo } = vehicle;
  return (
    <li className="bay">
      {photo ? (
        <Photo media={photo} sizes="(min-width: 1600px) 400px, (min-width: 900px) 25vw, 50vw" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="aspect-[4/3] w-full bg-concrete" />
      )}
      <div className="bay-data">
        <h3>
          <Link href={vehicleHref(id)} className="bay-link block">
            <span className="block text-small text-muted">{make}</span> <span className="display block text-d4">{model}</span>
          </Link>
        </h3>
        <dl className="mt-3 flex flex-wrap gap-x-4 text-small tabular">
          <div>
            <dt className="sr-only">Erstzulassung</dt>
            <dd>{firstRegistration ?? "Jahrgang auf Anfrage"}</dd>
          </div>
          {mileageKm != null && (
            <div>
              <dt className="sr-only">Kilometerstand</dt>
              <dd>{formatKm(mileageKm)}</dd>
            </div>
          )}
          {powerPs != null && (
            <div>
              <dt className="sr-only">Leistung</dt>
              <dd>{formatNumber(powerPs)} PS</dd>
            </div>
          )}
        </dl>
        <p className="bay-price display mt-4 whitespace-nowrap tabular">{priceChf != null ? formatChf(priceChf) : "Auf Anfrage"}</p>
        <p className="mt-1 text-small text-muted">
          {leasingChf != null && <>Leasing {formatChf(leasingChf)} pro Monat*</>}
          {arrivedAt && (
            <span className="block">
              Eingetroffen am <time dateTime={arrivedAt}>{new Date(arrivedAt).toLocaleDateString("de-CH")}</time>
            </span>
          )}
        </p>
      </div>
    </li>
  );
}

export function Stock() {
  const { total, asOf, byBrand } = getStock();
  const vehicles = getLatestVehicles(8);
  const hasLeasing = vehicles.some((v) => v.leasingChf != null);
  const dated = vehicles.length > 0 && vehicles.every((v) => v.arrivedAt);

  return (
    <section id="bestand" data-surface="light" aria-labelledby="bestand-title" className="pt-section">
      <Container>
        <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 id="bestand-title" className="display text-d1 lg:col-span-8">
            {dated ? "Neu eingetroffen." : `${numberWordCapital(vehicles.length)} von ${total} Autos.`}
          </h2>
          <p className="text-lead lg:col-span-4">
            Alle am selben Platz fotografiert, bei uns im Showroom. Das Auto auf dem Bild ist das Auto, das Sie kaufen.
          </p>
        </div>

        <nav aria-label="Bestand nach Marke" className="mt-10 mb-8 lg:mt-14 lg:mb-10">
          <ul className="grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:flex lg:gap-x-11 lg:border-0">
            {brands.map((b) => (
              <li key={b.slug} className="border-b border-line lg:border-0">
                <Link href={stockHref(b.slug)} className="brand-link flex min-h-12 items-center font-[520] xs:text-d4">
                  <span className="brand-label">{b.label}</span>
                  {byBrand?.[b.slug] != null && <span className="ml-3 font-[420] text-muted tabular max-lg:ml-auto">{byBrand[b.slug]}</span>}
                </Link>
              </li>
            ))}
            <li className="border-b border-line lg:hidden">
              <Link href={stockHref()} className="brand-link flex min-h-12 items-center text-muted xs:text-d4">
                <span className="brand-label">Alle Marken</span>
              </Link>
            </li>
          </ul>
          {(!byBrand || !dated) && <Todo>Anzahl pro Marke und Eingangsdatum aus dem Bestandsfeed</Todo>}
        </nav>
      </Container>

      <ul className="bays">
        {vehicles.map((v) => (
          <Bay key={v.id} vehicle={v} />
        ))}
      </ul>

      <Container className="grid gap-x-6 gap-y-8 pt-10 pb-section lg:grid-cols-12 lg:pt-16">
        <div className="lg:col-span-7 lg:pr-12">
          <p className="text-lead">
            Unfallfrei, servicegepflegt, ab MFK und mit Garantie, entweder ab Werk oder als Paket über 12 Monate: Das ist bei uns die Regel. Ausnahmen stehen im
            Inserat. Aufbereitet wird jedes Auto bei uns im Haus.
          </p>
          <Todo>4 von 176 Inseraten sind nicht ab MFK, 23 ohne Garantie: Häkchen vergessen oder echte Ausnahmen?</Todo>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          {hasLeasing && <p className="text-small text-muted">* {leasingNotice}</p>}
          <p className="mt-3 text-small text-muted">Bestand und Preise: Stand {asOf}.</p>
        </div>
      </Container>

      <ExitBar href={stockHref()}>Alle {total} Fahrzeuge ansehen</ExitBar>
    </section>
  );
}
