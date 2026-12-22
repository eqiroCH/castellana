import { site } from "./site";
import { getStock } from "./vehicles";

/** Copy for /ueber-uns. Facts: site.ts, BRIEF.md. */

export const milestones: { label: string; text: string }[] = [
  { label: String(site.history.since), text: `${site.owner.name} fängt in der Autobranche an.` },
  { label: String(site.history.incorporated), text: `Aus der Einzelfirma wird die ${site.legal.company}.` },
  { label: "Heute", text: `${getStock().total} Fahrzeuge im Bestand, dazu ein Showroom und eine Halle an der ${site.address.street} in ${site.address.city}.` },
];

/** Leo's CV from the old site. */
export const dogStory = "Mit 6 Monaten Welpen-Spielgruppe in Langnau am Albis, mit 18 Monaten Ausbildung zum Wachhund.";

const languageNames: Record<string, string> = {
  DE: "Deutsch",
  EN: "Englisch",
  FR: "Französisch",
  IT: "Italienisch",
  ES: "Spanisch",
  PT: "Portugiesisch",
  RU: "Russisch",
};

/** «Deutsch, Englisch und Französisch» */
export function spokenLanguages(codes: readonly string[]): string {
  const names = codes.map((c) => languageNames[c] ?? c);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} und ${names.at(-1)}` : (names[0] ?? "");
}

/** Prefilled application e-mail, e.g. «Bewerbung: Fahrzeugaufbereiter/in». */
export function applicationMailto(position: string): string {
  return `${site.email.href}?subject=${encodeURIComponent(`Bewerbung: ${position}`)}`;
}
