/**
 * Every photo on the site. They all come from the client (assets/photos, taken from the old castellana.ch).
 * No stock photos: cars that are not in the showroom do not belong on this page.
 *
 * Each entry becomes public/images/opt/<slug>-<width>.webp plus a typed record in src/content/media.ts.
 * Use the slug with <Photo media="…" />. Widths larger than the original are skipped.
 *
 * `grade` evens out the light between photos taken in different years: white balance as RGB gain, then saturation.
 * Nothing else is retouched.
 */

/** @type {Array<{ slug: string; alt: string; widths: number[]; source: string; grade?: { gain?: [number, number, number]; saturation?: number } }>} */
export const images = [
  {
    slug: "fassade-schild",
    alt: "Beleuchtetes Castellana-Schild mit rotem Quadrat an der Fassade in Thalwil",
    widths: [640, 1170],
    source: "assets/photos/fassade-schild.jpg",
  },
  {
    slug: "showroom-nacht",
    alt: "Blick in den beleuchteten Castellana-Showroom bei Nacht",
    widths: [640, 1170],
    source: "assets/photos/showroom-nacht.jpg",
  },
  {
    slug: "team-gruppe",
    alt: "Das Team der Castellana Automobile AG mit Wachhund Leo im Showroom",
    widths: [640, 1170],
    source: "assets/photos/team-gruppe.jpg",
  },
  {
    slug: "showroom-mclaren",
    alt: "Orangefarbener McLaren mit geöffneten Flügeltüren im Showroom",
    widths: [640, 1024],
    source: "assets/photos/showroom/12-showroom.jpg",
  },
  {
    slug: "showroom-aston-martin",
    alt: "Aston Martin Vantage im Showroom, dahinter McLaren und Ferrari",
    widths: [640, 1024],
    source: "assets/photos/showroom/13-showroom.jpg",
    grade: { gain: [0.86, 0.985, 1.36], saturation: 0.9 }, // hall lamps: the grey floor was brown
  },
  {
    slug: "showroom-cockpit",
    alt: "Cockpit eines Porsche Cayenne mit Lederlenkrad",
    widths: [640, 1024],
    source: "assets/photos/showroom/14-showroom.jpg",
  },
  {
    slug: "showroom-lamborghini",
    alt: "Weisser Lamborghini Gallardo vor dem Castellana-Schriftzug",
    widths: [640, 1024],
    source: "assets/photos/showroom/15-showroom.jpg",
  },
  {
    slug: "showroom-detail",
    alt: "Rückleuchte und Lüftungsgitter eines Ferrari in Nahaufnahme",
    widths: [640, 1024],
    source: "assets/photos/showroom/16-showroom.jpg",
    grade: { saturation: 0.82 },
  },
  {
    slug: "showroom-maserati",
    alt: "Zwei blaue Maserati GranCabrio im Showroom unter dem Castellana-Schriftzug",
    widths: [640, 1024],
    source: "assets/photos/showroom/17-showroom.jpg",
    grade: { saturation: 0.88 },
  },
];
