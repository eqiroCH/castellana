"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { brandTabs, curatedVehicles, vehicles, type BrandFilterSlug } from "@/content/vehicles";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import { VehicleCard } from "@/components/vehicles/VehicleCard";

/**
 * AKT 1 — KURATIERTER BESTAND (data-surface="light", #F3EFE6)
 * - Top bar (`border-y border-line`): Minimalist brand filter tabs (`ALLE (175)`, `PORSCHE`, `FERRARI`,
 *   `LAMBORGHINI`, `ASTON MARTIN`, `MERCEDES-AMG`) with `1.5px` active underline in `#141413`.
 * - Asymmetric header: Upright serif `Aktueller Bestand.` left, `Alle 175 Fahrzeuge ansehen →` right.
 * - Symmetrical 3-column gallery (`grid-cols-1 md:grid-cols-3 gap-8`) on an exact common baseline.
 * - Single-line discrete UWG legal leasing notice below.
 */
export function VehicleHighlights() {
  const [activeBrand, setActiveBrand] = useState<BrandFilterSlug>("alle");

  const visibleVehicles =
    activeBrand === "alle"
      ? curatedVehicles
      : vehicles.filter((v) => v.brandSlug === activeBrand).slice(0, 3);

  const activeTabObj = brandTabs.find((t) => t.slug === activeBrand);
  const allHref = activeBrand === "alle" ? "/fahrzeuge/" : `/fahrzeuge/?brand=${activeBrand}`;

  return (
    <section data-surface="light" className="tone-light pb-20 md:pb-28" aria-labelledby="stock-title">
      {/* 1. Functional Brand Filter Tab Bar */}
      <div className="border-y border-line bg-bg">
        <Container>
          <div
            role="tablist"
            aria-label="Fahrzeugbestand nach Marke filtern"
            className="-mb-px flex items-center gap-6 overflow-x-auto [scrollbar-width:none] sm:gap-9 [&::-webkit-scrollbar]:hidden"
          >
            {brandTabs.map((tab) => {
              const active = tab.slug === activeBrand;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveBrand(tab.slug)}
                  className={cn(
                    "shrink-0 border-b-[1.5px] py-4 font-sans text-[0.75rem] font-medium tracking-[0.14em] uppercase transition-colors duration-200",
                    active
                      ? "border-[#141413] text-[#141413]"
                      : "border-transparent text-muted hover:text-fg",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      {/* 2. Asymmetric Section Header */}
      <Container className="pt-14 md:pt-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="stock-title" className="font-display text-display-lg text-[#141413]">
            Aktueller Bestand.
          </h2>
          <Link
            href={allHref}
            className="group inline-flex min-h-10 items-center gap-2.5 self-start text-[0.8125rem] font-medium tracking-[0.06em] text-[#141413] transition-opacity hover:opacity-75 sm:self-auto"
          >
            <span>
              {activeBrand === "alle"
                ? `Alle ${site.stock.cars} Fahrzeuge ansehen`
                : `Alle ${activeTabObj?.label}-Modelle im Live-Bestand`}
            </span>
            <ArrowRight className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3. 3-Column Gallery Grid on Exact Common Baseline */}
        <ul className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-3">
          {visibleVehicles.map((vehicle) => (
            <li key={vehicle.id} className="flex">
              <div className="w-full">
                <VehicleCard vehicle={vehicle} sizes="(min-width: 768px) 31vw, 100vw" />
              </div>
            </li>
          ))}

          {/* When a brand filter has fewer than 3 highlight entries, fill cleanly with a direct stock link card */}
          {activeBrand !== "alle" && visibleVehicles.length < 3 && (
            <li className="flex">
              <Link
                href={allHref}
                className="group flex w-full flex-col justify-between border border-line bg-surface p-7 transition-colors duration-200 hover:border-line-strong"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-muted">
                    {activeTabObj?.label} · THALWIL
                  </p>
                  <p className="mt-3 font-display text-[1.625rem] leading-tight text-fg">
                    Weitere {activeTabObj?.label}-Fahrzeuge im Live-Bestand entdecken.
                  </p>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                    Tagesaktuelles Angebot direkt ab MFK – oder auf Wunsch per Direktimport aus der EU und den USA.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 border-t border-line pt-4 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-fg">
                  Zum Live-Bestand
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          )}
        </ul>

        {/* Discrete 1-line UWG legal leasing notice */}
        <p className="mt-7 text-[11px] leading-relaxed text-muted">
          Leasingraten sind unverbindliche Berechnungsbeispiele abhängig von Laufzeit, Anzahlung und Bonität; die Kreditvergabe ist verboten, falls sie zur Überschuldung führt (Art.&nbsp;3 UWG).
        </p>
      </Container>
    </section>
  );
}
