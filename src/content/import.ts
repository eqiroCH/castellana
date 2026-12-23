import type { FaqItem } from "./site";

/** Copy for /import. Facts: old site, import section (BRIEF.md). */

/** The six steps in detail. Same order as `importSteps` (home.ts), one lamp each in the import scene. */
export const importDetails: { title: string; text: string }[] = [
  {
    title: "Preisvergleich",
    text: "Sie nennen uns Marke, Modell und Ausstattung. Wir vergleichen den Preis zuerst in der Schweiz, dann im EU-Ausland und zuletzt in den USA. Lohnt sich der Import nicht, sagen wir Ihnen das.",
  },
  {
    title: "Einkauf",
    text: "Gekauft wird nur über unsere Partner in der EU und den USA. Auch drüben schaut sich jemand das Auto vor Ort an, bevor Geld fliesst.",
  },
  {
    title: "Transport",
    text: "Wir organisieren den Weg in die Schweiz. Sie müssen weder eine Reederei noch einen Spediteur suchen.",
  },
  {
    title: "Verzollung",
    text: "Zollanmeldung und Fahrzeugpapiere stellen wir zusammen und reichen sie ein.",
  },
  {
    title: "MFK",
    text: "Wir führen das Auto beim Strassenverkehrsamt vor und lassen es auf Sie zu.",
  },
  {
    title: "Übergabe",
    text: "Sie holen den Schlüssel bei uns in Thalwil ab und fahren los.",
  },
];

/** Data sheet «Fristen und Garantie». */
export const importTerms: { label: string; value: string; note?: string }[] = [
  { label: "Lieferung aus den USA", value: "6 bis 8 Wochen" },
  { label: "Lieferung aus Deutschland", value: "2 Wochen" },
  { label: "Garantie auf Neuwagen", value: "2 Jahre", note: "ab der ersten Inverkehrsetzung, auf Wunsch mit Anschlussgarantie" },
  { label: "Garantie auf Occasionen", value: "12 Monate", note: "mindestens, oder 20’000 km" },
  { label: "Service", value: "Garage Ihrer Wahl", note: "Den Service können Sie in Ihrer Vertrauenswerkstatt machen lassen" },
];

/** Open questions and answers, also the source of the FAQPage JSON-LD. */
export const importFaq: FaqItem[] = [
  {
    question: "Was ist ein Importfahrzeug?",
    answer:
      "Ein Beispiel: Der Mercedes SL 63 AMG wird in Bremen gebaut und von dort in die ganze Welt geliefert. Holt man so ein Auto aus einem anderen Land in die Schweiz, ist es ein Import. Es kommt aus demselben Werk und ist dasselbe Auto.",
  },
  {
    question: "Warum ist dasselbe Auto im Ausland günstiger?",
    answer: "Weil jedes Land andere Mehrwertsteuersätze, Luxussteuern und Währungen hat. Das kann viel Geld ausmachen.",
  },
  {
    question: "Lohnt sich ein Import immer?",
    answer: "Nein. Deshalb steht der Preisvergleich am Anfang. Erst danach empfehlen wir Ihnen einen Kauf oder raten ab.",
  },
  {
    question: "Kann ich mit jemandem reden, der schon importiert hat?",
    answer: "Ja. Auf Wunsch geben wir Ihnen Adressen von Kundinnen und Kunden, die über uns importiert haben.",
  },
  {
    question: "Gibt es einen Gratis-Service wie bei manchen Marken?",
    answer: "Auf Wunsch bieten wir auch dafür eine Lösung an. Fragen Sie uns vor dem Kauf danach.",
  },
];
