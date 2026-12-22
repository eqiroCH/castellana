# DESIGN.md, Castellana Automobile AG (Runde 3, ganze Website)

## Charakter
Ein Familienbetrieb mit eigenem Showroom in Thalwil, der seit 1983 Sportwagen verkauft: sachlich, präzise, selbstbewusst. Man betritt die Website wie den Raum an der Schützenstrasse, nicht wie ein Magazin.

## Idee: Licht im Showroom
Ein Raum, ein Auto, ein Licht. Der echte Showroom (weisse Blocksteinwand, schwarze Platten, Leuchtschild mit rotem Quadrat) ist als 3D-Modell nachgebaut und raytraced. Dieselbe Bühne erzählt die ganze Seite: Das Auto fährt ein (Start), sechs Lampen gehen an (Import), der Platz ist frei für Ihr Auto (Kommission), der Platz ist leer (404), ein Auto steht noch unter dem Tuch (Neu eingetroffen). Dazwischen kommen echte Fotos aus demselben Raum.

## Farbe
Quelle Markenrot: Logo-SVG `#D9231E` (exakt). Quelle Neutrals: Wand und Boden des Showrooms, kühl getönt. Strategie: **Restrained.** Bunt sind nur die Autos.

| Rolle | Token | Hex | Einsatz |
| --- | --- | --- | --- |
| Wand | `wall` | `#F2F3F3` | helle Flächen |
| Beton | `concrete` | `#E3E6E7` | zweite helle Fläche |
| Schiefer | `slate` / `slate-2` | `#15191B` / `#1F2528` | dunkle Bühnen, Footer, Tabellenspalte |
| Text / gedämpft | `fg` / `muted` | `#15191B` / `#50585D` | auf hell |
| Text / gedämpft | `on-slate` / `on-slate-muted` | `#EFF1F1` / `#A4ADB2` | auf dunkel |
| Linie / Rahmen | `line` / `line-strong` | `#C3C8CB` / `#7B8388` | Zeilen, Formularrahmen |
| Markenrot / Hover | `brand` / `brand-hover` | `#D9231E` / `#B81C18` | Haupt-CTA, Marker, ein Band pro Seite |

| Kontrast (WCAG 2.2) | Verhältnis | Ergebnis |
| --- | --- | --- |
| Text auf Wand / Beton | 15.9 / 14.1 | AAA |
| Gedämpft auf Wand / Beton | 6.5 / 5.8 | AA |
| Text auf Schiefer / Schiefer 2 | 15.6 / 13.7 | AAA |
| Gedämpft auf Schiefer / Schiefer 2 | 7.8 / 6.8 | AA |
| Weiss auf Markenrot / Hover | 5.0 / 6.5 | AA |
| Fehlertext (Rot Hover) auf Wand / Beton | 5.9 / 5.2 | AA |
| Rahmen auf Wand / Beton / Schiefer (Nicht-Text) | 3.5 / 3.1 / 4.8 | AA |
| Rotes Quadrat auf Wand / Beton / Schiefer (Nicht-Text) | 4.5 / 4.0 / 3.6 | AA |

Flächenbudget: hell 60 %, Schiefer und Renderings 35 %, Rot 3 bis 5 % (Knopf, Quadrat, Band).

## Typografie
**Castellana Sans**: eigener Schnitt der Mona Sans (GitHub, OFL), selbst gehostet, eine Datei mit 78 KB, Achsen Breite 100 bis 125 und Gewicht 400 bis 620. Warum nicht Archivo: Mona Sans Expanded hat dieselben Proportionen wie die Buchstaben auf dem Schild (weites C, waagrechte Abschlüsse) und bleibt schon bei mittlerem Gewicht breit, statt nur fett zu wirken. Im eigenen Schnitt sind die Nullen ohne Schrägstrich, auch in Tabellenziffern.

| Stufe | Grösse | Breite / Gewicht | Zeile |
| --- | --- | --- | --- |
| Hero | `clamp(26px, 4.4vw, 88px)` | 125 / 540 | 1.04 |
| D1 / D2 | bis 88px / bis 64px | 125 / 540 | 1.0 / 1.04 |
| D3 / D4 | bis 40px / bis 24px | 125 / 540 | 1.1 / 1.22 |
| Lead | `clamp(18px, 22px)` | 100 / 420 | 1.45 |
| Text / Klein | 17px / 15px | 100 / 420 | 1.6 / 1.5 |

Tabellenziffern nur in Spalten (Preis, km, PS, Jahrgang, Rate). Keine Kursiven, keine gesperrten Versalien.

## Raster und Flächen
Container max. 1600px, Rand `clamp(20px, 5vw, 80px)`, 12 Spalten, Abstand 24px, Sektionen `clamp(80px, 10vw, 160px)`. Desktop-Aufbau ab 1120px, darunter Menü und Leiste mit Anrufen und Fahrzeuge (auch auf dem iPad). Radius 0, keine Schatten, keine Karten: Linien und Flächen trennen. Bewegung: Füllungen fahren hoch wie ein Rolltor (`clip-path`), das rote Quadrat springt an die aktive Zeile, 200 bis 240 ms. Ausnahme ist die Einfahrt.

## Bild-Plan
| Bild | Einsatz | Format |
| --- | --- | --- |
| Rendering Bühne, 6 Lacke, Nacht und Tag | Start | randlos, eigene Kamera für Mobile |
| Rendering Lampen 1 bis 6 / Ständer / Rad / Tuch / leerer Platz | Import / Kommission / Partner / Footer / Kommission, 404 | randlos oder halbe Seite |
| `showroom/12` bis `17` | Start (4), Showroom (6) | 3:2 |
| `team-gruppe` | Familie, Über uns | 8:3, nie breiter als 1170px |
| `fassade-schild`, `showroom-nacht` | Besuch, Filme | 8:3, 16:9 |

## Sektionsfolge Startseite
| # | Sektion | Kompositionstyp |
| --- | --- | --- |
| 1 | Hero | randlose Bühne, Text auf der leeren Wand, Bedienung auf dem Boden |
| 2 | Bestand | Markenliste neben Foto, darunter Preisliste in Spalten |
| | Ausgang | rotes Band über die volle Breite |
| 3 | Import | dunkle Szene, beim Scrollen geht pro Schritt eine Lampe an |
| 4 | Kommission | halbe Seite Text, halbe Seite Bild |
| 5 | Finanzierung | eine Zeile |
| 6 | Showroom | ein grosses, zwei kleine Fotos |
| 7 | Familie | links Headline und Text, rechts Teamfoto und Bewertung als grosse Zahl |
| 8 | Besuch | Fassade als Panorama, darunter Adresse, Zeiten, Termin |
| 9 | Footer | Auto unter dem Tuch, Anmeldung, Navigation |

Unterseiten: jede hat eine eigene Eröffnung (Fahrzeuge: Zahl und Suche, Import: Auto unter sechs Lampen, Kommission: leerer Platz, Showroom: Fotowand, Über uns: Team und Jahre, Partner: Rad, Kontakt: Formular) und endet mit genau einem roten Band als Ausgang, ausser Kontakt und Rechtstexte.

## Mut-Element
Das Auto fährt in den echten Showroom ein, das Licht folgt. Quelle: Kundenwunsch, Fotos `assets/photos/showroom`. Echo: die Lampen in der Import-Sektion.

## Hero A und B
**B, Nacht (Standard):** dunkler Raum, das Schild leuchtet, Auto rechts mit Spiegelung im Boden. **A, Tag:** derselbe Raum bei Tageslicht, dunkler Text auf weisser Wand. Umschalten mit `?hero=a` und `?hero=b`, Einfahrt nochmal mit `?intro=1`, ohne mit `?intro=0`. Der Hero füllt das Fenster, solange es breiter ist als 5:3, sonst ist er 56vw hoch: So bleibt nie ein schmaler Rest der nächsten Sektion stehen. Hochkant gibt es das hohe Bild, quer gehaltene Handys bekommen das breite, damit das Auto immer im ersten Fenster steht (`src/lib/views.ts`).

## 5 NEVER-Regeln
1. Nie ein Auto zeigen, das man für ein Inserat halten könnte, ausser es ist genau dieses Inserat. Kein Stockfoto.
2. Nie eine Bestandszahl oder einen Preis von Hand schreiben. Alles kommt aus `content/vehicles.ts` und `content/site.ts`.
3. Nie ein Rendering als Foto ausgeben. Im Alternativtext steht «3D-Visualisierung», auf der Startseite steht es offen im Text.
4. Nie zwei rote Flächen im selben Bildausschnitt, nie Rot als Lesetext.
5. Nie Rezensionen, Zitate oder Firmengeschichte ohne Quelle. Was fehlt, bleibt weg und steht in UEBERGABE.md.

## Bewusste Abweichungen
| Regel | Abweichung | Grund |
| --- | --- | --- |
| 3D-Modell lädt im Browser (GLB) | vorgerenderter Film und Standbilder | Raytracing sieht aus wie ein Foto, läuft auf jedem Gerät ruckelfrei und spart rund 700 KB Skript und Modell |
| Max. ein dunkles Band | mehrere dunkle Bühnen | Rückmeldung «zu langweilig»; sie sind immer derselbe Raum, nicht Dekoration |
| Kein zweites Showpiece | Lampen in der Import-Sektion | Echo des Mut-Elements, zeigt die Reihenfolge der Schritte |
| Text nie auf Bild | Hero-Text steht auf der leeren Wand | Fläche dafür freigehalten, Kontrast am Bild gemessen, nie über dem Auto |
| Archivo | Castellana Sans | siehe Typografie |
| [PRÜFEN] sichtbar | Marker nur mit `?pruefen=1` | Seite bleibt vorzeigbar, die Liste steht in UEBERGABE.md |

## Selbsttest
1. Bekäme ein anderer Händler diese Seite? Nein: Raum, Schild, Boden, Schriftschnitt und Texte kommen aus Thalwil.
2. Ein Mut-Element mit einem Echo, beides aus dem Inventar.
3. Verstösse gegen die Kurzregeln: nur die oben begründeten.
