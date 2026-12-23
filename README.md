# castellana.ch

Website der Castellana Automobile AG, Thalwil. Next.js 16 (App Router, statischer Export), TypeScript, Tailwind CSS 4.
Gestaltung: `DESIGN.md`. Fakten und Quellen: `BRIEF.md`, `INVENTAR.md`. Offene Punkte: `UEBERGABE.md`. Hosting: `DEPLOY.md`.

## Befehle

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver auf :3000 |
| `npm run build` | statischer Export nach `out/` |
| `npm run lint` | ESLint, muss ohne Warnungen durchlaufen |
| `npm run images` | Fotos aus `scripts/image-manifest.mjs` nach `public/images/opt` und `src/content/media.ts` |
| `npm run icons` | Favicons und Vorschaubild für soziale Netzwerke in `src/app` |
| `npm run renders -- <Ordner>` | gerenderte PNG-Vorlagen nach `public/images/studio` (AVIF und WebP) und `src/content/renders.ts` |
| `npm run autos -- <Ordner>` | freigestellte Autos nach `public/images/autos` und `src/content/cutouts.ts`, Anleitung in `scripts/bestand/README.md` |

## Struktur

```
src/
  app/                 eine Datei pro Seite, dazu Icons, Vorschaubild, Sitemap
  content/             ALLE Fakten und Texte: site.ts (Adresse, Zeiten, Team, Partner), vehicles.ts (Bestand), je eine Datei pro Seite
                       media.ts, renders.ts und cutouts.ts sind generiert
  styles/globals.css   Tokens (@theme), Grundregeln, wenige Klassen für Zustände und Bewegung
  components/
    ui/                Button, TextLink, Container, Photo, Render, Cut, Logo, Icons, Todo
    layout/            Header, MobileNav, Footer, NewsletterForm, ActionBar, PromoBar, JsonLd
    hero/              Bühne, Farbwahl, Film und das kleine Skript, das vor dem ersten Bild entscheidet (gate.ts)
    home/              Sektionen der Startseite
    sections/          Bausteine der Unterseiten: PageHead, Stage, Steps, Sheet, Answers, ExitBar
    forms/ contact/ vehicles/ showroom/ legal/
scripts/               Bildpipelines, Icons, Schriftschnitt, bestand (Autos freistellen), showroom-3d (Blender-Szenen)
assets/                Originalfotos und Partnerlogos des Kunden (werden nicht ausgeliefert)
```

## Schalter in der URL

| Parameter | Wirkung |
| --- | --- |
| `?hero=a` / `?hero=b` | Startbild bei Tag / bei Nacht (Standard) |
| `?intro=1` / `?intro=0` | Einfahrt nochmal zeigen / überspringen |
| `?pruefen=1` | blendet die Marker [PRÜFEN] und [BILD FEHLT] ein |

## Regeln

- Keine Fakten erfinden. Alles kommt aus `src/content/`.
- Schweizer Schreibweise: ss, `CHF 119'900` über `formatChf`, Sie-Form. Keine Gedankenstriche.
- Farben nur über Rollen (`bg-wall`, `bg-concrete`, `text-fg`, `text-muted`, `border-line` …). Dunkle Flächen mit `data-surface="dark"`; beginnt eine Seite dunkel, zusätzlich `data-hero-surface="dark"` für den hellen Header.
- Fotos nur über `<Photo media="…">`, Freisteller über `<Cut name="…">`, 3D-Bilder nur über `<Render name="…">` mit «3D-Visualisierung» im Alternativtext.
- Pro Seite ein rotes Band (`ExitBar`), pro Bildausschnitt höchstens ein roter Knopf.
- Promo-Leiste: `site.promo.enabled`. Hinweis zu Feiertagen: `site.hoursNote.enabled`.
