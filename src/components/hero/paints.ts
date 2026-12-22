import type { ColourSlug } from "@/content/vehicles";

/**
 * Paint colours of the hero car. Only the body paint changes, never rims, glass or calipers. Every paint is its own
 * rendered picture (`desk-<id>-<light>`, `mob-<id>-<light>`); the CASTELLANA lettering on the car is dark on Weiss and
 * Silbergrau, light on all others. `colour` is the matching colour group in stock.
 */
export const paints = [
  { id: "gruen", name: "Grün", swatch: "#1c4a2e", colour: "gruen" },
  { id: "castellana-rot", name: "Castellana-Rot", swatch: "#c51f1a", colour: "rot" },
  { id: "schwarz", name: "Schwarz", swatch: "#0c0d0f", colour: "schwarz" },
  { id: "silbergrau", name: "Silbergrau", swatch: "#9da2a6", colour: "silber" },
  { id: "weiss", name: "Weiss", swatch: "#eceded", colour: "weiss" },
  { id: "dunkelblau", name: "Dunkelblau", swatch: "#17305f", colour: "blau" },
] as const satisfies readonly { id: string; name: string; swatch: string; colour: ColourSlug }[];

export type PaintId = (typeof paints)[number]["id"];
export const DEFAULT_PAINT: PaintId = "gruen";
export const paintName = (id: PaintId) => paints.find((p) => p.id === id)?.name ?? "";
