# Übergabe Redesign Startseite

Branch `claude/serene-cannon-7lozqm`. Hero umschaltbar: `/?hero=a` (ruhig, Standard) und `/?hero=b` (mutig).
Intro erzwingen: `/?intro=1`, Intro aus: `/?intro=0`. Marker ausblenden für den Livegang: `NEXT_PUBLIC_HIDE_TODOS=1`.

## Offen: [PRÜFEN]

| # | Was | Wo |
| --- | --- | --- |
| 1 | Feed-Anbindung (AutoScout24-Export oder API): Fotos, Eingangsdatum, Lackfarbe, Anzahl pro Marke. Bis dahin zeigt die Startseite die 3 echten Inserate vom 19.11.2026 ohne Foto, sortiert ohne Datum. | `src/content/vehicles.ts`, Bestand |
| 2 | Versteht `/fahrzeuge/?marke=porsche` das AutoScout-Widget? Sonst führen die Markenfilter nur auf den ganzen Bestand. | Bestand, Markenfilter |
| 3 | Link «Fahrzeuge in [Farbe] ansehen (n)» unter den Swatches: weggelassen, solange die Lackfarbe nicht im Feed steckt. | Hero |
| 4 | Bestandszahl 175 und Google 4.6 / 391 sind Stand 19.11.2026 und stehen mit Datum. Live ziehen, sobald Feed bzw. Places-API da sind. | `site.stock`, `site.rating` |
| 5 | «Garantiert unfallfrei» auch für Importfahrzeuge? | Bestand, Qualitätszeile |
| 6 | Wer führt heute: Antonio Castellana als Inhaber oder 2. Generation (Nino Castellana, Stv. GF)? Geschichte freigeben. | Familie |
| 7 | Zitat «nicht ein Kunde, sondern ein Freund» ist von der Startseite entfernt. Nur wieder rein, wenn es wörtlich vom Kunden stammt. | Familie |
| 8 | 2 bis 3 echte Google-Rezensionen wörtlich mit Vorname + Initiale, Datum und Link. Bis dahin keine Rezensionen, nur Bewertung + Link. | `src/components/home/Family.tsx` (`reviews`) |
| 9 | Kommission: Ablauf der Bewertung, Mindestdauer, Kommissionssatz. | Kommission |
| 10 | Newsletter «Neu eingetroffen»: Double Opt-in beim Anbieter einrichten, Endpoint setzen. | Footer, `NewsletterForm.tsx` |
| 11 | Unterseiten (nicht Teil dieses Auftrags) enthalten noch «A · B»-Zeilen (/kontakt, /ueber-uns, /datenschutz) und alte Texte. | Unterseiten |

## Offen: [BILD FEHLT]

| # | Was | Wo |
| --- | --- | --- |
| 1 | Originalfoto pro Fahrzeug aus dem Bestandsfeed, 4:3. Nie ein Symbolbild. Bis dahin zeigt der Bestand ein Datenblatt ohne Fotospalte. | Bestand |
| 2 | Familienfoto im Showroom, mind. 2400 px breit. Vorläufig das Teamfoto (1170 px). | Familie |
| 3 | Eigenes Foto für Import (das GT3-Heckfoto ist von Unsplash und wird nicht verwendet). Die Sektion kommt vorerst ohne Foto aus. | Import |
| 4 | Fassadenfoto in höherer Auflösung (aktuell 1170 px), alternativ statische Karte. | Besuch |

## Runde 2 (Feedback «zu langweilig»)
- Palette kühl statt warm: Runde 1 las sich als Creme.
- Hero als Raum mit Betonboden, Auto nicht mehr angeschnitten.
- Neue Bildreihe aus dem eigenen Showroom (Aston Martin, Maserati): Farbe kommt von den Autos.
- Import ist jetzt das dunkle Band mit grossen Schrittnummern, Footer hell.
- Grössere, breitere Überschriften; Bestand als Datenblatt ohne graue Platzhalter-Kästen.

## Korrigiert gegenüber der alten Startseite
- «rund 200 Fahrzeuge» und «seit über 30 Jahren» entfernt (auch auf /showroom und /ueber-uns), Bestandszahl kommt aus `getStock()`.
- C-63-Karte zeigte einen AMG GT: Bestand zeigt jetzt nie ein fremdes Foto.
- Platzhalter-Rezensionen und unbelegtes Zitat entfernt.
- Kennzahlen- und USP-Reihen, Akkordeon, Outline-Wortmarke, Pfeile an allen Links entfernt.

## QA (eigener Audit, Desktop 1440 und Mobil 390, Hero A und B)
- 0 FAIL: Kontrast WCAG AA für jeden sichtbaren Text, Klickflächen ≥ 24 px, mobile Buttons und Swatches ≥ 44 px, Inputs ≥ 16 px, Bilder mit Massen, Hero-Poster nicht lazy und `fetchpriority="high"`, kein horizontaler Overflow, keine verbotenen Floskeln, keine #000/#fff/#111-Flächen.
- Ein rotes Element pro Ansicht (Haupt-CTA), ein Pfeil (Haupt-CTA), ein dunkles Band (Import).
- `npm run lint` ohne Fehler, `npm run build` ok, keine Konsolenfehler auf der Startseite.
- Die Skripte des eqiro-Skills (`audit.mjs`, `shot.mjs`, `palette.mjs`, `photos.mjs`) lagen nicht bei, die Prüfungen sind nachgebaut.
