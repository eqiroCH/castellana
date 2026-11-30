import Link from "next/link";
import type { Vehicle } from "@/content/vehicles";
import { formatChf, formatChfRound, formatKm } from "@/lib/format";
import { Photo } from "@/components/ui/Photo";

type VehicleCardProps = {
  vehicle: Vehicle;
  headingLevel?: "h2" | "h3";
  sizes?: string;
};

/**
 * Sharp-edged (`rounded-none`), shadow-free Swiss gallery card on an exact common baseline:
 * - `aspect-[3/2]` full-vehicle photograph (no cropped badges, no `SYMBOLBILD` stamps)
 * - Small uppercase brand label (`tracking-widest text-xs text-muted`)
 * - Upright model name in clean Serif
 * - Single-line tabular specs (`03.2025 · 13'500 km · 519 PS`)
 * - `1px` hairline, below left bold CHF price and right discrete monthly leasing rate.
 */
export function VehicleCard({ vehicle, headingLevel = "h3", sizes }: VehicleCardProps) {
  const Title = headingLevel;
  const isExternal = /^https?:\/\//.test(vehicle.url);
  const specs = [
    vehicle.firstRegistration,
    vehicle.mileageKm !== null ? formatKm(vehicle.mileageKm) : null,
    vehicle.powerPs !== null ? `${vehicle.powerPs} PS` : null,
  ].filter((s): s is string => Boolean(s));

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-none bg-surface">
        <Photo
          media={vehicle.image}
          position={vehicle.imagePosition}
          sizes={sizes ?? "(min-width: 768px) 31vw, 100vw"}
          className="size-full object-cover transition-transform duration-700 ease-out-quart group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs font-medium uppercase tracking-widest text-muted">{vehicle.make}</p>

        <Title className="mt-1.5 font-display text-[1.5rem] leading-tight text-fg">
          {isExternal ? (
            <a
              href={vehicle.url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-fg"
            >
              {vehicle.model}
              <span className="sr-only"> – auf AutoScout24 ansehen (öffnet in neuem Fenster)</span>
            </a>
          ) : (
            <Link
              href={vehicle.url}
              className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-4 after:focus-visible:outline-fg"
            >
              {vehicle.model}
            </Link>
          )}
        </Title>

        <p className="mt-2 text-[0.8125rem] leading-snug text-muted tabular">
          {specs.length > 0 ? specs.join(" · ") : "Tagesaktueller Bestand in Thalwil"}
        </p>

        <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
          <span className="text-[1rem] font-semibold text-fg tabular">
            {vehicle.priceChf !== null ? formatChf(vehicle.priceChf) : "Auf Anfrage"}
          </span>
          <span className="text-[0.8125rem] text-muted tabular">
            {vehicle.leasingFromChf !== null ? `ab ${formatChfRound(vehicle.leasingFromChf)}/Mt.` : "Live-Bestand →"}
          </span>
        </div>
      </div>
    </article>
  );
}
