/** Copy for /kommission. Facts: old site, section «Kommission» (BRIEF.md). No fees or durations until the client confirms them. */

/** What a private seller cannot offer or has to do alone. `text` columns are read as «Privatverkauf» and «Castellana». */
export const commissionComparison: { label: string; private: string; us: string }[] = [
  { label: "Leasing für den Käufer", private: "nicht möglich", us: "möglich" },
  { label: "Garantie", private: "nicht möglich", us: "möglich" },
  { label: "Auto des Käufers eintauschen", private: "nicht möglich", us: "möglich" },
  { label: "Aufbereitung und Fotos", private: "Sie", us: "wir" },
  { label: "Telefonate und Erklärungen", private: "Sie", us: "wir" },
  { label: "Besichtigungen und Probefahrten", private: "Sie", us: "wir" },
];

/** [PRÜFEN] Deliberately generic, true to «Abwicklung von A bis Z» on the old site. */
export const commissionSteps: { title: string; text: string }[] = [
  {
    title: "Bewertung",
    text: "Sie kommen mit dem Auto nach Thalwil. Wir schauen es zusammen an und legen den Verkaufspreis fest.",
  },
  {
    title: "Aufbereitung und Fotos",
    text: "Unsere Aufbereiter bringen es auf Vordermann, danach fotografieren wir es für das Inserat.",
  },
  {
    title: "Inserat und Showroom",
    text: "Ihr Auto steht in unserem Bestand auf AutoScout24 und bei uns vor Ort. Anrufe, Besichtigungen und Probefahrten machen wir.",
  },
  {
    title: "Verkauf und Auszahlung",
    text: "Wir verhandeln, machen den Vertrag und zahlen Ihnen den Erlös aus.",
  },
];
