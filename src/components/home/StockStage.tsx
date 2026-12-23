import { cutouts } from "@/content/cutouts";
import { vehicleHref, vehicleName, type Vehicle } from "@/content/vehicles";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Render } from "@/components/ui/Render";
import { TextLink } from "@/components/ui/TextLink";
import { formatChf, formatKm, formatNumber } from "@/lib/format";
import { StageWarmUp } from "./StageWarmUp";

/*
 * One spot, eight real cars. The photo of the listing is cut out (scripts/bestand) and stands in the empty bay of the 3D
 * showroom, whose camera sits where the phone was held. Eight radio buttons choose the car, the rest is CSS (:has), so it
 * works before and without JavaScript. Order in the DOM: picture, choice, data sheet. From 1120px on the sheet stands
 * next to the car.
 */

const set = (name: string, widths: number[], ext: "avif" | "webp") => widths.map((w) => `/images/autos/${name}-${w}.${ext} ${w}w`).join(", ");

function Car({ vehicle }: { vehicle: Vehicle }) {
  const alt = `${vehicleName(vehicle)}, Foto aus dem Inserat`;
  if (!cutouts.has(vehicle.id)) {
    return <li className="lot-car">{vehicle.photo && <Photo media={vehicle.photo} alt={alt} sizes="(min-width: 1120px) 50vw, 80vw" className="lot-plain" />}</li>;
  }
  const widths = [880, 1300, 1620];
  const sizes = "(min-width: 1120px) min(72vw, 1145px), min(113vw, 1080px)";
  return (
    <li className="lot-car">
      <picture>
        <source type="image/avif" srcSet={set(vehicle.id, widths, "avif")} sizes={sizes} />
        <img src={`/images/autos/${vehicle.id}-1300.webp`} srcSet={set(vehicle.id, widths, "webp")} sizes={sizes} width={1620} height={945} alt={alt} loading="lazy" decoding="async" />
      </picture>
    </li>
  );
}

function Thumb({ vehicle }: { vehicle: Vehicle }) {
  if (!cutouts.has(vehicle.id)) return vehicle.photo ? <Photo media={vehicle.photo} alt="" sizes="200px" className="pick-car object-cover" /> : <span className="pick-car" />;
  const widths = [240, 480];
  const sizes = "(min-width: 1120px) min(12vw, 190px), 24vw";
  return (
    <picture>
      <source type="image/avif" srcSet={set(`${vehicle.id}-klein`, widths, "avif")} sizes={sizes} />
      <img src={`/images/autos/${vehicle.id}-klein-480.webp`} srcSet={set(`${vehicle.id}-klein`, widths, "webp")} sizes={sizes} width={970} height={570} alt="" loading="lazy" decoding="async" className="pick-car" />
    </picture>
  );
}

/** Column of the comparison: the whole tile is the label of its radio button. */
function Pick({ vehicle, first }: { vehicle: Vehicle; first: boolean }) {
  const { id, make, model, firstRegistration, mileageKm, powerPs, priceChf, leasingChf } = vehicle;
  return (
    <label className="pick">
      <input type="radio" name="auto-im-licht" value={id} defaultChecked={first} className="pick-input" />
      <Thumb vehicle={vehicle} />
      <span className="pick-data">
        <span className="pick-name">
          <span className="block text-small text-muted">{make} </span>
          <span className="block font-[560]">{model}</span>
        </span>
        <span className="pick-facts">
          <span>
            <span className="sr-only">, Erstzulassung </span>
            {firstRegistration ?? "Jahrgang offen"}
          </span>
          <span>
            <span className="sr-only">, </span>
            {mileageKm != null ? formatKm(mileageKm) : "km offen"}
          </span>
          <span>
            <span className="sr-only">, </span>
            {powerPs != null ? `${formatNumber(powerPs)} PS` : "PS offen"}
          </span>
        </span>
        <span className="pick-price">
          <span className="sr-only">, </span>
          {priceChf != null ? formatChf(priceChf) : "Auf Anfrage"}
        </span>
        <span className="pick-rate">
          <span className="sr-only">, Leasing </span>
          {leasingChf != null && <>{formatChf(leasingChf)} pro Monat*</>}
        </span>
      </span>
    </label>
  );
}

function Sheet({ vehicle }: { vehicle: Vehicle }) {
  const { id, make, model, firstRegistration, mileageKm, powerPs, priceChf, leasingChf, arrivedAt } = vehicle;
  const facts = [
    ["Erstzulassung", firstRegistration ?? "auf Anfrage"],
    ["Kilometer", mileageKm != null ? formatNumber(mileageKm) : "auf Anfrage"],
    ["PS", powerPs != null ? formatNumber(powerPs) : "auf Anfrage"],
  ] as const;
  return (
    <li className="sheet">
      <h3>
        <span className="block text-lead text-muted">{make}</span> <span className="display block text-d3">{model}</span>
      </h3>
      <dl className="sheet-facts tabular">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-small text-muted">{label}</dt>
            <dd className="text-lead font-[520]">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="sheet-price display text-d2 whitespace-nowrap tabular">{priceChf != null ? formatChf(priceChf) : "Preis auf Anfrage"}</p>
      <p className="mt-1.5 text-muted">
        {leasingChf != null && <>oder {formatChf(leasingChf)} pro Monat im Leasing*</>}
        {arrivedAt && (
          <span className="block">
            Eingetroffen am <time dateTime={arrivedAt}>{new Date(arrivedAt).toLocaleDateString("de-CH")}</time>
          </span>
        )}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
        <ButtonLink href={vehicleHref(id)} variant="solid" className="max-xs:w-full">
          Dieses Auto ansehen
        </ButtonLink>
        <TextLink href={`/kontakt/?anliegen=probefahrt&fahrzeug=${encodeURIComponent(vehicleName(vehicle))}`}>Probefahrt anfragen</TextLink>
      </div>
    </li>
  );
}

export function StockStage({ vehicles, head }: { vehicles: Vehicle[]; head: React.ReactNode }) {
  return (
    <div className="lot">
      <div className="lot-head">{head}</div>
      <div className="lot-room">
        <Render
          name="bay-desk"
          mobile="bay-mob"
          mobileMedia="(max-width: 1119px)"
          mobileSizes="min(125vw, 1200px)"
          sizes="min(160vw, 2544px)"
          alt=""
          className="lot-plate"
        />
        <ul className="lot-cars">
          {vehicles.map((v) => (
            <Car key={v.id} vehicle={v} />
          ))}
        </ul>
      </div>
      <div role="radiogroup" aria-label="Auto ins Licht stellen" className="picks">
        {vehicles.map((v, i) => (
          <Pick key={v.id} vehicle={v} first={i === 0} />
        ))}
      </div>
      <ul className="sheets">
        {vehicles.map((v) => (
          <Sheet key={v.id} vehicle={v} />
        ))}
      </ul>
      <StageWarmUp />
    </div>
  );
}
