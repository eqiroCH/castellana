"use client";

import Link from "next/link";
import { useState } from "react";
import type { MediaSlug } from "@/content/media";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";

type ServiceEntry = {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  image: MediaSlug;
  imagePosition?: string;
};

const services: ReadonlyArray<ServiceEntry> = [
  {
    id: "import",
    title: "Direktimport EU & USA",
    description:
      "Transparenter Preisvergleich vorab sowie komplette Abwicklung von Einkauf, Transport, Verzollung und MFK bis zur Übergabe.",
    href: "/import/",
    linkLabel: "Zum Direktimport",
    image: "porsche-gt3-rear",
    imagePosition: "50% 56%",
  },
  {
    id: "kommission",
    title: "Kommissionsverkauf",
    description:
      "Professioneller Verkauf in Ihrem Auftrag inklusive Aufbereitung, Inserat sowie Leasing, Garantie und Eintausch für Käufer.",
    href: "/kommission/",
    linkLabel: "Zum Kommissionsverkauf",
    image: "porsche-lake",
    imagePosition: "50% 58%",
  },
  {
    id: "showroom",
    title: "Showroom Thalwil",
    description:
      `Rund ${site.stock.onSite} aufbereitete Premium- und Sportfahrzeuge vor Ort am Zürichsee – im Showroom und in unserer Lagerhalle.`,
    href: "/showroom/",
    linkLabel: "Showroom ansehen",
    image: "showroom-mclaren",
    imagePosition: "50% 55%",
  },
  {
    id: "finanzierung",
    title: "Finanzierung & Leasing",
    description:
      "Individuelle Leasing- und Finanzierungslösungen über Alphera Financial Services (BMW Group), gerne mit Eintausch Ihres Fahrzeugs.",
    href: "/partner/",
    linkLabel: "Finanzierung & Partner",
    image: "porsche-cockpit-wide",
    imagePosition: "50% 50%",
  },
];

const guarantees = [
  {
    title: "Garantiert unfallfrei",
    text: "Geprüfte Historie und Substanz bei jedem Fahrzeug.",
  },
  {
    title: "12 Monate Garantie",
    text: "Laufende Werksgarantie oder 12-Monats-Garantiepaket inklusive.",
  },
  {
    title: "Frisch ab MFK",
    text: "Vorgeführt und sofort einlösbar für die Schweizer Strasse.",
  },
  {
    title: "Lückenlos servicegepflegt",
    text: "Dokumentierte Wartung und sorgfältige Aufbereitung im Haus.",
  },
] as const;

/**
 * AKT 2 — LEISTUNGEN & QUALITÄTSVERSPRECHEN (data-surface="dark", #121110)
 * - 12-column split (`py-24 lg:py-32`):
 *   - Left (5 cols): Upright Ivory headline `Alles aus einer Hand.`, interactive 4-item accordion/hover-index
 *     with single `6px` `#D9231E` square on the active item, plus ONE light primary CTA button.
 *   - Right (7 cols): Single large `aspect-[16/11]` editorial photograph with `250ms` crossfade & cohesive dark grading.
 * - Bottom full-width 4-column horizontal Swiss warranty strip (`mt-16 pt-8 border-t border-line`) without numbers.
 */
export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      data-surface="dark"
      className="tone-dark py-24 lg:py-32"
      aria-labelledby="services-title"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left 5 columns: Upright Ivory Headline + Interactive Index + Single Primary CTA */}
          <div className="lg:col-span-5">
            <h2 id="services-title" className="font-display text-display-lg text-[#F3EFE6]">
              Alles aus einer Hand.
            </h2>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {services.map((service, index) => {
                const active = index === activeIndex;
                return (
                  <li
                    key={service.id}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <button
                      type="button"
                      aria-expanded={active}
                      onClick={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className="flex w-full items-center gap-3.5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE6]"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-[6px] shrink-0 transition-colors duration-200",
                          active ? "bg-[#D9231E]" : "bg-transparent",
                        )}
                      />
                      <span
                        className={cn(
                          "font-display text-[1.5rem] leading-tight transition-colors duration-200",
                          active ? "text-[#F3EFE6]" : "text-[#A39D94] hover:text-[#F3EFE6]",
                        )}
                      >
                        {service.title}
                      </span>
                    </button>

                    {active && (
                      <div className="pb-5 pl-[20px]">
                        <p className="max-w-md text-[0.9375rem] leading-relaxed text-[#A39D94]">
                          {service.description}
                        </p>
                        <Link
                          href={service.href}
                          className="group mt-3 inline-flex items-center gap-2 text-[0.75rem] font-medium tracking-[0.12em] uppercase text-[#F3EFE6] transition-opacity hover:opacity-80"
                        >
                          <span>{service.linkLabel}</span>
                          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <ButtonLink href="/kontakt/?anliegen=import" icon="arrow">
                Wunschfahrzeug anfragen
              </ButtonLink>
            </div>
          </div>

          {/* Right 7 columns: Single large aspect-[16/11] editorial frame with 250ms crossfade */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-line bg-[#1C1A18]">
              {services.map((service, index) => {
                const active = index === activeIndex;
                return (
                  <div
                    key={service.id}
                    aria-hidden={!active}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-[250ms] ease-out",
                      active ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none",
                    )}
                  >
                    <Photo
                      media={service.image}
                      alt=""
                      position={service.imagePosition}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      className="size-full object-cover brightness-[0.86] contrast-[1.04] saturate-[0.82]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121110]/45 via-transparent to-[#121110]/15"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Full-Width 4-Column Horizontal Swiss Warranty Bar (no decorative numbers) */}
        <dl className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-[1.3125rem] leading-snug text-[#F3EFE6]">{item.title}</dt>
              <dd className="mt-1.5 text-[0.875rem] leading-relaxed text-[#A39D94]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
