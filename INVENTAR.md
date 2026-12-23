# INVENTAR.md, Castellana Automobile AG

Dinge, die nur dieser Betrieb hat. Quelle in Klammern. Alles ohne gesicherte Quelle ist `[PRÜFEN]`.

| # | Was | Quelle | Einsatz |
| --- | --- | --- | --- |
| 1 | Rotes Quadrat + Wortmarke CASTELLANA.CH, an der Fassade beleuchtet | Logo-SVG (`src/components/ui/Logo.tsx`, Rot #D9231E), Foto `assets/photos/fassade-schild.jpg` | Logo, Haupt-CTA, Schild im 3D-Raum |
| 2 | Showroom: weisse Blocksteinwand, schwarze Bodenplatten, Leuchtschild mit rotem Quadrat, Galerie im Obergeschoss | Fotos `assets/photos/showroom/*.jpg`, `showroom-nacht.jpg` | Vorlage für den 3D-Raum, Palette, Titel der Showroom-Seite |
| 3 | Familie Castellana, Antonio Castellana seit 1983 in der Branche | Brief, `BRIEF.md` | Hero-Variante, Familie-Sektion |
| 4 | Teamfoto im eigenen Showroom vor dem Schild | `assets/photos/team-gruppe.jpg` (1170×441) | Startseite freigestellt in Schwarzweiss, Über uns im Original |
| 5 | Marken im Bestand: Porsche, Ferrari, Lamborghini, Aston Martin, Mercedes-AMG | Brief, Anzahl aus der AutoScout24-Suche | Markenzeile, öffnet die gefilterte Suche |
| 6 | Bestandszahl (175, Stand 23.12.2026) | AutoScout24, `site.stock.cars` | Hero-CTA, Header, Bestand, alle Seiten |
| 7 | Direktimport EU und USA in 6 Schritten (Preisvergleich vorab, Einkauf, Transport, Verzollung, MFK, Übergabe) | Brief | Leistungen, Import |
| 8 | Kommissionsverkauf für private Verkäufer | Brief | Leistungen, Kommission |
| 9 | Beratung in 6 Sprachen (DE, EN, ES, FR, IT, PT) | Brief | Familie-Sektion, ein Satz |
| 10 | Google 4.6 Sterne, 391 Bewertungen | Brief (Stand 19.11.2026) | Hero-Zeile, Familie-Sektion |
| 11 | Schützenstrasse 7, 8800 Thalwil, Öffnungszeiten Mo bis Sa | Brief | Besuch |
| 12 | 3D-Modell Porsche 911 GT3 RS mit CASTELLANA-Dekor | Sketchfab, CC BY 4.0, `CREDITS.md` | Einfahrt im Hero, roter Container (Mut-Element, Kundenwunsch) |
| 13 | Team mit Funktion und Sprachen, 4 davon Familie, Wachhund Leo mit «Lebenslauf» | alte Website, `src/content/site.ts` | Über uns: «Zehn Leute und ein Hund.» |
| 14 | Umwandlung der Einzelfirma in die Castellana Automobile AG, 2017 | alte Website | Zeitleiste auf Über uns |
| 15 | Halle mit über 100 weiteren, aufbereiteten Autos | alte Website | Showroom-Seite `[PRÜFEN]` |
| 16 | Drei Filme: Rundgang, Import und Kommission, TV-Beitrag der Automobil Revue 2011 | YouTube, `src/content/showroom.ts` | Showroom-Seite |
| 17 | Lieferfristen (USA 6 bis 8 Wochen, Deutschland 2 Wochen) und Garantiezeiten bei Import | alte Website | Import-Seite `[PRÜFEN]` |
| 18 | Vergleich Privatverkauf gegen Kommission | alte Website | Tabelle auf der Kommission-Seite |

| 19 | Acht echte Inserate mit eigenem Foto, alle Angaben am 23.12.2026 mit dem Inserat verglichen | AutoScout24-Suche von Castellana, `assets/photos/bestand/` | Bestand auf der Startseite |
| 20 | Oranger McLaren mit offenen Flügeltüren im Showroom | `assets/photos/showroom/12-showroom.jpg` (1024 px) | Verkaufen-Sektion, freigestellt |
| 21 | Beleuchtete Halle bei Nacht, Ferrari und Porsche hinter der Scheibe | `assets/photos/showroom-nacht.jpg` (1170 px) | Besuch-Sektion |

## Altseiten-Check (auf main gefunden, nicht still korrigiert)

- Hero-Text nennt «rund 200 Fahrzeuge vor Ort». Brief: streichen, Zahl nur aus dem Feed.
- `site.about` sagt «seit über 30 Jahren», Brief sagt seit 1983 (also über 40). `[PRÜFEN]`
- Bestandskarte «C 63 S AMG» zeigt ein Stockfoto eines AMG GT. Alle Fahrzeugfotos auf main sind Unsplash-Symbolbilder.
- Google-Rezensionen auf main sind Platzhaltertexte («[ECHTE GOOGLE-REZENSION …]»).
- Zitat «nicht ein Kunde, sondern ein Freund» ohne belegte Quelle.
- Auf main standen 3 Inserate ohne Bild. Eines davon, der Ferrari California, hatte einen veralteten Preis.
- Das Versprechen «alle Fahrzeuge mit Garantie und ab MFK» stimmt mit den eigenen Inseraten nicht überein (Zahlen in `UEBERGABE.md`, Punkt 5).
- Ein Bestandsfeed fehlt weiterhin. Zahlen pro Marke und Farbe sind von Hand gezählt, ein Eingangsdatum gibt AutoScout24 nicht preis.
