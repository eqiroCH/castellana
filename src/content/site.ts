/**
 * Single source of truth for all company facts (see BRIEF.md).
 * Never hard-code addresses, phone numbers, hours or figures in components,
 * import them from here.
 */

export type NavItem = { label: string; href: string };

/** [opens, closes] in 24h format */
export type Slot = [string, string];

export type OpeningHours = {
  label: string;
  /** schema.org day names for JSON-LD */
  days: Array<"Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday">;
  /** Empty = closed */
  slots: Slot[];
};

export type TeamMember = {
  name: string;
  role: string;
  /** Short codes as listed on the old site */
  languages: string[];
  /** Path under /public. Originals are 180×249 px, so never show them larger than that. */
  photo: string | null;
};

export type Job = { title: string; pdf: string | null };

export type Partner = {
  name: string;
  role: string;
  address: string;
  phone: { display: string; href: string };
  url?: string;
};

export type FaqItem = { question: string; answer: string };

export const site = {
  name: "Castellana Automobile AG",
  shortName: "Castellana",
  domain: "castellana.ch",
  url: "https://castellana.ch",
  description:
    "Sportwagen von Porsche, Ferrari, Lamborghini, Aston Martin und Mercedes-AMG in Thalwil am Zürichsee. Dazu Direktimport aus der EU und den USA, Verkauf in Kommission und Leasing. Familie Castellana, seit 1983.",
  /** Headline of the home page, also printed on the share image (`npm run icons`) */
  shareHeadline: "Ihr nächster Sportwagen steht schon in Thalwil.",
  legal: {
    company: "Castellana Automobile AG",
    form: "Aktiengesellschaft",
    seat: "Thalwil ZH",
    uid: "CHE-201.688.026",
    commercialRegister: { office: "Handelsregister des Kantons Zürich", number: "CH-020.3.044.756-1" },
  },
  history: {
    /** Antonio Castellana has been in the car business since */
    since: 1983,
    /** Sole proprietorship converted into an AG in */
    incorporated: 2017,
  },
  owner: { name: "Antonio Castellana", role: "Geschäftsführer und Inhaber" },

  address: {
    street: "Schützenstrasse 7",
    zip: "8800",
    city: "Thalwil",
    region: "ZH",
    country: "Schweiz",
    countryCode: "CH",
    geo: { lat: 47.285241, lng: 8.5629766 },
  },

  phone: { display: "+41 44 720 90 04", href: "tel:+41447209004" },
  email: { display: "info@castellana.ch", href: "mailto:info@castellana.ch" },

  hours: [
    {
      label: "Montag bis Freitag",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      slots: [
        ["08:00", "12:00"],
        ["13:30", "18:30"],
      ],
    },
    { label: "Samstag", days: ["Saturday"], slots: [["09:00", "16:00"]] },
    { label: "Sonntag", days: ["Sunday"], slots: [] },
  ] satisfies OpeningHours[],
  /**
   * Days with other hours, «month-day». The live status uses them; public holidays are closed anyway (src/lib/opening.ts).
   * [PRÜFEN] Both days come from the old website, check every December. Closed on a day: [].
   */
  specialDays: { "12-24": [["09:00", "12:00"]], "12-31": [["09:00", "12:00"]] } as Record<string, Slot[]>,
  /** Note under the table of hours, for the weeks before those days. Shown only when enabled. */
  hoursNote: { enabled: false, text: "24. und 31. Dezember: 09:00 bis 12:00 Uhr" },

  languages: ["Deutsch", "Englisch", "Spanisch", "Französisch", "Italienisch", "Portugiesisch"],

  links: {
    autoscout: "https://www.autoscout24.ch/de/s/seller-60849",
    googleMaps: "https://maps.google.com/?q=Castellana+Automobile+AG+Thalwil",
    googleRoute:
      "https://www.google.com/maps/dir/?api=1&destination=Castellana+Automobile+AG%2C+Sch%C3%BCtzenstrasse+7%2C+8800+Thalwil",
    appleMaps:
      "https://maps.apple.com/?q=Castellana+Automobile+AG&address=Sch%C3%BCtzenstrasse+7,+8800+Thalwil,+Schweiz&ll=47.285241,8.5629766",
    eqiro: "https://eqiro.ch",
  },

  /** AutoScout24 host integration (HCI v2) for /fahrzeuge */
  autoscoutWidget: {
    configId: "2054",
    language: "de",
    script: "https://www.autoscout24.ch/assets/hci/v2/hci.current.js",
    /** The only host AutoScout24 lets us embed the search on: no www, no preview address, no localhost. */
    host: "castellana.ch",
  },

  /** Google rating. Not pulled live yet, therefore always shown with its date. */
  rating: { value: 4.6, count: 391, source: "Google", asOf: "19.11.2026" },

  stock: {
    /** Live count on AutoScout24. Read it through `getStock()` (src/content/vehicles.ts), never hard-code it. */
    cars: 175,
    asOf: "23.12.2026",
    /** Prepared cars in the hall next to the showroom, «über 100» on the old site. [PRÜFEN] part of the total? */
    hall: 100,
  },

  team: [
    { name: "Antonio Castellana", role: "Geschäftsführer und Inhaber", languages: ["DE", "EN", "FR", "IT", "ES"], photo: "/images/team/8-antonio-castellana.jpg" },
    { name: "Nino Castellana", role: "Stv. Geschäftsführer und Verkaufsberater, BSc Betriebsökonomie", languages: ["DE", "EN", "FR", "IT"], photo: "/images/team/11-nino-castellana.jpg" },
    { name: "Myrta Castellana", role: "Buchhaltung", languages: ["DE", "EN", "FR", "IT"], photo: "/images/team/9-myrta-castellana.jpg" },
    { name: "Laura Castellana", role: "Marketing, MA Publizistik und Kommunikationswissenschaft", languages: ["DE", "EN", "FR", "IT", "RU", "ES"], photo: "/images/team/25-laura-castellana.png" },
    { name: "Giuseppe Catania", role: "Verkaufsberater", languages: ["DE", "FR", "IT"], photo: "/images/team/52-giuseppe-catania.jpg" },
    { name: "Victor Olivier", role: "Verkaufsberater und kaufmännischer Angestellter", languages: ["DE", "EN", "FR"], photo: null },
    { name: "Kevin Laubi", role: "Assistent Buchhaltung und Geschäftsleitung", languages: ["DE", "EN"], photo: null },
    { name: "Manuel Bianco", role: "Fahrzeugaufbereiter", languages: ["DE", "IT"], photo: null },
    { name: "Jacopo Grazioli", role: "Fahrzeugaufbereiter", languages: ["DE", "IT"], photo: null },
    { name: "Andrea Chilelli", role: "Automechaniker und Allrounder", languages: ["DE", "IT"], photo: null },
  ] satisfies TeamMember[],

  /** The dog. 123×136 px cut-out. */
  dog: { name: "Leo", photo: { src: "/images/team/14-leo.png", width: 123, height: 136 } },

  jobs: [
    { title: "Automobilmechatroniker/in", pdf: "/pdf/Automobilmechatroniker.pdf" },
    { title: "Fahrzeugaufbereiter/in", pdf: "/pdf/Fahrzeugaufbereiter.pdf" },
    { title: "Automobil-Verkaufsassistent/in", pdf: null },
  ] satisfies Job[],

  partners: [
    { name: "Mercedes-Benz Automobile AG", role: "Markenvertretung", address: "Seestrasse 153, 8712 Stäfa", phone: { display: "+41 44 928 13 13", href: "tel:+41449281313" } },
    { name: "The RE/MAX Collection", role: "Immobilien", address: "Seestrasse 142, 8806 Bäch", phone: { display: "+41 79 531 76 30", href: "tel:+41795317630" } },
    { name: "Alphera Financial Services", role: "Leasing und Finanzierung (BMW Group)", address: "Industriestrasse 20, 8157 Dielsdorf", phone: { display: "+41 58 269 66 66", href: "tel:+41582696666" } },
    { name: "SEESICHT Media AG", role: "Medien und Kommunikation", address: "Böhnirainstrasse 14, 8800 Thalwil", phone: { display: "+41 44 721 91 55", href: "tel:+41447219155" } },
  ] satisfies Partner[],

  /** Promo bar above the header. Keep disabled unless a campaign is running. */
  promo: {
    enabled: false,
    text: "Leasing-Aktion: Konditionen auf Anfrage",
    href: "/kontakt/",
    linkLabel: "Konditionen anfragen",
  },
} as const;

/** Header + mobile menu. «Fahrzeuge» is rendered as the primary item; Showroom and Kontakt are merged, Partner lives in the footer. */
export const primaryNavigation: NavItem[] = [
  { label: "Fahrzeuge", href: "/fahrzeuge/" },
  { label: "Import", href: "/import/" },
  { label: "Kommission", href: "/kommission/" },
  { label: "Über uns", href: "/ueber-uns/" },
  { label: "Showroom & Kontakt", href: "/kontakt/" },
];

/** Full list (footer, sitemap). Trailing slashes match `trailingSlash: true`. */
export const navigation: NavItem[] = [
  { label: "Fahrzeuge", href: "/fahrzeuge/" },
  { label: "Über uns", href: "/ueber-uns/" },
  { label: "Showroom", href: "/showroom/" },
  { label: "Import", href: "/import/" },
  { label: "Kommission", href: "/kommission/" },
  { label: "Partner", href: "/partner/" },
  { label: "Kontakt", href: "/kontakt/" },
];

export const legalNavigation: NavItem[] = [
  { label: "Impressum", href: "/impressum/" },
  { label: "Datenschutz", href: "/datenschutz/" },
];

/** «Schützenstrasse 7, 8800 Thalwil» */
export const addressLine = `${site.address.street}, ${site.address.zip} ${site.address.city}`;
