# DESIGN.md, Castellana Automobile AG (Runde 4, ganze Website)

## Charakter
Ein Familienbetrieb mit eigenem Showroom in Thalwil, der seit 1983 Sportwagen verkauft: sachlich, präzise, selbstbewusst. Man betritt die Website wie den Raum an der Schützenstrasse, nicht wie ein Magazin.

## Idee: Licht im Showroom
Ein Raum, ein Auto, ein Licht. Der echte Showroom (weisse Blocksteinwand, schwarze Platten, Leuchtschild mit rotem Quadrat) ist als 3D-Modell nachgebaut und raytraced. Darin spielt die ganze Seite: Das Auto fährt ein (Start), acht echte Inserate stehen auf derselben Bühne (Bestand), im roten Container geht das Licht an (Import), der Platz ist frei für Ihr Auto (Kommission) oder leer (404), ein Auto steht noch unter dem Tuch (Neu eingetroffen). Die Startseite endet mit dem echten Raum: die Halle bei Nacht (Besuch).

## Farbe
Quelle Markenrot: Logo-SVG `#D9231E` (exakt). Quelle Neutrals: Wand und Boden des Showrooms, kühl getönt. Strategie: **Restrained.** Bunt sind nur die Autos und der eine rote Container.

| Rolle | Token | Hex | Einsatz |
| --- | --- | --- | --- |
| Wand / Beton | `wall` / `concrete` | `#F2F3F3` / `#E3E6E7` | helle Flächen |
| Schiefer | `slate` / `slate-2` / `slate-3` | `#15191B` / `#1F2528` / `#3B444A` | dunkle Bühnen, Footer / Tabellenspalte / gewählte Kachel |
| Text / gedämpft | `fg` / `muted` | `#15191B` / `#50585D` | auf hell |
| Text / weich / gedämpft | `on-slate` / `on-slate-soft` / `on-slate-muted` | `#EFF1F1` / `#D0D5D7` / `#A4ADB2` | auf dunkel, «weich» für Kleines auf Bildern |
| Linie / Rahmen | `line` / `line-strong` | `#C3C8CB` / `#7B8388` | Zeilen, Formularrahmen |
| Markenrot / Hover | `brand` / `brand-hover` | `#D9231E` / `#B81C18` | Haupt-CTA, Marker, ein Band pro Seite |

| Kontrast (WCAG 2.2) | Verhältnis | Ergebnis |
| --- | --- | --- |
| Text auf Wand / Beton | 15.9 / 14.1 | AAA |
| Gedämpft auf Wand / Beton | 6.5 / 5.8 | AA |
| Text auf Schiefer 1 / 2 / 3 | 15.6 / 13.7 / 8.8 | AAA |
| Gedämpft auf Schiefer 1 / 2, weich auf Schiefer 3 | 7.8 / 6.8 / 6.7 | AA |
| Weiss auf Markenrot / Hover | 5.0 / 6.5 | AA |
| Fehlertext (Rot Hover) auf Wand / Beton | 5.9 / 5.2 | AA |
| Rahmen auf Wand / Beton / Schiefer (Nicht-Text) | 3.5 / 3.1 / 4.8 | AA |
| Text auf der Containerwand, am Bild gemessen (17px / ab 26px) | mind. 4.6 / 4.2 | AA |
| Text auf der Bestand-Bühne, am Bild gemessen (Text / Headline 64px) | mind. 5.1 / 3.7 | AA |

Flächenbudget, auf der Startseite gemessen: hell 28 %, Schiefer, Renderings und Fotos 70 %, Rot 2 % (Handy 31 / 67 / 2). Die Unterseiten sind heller.

## Typografie
**Castellana Sans**: eigener Schnitt der Mona Sans (GitHub, OFL), selbst gehostet, eine Datei mit 78 KB, Achsen Breite 100 bis 125 und Gewicht 400 bis 620. Warum nicht Archivo: Mona Sans Expanded hat dieselben Proportionen wie die Buchstaben auf dem Schild (weites C, waagrechte Abschlüsse) und bleibt schon bei mittlerem Gewicht breit, statt nur fett zu wirken. Im eigenen Schnitt sind die Nullen ohne Schrägstrich, auch in Tabellenziffern.

| Stufe | Grösse | Breite / Gewicht | Zeile |
| --- | --- | --- | --- |
| Hero | `clamp(26px, 4.4vw, 88px)` | 125 / 540 | 1.04 |
| D1 / D2 | bis 88px / bis 64px | 125 / 540 | 1.0 / 1.04 |
| D3 / D4 | bis 40px / bis 24px | 125 / 540 | 1.1 / 1.22 |
| Lead | `clamp(18px, 22px)` | 100 / 420 | 1.45 |
| Text / Klein | 17px / 15px | 100 / 420 | 1.6 / 1.5 |

Tabellenziffern nur in Spalten (Preis, km, PS, Jahrgang, Rate). Keine Kursiven, keine gesperrten Versalien. Einzige kleinere Schrift: die Monatsrate in den Vergleichskacheln (14px).

## Raster und Flächen
Container max. 1600px, Rand `clamp(20px, 5vw, 80px)`, 12 Spalten, Abstand 24px, Sektionen `clamp(80px, 10vw, 160px)`. Desktop-Aufbau ab 1120px, darunter Menü und Leiste mit Anrufen und Fahrzeuge (auch auf dem iPad). Radius 0, keine Karten: Linien und Flächen trennen, Schatten gibt es nur unter Autos. Bewegung: Füllungen fahren hoch wie ein Rolltor (`clip-path`), das rote Quadrat springt an die aktive Stelle, Autos blenden um, alles in 200 bis 240 ms. Zwei Ausnahmen, beide laufen einmal und nie am Scrollrad: die Einfahrt (2.4 s) und das Licht im Container (700 ms).

## Bild-Plan
| Bild | Einsatz | Format |
| --- | --- | --- |
| Rendering Bühne, 6 Lacke, Nacht und Tag | Start | randlos, eigene Kamera für Mobile |
| Rendering leere Bühne, acht Freisteller aus den Inseraten | Bestand | 8:3, Mobile 4:3 |
| Rendering Containerwand / offener Container / geschlossene Tore | Import (Startseite, Import-Seite) | randlos, Mobile als Turm |
| Freisteller McLaren aus `showroom/12` | Verkaufen | nie breiter als 943px |
| Freisteller aus `team-gruppe`, schwarzweiss | Familie | nie breiter als 1137px |
| `showroom-nacht` | Besuch, Filme | 8:3, 16:9, nie breiter als 1170px |
| `showroom/12` bis `17` / `team-gruppe` | Showroom / Über uns | 3:2 / 8:3 |
| Rendering Ständer / Rad / Tuch / leerer Platz | Kommission / Partner / Footer / Kommission, 404 | randlos oder halbe Seite |

## Sektionsfolge Startseite
| # | Sektion | Kompositionstyp |
| --- | --- | --- |
| 1 | Hero | randlose Bühne, Text auf der leeren Wand, Bedienung auf dem Boden |
| 2 | Bestand | ein Auto gross im Licht, Datenblatt daneben, acht Kacheln als Vergleich und Schalter, darunter Konditionen und Marken |
| | Ausgang | rotes Band über die volle Breite |
| 3 | Import | Wand aus Containern: jeder Schritt steht auf einem Tor, im offenen steht das Auto |
| 4 | Verkaufen | helle Wand, dunkler Boden, Auto auf der Kante, Formular auf dem Boden |
| 5 | Familie | das Team steht hinter einem Tresen, darunter Geschichte, Sprachen, Bewertung |
| 6 | Besuch | Nachtfoto läuft in die Fläche aus, Status, Termin, Adresse, Zeiten |
| 7 | Footer | Auto unter dem Tuch, Anmeldung, Navigation |

Unterseiten: jede hat eine eigene Eröffnung (Fahrzeuge: Zahl und Suche, Import: roter Container, Kommission: leerer Platz, Showroom: Fotowand, Über uns: Team und Jahre, Partner: Rad, Kontakt: Formular) und endet mit genau einem roten Band als Ausgang, ausser Kontakt und Rechtstexte.

## Mut-Element
Das Auto fährt in den echten Showroom ein, das Licht folgt. Quelle: Kundenwunsch, Fotos `assets/photos/showroom`. Echo: das Licht im roten Container.

## Hero A und B
**B, Nacht (Standard):** dunkler Raum, das Schild leuchtet, Auto rechts mit Spiegelung im Boden. **A, Tag:** derselbe Raum bei Tageslicht, dunkler Text auf weisser Wand. Umschalten mit `?hero=a` und `?hero=b`, Einfahrt nochmal mit `?intro=1`, ohne mit `?intro=0`. Der Hero füllt das Fenster, solange es breiter ist als 5:3, sonst ist er 56vw hoch. Hochkant gibt es das hohe Bild, quer gehaltene Handys bekommen das breite (`src/lib/views.ts`).

## 5 NEVER-Regeln
1. Nie ein Auto zeigen, das man für ein Inserat halten könnte, ausser es ist genau dieses Inserat. Kein Stockfoto. Bei Freistellern wird nur der Hintergrund ersetzt, am Auto nie etwas.
2. Nie eine Bestandszahl oder einen Preis in eine Komponente schreiben. Alles kommt aus `content/vehicles.ts` und `content/site.ts`, mit Stand-Datum.
3. Nie ein Rendering als Foto ausgeben. Im Alternativtext steht «3D-Visualisierung», beim Bestand steht es offen im Text.
4. Nie zwei rote Flächen der Bedienung im selben Bildausschnitt, nie Rot als Lesetext.
5. Nie Rezensionen, Zitate oder Firmengeschichte ohne Quelle. Was fehlt, bleibt weg und steht in UEBERGABE.md.

## Bewusste Abweichungen
| Regel | Abweichung | Grund |
| --- | --- | --- |
| 3D-Modell lädt im Browser (GLB) | vorgerenderter Film und Standbilder | sieht aus wie ein Foto, läuft auf jedem Gerät ruckelfrei, spart rund 700 KB |
| Max. ein dunkles Band, alles andere ruhig, kein zweites Showpiece | mehrere dunkle Bühnen, Containerwand, freigestellte Autos | Rückmeldung «zu langweilig» und «hässliche Bilder»; die Bühnen zeigen immer Autos, Ablauf oder Raum, nie Dekoration |
| Nur echte Fotos im Bestand | echtes Auto aus dem Inserat vor gerendertem Raum | Inseratfotos haben unruhige Hintergründe; das Auto bleibt unverändert, der Satz daneben sagt es |
| Text nie auf Bild | Hero, Bestand und Import haben Text im Bild | Flächen dafür freigehalten, Kontrast am Bild gemessen, nie über dem Auto |
| Bewegung 150 bis 250 ms | Licht im Container 700 ms, einmal | zwei kurze Aufleuchter wie bei einer Röhre, unter der Grenze von drei Blitzen pro Sekunde |
| Keine Verläufe | nur als Bildrand: Startbild unten, Containerwand, Halle bei Nacht, Wand hinter dem Menü | Der Raum hört im Dunkeln auf statt an einer Schnittkante. Nie als Fläche oder Dekoration |
| Kein reines Weiss | weisses Band hinter der AutoScout24-Suche | der fremde Rahmen ist weiss, auf Grau sähe er eingeklebt aus |
| Archivo | Castellana Sans | siehe Typografie |
| [PRÜFEN] sichtbar | Marker nur mit `?pruefen=1` | Seite bleibt vorzeigbar, die Liste steht in UEBERGABE.md |

## Selbsttest
1. Bekäme ein anderer Händler diese Seite? Nein: Raum, Schild, Autos, Team, Schriftschnitt und Texte kommen aus Thalwil.
2. Ein Mut-Element mit einem Echo, beides aus dem Inventar.
3. Verstösse gegen die Kurzregeln: nur die oben begründeten.
