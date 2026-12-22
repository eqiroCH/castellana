/**
 * Every photo on the site. They all come from the client (assets/photos): the old castellana.ch and, for the cars, their own listings.
 * No stock photos: cars that are not in the showroom do not belong on this page.
 *
 * Each entry becomes public/images/opt/<slug>-<width>.webp plus a typed record in src/content/media.ts.
 * Use the slug with <Photo media="…" />. Widths larger than the original are skipped.
 *
 * `grade` evens out the light between photos taken in different years: white balance as RGB gain, then saturation.
 * `crop` is [left, top, width, height] in pixels of the original. Nothing else is retouched.
 */

/**
 * The cars on the home page, by AutoScout24 number. Castellana photographs every car on the same spot in the showroom,
 * so the crops only put them on one line and at one size (4:3). Never grade a listing photo: the paint has to be the real one.
 *
 * @type {Array<[id: string, alt: string, crop: [number, number, number, number]]>}
 */
const cars = [
  ["21038651", "Weisser Porsche 911 GT3 Touring, schräg von vorn", [25, 23, 1178, 884]],
  ["20799277", "Schwarzer Ferrari 488 GTB, schräg von vorn", [131, 123, 1063, 797]],
  ["20973159", "Mattblauer Mercedes-AMG GT 63 S, schräg von vorn", [5, 0, 1275, 956]],
  ["20964694", "Silberner Porsche 718 Cayman GT4 RS mit Heckflügel, schräg von vorn", [59, 9, 1221, 916]],
  ["20546699", "Schwarzes Aston Martin V8 Vantage Cabriolet, offen, schräg von vorn", [40, 32, 1237, 928]],
  ["11986512", "Silberner Ferrari 599 GTB, schräg von vorn", [0, 60, 1191, 893]],
  ["20575836", "Oranger Porsche 911 E Targa von 1969, schräg von vorn", [19, 35, 1147, 861]],
  ["20244590", "Mattschwarzer Lamborghini Urus Performante, schräg von vorn", [0, 0, 1280, 960]],
];

/** @type {Array<{ slug: string; alt: string; widths: number[]; source: string; crop?: [number, number, number, number]; grade?: { gain?: [number, number, number]; saturation?: number } }>} */
export const images = [
  ...cars.map(([id, alt, crop]) => ({ slug: `auto-${id}`, alt, widths: [400, 600, 840], source: `assets/photos/bestand/${id}.jpg`, crop })),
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
