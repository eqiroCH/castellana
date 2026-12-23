"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useLayoutEffect, useState } from "react";
import { site } from "@/content/site";
import { brands, colours, getVehicle, stockHref, vehicleName } from "@/content/vehicles";
import { OpenStatus } from "@/components/home/OpenStatus";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { AutoScoutWidget } from "./AutoScoutWidget";

/** What the address asks for: ?marke=porsche (brand links), ?farbe=gruen (paint of the hero car), ?auto=21038651 (a car on the home page). */
type Selection = { path: string; title?: string; car?: string };

function readSelection(params: { get: (name: string) => string | null }): Selection {
  const id = params.get("auto");
  if (id && /^\d{6,12}$/.test(id)) {
    const vehicle = getVehicle(id);
    const car = vehicle && vehicleName(vehicle);
    return { path: `detail/${id}`, title: car, car };
  }
  const brand = brands.find((b) => b.slug === params.get("marke"));
  if (brand) return { path: `search?${brand.search}`, title: `Welcher ${brand.label} darf es sein?` };
  const colour = colours.find((c) => c.slug === params.get("farbe"));
  if (colour) return { path: `search?${colour.search}`, title: `${colour.label} soll er sein.` };
  return { path: "search" };
}

/** Renders nothing. Inside <Suspense>, so only this boundary is client-rendered and the page itself stays in the static HTML. */
function Address({ onChange }: { onChange: (selection: Selection) => void }) {
  const params = useSearchParams();
  useLayoutEffect(() => onChange(readSelection(params)), [params, onChange]);
  return null;
}

/** Headline, embedded search and, next to it on large screens, the way to a person. */
export function StockSearch() {
  const [selection, setSelection] = useState<Selection | null>(null);
  /** Once the visitor clicks on inside the search, the headline must not name the first car any more. */
  const [moved, setMoved] = useState(false);
  const onChange = useCallback((next: Selection) => {
    setSelection(next);
    setMoved(false);
  }, []);
  const onMove = useCallback(() => setMoved(true), []);

  const title = moved ? undefined : selection?.title;
  const car = moved ? undefined : selection?.car;
  const about = car ? `&fahrzeug=${encodeURIComponent(car)}` : "";
  const path = selection?.path ?? null;

  return (
    <section data-surface="light" aria-labelledby="page-title">
      <Suspense fallback={null}>
        <Address onChange={onChange} />
      </Suspense>

      <Container className="grid gap-x-6 gap-y-4 pt-[calc(var(--spacing-header)+clamp(2rem,4vw,4rem))] pb-10 lg:grid-cols-12 lg:items-end lg:pb-14">
        <h1 id="page-title" className="display text-d1 lg:col-span-8">
          {title ?? "Welcher darf es sein?"}
        </h1>
        {path && path !== "search" ? (
          <p className="lg:col-span-4 lg:justify-self-end">
            <TextLink href={stockHref()}>Alle Fahrzeuge zeigen</TextLink>
          </p>
        ) : (
          <p className="lg:col-span-4">Unfallfrei, servicegepflegt, ab MFK und mit Garantie ist bei uns die Regel. Ausnahmen stehen im Inserat.</p>
        )}
      </Container>

      <div className="bg-autoscout pt-2 pb-section lg:pt-5">
        <Container className="search-layout">
          <AutoScoutWidget key={path} path={path} onMove={onMove} />
          <aside aria-labelledby="fragen-title" className="search-aside">
            <h2 id="fragen-title" className="display text-d4">
              Fragen zu {car ? "diesem" : "einem"} Auto?
            </h2>
            <a href={site.phone.href} className="link mt-4 inline-flex min-h-11 items-center text-lead font-[560] whitespace-nowrap">
              {site.phone.display}
            </a>
            <OpenStatus className="text-small text-muted" />
            <ul className="mt-6 border-t border-line">
              <li className="border-b border-line">
                <TextLink href={`/kontakt/?anliegen=probefahrt${about}`} className="min-h-14">
                  Probefahrt vereinbaren
                </TextLink>
              </li>
              <li className="border-b border-line">
                <TextLink href={`/kontakt/?anliegen=kaufinteresse${about}`} className="min-h-14">
                  Schriftlich anfragen
                </TextLink>
              </li>
            </ul>
          </aside>
        </Container>
      </div>
    </section>
  );
}
