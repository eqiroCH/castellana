# INVENTAR.md, Castellana Automobile AG

Dinge, die nur dieser Betrieb hat. Quelle in Klammern. Alles ohne gesicherte Quelle ist `[PRÜFEN]`.

| # | Was | Quelle | Einsatz |
| --- | --- | --- | --- |
| 1 | Rotes Quadrat + Wortmarke CASTELLANA.CH, an der Fassade beleuchtet | Logo-SVG (`src/components/ui/Logo.tsx`, Rot #D9231E), Foto `assets/photos/fassade-schild.jpg` | Logo, Haupt-CTA, Besuch-Foto |
| 2 | Showroom: weisse Blocksteinwand, schwarze Bodenplatten, Leuchtschild mit rotem Quadrat, Galerie im Obergeschoss | Fotos `assets/photos/showroom/*.jpg`, `showroom-nacht.jpg` | Vorlage für den 3D-Raum, Palette, Titel der Showroom-Seite |
| 3 | Familie Castellana, Antonio Castellana seit 1983 in der Branche | Brief, `BRIEF.md` | Hero-Variante, Familie-Sektion |
| 4 | Teamfoto im eigenen Showroom vor dem Schild | `assets/photos/team-gruppe.jpg` (1170×441) | Familie-Sektion (klein, siehe Foto-Plan) |
| 5 | Marken im Bestand: Porsche, Ferrari, Lamborghini, Aston Martin, Mercedes-AMG | Brief | Markenfilter |
| 6 | Bestandszahl aus dem Feed (aktuell 175) | AutoScout24, `site.stock.cars` | Hero-CTA, Header, Bestand, alle Seiten |
| 7 | Direktimport EU und USA in 6 Schritten (Preisvergleich vorab, Einkauf, Transport, Verzollung, MFK, Übergabe) | Brief | Leistungen, Import |
| 8 | Kommissionsverkauf für private Verkäufer | Brief | Leistungen, Kommission |
| 9 | Beratung in 6 Sprachen (DE, EN, ES, FR, IT, PT) | Brief | Familie-Sektion, ein Satz |
| 10 | Google 4.6 Sterne, 391 Bewertungen | Brief (Stand 19.11.2026) | Hero-Zeile, Familie-Sektion |
| 11 | Schützenstrasse 7, 8800 Thalwil, Öffnungszeiten Mo bis Sa | Brief | Besuch |
| 12 | 3D-Modell Porsche 911 GT3 RS mit CASTELLANA-Dekor | Sketchfab, CC BY 4.0, `CREDITS.md` | alle 3D-Bilder (Mut-Element, Kundenwunsch) |
| 13 | Team mit Funktion und Sprachen, 4 davon Familie, Wachhund Leo mit «Lebenslauf» | alte Website, `src/content/site.ts` | Über uns: «Zehn Leute und ein Hund.» |
| 14 | Umwandlung der Einzelfirma in die Castellana Automobile AG, 2017 | alte Website | Zeitleiste auf Über uns |
| 15 | Halle mit über 100 weiteren, aufbereiteten Autos | alte Website | Showroom-Seite `[PRÜFEN]` |
| 16 | Drei Filme: Rundgang, Import und Kommission, TV-Beitrag der Automobil Revue 2011 | YouTube, `src/content/showroom.ts` | Showroom-Seite |
| 17 | Lieferfristen (USA 6 bis 8 Wochen, Deutschland 2 Wochen) und Garantiezeiten bei Import | alte Website | Import-Seite `[PRÜFEN]` |
| 18 | Vergleich Privatverkauf gegen Kommission | alte Website | Tabelle auf der Kommission-Seite |

## Altseiten-Check (auf main gefunden, nicht still korrigiert)

- Hero-Text nennt «rund 200 Fahrzeuge vor Ort». Brief: streichen, Zahl nur aus dem Feed.
- `site.about` sagt «seit über 30 Jahren», Brief sagt seit 1983 (also über 40). `[PRÜFEN]`
- Bestandskarte «C 63 S AMG» zeigt ein Stockfoto eines AMG GT. Alle Fahrzeugfotos auf main sind Unsplash-Symbolbilder.
- Google-Rezensionen auf main sind Platzhaltertexte («[ECHTE GOOGLE-REZENSION …]»).
- Zitat «nicht ein Kunde, sondern ein Freund» ohne belegte Quelle.
- Kein Bestandsfeed angebunden: nur 3 echte Inserate (Stand 19.11.2026) in `src/content/vehicles.ts`, ohne Eingangsdatum.
- Zählung pro Marke existiert nirgends in den Daten.
