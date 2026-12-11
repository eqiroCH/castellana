/**
 * Paint colours for the hero configurator. Only the body paint changes (never rims, glass or calipers).
 * `swatch` is the UI chip colour (sRGB), `color` the PBR base colour, `decal` the wordmark tone that keeps
 * contrast on this paint.
 */
export type PaintId = "schwarz" | "castellana-rot" | "weiss" | "silbergrau" | "dunkelblau" | "gruen";

export type Paint = {
  id: PaintId;
  name: string;
  swatch: string;
  color: string;
  metalness: number;
  roughness: number;
  decal: "light" | "dark";
};

export const paints: readonly Paint[] = [
  { id: "schwarz", name: "Schwarz", swatch: "#1b1c1f", color: "#16181B", metalness: 0.48, roughness: 0.19, decal: "light" },
  { id: "castellana-rot", name: "Castellana-Rot", swatch: "#D9231E", color: "#7E0A07", metalness: 0.3, roughness: 0.2, decal: "light" },
  { id: "weiss", name: "Weiss", swatch: "#f1f0ee", color: "#D9DADB", metalness: 0.08, roughness: 0.24, decal: "dark" },
  { id: "silbergrau", name: "Silbergrau", swatch: "#a3a6aa", color: "#8D9196", metalness: 0.72, roughness: 0.26, decal: "dark" },
  { id: "dunkelblau", name: "Dunkelblau", swatch: "#1d2a4a", color: "#111C38", metalness: 0.55, roughness: 0.2, decal: "light" },
  { id: "gruen", name: "Grün", swatch: "#24402f", color: "#17301F", metalness: 0.5, roughness: 0.22, decal: "light" },
];

export const DEFAULT_PAINT: PaintId = "schwarz";

export const paintById = (id: PaintId): Paint => paints.find((p) => p.id === id) ?? paints[0];
