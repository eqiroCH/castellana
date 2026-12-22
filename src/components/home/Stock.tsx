import Link from "next/link";
import { brands, getLatestVehicles, getStock, leasingNotice, stockHref, type Vehicle } from "@/content/vehicles";
import { ExitBar } from "@/components/sections/ExitBar";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Todo } from "@/components/ui/Todo";
import { formatChf, formatKm, formatNumber } from "@/lib/format";
import { numberWord } from "@/lib/words";

/*
 * Bestand: a price list, not a card kit. Rows come from the feed (src/content/vehicles.ts), newest arrival first.
 * The photo column only exists when the feed delivers original photos; there are no stand-ins for a real car.
 */

const columnsWithPhoto = "lg:grid-cols-[14rem_minmax(0,1fr)_7rem_8.5rem_6rem_15rem]";
const columnsNoPhoto = "lg:grid-cols-[minmax(0,1fr)_8rem_9.5rem_7rem_17rem]";

function Row({ vehicle, withPhoto }: { vehicle: Vehicle; withPhoto: boolean }) {
  const external = /^https?:\/\//.test(vehicle.url);
  return (
    <li className="stock-row relative grid gap-y-3 border-b border-line py-7 lg:col-span-full lg:grid-cols-subgrid lg:items-center lg:py-8">
      {withPhoto && (
        <div className="aspect-[3/2] w-full overflow-hidden bg-concrete">
          {vehicle.photo && (
            // eslint-disable-next-line @next/next/no-img-element -- feed photo, static export
            <img src={vehicle.photo.src} width={vehicle.photo.width} height={vehicle.photo.height} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
          )}
        </div>
      )}
      <h3 className="min-w-0">
        <span className="block text-small text-muted">{vehicle.make}</span>
        <a href={vehicle.url} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="stock-link display text-d3">
          {vehicle.model}
          {external && <span className="sr-only"> (auf AutoScout24, öffnet in neuem Fenster)</span>}
        </a>
        {vehicle.arrivedAt && (
          <span className="mt-1 block text-small text-muted">
            Eingetroffen am <time dateTime={vehicle.arrivedAt}>{new Date(vehicle.arrivedAt).toLocaleDateString("de-CH")}</time>
          </span>
        )}
      </h3>
      <dl className="tabular max-lg:flex max-lg:flex-wrap max-lg:items-baseline max-lg:gap-x-6 max-lg:gap-y-3 lg:contents">
        <div className="lg:text-right">
          <dt className="sr-only">Erstzulassung</dt>
          <dd>{vehicle.firstRegistration ?? "auf Anfrage"}</dd>
        </div>
        <div className="lg:text-right">
          <dt className="sr-only">Kilometerstand</dt>
          <dd>{vehicle.mileageKm != null ? formatKm(vehicle.mileageKm) : "auf Anfrage"}</dd>
        </div>
        <div className="lg:text-right">
          <dt className="sr-only">Leistung</dt>
          <dd>{vehicle.powerPs != null ? `${formatNumber(vehicle.powerPs)} PS` : "auf Anfrage"}</dd>
        </div>
        <div className="max-lg:basis-full lg:text-right">
          <dt className="sr-only">Preis</dt>
          <dd className="display text-d3 whitespace-nowrap">{vehicle.priceChf != null ? formatChf(vehicle.priceChf) : "Preis auf Anfrage"}</dd>
          {vehicle.leasingFromChf != null && <dd className="mt-1 text-small text-muted">Leasing ab {formatChf(vehicle.leasingFromChf)} pro Monat*</dd>}
        </div>
      </dl>
    </li>
  );
}

export function Stock() {
  const { total, asOf, byBrand } = getStock();
  const vehicles = getLatestVehicles(8);
  const hasLeasing = vehicles.some((v) => v.leasingFromChf != null);
  const withPhoto = vehicles.some((v) => v.photo);
  const dated = vehicles.length > 0 && vehicles.every((v) => v.arrivedAt);

  return (
    <section id="bestand" data-surface="light" aria-labelledby="bestand-title" className="overflow-x-clip pt-section">
      <Container>
        <div className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pr-6">
            <h2 id="bestand-title" className="display text-d2">
              <span className="tabular">{total}</span> Fahrzeuge. {dated ? "Das ist neu eingetroffen." : `Hier sind ${numberWord(vehicles.length)} davon.`}
            </h2>
            <nav aria-label="Bestand nach Marke">
              <ul className="border-t border-line">
                {brands.map((b) => (
                  <li key={b.slug} className="border-b border-line">
                    <Link href={stockHref(b.slug)} className="brand-link flex min-h-13 items-center gap-3 text-d4 font-[520]">
                      <span className="brand-label">{b.label}</span>
                      {byBrand?.[b.slug] != null && <span className="ml-auto font-[420] text-muted tabular">{byBrand[b.slug]}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
              {!byBrand && <Todo>Anzahl pro Marke aus dem Feed; Markenfilter auf /fahrzeuge</Todo>}
            </nav>
          </div>
          <figure className="lg:col-span-7">
            <Photo
              media="showroom-aston-martin"
              alt="Aston Martin V8 Vantage S von hinten, dahinter ein oranger McLaren und ein roter Ferrari im Showroom in Thalwil"
              sizes="(min-width: 1600px) 850px, (min-width: 1024px) 53vw, 90vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="mt-3 text-small text-muted">Blick in den Showroom. Die gezeigten Autos sind Beispiele und nicht zwingend noch zu haben.</figcaption>
          </figure>
        </div>

        <div className={`mt-14 lg:mt-20 lg:grid lg:gap-x-6 ${withPhoto ? columnsWithPhoto : columnsNoPhoto}`}>
          <div aria-hidden="true" className="hidden border-b border-fg pb-3 text-small text-muted lg:col-span-full lg:grid lg:grid-cols-subgrid">
            {withPhoto && <span>Foto</span>}
            <span>Fahrzeug</span>
            <span className="text-right">Erstzulassung</span>
            <span className="text-right">Kilometer</span>
            <span className="text-right">Leistung</span>
            <span className="text-right">Preis</span>
          </div>
          <ul className="max-lg:border-t max-lg:border-fg lg:col-span-full lg:grid lg:grid-cols-subgrid">
            {vehicles.map((v) => (
              <Row key={v.id} vehicle={v} withPhoto={withPhoto} />
            ))}
          </ul>
        </div>

        {(!withPhoto || !dated) && <Todo kind="bild">Originalfotos und Eingangsdatum aus dem Bestandsfeed, dann 6 bis 8 Zeilen</Todo>}

        <div className="mt-10 grid gap-x-6 gap-y-8 pb-section lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:pr-12">
            <p className="text-lead">
              Für jedes Fahrzeug gilt: unfallfrei, servicegepflegt und ab MFK, mit laufender Werksgarantie oder einem Garantiepaket über 12 Monate. Aufbereitet wird
              bei uns im Haus.
            </p>
            <Todo>«unfallfrei» auch bei Importen?</Todo>
          </div>
          <div className="lg:col-span-5">
            {hasLeasing && <p className="text-small text-muted">* {leasingNotice}</p>}
            <p className="mt-3 text-small text-muted">Bestand und Preise: Stand {asOf}.</p>
          </div>
        </div>
      </Container>

      <ExitBar href={stockHref()}>
        Alle {total} Fahrzeuge ansehen
      </ExitBar>
    </section>
  );
}
