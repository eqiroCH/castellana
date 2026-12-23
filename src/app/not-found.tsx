import type { Metadata } from "next";
import { getStock, stockHref } from "@/content/vehicles";
import { Stage } from "@/components/sections/Stage";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Seite gibt es nicht oder nicht mehr.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Stage
      surface="light"
      desk="desk-leer-tag"
      mob="mob-leer-tag"
      alt="3D-Visualisierung: leerer Showroom bei Tageslicht"
      title={
        <>
          Hier steht <br />
          leider nichts <br />
          mehr.
        </>
      }
      lead="Die Seite gibt es nicht, oder das Auto ist schon verkauft."
      actions={
        <>
          <ButtonLink href={stockHref()} variant="brand" arrow>
            {getStock().total} Fahrzeuge ansehen
          </ButtonLink>
          <ButtonLink href="/" variant="outline" className="hero-second">
            Zur Startseite
          </ButtonLink>
        </>
      }
    />
  );
}
