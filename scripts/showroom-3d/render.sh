#!/bin/bash
# Renders every picture and both films. Finished files are kept, so it can be stopped and started again.
set -e
cd "$(dirname "$0")"
PY=./venv/bin/python
PAINTS=gruen,castellana-rot,schwarz,weiss,silbergrau,dunkelblau

# raw light layers
$PY still.py desk 2560 1280 36 stills $PAINTS,empty
$PY still.py mob 1170 1620 36 stills $PAINTS,empty
[ -f stand.npz ] || $PY stand.py 1440 1640 30 stand.npz
# empty bay for the listing photos
[ -f stage.npz ] || $PY stage.py 3600 1350 72 stage.npz
# container wall: painted figures first, then the wall, the open box alone and the closed ends as tiles
[ -f yard/5.png ] || node yard/stencil.mjs
[ -f yard_wall.npz ] || $PY yard.py wall 3600 1800 32 yard_wall.npz
[ -f yard_box.npz ] || $PY yard.py box 1200 1448 48 yard_box.npz
for p in a b c w; do [ -f yard_skin_$p.npz ] || $PY yard.py skin-$p 1170 1243 24 yard_skin_$p.npz; done
[ -f cloth.npz ] || $PY cloth.py 60
[ -f cover_desk.npz ] || $PY cover.py desk 2400 1000 30 cover_desk.npz
[ -f cover_mob.npz ] || $PY cover.py mob 1170 900 30 cover_mob.npz
[ -f final_wheel.png ] || $PY closeup.py wheel 1920 1080 36
# from frame 67 on the car stands still: cut.py takes those frames from the finished picture
$PY film.py desk 1440 720 11 film_desk 0 66
$PY film.py mob 702 972 11 film_mob 0 66

# mix, grade, PNG
$PY export_still.py desk $PAINTS,empty masters
$PY export_still.py mob $PAINTS,empty masters
$PY export_scenes.py masters bay yard yard-box skin-a skin-b skin-c skin-w stand cover-desk cover-mob wheel

# film
for v in desk mob; do
  $PY cut.py $v film_$v film_${v}_png
  # level 4.0 and 4 reference frames: plays on old machines too; aq-mode 3 keeps the dark wall free of banding
  ffmpeg -y -loglevel error -framerate 30 -i film_${v}_png/%03d.png -an -c:v libx264 -preset veryslow -crf 19 -refs 4 -level:v 4.0 -x264-params aq-mode=3 \
    -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp" \
    -color_primaries bt709 -color_trc iec61966-2-1 -colorspace bt709 -color_range tv -movflags +faststart ../../public/media/drive-in-$v.mp4
done
