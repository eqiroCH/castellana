import type { MediaSlug } from "./media";
import { site } from "./site";

/**
 * Curated vehicle highlights for Act 1 on the home page (and leasing examples on /partner).
 *
 * - `curated: true` → real listings from AutoScout24 (as of 19.11.2026) shown in the default `ALLE (175)` view.
 * - `brandSlug` → matches the brand filter tabs (`porsche`, `ferrari`, `lamborghini`, `aston-martin`, `mercedes-amg`).
 * - Uses full-vehicle photographs only (never cropped badges/emblems, never `SYMBOLBILD` stamps).
 */
export type BrandFilterSlug = "alle" | "porsche" | "ferrari" | "lamborghini" | "aston-martin" | "mercedes-amg";

export type Vehicle = {
  id: string;
  brandSlug: Exclude<BrandFilterSlug, "alle">;
  make: string;
  model: string;
  /** «07.2017» – first registration */
  firstRegistration: string | null;
  mileageKm: number | null;
  powerPs: number | null;
  priceChf: number | null;
  leasingFromChf: number | null;
  image: MediaSlug;
  imagePosition?: string;
  url: string;
  curated: boolean;
  /** True when the entry represents a typical model from stock rather than a specific dated listing. */
  example: boolean;
};

export const brandTabs: ReadonlyArray<{ slug: BrandFilterSlug; label: string }> = [
  { slug: "alle", label: `ALLE (${site.stock.cars})` },
  { slug: "porsche", label: "PORSCHE" },
  { slug: "ferrari", label: "FERRARI" },
  { slug: "lamborghini", label: "LAMBORGHINI" },
  { slug: "aston-martin", label: "ASTON MARTIN" },
  { slug: "mercedes-amg", label: "MERCEDES-AMG" },
];

export const vehicles: Vehicle[] = [
  {
    id: "porsche-cayenne-s-coupe-e-hybrid",
    brandSlug: "porsche",
    make: "Porsche",
    model: "Cayenne S Coupé E-Hybrid",
    firstRegistration: "03.2025",
    mileageKm: 13500,
    powerPs: 519,
    priceChf: 119900,
    leasingFromChf: 1500,
    image: "vehicle-porsche-cayenne-coupe",
    imagePosition: "50% 56%",
    url: site.links.autoscout,
    curated: true,
    example: false,
  },
  {
    id: "ferrari-california-t",
    brandSlug: "ferrari",
    make: "Ferrari",
    model: "California T 3.9 V8",
    firstRegistration: "07.2016",
    mileageKm: 13000,
    powerPs: 560,
    priceChf: 124900,
    leasingFromChf: 1400,
    image: "ferrari-front",
    imagePosition: "50% 62%",
    url: site.links.autoscout,
    curated: true,
    example: false,
  },
  {
    id: "mercedes-c63-s-amg",
    brandSlug: "mercedes-amg",
    make: "Mercedes-AMG",
    model: "C 63 S AMG",
    firstRegistration: "07.2017",
    mileageKm: 57500,
    powerPs: 510,
    priceChf: 43900,
    leasingFromChf: 549,
    image: "amg-gt-wide",
    imagePosition: "50% 58%",
    url: site.links.autoscout,
    curated: true,
    example: false,
  },
  {
    id: "example-porsche-911-gt3",
    brandSlug: "porsche",
    make: "Porsche",
    model: "911 GT3",
    firstRegistration: null,
    mileageKm: null,
    powerPs: null,
    priceChf: null,
    leasingFromChf: null,
    image: "vehicle-porsche-911-gt3",
    imagePosition: "50% 62%",
    url: "/fahrzeuge/?brand=porsche",
    curated: false,
    example: true,
  },
  {
    id: "example-lamborghini-urus",
    brandSlug: "lamborghini",
    make: "Lamborghini",
    model: "Urus V8 Biturbo",
    firstRegistration: null,
    mileageKm: null,
    powerPs: null,
    priceChf: null,
    leasingFromChf: null,
    image: "vehicle-lamborghini-urus",
    imagePosition: "50% 58%",
    url: "/fahrzeuge/?brand=lamborghini",
    curated: false,
    example: true,
  },
  {
    id: "example-aston-martin-vantage",
    brandSlug: "aston-martin",
    make: "Aston Martin",
    model: "V8 Vantage S",
    firstRegistration: null,
    mileageKm: null,
    powerPs: null,
    priceChf: null,
    leasingFromChf: null,
    image: "showroom-aston-martin",
    imagePosition: "50% 55%",
    url: "/fahrzeuge/?brand=aston-martin",
    curated: false,
    example: true,
  },
  {
    id: "example-mercedes-amg-g63",
    brandSlug: "mercedes-amg",
    make: "Mercedes-AMG",
    model: "G 63 4MATIC",
    firstRegistration: null,
    mileageKm: null,
    powerPs: null,
    priceChf: null,
    leasingFromChf: null,
    image: "vehicle-mercedes-g63",
    imagePosition: "46% 58%",
    url: "/fahrzeuge/?brand=mercedes-amg",
    curated: false,
    example: true,
  },
];

export const curatedVehicles = vehicles.filter((v) => v.curated);
