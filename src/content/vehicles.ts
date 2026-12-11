import { site } from "./site";

/**
 * Stock data layer for the home page.
 *
 * There is no live feed yet. Until the AutoScout24 export is connected, this file is the feed:
 * real listings only (as of `site.stock.asOf`), never example models, never stock photography.
 * Components read everything through `getStock()` / `getLatestVehicles()` so the feed can be swapped
 * without touching the UI.
 *
 * [PRÜFEN] Feed-Anbindung (AutoScout24-Export oder API): Fotos, Eingangsdatum, Lackfarbe, Zählung pro Marke.
 */

export type BrandSlug = "porsche" | "ferrari" | "lamborghini" | "aston-martin" | "mercedes-amg";

export const brands: ReadonlyArray<{ slug: BrandSlug; label: string }> = [
  { slug: "porsche", label: "Porsche" },
  { slug: "ferrari", label: "Ferrari" },
  { slug: "lamborghini", label: "Lamborghini" },
  { slug: "aston-martin", label: "Aston Martin" },
  { slug: "mercedes-amg", label: "Mercedes-AMG" },
];

export type Vehicle = {
  id: string;
  brand: BrandSlug;
  make: string;
  model: string;
  /** «07.2017», first registration */
  firstRegistration: string | null;
  mileageKm: number | null;
  powerPs: number | null;
  priceChf: number | null;
  leasingFromChf: number | null;
  /** ISO date the car arrived in stock. Sorting key for «neu eingetroffen». */
  arrivedAt: string | null;
  /** Original listing photo from the feed (4:3). `null` → placeholder, never a stock photo. */
  photo: { src: string; width: number; height: number } | null;
  url: string;
};

/** Leasing disclaimer, verbatim (Art. 3 UWG). Shown once below the listing. */
export const leasingNotice =
  "Leasingraten sind unverbindliche Berechnungsbeispiele abhängig von Laufzeit, Anzahlung und Bonität; die Kreditvergabe ist verboten, falls sie zur Überschuldung führt (Art. 3 UWG).";

/** Real listings from AutoScout24 (19.11.2026). */
const listings: Vehicle[] = [
  {
    id: "porsche-cayenne-s-coupe-e-hybrid",
    brand: "porsche",
    make: "Porsche",
    model: "Cayenne S Coupé E-Hybrid",
    firstRegistration: "03.2025",
    mileageKm: 13500,
    powerPs: 519,
    priceChf: 119900,
    leasingFromChf: 1500,
    arrivedAt: null,
    photo: null,
    url: site.links.autoscout,
  },
  {
    id: "ferrari-california-t",
    brand: "ferrari",
    make: "Ferrari",
    model: "California T 3.9 V8",
    firstRegistration: "07.2016",
    mileageKm: 13000,
    powerPs: 560,
    priceChf: 124900,
    leasingFromChf: 1400,
    arrivedAt: null,
    photo: null,
    url: site.links.autoscout,
  },
  {
    id: "mercedes-c63-s-amg",
    brand: "mercedes-amg",
    make: "Mercedes-AMG",
    model: "C 63 S AMG",
    firstRegistration: "07.2017",
    mileageKm: 57500,
    powerPs: 510,
    priceChf: 43900,
    leasingFromChf: 549,
    arrivedAt: null,
    photo: null,
    url: site.links.autoscout,
  },
];

export type Stock = {
  total: number;
  asOf: string;
  /** Count per brand from the feed. `null` while the feed does not deliver it. */
  byBrand: Partial<Record<BrandSlug, number>> | null;
};

export function getStock(): Stock {
  return { total: site.stock.cars, asOf: site.stock.asOf, byBrand: null };
}

/** Newest arrivals first (listings without date keep feed order), max. `limit`. */
export function getLatestVehicles(limit = 8): Vehicle[] {
  return [...listings]
    .map((v, i) => ({ v, i }))
    .sort((a, b) => (b.v.arrivedAt ?? "").localeCompare(a.v.arrivedAt ?? "") || a.i - b.i)
    .slice(0, limit)
    .map(({ v }) => v);
}

/** Bestand link, optionally pre-filtered by brand. [PRÜFEN] whether the AutoScout widget honours `?marke=`. */
export function stockHref(brand?: BrandSlug): string {
  return brand ? `/fahrzeuge/?marke=${brand}` : "/fahrzeuge/";
}

/** Kept for /partner (leasing examples). */
export const curatedVehicles = listings;
