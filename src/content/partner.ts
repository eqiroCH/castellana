import { getLatestVehicles } from "./vehicles";

/** Copy for /partner. Facts: site.ts, vehicles.ts, BRIEF.md. */

export const financePoints: { title: string; text: string }[] = [
  {
    title: "Leasing",
    text: "Sie zahlen eine monatliche Rate statt des ganzen Kaufpreises. Der Vertrag läuft über Alphera Financial Services, die zur BMW Group gehört.",
  },
  {
    title: "Finanzierung",
    text: "Das Auto soll Ihnen gehören, aber Sie möchten den Betrag aufteilen? Auch das rechnen wir Ihnen durch.",
  },
  {
    title: "Eintausch",
    text: "Ihr bisheriges Auto nehmen wir in Zahlung und ziehen es direkt vom Preis ab.",
  },
];

/** Real listings with a published leasing rate, cheapest first. */
export const leasingExamples = getLatestVehicles(50)
  .filter((v): v is typeof v & { leasingFromChf: number; priceChf: number } => v.leasingFromChf !== null && v.priceChf !== null)
  .sort((a, b) => a.leasingFromChf - b.leasingFromChf);
