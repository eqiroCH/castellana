# Übergabe Redesign castellana.ch (Runde 4, ganze Website)

Branch `claude/serene-cannon-7lozqm`. Startbild: `/?hero=b` (Nacht, Standard) oder `/?hero=a` (Tag).
Einfahrt nochmal zeigen: `/?intro=1`. Offene Stellen auf der Seite einblenden: `?pruefen=1` an jede Adresse hängen.

## Offen: [PRÜFEN]

| # | Was | Wo |
| --- | --- | --- |
| 1 | **Bestandsfeed.** Die Startseite zeigt acht echte Inserate mit Foto, von Hand übernommen am 23.12.2026. Bestandszahl, Marken und Farben sind am selben Tag gezählt. Das veraltet schnell: Am 22.12. waren es 176 Autos, am 23.12. noch 175. Nötig ist der offizielle Export oder die API von AutoScout24 (Fotos, Preis, Eingangsdatum, Farbe, Marke). Die Seiten einfach automatisch auszulesen, schliesst AutoScout24 aus. | Startseite, `src/content/vehicles.ts` |
| 2 | **Verkaufte Autos.** Bis der Feed läuft, muss jemand die acht Autos regelmässig vergleichen. Ist eines verkauft, führt sein Knopf ins Leere. | `src/content/vehicles.ts` |
| 3 | **Freigabe der Fotos.** Acht Inseratfotos, der McLaren und das Teamfoto sind freigestellt. Das Auto selbst ist unverändert, nur der Raum dahinter ist neu. Einverstanden? Sind alle acht Personen auf dem Teamfoto noch im Betrieb und einverstanden? | Startseite |
| 4 | «Neu eingetroffen» mit Datum: AutoScout24 zeigt kein Eingangsdatum an. Darum heisst es «Acht von 175 Autos», ohne Behauptung. | Startseite |
| 5 | **Unfallfrei, Garantie, MFK.** Das alte Versprechen «alle Fahrzeuge» stimmt mit den eigenen Inseraten nicht überein. Am 22.12.2026 standen in 176 Inseraten: 176 mal «Kein Unfallfahrzeug», 172 mal «Ab MFK», 153 mal «Mit Garantie». Darum steht auf der Seite «Das ist bei uns die Regel. Ausnahmen stehen im Inserat.» | Startseite, `/fahrzeuge/` |
| 6 | Google 4.6 / 391 ist Stand 19.11.2026 und steht mit Datum. | `src/content/site.ts` |
| 7 | Feiertage: Die Anzeige «Heute geöffnet» kennt die Zürcher Feiertage. Für den 24. und 31. Dezember gelten 09:00 bis 12:00 Uhr von der alten Website. Stimmt das noch, und ist am 2. Januar offen? | `src/content/site.ts` |
| 8 | Wer führt heute: Antonio Castellana oder die nächste Generation? Texte zur Geschichte freigeben (1983, 2017). | Startseite, `/ueber-uns/` |
| 9 | 2 bis 3 echte Google-Rezensionen, wörtlich, mit Vorname, Initiale, Datum, Link. Bis dahin steht dort nur die Bewertung. | `src/components/home/Family.tsx` |
| 10 | Kommission: Ablauf der Bewertung, Mindestdauer, Kommissionssatz, Zeitpunkt der Auszahlung. | Startseite, `/kommission/` |
| 11 | Import: Lieferfristen (USA 6 bis 8 Wochen, Deutschland 2 Wochen) und Garantiezeiten stammen von der alten Website. | `/import/` |
| 12 | «Über 100 weitere in der Halle»: Sind die in den 175 enthalten? | `/showroom/` |
| 13 | Teamliste aktuell? 10 Personen, 3 offene Stellen. Portugiesisch steht als Beratungssprache, aber bei niemandem im Team. | `/ueber-uns/` |
| 14 | Parkplätze direkt vor Ort? | `/kontakt/` |
| 15 | «Neu eingetroffen» per E-Mail: Anbieter wählen, Double Opt-in einschalten, `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` setzen. Ohne Endpoint öffnet sich eine E-Mail. | Footer |
| 16 | Formular: Empfänger bestätigen, Netlify Forms oder Formspree festlegen (`DEPLOY.md`). | `/kontakt/` |
| 17 | Impressum: vertretungsberechtigte Person laut Handelsregister. Datenschutz: Hosting und Formulardienst mit Namen nennen, juristisch prüfen lassen. | Rechtstexte |
| 18 | Porsche im Hero und im Container: Das 3D-Auto trägt Form und Marke eines echten Porsche. Für Werbung kurz klären, ob das für Castellana als freien Händler in Ordnung ist. | Startseite, `/import/` |

## Offen: [BILD FEHLT]

| # | Was | Wo |
| --- | --- | --- |
| 1 | Originalfotos zu den Inseraten, mind. 2400 px breit, Auto schräg von vorn. Die Bilder aus den Inseraten haben 1280 px. | Bestand |
| 2 | Foto der Familie im Showroom, mind. 2400 px breit. Vorläufig das Teamfoto mit 1170 px. | Startseite, `/ueber-uns/` |
| 3 | Porträts von allen Mitarbeitenden, mind. 800 px. Vorhanden sind 4 von 10, je 180 px. | `/ueber-uns/` |
| 4 | Halle von der Strasse bei Dämmerung, mind. 2400 px. Das jetzige Nachtfoto hat 1170 px und zeigt einen Weihnachtsbaum. | Startseite |
| 5 | Showroom innen in höherer Auflösung. Die Originale haben 1024 px. | `/showroom/` |
| 6 | Statische Karte oder Foto der Einfahrt. | `/kontakt/` |
| 7 | Partnerlogos als Vektordatei, falls sie wieder gezeigt werden sollen. Jetzt stehen die Namen als Text. | `/partner/` |

## Geprüft und nicht geprüft
- Geprüft in Chromium: alle Seiten in 13 Breiten von 320 bis 2560 px auf Überlauf, dazu Kontrast (auch auf Bildern), Klickflächen und Zeilenlänge auf Desktop, Tablet und Handy. Jeder Knopf auf jeder Seite gedrückt, Tastatur, reduzierte Bewegung, Seite ohne JavaScript.
- AutoScout24-Suche: mit simulierter Adresse `castellana.ch` geprüft. Alle acht Autos, fünf Marken und sechs Farben landen am richtigen Ort. Sie läuft nur auf `castellana.ch` ohne www, auf Vorschau-Adressen bleibt sie leer und die Seite sagt das.
- Einfahrt: eigener Film für Handy und Desktop, geprüft mit schnellem, langsamem und fehlendem Film.
- YouTube-Filme: Player, Titel und Länge stimmen. Das Bild selbst konnte ich hier nicht abspielen, der Videoserver ist in meiner Umgebung gesperrt.
- **Nicht geprüft: Safari** auf iPhone, iPad und Mac. Vor dem Livegang dort einmal durchklicken, vor allem Einfahrt, Farbwahl, Autowechsel im Bestand und den roten Container.

## Ein neues Auto auf die Startseite stellen
Kurz: Foto ablegen, Eintrag in `src/content/vehicles.ts`, `npm run images`. Dann steht es in seinem Foto auf der Bühne. Für den 3D-Raum wie bei den anderen freistellen: `scripts/bestand/README.md`.

## Weggelassen, weil nicht belegt
- «rund 200 Fahrzeuge», «seit über 30 Jahren», «höherer Preis», «Risiken: keine für Sie», «15 Minuten von Zürich», «jedes Fahrzeug mit Garantie».
- Zitat «nicht ein Kunde, sondern ein Freund» und alle Platzhalter-Rezensionen.
- Alle Stockfotos. Die C-63-Karte zeigte einen AMG GT.
