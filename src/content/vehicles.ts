import type { MediaSlug } from "./media";
import { site } from "./site";

/**
 * Stock data layer for the home page.
 *
 * There is no live feed yet. Until the AutoScout24 export is connected, this file is the feed: eight real listings with
 * their own photos, copied by hand on `site.stock.asOf`. Never example models, never stock photography.
 * Components read everything through `getStock()` / `getLatestVehicles()`, so the feed can be swapped without touching the UI.
 *
 * To replace a car: take the number from its listing, save the first photo as assets/photos/bestand/<id>.jpg, add it to
 * scripts/image-manifest.mjs and run `npm run images`. That is enough, the car then stands on the stage in its photo.
 * To stand it in the 3D room like the others, cut it out as well: scripts/bestand/README.md, then `npm run autos`.
 *
 * [PRÜFEN] Feed-Anbindung (AutoScout24-Export oder API): Fotos, Eingangsdatum, Zählung pro Marke und Farbe.
 */

export type BrandSlug = "porsche" | "ferrari" | "lamborghini" | "aston-martin" | "mercedes-amg";

export type Brand = {
  slug: BrandSlug;
  label: string;
  /** Filter in the address of the AutoScout24 search */
  search: string;
  /** Hits of that filter on `site.stock.asOf`, counted by hand like the total */
  count: number;
};

export const brands: readonly Brand[] = [
  { slug: "porsche", label: "Porsche", search: "makeKey=porsche", count: 28 },
  { slug: "ferrari", label: "Ferrari", search: "makeKey=ferrari", count: 4 },
  { slug: "lamborghini", label: "Lamborghini", search: "makeKey=lamborghini", count: 2 },
  { slug: "aston-martin", label: "Aston Martin", search: "makeKey=aston-martin", count: 2 },
  // AutoScout24 lists AMG under Mercedes-Benz, with «AMG» in the version name.
  { slug: "mercedes-amg", label: "Mercedes-AMG", search: "makeKey=mercedes-benz&versionFullName=AMG", count: 21 },
];

export type ColourSlug = "gruen" | "rot" | "schwarz" | "silber" | "weiss" | "blau";

export type Colour = {
  slug: ColourSlug;
  label: string;
  /** «6 grüne Fahrzeuge» */
  adjective: string;
  /** Filter in the address of the AutoScout24 search, most expensive car first */
  search: string;
  /** Hits of that filter on `site.stock.asOf`, counted by hand like the total. 0 hides the link in the hero. */
  count: number;
};

export const colours: readonly Colour[] = [
  { slug: "gruen", label: "Grün", adjective: "grüne", search: "bodyColors=green&sort=PRICE_DESC", count: 6 },
  { slug: "rot", label: "Rot", adjective: "rote", search: "bodyColors=red&sort=PRICE_DESC", count: 6 },
  { slug: "schwarz", label: "Schwarz", adjective: "schwarze", search: "bodyColors=black&sort=PRICE_DESC", count: 58 },
  { slug: "silber", label: "Silber", adjective: "silberne", search: "bodyColors=silver&sort=PRICE_DESC", count: 13 },
  { slug: "weiss", label: "Weiss", adjective: "weisse", search: "bodyColors=white&sort=PRICE_DESC", count: 25 },
  { slug: "blau", label: "Blau", adjective: "blaue", search: "bodyColors=blue&sort=PRICE_DESC", count: 17 },
];

export type Vehicle = {
  /** Number of the listing on AutoScout24, opens the car in the search on /fahrzeuge/. */
  id: string;
  brand: BrandSlug;
  make: string;
  model: string;
  /** «07.2017», first registration */
  firstRegistration: string | null;
  mileageKm: number | null;
  powerPs: number | null;
  priceChf: number | null;
  /** Monthly rate as printed in the listing. */
  leasingChf: number | null;
  /** ISO date the car arrived in stock. Sorting key for «neu eingetroffen». */
  arrivedAt: string | null;
  /** The listing's own photo of this very car. `null` → empty bay, never a stock photo. */
  photo: MediaSlug | null;
};

/** Leasing disclaimer, verbatim (Art. 3 UWG), with no-break spaces in the reference. Shown once below the listing. */
export const leasingNotice =
  "Leasingraten sind unverbindliche Berechnungsbeispiele abhängig von Laufzeit, Anzahlung und Bonität; die Kreditvergabe ist verboten, falls sie zur Überschuldung führt (Art.\u00a03\u00a0UWG).";

/** Real listings, the order alternates light and dark cars. */
const listings: Vehicle[] = [
  {
    id: "21038651",
    brand: "porsche",
    make: "Porsche",
    model: "911 GT3 Touring",
    firstRegistration: "03.2023",
    mileageKm: 13700,
    powerPs: 510,
    priceChf: 184700,
    leasingChf: 1590,
    arrivedAt: null,
    photo: "auto-21038651",
  },
  {
    id: "20799277",
    brand: "ferrari",
    make: "Ferrari",
    model: "488 GTB",
    firstRegistration: "04.2017",
    mileageKm: 25900,
    powerPs: 670,
    priceChf: 199900,
    leasingChf: 1800,
    arrivedAt: null,
    photo: "auto-20799277",
  },
  {
    id: "20973159",
    brand: "mercedes-amg",
    make: "Mercedes-AMG",
    model: "GT 63 S 4MATIC+",
    firstRegistration: "04.2023",
    mileageKm: 12900,
    powerPs: 639,
    priceChf: 144600,
    leasingChf: 1480,
    arrivedAt: null,
    photo: "auto-20973159",
  },
  {
    id: "20964694",
    brand: "porsche",
    make: "Porsche",
    model: "718 Cayman GT4 RS",
    firstRegistration: "08.2022",
    mileageKm: 16600,
    powerPs: 500,
    priceChf: 139900,
    leasingChf: 1390,
    arrivedAt: null,
    photo: "auto-20964694",
  },
  {
    id: "20546699",
    brand: "aston-martin",
    make: "Aston Martin",
    model: "V8 Vantage 4.7",
    firstRegistration: "03.2010",
    mileageKm: 33000,
    powerPs: 426,
    priceChf: 57900,
    leasingChf: 799,
    arrivedAt: null,
    photo: "auto-20546699",
  },
  {
    id: "11986512",
    brand: "ferrari",
    make: "Ferrari",
    model: "599 GTB",
    firstRegistration: "04.2007",
    mileageKm: 28300,
    powerPs: 620,
    priceChf: 159000,
    leasingChf: 1150,
    arrivedAt: null,
    photo: "auto-11986512",
  },
  {
    id: "20575836",
    brand: "porsche",
    make: "Porsche",
    model: "911 E 2.2 Targa",
    firstRegistration: "12.1969",
    mileageKm: 51900,
    powerPs: 155,
    priceChf: 152900,
    leasingChf: 1250,
    arrivedAt: null,
    photo: "auto-20575836",
  },
  {
    id: "20244590",
    brand: "lamborghini",
    make: "Lamborghini",
    model: "Urus Performante",
    firstRegistration: "08.2024",
    mileageKm: 18500,
    powerPs: 666,
    priceChf: 289900,
    leasingChf: 2500,
    arrivedAt: null,
    photo: "auto-20244590",
  },
];

export type Stock = {
  total: number;
  asOf: string;
  byBrand: Record<BrandSlug, number>;
};

export function getStock(): Stock {
  const byBrand = Object.fromEntries(brands.map((b) => [b.slug, b.count])) as Record<BrandSlug, number>;
  return { total: site.stock.cars, asOf: site.stock.asOf, byBrand };
}

/** Newest arrivals first (listings without date keep their order), max. `limit`. */
export function getLatestVehicles(limit = 8): Vehicle[] {
  return [...listings]
    .map((v, i) => ({ v, i }))
    .sort((a, b) => (b.v.arrivedAt ?? "").localeCompare(a.v.arrivedAt ?? "") || a.i - b.i)
    .slice(0, limit)
    .map(({ v }) => v);
}

export const getVehicle = (id: string): Vehicle | undefined => listings.find((v) => v.id === id);

export const vehicleName = (v: Vehicle): string => `${v.make} ${v.model}`;

/** The search on /fahrzeuge/, optionally with one brand preselected. */
export function stockHref(brand?: BrandSlug): string {
  return brand ? `/fahrzeuge/?marke=${brand}` : "/fahrzeuge/";
}

/** The search on /fahrzeuge/ with one body colour preselected. */
export const colourHref = (colour: ColourSlug): string => `/fahrzeuge/?farbe=${colour}`;

/** One car, opened in the search on /fahrzeuge/. */
export const vehicleHref = (id: string): string => `/fahrzeuge/?auto=${id}`;
