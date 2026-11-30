import Link from "next/link";
import { addressLine, formatSlots, site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight, ArrowUpRight, StarIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";

const reviewPlaceholders = [
  {
    id: "review-1",
    text: "[ECHTE GOOGLE-REZENSION MIT NAME – z. B. Fahrzeugkauf ab MFK & persönliche Beratung]",
    author: "[Vorname N. · Verifizierte Google-Rezension]",
  },
  {
    id: "review-2",
    text: "[ECHTE GOOGLE-REZENSION MIT NAME – z. B. Direktimport / Eintausch & reibungslose Abwicklung]",
    author: "[Vorname N. · Verifizierte Google-Rezension]",
  },
] as const;

/**
 * AKT 3 — FAMILIE, ECHTE BEWERTUNGEN & SHOWROOM THALWIL (data-surface="light", #F3EFE6)
 * Condenses former sections 05–08 into two tightly composed architectural bands:
 * 1. Upper 12-col band: Left (5 cols) clean Showroom Lamborghini photo (cropped cleanly below wall sign);
 *    Right (7 cols) authentic upright pull-quote + 3-fact strip + compact Google 4.6★ trust block & 2 tight review boxes.
 * 2. Lower 12-col band (`mt-20 pt-14 border-t border-line`, no blurry night photo):
 *    Left (4 cols) Showroom Thalwil address, Middle (4 cols) tabular opening hours, Right (4 cols) phone, email & CTAs.
 */
export function AboutTeaser() {
  return (
    <section
      data-surface="light"
      className="tone-light py-20 lg:py-28"
      aria-labelledby="family-showroom-title"
    >
      <Container>
        <h2 id="family-showroom-title" className="sr-only">
          Familie Castellana, Bewertungen und Standort Thalwil
        </h2>

        {/* 1. Upper Band: 12-Column Editorial Split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 5 cols: Single clean showroom photograph (white Lamborghini, cropped below wall logo) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
              <Photo
                media="showroom-lamborghini"
                sizes="(min-width: 1024px) 40vw, 100vw"
                position="50% 92%"
                className="size-full origin-bottom scale-[1.18] object-cover contrast-[1.03] saturate-[0.88]"
              />
            </div>
          </div>

          {/* Right 7 cols: Pull-quote + 3-fact strip + compact Google Trust & 2 tight review boxes */}
          <div className="lg:col-span-7">
            <figure>
              <blockquote className="font-display text-display-md text-[#141413] md:text-display-lg">
                <p>«{site.quote.text}»</p>
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                <span className="font-medium text-[#141413]">{site.quote.author}</span> · Inhaber seit {site.history.since}
              </figcaption>
            </figure>

            {/* Compact 3-fact row + link */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.8125rem] font-medium text-[#141413] tabular">
                <li>Seit {site.history.since}</li>
                <li aria-hidden="true" className="text-line-strong">·</li>
                <li>2. Generation</li>
                <li aria-hidden="true" className="text-line-strong">·</li>
                <li>{site.languages.length} Sprachen</li>
              </ul>

              <Link
                href="/ueber-uns/"
                className="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-[#141413] transition-opacity hover:opacity-75"
              >
                <span>Über die Familie</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* 1px Hairline -> Compact Google Trust Block + 2 tight side-by-side review blocks */}
            <div className="mt-7 border-t border-line pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="inline-flex items-baseline gap-1.5 font-display text-[2rem] leading-none text-[#141413] tabular">
                    {site.rating.value}
                    <StarIcon aria-hidden="true" className="size-4 -translate-y-0.5 text-[#D9231E]" />
                  </span>
                  <span className="text-sm font-medium text-[#141413] tabular">
                    {site.rating.count} verifizierte {site.rating.source}-Bewertungen
                  </span>
                </div>

                <a
                  href={site.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-[#141413]"
                >
                  <span>Auf Google lesen</span>
                  <ArrowUpRight className="size-3.5" />
                  <span className="sr-only"> (öffnet in neuem Fenster)</span>
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
                {reviewPlaceholders.map((review) => (
                  <div key={review.id} className="border border-line bg-surface px-4 py-3.5">
                    <p className="line-clamp-3 text-[0.8125rem] leading-snug text-[#141413]">
                      {review.text}
                    </p>
                    <p className="mt-2 text-[0.75rem] text-muted">{review.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Lower Band: Clean 12-Column Visit & Contact Bar (transition to dark Footer) */}
        <div className="mt-20 grid gap-10 border-t border-line pt-14 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left (4 cols): Showroom Thalwil + Address */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-display-sm text-[#141413]">Showroom Thalwil</h3>
            <address className="mt-3 text-[0.9375rem] leading-relaxed not-italic">
              <p className="font-medium text-[#141413]">{site.name}</p>
              <p className="text-muted">{addressLine}</p>
            </address>
          </div>

          {/* Middle (4 cols): Tabular Opening Hours */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Öffnungszeiten</h3>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.9375rem] tabular">
              {site.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt className="text-muted">
                    {h.label === "Montag – Freitag" ? "Mo – Fr" : h.label === "Samstag" ? "Sa" : "So"}
                  </dt>
                  <dd className="text-[#141413]">{formatSlots(h.slots)}</dd>
                </div>
              ))}
            </dl>
            {site.hoursNote.enabled && <p className="mt-2 text-xs text-muted">{site.hoursNote.text}</p>}
          </div>

          {/* Right (4 cols): Phone, Email & Precise Buttons */}
          <div className="lg:col-span-4">
            <div className="space-y-0.5">
              <a
                href={site.phone.href}
                className="block font-display text-[1.875rem] leading-tight tracking-tight text-[#141413] underline-offset-4 hover:underline tabular"
              >
                {site.phone.display}
              </a>
              <a
                href={site.email.href}
                className="inline-block text-[0.9375rem] text-muted underline-offset-4 transition-colors hover:text-[#141413] hover:underline"
              >
                {site.email.display}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href="/kontakt/?anliegen=probefahrt" size="sm">
                Termin vereinbaren
              </ButtonLink>
              <ButtonLink href={site.links.googleRoute} variant="outline" size="sm">
                Route planen
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
