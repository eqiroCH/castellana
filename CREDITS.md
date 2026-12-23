# Bildnachweise

## Fotos
Alle Fotos unter `assets/photos/`, `assets/partners/` und `public/images/team/` stammen von der Castellana Automobile AG
(bisherige Website castellana.ch) bzw. von den jeweiligen Partnern. Es gibt keine Stockfotos.

`assets/photos/bestand/`: acht Fotos aus den eigenen Inseraten von Castellana auf AutoScout24, Stand 23.12.2026.
[PRÜFEN] Freigabe von Castellana für die Verwendung auf der Website.

`public/images/autos/`: dieselben Fotos ohne Hintergrund, dazu der McLaren und das Team. Das Auto ist nur skaliert und
leicht geschärft, Schatten und Spiegelung sind ergänzt. Das Teamfoto ist zusätzlich schwarzweiss. Freigestellt mit
[BiRefNet](https://github.com/ZhengPeng7/BiRefNet) (MIT) und [PyMatting](https://github.com/pymatting/pymatting) (MIT), siehe `scripts/bestand/`.

## 3D-Visualisierungen
Alle Bilder unter `public/images/studio/` und der Film unter `public/media/` sind gerendert, nicht fotografiert.
Raum, Licht, Container und Szenen: Eqiro, der Raum gebaut nach Fotos des Showrooms (`scripts/showroom-3d/`).

Das Auto darin ist abgeleitet aus:

- Titel: «Porsche 911 GT3 RS 2016», Urheber: [hokiikawaii](https://sketchfab.com/hokiikawaii)
- Lizenz: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), kommerzielle Nutzung erlaubt, Namensnennung nötig (steht im Impressum)
- Quelle: [sketchfab.com/3d-models/porsche-911-gt3-rs-2016-cace16e81cac4b0ea99e6757003a2dbf](https://sketchfab.com/3d-models/porsche-911-gt3-rs-2016-cace16e81cac4b0ea99e6757003a2dbf)
- Änderungen: Lack, Glas, Felgen, Reifen und Licht neu als Materialien aufgebaut, Flächen geglättet, Räder für die Einfahrt getrennt, CASTELLANA-Schriftzug und Kennzeichen ergänzt.
- Marke: Porsche ist eine Marke der Dr. Ing. h.c. F. Porsche AG. Das Modell ist nicht von Porsche autorisiert.

## Schrift
Castellana Sans (`src/fonts/castellana-sans.woff2`) ist ein Schnitt der [Mona Sans](https://github.com/github/mona-sans)
von GitHub, [SIL Open Font License 1.1](https://openfontlicense.org), Lizenztext in `src/fonts/OFL.txt`, gebaut mit `scripts/build-font.py`.

Schild und Autoschriftzug in den 3D-Bildern: [Archivo](https://github.com/Omnibus-Type/Archivo) SemiBold Italic von Omnibus-Type,
SIL Open Font License 1.1, Lizenztext in `scripts/showroom-3d/sign-OFL.txt`. Auf der Website selbst wird sie nicht geladen.
