import type { MediaSlug } from "./media";

/** Copy for /showroom. The photos are the client's own (Schützenstrasse 7, Thalwil). */

export type ShowroomPhoto = { media: MediaSlug; alt: string };

/** Two mirrored rows: one large picture plus two small ones, all 3:2. */
export const showroomRows: { large: ShowroomPhoto; small: [ShowroomPhoto, ShowroomPhoto] }[] = [
  {
    large: { media: "showroom-lamborghini", alt: "Weisser Lamborghini Gallardo vor der weissen Wand mit dem Castellana-Schild" },
    small: [
      { media: "showroom-maserati", alt: "Zwei blaue Maserati GranCabrio im Showroom, darüber die Galerie mit den Büros" },
      { media: "showroom-cockpit", alt: "Cockpit eines Porsche Cayenne mit schwarzem Lederlenkrad" },
    ],
  },
  {
    large: { media: "showroom-mclaren", alt: "Oranger McLaren mit offenen Flügeltüren unter dem Leuchtschild «castellana.ch»" },
    small: [
      { media: "showroom-aston-martin", alt: "Aston Martin V8 Vantage S von hinten, dahinter ein oranger McLaren und ein roter Ferrari" },
      { media: "showroom-detail", alt: "Rücklicht und Lüftungsgitter eines Ferrari aus der Nähe" },
    ],
  },
];

/** Titles checked against the videos themselves (YouTube oEmbed, 20.11.2026), not taken from the old site. */
export const videos: { id: string; title: string; text: string }[] = [
  { id: "bVMyvLQfwQ8", title: "Rundgang durch den Showroom", text: "Unser Firmenporträt" },
  { id: "NU1DGvBoPu0", title: "So laufen Import und Kommission", text: "Kurzfilm über unsere beiden Dienstleistungen" },
  { id: "4r49EJO_irE", title: "Automobil Revue zu Besuch", text: "TV-Beitrag aus dem Jahr 2011" },
];
