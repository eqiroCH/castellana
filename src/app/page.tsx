import type { Metadata } from "next";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { VehicleHighlights } from "@/components/sections/VehicleHighlights";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* AKT 1 — Kuratierter Bestand */}
      <VehicleHighlights />
      {/* AKT 2 — Leistungen & Qualitätsversprechen */}
      <Services />
      {/* AKT 3 — Familie, Bewertungen & Showroom Thalwil */}
      <AboutTeaser />
    </>
  );
}
