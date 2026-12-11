import { brands, getLatestVehicles, getStock, leasingNotice, stockHref, type Vehicle } from "@/content/vehicles";
import { Container } from "@/components/ui/Container";
import { Todo, showTodos } from "@/components/ui/Todo";
import { formatChf, formatKm, formatNumber } from "@/lib/format";

/*
 * Bestand: data list with aligned columns, no cards, no carousel.
 * Rows come from the feed (src/content/vehicles.ts), newest arrival first. Photo is the original
 * listing photo in 4:3 or an honest placeholder, never a stock photo of another car.
 */

/** Desktop columns. Without feed photos the list becomes a plain data sheet instead of showing grey boxes. */
const columnsWithPhoto = "lg:grid-cols-[13rem_minmax(0,1fr)_6.5rem_8rem_5.5rem_13rem]";
const columnsNoPhoto = "lg:grid-cols-[minmax(0,1fr)_7.5rem_9rem_6.5rem_15rem]";

function VehiclePhoto({ vehicle }: { vehicle: Vehicle }) {
  if (vehicle.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- feed photo, static export
      <img
        src={vehicle.photo.src}
        width={vehicle.photo.width}
        height={vehicle.photo.height}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full bg-concrete-2 object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-concrete-2 p-2 text-center" aria-hidden="true">
      {showTodos ? <Todo kind="bild">Feed-Foto {vehicle.make}</Todo> : <span className="text-small text-muted">Foto folgt</span>}
    </div>
  );
}

function Row({ vehicle, withPhoto }: { vehicle: Vehicle; withPhoto: boolean }) {
  const c2 = withPhoto ? "col-start-2" : "";
  const external = /^https?:\/\//.test(vehicle.url);
  return (
    <li
      className={`relative grid gap-x-4 gap-y-2 border-b border-line py-5 transition-colors duration-200 ease-out-quart hover:bg-concrete lg:col-span-full lg:grid-cols-subgrid lg:items-baseline lg:py-6 ${
        withPhoto ? "grid-cols-[7.5rem_minmax(0,1fr)] sm:grid-cols-[10rem_minmax(0,1fr)] lg:items-center" : "grid-cols-1"
      }`}
    >
      {withPhoto && (
        <div className="row-span-3 lg:row-span-1">
          <VehiclePhoto vehicle={vehicle} />
        </div>
      )}
      <h3 className="min-w-0">
        <span className="block text-small text-muted">{vehicle.make}</span>
        <a
          href={vehicle.url}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="font-display text-display-sm text-fg [font-stretch:112%] after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-fg"
        >
          {vehicle.model}
          {external && <span className="sr-only"> (AutoScout24, öffnet in neuem Fenster)</span>}
        </a>
        {vehicle.arrivedAt && (
          <span className="block text-small text-muted">
            Eingetroffen am <time dateTime={vehicle.arrivedAt}>{new Date(vehicle.arrivedAt).toLocaleDateString("de-CH")}</time>
          </span>
        )}
      </h3>
      <dl className="contents">
        <div className={`${c2} flex gap-x-5 text-body text-muted tabular lg:contents lg:text-fg`}>
          <div className="lg:text-right">
            <dt className="sr-only">Erstzulassung</dt>
            <dd>{vehicle.firstRegistration ?? "–"}</dd>
          </div>
          <div className="lg:text-right">
            <dt className="sr-only">Kilometer</dt>
            <dd>{vehicle.mileageKm != null ? formatKm(vehicle.mileageKm) : "–"}</dd>
          </div>
          <div className="lg:text-right">
            <dt className="sr-only">Leistung</dt>
            <dd>{vehicle.powerPs != null ? `${formatNumber(vehicle.powerPs)} PS` : "–"}</dd>
          </div>
        </div>
        <div className={`${c2} tabular lg:col-start-auto lg:text-right`}>
          <dt className="sr-only">Preis</dt>
          <dd className="font-display text-display-md text-fg [font-stretch:112%]">
            {vehicle.priceChf != null ? formatChf(vehicle.priceChf) : "Preis auf Anfrage"}
          </dd>
          {vehicle.leasingFromChf != null && (
            <>
              <dt className="sr-only">Leasing</dt>
              <dd className="text-small text-muted">Leasing ab {formatChf(vehicle.leasingFromChf)}/Mt.*</dd>
            </>
          )}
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
  const columns = withPhoto ? columnsWithPhoto : columnsNoPhoto;

  return (
    <section id="bestand" data-surface="light" aria-labelledby="bestand-title" className="tone-light bg-wall py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="bestand-title" className="font-display text-display-xl text-fg [font-stretch:125%]">
              Neu im Bestand
            </h2>
            <p className="mt-3 text-body text-muted">
              Die neusten Eingänge von <span className="tabular">{total}</span> Fahrzeugen, Stand {asOf}.{" "}
              {showTodos && (!withPhoto || vehicles.every((v) => !v.arrivedAt)) && <Todo kind={withPhoto ? "pruefen" : "bild"}>Originalfotos und Eingangsdatum aus dem Bestandsfeed</Todo>}
            </p>
          </div>
          <a href={stockHref()} className="text-body font-semibold text-fg underline decoration-line-strong underline-offset-[5px] hover:decoration-fg">
            Alle <span className="tabular">{total}</span> Fahrzeuge ansehen
          </a>
        </div>

        <nav aria-label="Bestand nach Marke" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {brands.map((b) => (
              <li key={b.slug}>
                <a
                  href={stockHref(b.slug)}
                  className="inline-flex min-h-11 items-center gap-2 border border-line-strong px-4 text-small font-semibold text-fg transition-colors duration-200 hover:border-fg hover:bg-fg hover:text-wall"
                >
                  {b.label}
                  {byBrand?.[b.slug] != null && <span className="tabular font-normal opacity-75">{byBrand[b.slug]}</span>}
                </a>
              </li>
            ))}
          </ul>
          {showTodos && !byBrand && <Todo className="mt-3">Zähler pro Marke aus dem Feed; Filter ?marke= auf /fahrzeuge</Todo>}
        </nav>

        <div className={`mt-12 lg:grid lg:gap-x-6 ${columns}`}>
          <div
            aria-hidden="true"
            className="hidden border-b border-line-strong pb-2 text-small text-muted lg:col-span-full lg:grid lg:grid-cols-subgrid"
          >
            {withPhoto && <span>Foto</span>}
            <span>Fahrzeug</span>
            <span className="text-right">1. Zulassung</span>
            <span className="text-right">Kilometer</span>
            <span className="text-right">Leistung</span>
            <span className="text-right">Preis</span>
          </div>
          <ul className="lg:col-span-full lg:grid lg:grid-cols-subgrid">
            {vehicles.map((v) => (
              <Row key={v.id} vehicle={v} withPhoto={withPhoto} />
            ))}
          </ul>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-x-6">
          <p className="max-w-[68ch] text-body text-fg lg:col-span-7">
            Jedes Fahrzeug ist ab MFK, servicegepflegt und bei uns im Haus aufbereitet, mit Werksgarantie oder einem Garantiepaket
            über 12 Monate. Garantiert unfallfrei.{" "}
            <Todo>«unfallfrei» auch für Importfahrzeuge?</Todo>
          </p>
          {hasLeasing && (
            <p className="max-w-[68ch] text-[1rem] leading-normal text-muted lg:col-span-5">
              <span aria-hidden="true">* </span>
              {leasingNotice}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
