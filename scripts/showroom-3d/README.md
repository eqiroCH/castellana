# Showroom in 3D

Digitaler Zwilling des Showrooms in Thalwil, gebaut nach den eigenen Fotos, dazu eine Wand aus Containern. Daraus stammen alle Bilder unter
`public/images/studio/` und der Einfahrtsfilm unter `public/media/`. Blender läuft hier ohne Oberfläche als Python-Modul.

## Einrichten

```
cd scripts/showroom-3d
python3.13 -m venv venv
./venv/bin/pip install -r requirements.txt
```

## Alles neu rendern

```
./render.sh            # mehrere Stunden auf 4 Kernen; fertige Dateien werden übersprungen
npm run renders -- scripts/showroom-3d/masters     # aus dem Projektordner: AVIF, WebP und renders.ts
```

Einzelne Schritte stehen in `render.sh`, die Argumente jeweils in der ersten Zeile der Datei.

## Was wo steht

| Datei | Inhalt |
| --- | --- |
| `faders.py` | Lichtpult: Stärke jeder Lampengruppe für Nacht und Tag. Für die Standbilder genügt danach ein neuer Export, nur der Film rechnet `NIGHT` fest ein |
| `room.py` | Mauer, Schieferboden, Stützen, Leuchtschild, Strahler |
| `cs.py`, `rig.py`, `smooth.py` | Auto: Lackfarben (`PAINTS`), Materialien, Räder, Scheinwerfer, Schriftzug, Schild |
| `hero.py` | Kamera, Standplatz und Licht der Bühne, Querformat (`desk`) und Hochformat (`mob`) |
| `drive.py`, `film.py`, `cut.py` | Fahrweg, Bilder und Lichtablauf der Einfahrt (72 Bilder, 2.4 s) |
| `pathcheck.py` | Misst den Abstand zur Wand auf dem ganzen Fahrweg. Nach jeder Änderung am Fahrweg laufen lassen, dauert Sekunden |
| `stage.py` | Leere Bühne für die freigestellten Autos aus den Inseraten (`../bestand/`): gleiche Kamerahöhe und Brennweite wie die Handyfotos |
| `yard.py`, `yard/` | Containerwand der Import-Sektion: ganze Wand, offener Container allein, geschlossene Tore als Kacheln. `yard/stencil.mjs` malt die Ziffern aus der Hausschrift |
| `stand.py`, `cloth.py`, `cover.py`, `closeup.py` | Datenblatt-Ständer, Tuch, verhülltes Auto, Rad |
| `mix.py`, `grade.py`, `pool.py`, `export_*.py` | Entrauschen, Mischen, Lichtfeld auf dem freien Platz, Farbe (AgX), PNG |

Jede Lampe liegt in einer eigenen Lichtgruppe. Gerendert wird einmal, die Helligkeit wird danach gemischt.
Neue Lackfarbe: in `cs.py` ergänzen, dazu `PANEL` und `script_day` in `export_still.py` sowie `src/components/hero/paints.ts`.

## Rechte

`porsche-911-gt3-rs.glb`: «Porsche 911 GT3 RS 2016» von hokiikawaii, CC BY 4.0, siehe `CREDITS.md` im Projekt.
`sign.ttf`: Archivo SemiBold Italic, SIL Open Font License 1.1. `sheet/sheet.html` braucht die Mona Sans als `sheet/mona.ttf`.
