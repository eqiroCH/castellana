# DESIGN.md, Castellana Automobile AG (Startseite)

## Charakter
Ein Familienbetrieb mit eigenem Showroom in Thalwil, der seit 1983 Sportwagen verkauft: sachlich, präzise, selbstbewusst. Die Seite fühlt sich an wie der Showroom selbst (weisse Wand, Betongrau, dunkler Fliesenboden) plus Datenblatt, nicht wie ein Luxusmagazin.

## Farbe
Quelle Markenrot: Logo-SVG `#D9231E` (exakt). Quelle Neutrals: Showroom-Fotos (Wand, Beton, Fliesenboden), in OKLCH leicht warm getönt (Hue 55, Chroma 0.0025 bis 0.01).
Strategie: **Restrained.** Die Farbe kommt vom Auto, das Layout bleibt grau. Rot nur für Logo, Haupt-CTA und aktive Zustände.

| Rolle | Token | Hex | Einsatz |
| --- | --- | --- | --- |
| Wand | `--c-wall` | `#F8F6F5` | erhöhte Flächen, Listenzeilen, Inputs |
| Beton | `--c-concrete` | `#EDEAE8` | Seitenfläche |
| Beton tief | `--c-concrete-2` | `#DFDBD9` | Bildplatzhalter, Import-Band |
| Linie | `--c-line` | `#C1BDB9` | Trennlinien (dekorativ) |
| Linie stark | `--c-line-strong` | `#8A8582` | Input-Rahmen, Swatch-Ring (UI, 3:1) |
| Text gedämpft | `--c-muted` | `#5F5A56` | Sekundärtext, Kleingedrucktes |
| Asphalt | `--c-fg` | `#26201D` | Text, sekundäre Buttons |
| Fliesenboden | `--c-floor` | `#2E2926` | einziges dunkles Band (Footer) |
| Boden hell | `--c-floor-2` | `#393431` | Inputs im Footer |
| Text auf Boden | `--c-on-floor` | `#F1EEEC` | |
| gedämpft auf Boden | `--c-on-floor-muted` | `#B5B0AD` | |
| Markenrot | `--c-brand` | `#D9231E` | Logo, Haupt-CTA, aktiv |
| Rot Hover | `--c-brand-hover` | `#BE241F` | Hover Haupt-CTA |

Kontrast (WCAG 2.2, gemessen mit `oklch → sRGB`):

| Paar | Verhältnis | Ergebnis |
| --- | --- | --- |
| Asphalt auf Wand / Beton / Beton tief | 14.9 / 13.4 / 11.7 | AAA |
| Gedämpft auf Wand / Beton / Beton tief | 6.3 / 5.7 / 4.95 | AA |
| Wand auf Markenrot (CTA-Text) | 4.63 | AA |
| Wand auf Rot Hover | 5.63 | AA |
| Markenrot auf Beton (Aktiv-Marker, Nicht-Text) | 4.17 | AA (3:1) |
| Linie stark auf Beton (UI-Rahmen) | 3.05 | AA (3:1) |
| Text / gedämpft auf Boden | 12.4 / 6.7 | AAA / AA |

Rot ist **nie** Textfarbe auf hellen Flächen (4.17 reicht nicht für Fliesstext).
Flächenbudget: Neutral 90 %, Fliesenboden-Band 8 %, Rot 2 %.

## Typografie
**Archivo** (variabel, Achsen `wght` 100 bis 900 und `wdth` 62 bis 125), über `next/font` beim Build selbst gehostet, eine Familie für alles.
Warum: Das Fassadenschild ist eine breite, fette Grotesk. Archivo Expanded trifft genau diese Breite, ohne das Logo zu kopieren. Die Breitenachse liefert aus einer Datei breite Headlines und normal breiten Lesetext. Echte Tabellenziffern (`tnum`) für Preis, km, PS und Jahrgang.

| Stufe | Grösse | wdth / wght | Zeilenhöhe |
| --- | --- | --- | --- |
| Display (H1) | `clamp(2.25rem, 4.6vw, 4.25rem)` | 118 / 760 | 1.02 |
| H2 | `clamp(1.75rem, 2.9vw, 2.625rem)` | 112 / 720 | 1.08 |
| H3 | `clamp(1.25rem, 1.6vw, 1.5rem)` | 104 / 650 | 1.2 |
| Lead | `1.1875rem` | 100 / 420 | 1.5 |
| Text | `1.0625rem` (17px) | 100 / 400 | 1.6, max. `68ch` |
| Klein | `0.9375rem` (15px) | 100 / 440 | 1.5 |
| Daten | `1rem` bis `1.375rem` | 100 / 600 bis 720, `tnum` | 1.2 |

Keine Kursiven, keine gesperrten Versalien. Labels in Satzschreibung, 15px, wght 600.

## Raster und Flächen
Ein Container: max. 1360px, Gutter 24px / 48px (ab lg). 12 Spalten, Spaltenabstand 24px. Linke Textkanten: Spalte 1, Spalte 7, Spalte 8 (Bestand-Zahlen). Radius 0 (das Quadrat des Logos). Linien statt Schatten. Sektionsabstand `clamp(4rem, 8vw, 7rem)`. Buttons min. 48px hoch, Klickflächen min. 24px, Fokus 2px Asphalt-Ring mit 3px Abstand.

## Foto-Plan
| Datei | Sektion | Format |
| --- | --- | --- |
| 3D-Modell + gerendertes Standbild (Poster) | Hero | A: 16:9, B: 13:5 (Desktop), 16:10 (Mobil). Keine Fotos, zählt nicht zu den 3 Foto-Formaten |
| Feed-Foto je Fahrzeug | Bestand | 4:3, `[BILD FEHLT: Originalfoto aus dem Bestandsfeed]` |
| `showroom/12-showroom.jpg` (McLaren im Showroom, 1024×683) | Leistungen, Kommission | 3:2, max. 6 Spalten |
| `team-gruppe.jpg` (1170×441) | Familie | 8:3, 9 Spalten (≈1000 px, unter der nativen Breite). Zu klein für Retina, `[BILD FEHLT: Familienfoto im Showroom, mind. 2400px]` |
| `fassade-schild.jpg` (1170×441) | Besuch | 8:3, max. 7 Spalten |

Drei Seitenverhältnisse: 4:3, 3:2, 8:3. Alle Unsplash-Fotos fliegen von der Startseite.

## Sektionsfolge
| # | Sektion | Kompositionstyp | Inhalt aus Inventar |
| --- | --- | --- | --- |
| 0 | Header | Leiste | Logo, «Fahrzeuge (175)» als Hauptpunkt, Telefon |
| 1 | Hero | Bühne (A: Split 5/7, B: Bühne zentriert) | 3D-Auto, Lackfarben, Bestandszahl |
| 2 | Bestand | Datenliste mit Spalten | Feed, Marken, Qualitätsversprechen, Leasing-Hinweis |
| 3a | Import | Prozess-Leiste (6 nummerierte Schritte) auf Beton tief | Import-Ablauf |
| 3b | Kommission | Bild-Text-Split 6/6 | Showroom-Foto, Ansprache Verkäufer |
| 3c | Finanzierung | Textzeile mit Link | Partner, Leasing |
| 4 | Familie und Bewertungen | Foto + Zweispalter (Geschichte / Rezensionen) | Teamfoto, 1983, Sprachen, Google |
| 5 | Besuch | Info-Split 5/7 mit Live-Status | Adresse, Zeiten, Fassadenfoto |
| 6 | Footer | Spalten auf Fliesenboden (dunkles Band) | Navigation, Kontakt kurz, Neu eingetroffen |
| (mobil) | Sticky-Leiste | | «Anrufen», «Fahrzeuge (175)» |

## Mut-Element
Das 3D-Modell im Hero mit Lack-Konfigurator (6 Farben, nur der Lack wechselt, CASTELLANA-Dekor passt seinen Kontrast an). Quelle: Kundenwunsch + Inventar 12. Kein Echo, alles andere bleibt ruhig.

## Hero A (ruhig) und Hero B (mutig)
**A, ruhig:** Split 5/7. Links H1 «Von Porsche bis Ferrari. {n} Fahrzeuge in Thalwil.», ein Satz, zwei CTAs, Google-Zeile. Rechts die Bühne 16:9 mit Auto, Swatches unter dem Auto. Quelle: Bestand + Marken.
**B, mutig:** H1 «Ihr nächster Sportwagen steht schon in Thalwil.» über die volle Breite (Breite 125), ein Satz darunter. Bühne 13:5 über den ganzen Container, Auto füllt rund 85 % der Breite. Darunter in einer Zeile: Swatches links (6 Spalten), CTAs und Google-Zeile rechts (6 Spalten). Bis zu den CTAs passt alles bei 1440×900 über den Falz. Quelle: Showroom (Auto auf Betonboden).
Beide: max. 2 CTAs («{n} Fahrzeuge ansehen» primär rot, «Showroom-Termin vereinbaren» sekundär). Umschaltbar per `?hero=a` / `?hero=b`.

## 5 NEVER-Regeln für dieses Projekt
1. Nie ein Fahrzeugfoto zeigen, das nicht genau das angebotene Auto ist. Kein Stock, kein «Symbolbild».
2. Nie eine Bestandszahl, Markenzahl oder einen Preis hart codieren. Alles kommt aus der Datenquelle.
3. Nie Text über das Auto oder über ein Foto legen. Auto und Fotos bekommen eigene Flächen.
4. Nie mehr als einen roten Button pro Viewport, nie Rot als Textfarbe auf hellen Flächen.
5. Nie Zitate, Rezensionen oder Firmengeschichte ohne Quelle (Name, Datum, Link) live schalten. Platzhalter bleiben sichtbar markiert.

## Bewusste Abweichungen
| Regel | Abweichung | Grund |
| --- | --- | --- |
| Kein 3D/WebGL | 3D-Auto im Hero mit Reinfahren | ausdrücklicher Kundenwunsch |
| Poster ist LCP | Beim ersten Besuch pro Session ist das Poster ausgeblendet, damit das Auto reinfahren kann. LCP ist dann die H1. Bei Folgebesuchen, reduzierter Bewegung, schwachen Geräten und ohne JS ist das Poster sichtbar und LCP. | Ein stehendes Poster und ein reinfahrendes Auto schliessen sich gegenseitig aus. |
| Schwache Geräte: nur Standbild | 3D lädt dort erst beim ersten Klick auf eine Lackfarbe | Farbwahl bleibt nutzbar, ohne 0.7 MB Modell ungefragt zu laden |
| Markenrot einzige bunte UI-Farbe | Grüner 10-px-Punkt beim Status «Heute geöffnet» (#2f7a46, 5.3:1 auf Wand) | Rot würde «geschlossen» signalisieren; der Punkt ist Zusatz, der Status steht als Text daneben |
| Keine Platzhalter live | Sichtbare Marker [PRÜFEN] und [BILD FEHLT] (Komponente `Todo`) | Für die Abnahme. Vor dem Livegang `NEXT_PUBLIC_HIDE_TODOS=1` setzen; jede Stelle bleibt ohne Marker sauber (keine Rezensionen statt Platzhalter-Rezensionen, «Foto folgt» statt Stockfoto). |
| Nummern nur mit Reihenfolge | Nummern 1 bis 6 im Import-Ablauf | echte Reihenfolge |

## Selbsttest
1. Ein anderer Händler bekäme diese Seite nicht: Palette aus dem eigenen Showroom, Schriftbreite aus dem eigenen Fassadenschild, Auto mit CASTELLANA-Dekor, Bestandszahl live. Generisch wäre nur das Raster.
2. Ein Mut-Element (3D-Auto), Quelle Kundenwunsch + Modell im Repo. Kein zweites Showpiece, kein Echo.
3. Verstösse gegen die Kurzregeln: keine, ausser den oben begründeten Abweichungen.
