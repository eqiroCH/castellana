# Übergabe Redesign castellana.ch (Runde 3, ganze Website)

Branch `claude/serene-cannon-7lozqm`. Startbild: `/?hero=b` (Nacht, Standard) oder `/?hero=a` (Tag).
Einfahrt nochmal zeigen: `/?intro=1`. Offene Stellen auf der Seite einblenden: `?pruefen=1` an jede Adresse hängen.

## Offen: [PRÜFEN]

| # | Was | Wo |
| --- | --- | --- |
| 1 | **Bestandsfeed.** AutoScout24-Export oder API mit Fotos, Eingangsdatum, Lackfarbe und Anzahl pro Marke. Bis dahin zeigt die Startseite die 3 echten Inserate vom 19.11.2026 ohne Foto und ohne «neu eingetroffen». Struktur steht bereit, 6 bis 8 Zeilen. | Startseite, `src/content/vehicles.ts` |
| 2 | **AutoScout24-Suche** auf `/fahrzeuge/`: konnte ich hier nicht laden (Host gesperrt). Konfiguration `2054` prüfen und für die neue Domain freischalten lassen. Lässt sich die Marke vorwählen? Sonst bleibt der Hinweis «Nur Porsche? …». | `/fahrzeuge/` |
| 3 | «Fahrzeuge in [Farbe] ansehen (n)» unter der Farbwahl: weggelassen, solange die Lackfarbe nicht im Feed steht. | Startseite |
| 4 | Bestand 175 und Google 4.6 / 391 sind Stand 19.11.2026 und stehen mit Datum. | `src/content/site.ts` |
| 5 | «unfallfrei» auch bei Importen? | Startseite, `/fahrzeuge/` |
| 6 | Wer führt heute: Antonio Castellana oder die nächste Generation? Texte zur Geschichte freigeben (1983, 2017). | Startseite, `/ueber-uns/` |
| 7 | 2 bis 3 echte Google-Rezensionen, wörtlich, mit Vorname, Initiale, Datum, Link. Bis dahin steht dort nur die Bewertung. | `src/components/home/Family.tsx` |
| 8 | Kommission: Ablauf der Bewertung, Mindestdauer, Kommissionssatz, Zeitpunkt der Auszahlung. | Startseite, `/kommission/` |
| 9 | Import: Lieferfristen (USA 6 bis 8 Wochen, Deutschland 2 Wochen) und Garantiezeiten stammen von der alten Website. | `/import/` |
| 10 | «Über 100 weitere in der Halle»: Sind die in den 175 enthalten? | `/showroom/` |
| 11 | Teamliste aktuell? 10 Personen, 3 offene Stellen. Portugiesisch steht als Beratungssprache, aber bei niemandem im Team. | `/ueber-uns/` |
| 12 | Parkplätze direkt vor Ort? | `/kontakt/` |
| 13 | «Neu eingetroffen»: Anbieter wählen, Double Opt-in einschalten, `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` setzen. Ohne Endpoint öffnet sich eine E-Mail. | Footer |
| 14 | Formular: Empfänger bestätigen, Netlify Forms oder Formspree festlegen (`DEPLOY.md`). | `/kontakt/` |
| 15 | Impressum: vertretungsberechtigte Person laut Handelsregister. Datenschutz: Hosting und Formulardienst mit Namen nennen, juristisch prüfen lassen. | Rechtstexte |
| 16 | Porsche im Hero: Das 3D-Auto trägt Form und Marke eines echten Porsche. Für Werbung kurz klären, ob das für Castellana als freien Händler in Ordnung ist. | Startseite |

## Offen: [BILD FEHLT]

| # | Was | Wo |
| --- | --- | --- |
| 1 | Originalfoto pro Fahrzeug, 3:2. Nie ein Symbolbild. | Bestand |
| 2 | Foto der Familie im Showroom, mind. 2400 px breit. Vorläufig das Teamfoto mit 1170 px. | Startseite, `/ueber-uns/` |
| 3 | Porträts von allen Mitarbeitenden, mind. 800 px. Vorhanden sind 4 von 10, je 180 px. | `/ueber-uns/` |
| 4 | Fassade und Showroom in höherer Auflösung. Die Originale haben 1024 bis 1170 px. | Startseite, `/showroom/` |
| 5 | Statische Karte oder Foto der Einfahrt. | `/kontakt/` |
| 6 | Partnerlogos als Vektordatei, falls sie wieder gezeigt werden sollen. Jetzt stehen die Namen als Text. | `/partner/` |

## Geprüft und nicht geprüft
- Geprüft in Chromium: alle Seiten in 13 Breiten von 320 bis 2560 px auf Überlauf und in 7 Fenstern (Desktop, Tablet hoch und quer, Handy hoch und quer) auf Kontrast, Klickflächen und Zeilenlänge. Dazu Tastatur, reduzierte Bewegung und die Seite ohne JavaScript.
- Einfahrt: eigener Film für Handy und Desktop, geprüft mit schnellem, langsamem und fehlendem Film.
- **Nicht geprüft: Safari** auf iPhone, iPad und Mac. Vor dem Livegang dort einmal durchklicken, vor allem Einfahrt, Farbwahl und die Lampen beim Import.
- Nicht geprüft, weil der Host hier gesperrt war: die AutoScout24-Suche und die YouTube-Filme.

## Weggelassen, weil nicht belegt
- «rund 200 Fahrzeuge», «seit über 30 Jahren», «höherer Preis», «Risiken: keine für Sie», «15 Minuten von Zürich».
- Zitat «nicht ein Kunde, sondern ein Freund» und alle Platzhalter-Rezensionen.
- Alle Stockfotos. Die C-63-Karte zeigte einen AMG GT.
