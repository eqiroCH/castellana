# Autos für die Bühne freistellen

Aus dem ersten Foto eines Inserats wird ein Auto im 3D-Raum der Startseite. Entfernt wird nur der Hintergrund. Das Auto
selbst wird skaliert und leicht geschärft, sonst nichts: keine andere Farbe, keine Retusche, nichts ergänzt, nie gespiegelt.
Schatten und Spiegelung im Boden entstehen aus dem Umriss des Autos.

Ohne diesen Schritt geht es auch: Dann steht das Auto in seinem normalen Foto auf der Bühne.

## Einrichten

```
cd scripts/bestand
python3.13 -m venv venv
./venv/bin/pip install -r requirements.txt
```

Dazu das Modell [BiRefNet](https://github.com/ZhengPeng7/BiRefNet) (MIT) als ONNX-Datei, knapp 1 GB, bereitgestellt vom Projekt rembg:
`https://github.com/danielgatis/rembg/releases/download/v0.0.0/BiRefNet-general-epoch_244.onnx`.
Es läuft auf dem eigenen Rechner, kein Foto verlässt ihn.

## Ein neues Auto

Beispiel mit der Inseratnummer `12345678`:

1. Foto als `assets/photos/bestand/12345678.jpg` ablegen. Am besten das Original, Auto schräg von vorn, Front nach rechts, Räder ganz im Bild.
2. Freistellen, im Ordner `scripts/bestand`:

   ```
   ./venv/bin/python mask.py BiRefNet-general-epoch_244.onnx masken ../../assets/photos/bestand/12345678.jpg
   ./venv/bin/python car.py ../../assets/photos/bestand masken fertig 12345678
   ```

3. Im Projektordner: `npm run autos -- scripts/bestand/fertig` schreibt AVIF und WebP und trägt das Auto in `src/content/cutouts.ts` ein.
4. Foto in `scripts/image-manifest.mjs` eintragen und `npm run images` (kleines Foto als Rückfall).
5. Eintrag in `src/content/vehicles.ts`, Stand-Datum in `src/content/site.ts` anpassen.
6. In voller Grösse anschauen: Scheiben, Spiegel, Antenne, Felgen, Spoiler. Fehlt etwas oder hängt Hintergrund daran, lieber das normale Foto nehmen.

Wirkt ein Auto zu gross oder zu klein: Breite in `WIDTH` in `car.py` eintragen. Alle Masse der Bühne stehen im Kopf von
`car.py`, `../showroom-3d/stage.py` und unter «Bestand» in `src/styles/globals.css` und müssen zusammenpassen.

## Andere Freisteller

`flat.py` lässt ein Foto in seiner eigenen Auflösung und nimmt nur den Hintergrund weg:

| Bild | Vorlage | Aufruf |
| --- | --- | --- |
| `mclaren` (Verkaufen) | `assets/photos/showroom/12-showroom.jpg` | `flat.py <foto> <maske> mclaren.png --shadow` |
| `team` (Familie) | `assets/photos/team-gruppe.jpg` | `flat.py <foto> <maske> team.png --grey --edge` |

## Rechte

Fotos: Castellana Automobile AG. Freigabe für diese Verwendung siehe `UEBERGABE.md`.
